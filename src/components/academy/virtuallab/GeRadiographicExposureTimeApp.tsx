import React, { useState, useMemo, useEffect, useLayoutEffect, useRef } from 'react';
import * as d3 from 'd3';
import { animate, AnimatePresence, motion } from 'motion/react';
import {
  Clock,
  Radio,
  Sliders,
  ShieldCheck,
  ShieldAlert,
  Play,
  Pause,
  RotateCcw,
  Printer,
  Calendar,
  Layers,
  Award,
  Zap,
  Info,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  FileText,
  Volume2,
  VolumeX,
  ExternalLink,
  Download,
  X,
  History,
  ArrowLeftRight,
  Trash2,
  Copy,
  Check,
  Activity,
  Crosshair,
  Eye,
  EyeOff,
  Search,
  Waves,
  FileJson,
  BarChart3,
  Bookmark,
  Save,
  Pencil,
  FileSpreadsheet,
  ZoomIn,
  ZoomOut,
  ImageDown,
  Keyboard,
  FolderPlus,
  Tag,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  Palette,
  BookOpen
} from 'lucide-react';
import {
  DEFAULT_UNIT_SYSTEM_CHANGE_EVENT,
  GE_APP_UNIT_OVERRIDE_KEY,
  normalizeUnitSystem,
  readDefaultUnitSystem,
  resolveCalculatorInitialUnitSystem,
} from '../../../utils/unitSystemStore';
import { Language } from '../../../types';
import {
  GeSourceType,
  GeFilmId,
  GeMaterialId,
  GeTechniqueGeometry,
  GeExposureInput,
  GeExposureResult,
  GeFilmLoadingMode,
  GeWideLatitudeGoverning,
  GeMultiFilmConfig,
  GE_ISOTOPES,
  GE_STRUCTURIX_FILMS,
  GE_MATERIALS,
  GE_TECHNIQUES,
  calculateGeRadiographicExposure
} from '../../../utils/geExposureTimeEngine';
import {
  generateGeRadiographicExposurePdf,
  generateGeConversionLogPdf,
  GeRadiographicPdfReportData,
  GeConversionLogPdfReportData
} from '../../../utils/geRadiographicExposurePdfGenerator';
import { IsotopeDecayCurveChart } from './IsotopeDecayCurveChart';
import { LongitudinalWavePenetrationSim } from './LongitudinalWavePenetrationSim';
import { MultiFilmLoadingVisualizer } from './MultiFilmLoadingVisualizer';
import {
  buildDossierChartExportSvg,
  exportDossierChartPng,
  DossierChartExportMeta
} from '../../../utils/dossierChartExport';

export type ThicknessTrendChartExportMeta = DossierChartExportMeta;
export const buildThicknessTrendChartExportSvg = buildDossierChartExportSvg;
export const exportThicknessTrendChartPng = exportDossierChartPng;

export type GeUnitSystem = 'metric' | 'imperial';

export type GePresetId =
  | 'pipe_2in_ir'
  | 'pipe_6in_ir'
  | 'plate_se75'
  | 'vessel_co60'
  | 'tube_xray';

export type GePresetCategoryId = 'pipe' | 'plate' | 'vessel' | 'xray';

export type GePresetComplexity = 'basic' | 'advanced';
export type GePresetComplexityFilter = 'all' | GePresetComplexity;

export interface GePresetCategoryMeta {
  id: GePresetCategoryId;
  labelEn: string;
  labelAr: string;
}

export interface GePresetComplexityMeta {
  id: GePresetComplexityFilter;
  labelEn: string;
  labelAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
}

export const GE_PRESET_COMPLEXITIES: GePresetComplexityMeta[] = [
  { id: 'all', labelEn: 'All', labelAr: 'الكل' },
  {
    id: 'basic',
    labelEn: 'Basic',
    labelAr: 'أساسي',
    descriptionEn: 'Standard thin-wall pipes, plates & X-ray tubes for routine setups',
    descriptionAr: 'الأنابيب القياسية والألواح الرقيقة وأنابيب الأشعة للإعدادات الروتينية',
  },
  {
    id: 'advanced',
    labelEn: 'Advanced',
    labelAr: 'متقدم',
    descriptionEn: 'Heavy-wall vessels, high-activity isotopes (Co-60) & contact shots',
    descriptionAr: 'أوعية الضغط السميكة والمصادر عالية النشاط (Co-60) واللقطات الملامسة المعقدة',
  },
];

export interface GeIndustryPresetMeta {
  id: GePresetId;
  testId: string;
  category: GePresetCategoryId;
  complexity: GePresetComplexity;
  labelEn: string;
  labelAr: string;
  sourceLabel: string;
  searchKeywords: string;
}

export const GE_PRESET_CATEGORIES: GePresetCategoryMeta[] = [
  { id: 'pipe', labelEn: 'Pipe', labelAr: 'أنابيب' },
  { id: 'plate', labelEn: 'Plate', labelAr: 'ألواح' },
  { id: 'vessel', labelEn: 'Vessel', labelAr: 'أوعية ضغط' },
  { id: 'xray', labelEn: 'X-Ray', labelAr: 'أشعة سينية' }
];

export const GE_INDUSTRY_PRESETS: GeIndustryPresetMeta[] = [
  {
    id: 'pipe_2in_ir',
    testId: 'preset-pipe-2in',
    category: 'pipe',
    complexity: 'basic',
    labelEn: '2" Pipe Elliptical (Ir-192 DWDI)',
    labelAr: 'أنبوب 2 بوصة بيضاوي (Ir-192 DWDI)',
    sourceLabel: 'Ir-192',
    searchKeywords: '2 pipe elliptical ir192 ir-192 iridium dwdi basic'
  },
  {
    id: 'pipe_6in_ir',
    testId: 'preset-pipe-6in',
    category: 'pipe',
    complexity: 'advanced',
    labelEn: '6" Pipe Contact (Ir-192 DWSI)',
    labelAr: 'أنبوب 6 بوصة ملامس (Ir-192 DWSI)',
    sourceLabel: 'Ir-192',
    searchKeywords: '6 pipe contact ir192 ir-192 iridium dwsi advanced'
  },
  {
    id: 'plate_se75',
    testId: 'preset-plate-se75',
    category: 'plate',
    complexity: 'basic',
    labelEn: '10mm Plate (Se-75 SWSI)',
    labelAr: 'لوح 10 مم (Se-75 SWSI)',
    sourceLabel: 'Se-75',
    searchKeywords: '10mm plate se75 se-75 selenium swsi basic'
  },
  {
    id: 'vessel_co60',
    testId: 'preset-vessel-co60',
    category: 'vessel',
    complexity: 'advanced',
    labelEn: '65mm Vessel (Co-60 Heavy)',
    labelAr: 'وعاء ضغط 65 مم (Co-60 ثقيل)',
    sourceLabel: 'Co-60',
    searchKeywords: '65mm vessel heavy co60 co-60 cobalt swsi advanced'
  },
  {
    id: 'tube_xray',
    testId: 'preset-tube-xray',
    category: 'xray',
    complexity: 'basic',
    labelEn: '6mm Tube (X-Ray 180kV)',
    labelAr: 'ماسورة 6 مم (X-Ray 180kV)',
    sourceLabel: 'X-Ray',
    searchKeywords: '6mm tube x-ray xray 180kv directional tube_xray basic'
  }
];

export const GE_PRESET_SEARCH_STORAGE_KEY = 'ge_app_preset_search_query_v1';
export const GE_CUSTOM_PRESETS_STORAGE_KEY = 'ge_app_custom_user_presets_v1';
export const GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY = 'ge_app_custom_preset_categories_v1';
export const GE_BUILTIN_CATEGORY_COLORS_STORAGE_KEY = 'ge_app_builtin_category_colors_v1';

export function readPresetSearchQueryFromStorage(): string {
  try {
    if (typeof localStorage === 'undefined') return '';
    const raw = localStorage.getItem(GE_PRESET_SEARCH_STORAGE_KEY);
    return typeof raw === 'string' ? raw : '';
  } catch {
    return '';
  }
}

export function writePresetSearchQueryToStorage(query: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      if (query) {
        localStorage.setItem(GE_PRESET_SEARCH_STORAGE_KEY, query);
      } else {
        localStorage.removeItem(GE_PRESET_SEARCH_STORAGE_KEY);
      }
    }
  } catch {
    // ignore storage restrictions
  }
}

export type GeDefaultPresetCategory = 'pipe' | 'plate' | 'vessel' | 'xray' | 'other';
export type GeCustomPresetCategory = GeDefaultPresetCategory | (string & {});
export type GeCustomCategoryColor =
  | 'amber'
  | 'sky'
  | 'emerald'
  | 'violet'
  | 'rose'
  | 'cyan'
  | 'indigo'
  | 'orange';

export const GE_CUSTOM_CATEGORY_COLOR_OPTIONS: ReadonlyArray<{
  id: GeCustomCategoryColor;
  dotClass: string;
  badgeClass: string;
  labelEn: string;
  labelAr: string;
}> = [
  {
    id: 'amber',
    dotClass: 'bg-amber-500',
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35',
    labelEn: 'Amber',
    labelAr: 'كهرماني'
  },
  {
    id: 'sky',
    dotClass: 'bg-sky-500',
    badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/35',
    labelEn: 'Sky',
    labelAr: 'أزرق سماوي'
  },
  {
    id: 'emerald',
    dotClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
    labelEn: 'Emerald',
    labelAr: 'زمردي'
  },
  {
    id: 'violet',
    dotClass: 'bg-violet-500',
    badgeClass: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/35',
    labelEn: 'Violet',
    labelAr: 'بنفسجي'
  },
  {
    id: 'rose',
    dotClass: 'bg-rose-500',
    badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35',
    labelEn: 'Rose',
    labelAr: 'وردي'
  },
  {
    id: 'cyan',
    dotClass: 'bg-cyan-500',
    badgeClass: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/35',
    labelEn: 'Cyan',
    labelAr: 'تركوازي'
  },
  {
    id: 'indigo',
    dotClass: 'bg-indigo-500',
    badgeClass: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/35',
    labelEn: 'Indigo',
    labelAr: 'نيلي'
  },
  {
    id: 'orange',
    dotClass: 'bg-orange-500',
    badgeClass: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/35',
    labelEn: 'Orange',
    labelAr: 'برتقالي'
  },
];

export interface GeCustomPresetCategoryMeta {
  id: GeCustomPresetCategory;
  labelEn: string;
  labelAr: string;
  isCustom?: boolean;
  color?: GeCustomCategoryColor;
  customHex?: string;
  complexity?: GePresetComplexity;
  createdAt?: string;
}

export function normalizeCategoryCustomHex(raw?: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (/^#[0-9a-f]{6}$/i.test(trimmed)) return trimmed.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return undefined;
}

export const GE_CUSTOM_PRESET_CATEGORIES: GeCustomPresetCategoryMeta[] = [
  { id: 'pipe', labelEn: 'Pipe', labelAr: 'أنابيب', isCustom: false },
  { id: 'plate', labelEn: 'Plate', labelAr: 'ألواح', isCustom: false, complexity: 'basic' },
  { id: 'vessel', labelEn: 'Vessel', labelAr: 'أوعية ضغط', isCustom: false, complexity: 'advanced' },
  { id: 'xray', labelEn: 'X-Ray Tube', labelAr: 'أشعة سينية', isCustom: false, complexity: 'basic' },
  { id: 'other', labelEn: 'Other / General', labelAr: 'أخرى / عام', isCustom: false },
];

const DEFAULT_CUSTOM_CATEGORY_ID_SET = new Set<string>(
  GE_CUSTOM_PRESET_CATEGORIES.map((c) => c.id)
);

export type GeCategorySortOrder =
  | 'date_asc'
  | 'date_desc'
  | 'name_asc'
  | 'name_desc'
  | 'complexity_asc';
export const GE_CATEGORY_SORT_STORAGE_KEY = 'ge_app_custom_category_sort_v1';

export function readCategorySortOrderFromStorage(): GeCategorySortOrder {
  try {
    if (typeof localStorage === 'undefined') return 'date_asc';
    const raw = localStorage.getItem(GE_CATEGORY_SORT_STORAGE_KEY);
    if (
      raw === 'date_asc' ||
      raw === 'date_desc' ||
      raw === 'name_asc' ||
      raw === 'name_desc' ||
      raw === 'complexity_asc'
    ) {
      return raw;
    }
    return 'date_asc';
  } catch {
    return 'date_asc';
  }
}

export function writeCategorySortOrderToStorage(order: GeCategorySortOrder): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(GE_CATEGORY_SORT_STORAGE_KEY, order);
    }
  } catch {
    // ignore storage restrictions
  }
}

export function getCustomPresetComplexity(preset: GeCustomUserPreset): GePresetComplexity {
  if (
    preset.inputs.sourceType === 'co60' ||
    preset.inputs.technique === 'dwsi_contact' ||
    preset.inputs.materialThicknessMm >= 30
  ) {
    return 'advanced';
  }
  return 'basic';
}

export function getCategoryComplexityRank(
  cat: GeCustomPresetCategoryMeta,
  presets: GeCustomUserPreset[] = []
): number {
  if (cat.complexity === 'basic') return 0;
  if (cat.complexity === 'advanced') return 2;

  if (presets.length > 0) {
    const inCategory = presets.filter((p) => p.category === cat.id);
    if (inCategory.length > 0) {
      let hasBasic = false;
      let hasAdvanced = false;
      for (const preset of inCategory) {
        if (getCustomPresetComplexity(preset) === 'advanced') {
          hasAdvanced = true;
        } else {
          hasBasic = true;
        }
      }
      if (hasBasic && !hasAdvanced) return 0;
      if (hasAdvanced && !hasBasic) return 2;
      return 1;
    }
  }

  if (cat.id === 'plate' || cat.id === 'xray') return 0;
  if (cat.id === 'vessel') return 2;
  return 1;
}

export function sortPresetCategories(
  categories: GeCustomPresetCategoryMeta[],
  sortOrder: GeCategorySortOrder,
  isAr: boolean,
  presets: GeCustomUserPreset[] = []
): GeCustomPresetCategoryMeta[] {
  const indexed = categories.map((cat, idx) => ({ cat, idx }));
  const locale = isAr ? 'ar' : 'en';

  indexed.sort((a, b) => {
    if (sortOrder === 'complexity_asc') {
      const rankDiff =
        getCategoryComplexityRank(a.cat, presets) - getCategoryComplexityRank(b.cat, presets);
      if (rankDiff !== 0) return rankDiff;
      const labelA = (isAr ? a.cat.labelAr : a.cat.labelEn).trim();
      const labelB = (isAr ? b.cat.labelAr : b.cat.labelEn).trim();
      const cmp = labelA.localeCompare(labelB, locale, { sensitivity: 'base', numeric: true });
      if (cmp !== 0) return cmp;
      return a.idx - b.idx;
    }

    if (sortOrder === 'name_asc' || sortOrder === 'name_desc') {
      const labelA = (isAr ? a.cat.labelAr : a.cat.labelEn).trim();
      const labelB = (isAr ? b.cat.labelAr : b.cat.labelEn).trim();
      const cmp = labelA.localeCompare(labelB, locale, { sensitivity: 'base', numeric: true });
      if (cmp !== 0) {
        return sortOrder === 'name_asc' ? cmp : -cmp;
      }
      return a.idx - b.idx;
    }

    const isCustomA = Boolean(a.cat.isCustom);
    const isCustomB = Boolean(b.cat.isCustom);

    if (sortOrder === 'date_desc') {
      if (isCustomA !== isCustomB) {
        return isCustomA ? -1 : 1;
      }
      if (isCustomA && isCustomB) {
        const tsA = a.cat.createdAt ? Date.parse(a.cat.createdAt) : 0;
        const tsB = b.cat.createdAt ? Date.parse(b.cat.createdAt) : 0;
        if (Number.isFinite(tsA) && Number.isFinite(tsB) && tsA !== tsB) {
          return tsB - tsA;
        }
        return b.idx - a.idx;
      }
      return a.idx - b.idx;
    }

    // 'date_asc' (default): built-ins first, then custom oldest-to-newest
    if (isCustomA !== isCustomB) {
      return isCustomA ? 1 : -1;
    }
    if (isCustomA && isCustomB) {
      const tsA = a.cat.createdAt ? Date.parse(a.cat.createdAt) : 0;
      const tsB = b.cat.createdAt ? Date.parse(b.cat.createdAt) : 0;
      if (Number.isFinite(tsA) && Number.isFinite(tsB) && tsA !== tsB) {
        return tsA - tsB;
      }
      return a.idx - b.idx;
    }
    return a.idx - b.idx;
  });

  return indexed.map((entry) => entry.cat);
}

export function sortCustomUserPresets(
  presets: GeCustomUserPreset[],
  sortOrder: GeCategorySortOrder,
  isAr: boolean
): GeCustomUserPreset[] {
  const indexed = presets.map((preset, idx) => ({ preset, idx }));
  const locale = isAr ? 'ar' : 'en';

  indexed.sort((a, b) => {
    if (sortOrder === 'complexity_asc') {
      const rankA = getCustomPresetComplexity(a.preset) === 'advanced' ? 1 : 0;
      const rankB = getCustomPresetComplexity(b.preset) === 'advanced' ? 1 : 0;
      if (rankA !== rankB) return rankA - rankB;
      const nameCmp = a.preset.name.localeCompare(b.preset.name, locale, {
        sensitivity: 'base',
        numeric: true,
      });
      if (nameCmp !== 0) return nameCmp;
      return a.idx - b.idx;
    }

    if (sortOrder === 'name_asc' || sortOrder === 'name_desc') {
      const cmp = a.preset.name.localeCompare(b.preset.name, locale, {
        sensitivity: 'base',
        numeric: true,
      });
      if (cmp !== 0) {
        return sortOrder === 'name_asc' ? cmp : -cmp;
      }
      return a.idx - b.idx;
    }

    const tsA = a.preset.createdAt ? Date.parse(a.preset.createdAt) : 0;
    const tsB = b.preset.createdAt ? Date.parse(b.preset.createdAt) : 0;
    if (sortOrder === 'date_desc') {
      if (Number.isFinite(tsA) && Number.isFinite(tsB) && tsA !== tsB) {
        return tsB - tsA;
      }
      return a.idx - b.idx;
    }

    // 'date_asc': oldest first
    if (Number.isFinite(tsA) && Number.isFinite(tsB) && tsA !== tsB) {
      return tsA - tsB;
    }
    return b.idx - a.idx;
  });

  return indexed.map((entry) => entry.preset);
}

const isGeCustomCategoryColor = (value: unknown): value is GeCustomCategoryColor =>
  value === 'amber' ||
  value === 'sky' ||
  value === 'emerald' ||
  value === 'violet' ||
  value === 'rose' ||
  value === 'cyan' ||
  value === 'indigo' ||
  value === 'orange';

export type GeBuiltinCategoryColorMap = Record<
  string,
  { color?: GeCustomCategoryColor; customHex?: string }
>;

export function readBuiltinCategoryColorsFromStorage(): GeBuiltinCategoryColorMap {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(GE_BUILTIN_CATEGORY_COLORS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: GeBuiltinCategoryColorMap = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (!DEFAULT_CUSTOM_CATEGORY_ID_SET.has(key) || !val || typeof val !== 'object') continue;
      const entry = val as { color?: unknown; customHex?: unknown };
      const hex = normalizeCategoryCustomHex(entry.customHex);
      const col = isGeCustomCategoryColor(entry.color) ? entry.color : undefined;
      if (hex || col) {
        result[key] = { ...(col ? { color: col } : {}), ...(hex ? { customHex: hex } : {}) };
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function writeBuiltinCategoryColorsToStorage(map: GeBuiltinCategoryColorMap): void {
  try {
    if (typeof localStorage !== 'undefined') {
      const cleaned: GeBuiltinCategoryColorMap = {};
      for (const [key, val] of Object.entries(map)) {
        if (!DEFAULT_CUSTOM_CATEGORY_ID_SET.has(key) || !val) continue;
        const hex = normalizeCategoryCustomHex(val.customHex);
        const col = isGeCustomCategoryColor(val.color) ? val.color : undefined;
        if (hex || col) {
          cleaned[key] = { ...(col ? { color: col } : {}), ...(hex ? { customHex: hex } : {}) };
        }
      }
      if (Object.keys(cleaned).length === 0) {
        localStorage.removeItem(GE_BUILTIN_CATEGORY_COLORS_STORAGE_KEY);
      } else {
        localStorage.setItem(GE_BUILTIN_CATEGORY_COLORS_STORAGE_KEY, JSON.stringify(cleaned));
      }
    }
  } catch {
    // ignore storage restrictions
  }
}

export function readCustomPresetCategoriesFromStorage(): GeCustomPresetCategoryMeta[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const result: GeCustomPresetCategoryMeta[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const candidate = item as Partial<GeCustomPresetCategoryMeta>;
      if (typeof candidate.id !== 'string' || !candidate.id.trim()) continue;
      const id = candidate.id.trim();
      if (DEFAULT_CUSTOM_CATEGORY_ID_SET.has(id) || seen.has(id)) continue;
      const labelEn = typeof candidate.labelEn === 'string' ? candidate.labelEn.trim() : '';
      const labelAr = typeof candidate.labelAr === 'string' ? candidate.labelAr.trim() : labelEn;
      if (!labelEn && !labelAr) continue;
      seen.add(id);
      const customHex = normalizeCategoryCustomHex(candidate.customHex);
      result.push({
        id,
        labelEn: labelEn || labelAr,
        labelAr: labelAr || labelEn,
        isCustom: true,
        color: isGeCustomCategoryColor(candidate.color) ? candidate.color : 'sky',
        ...(customHex ? { customHex } : {}),
        createdAt: typeof candidate.createdAt === 'string' ? candidate.createdAt : undefined,
      });
      if (result.length >= 20) break;
    }
    return result;
  } catch {
    return [];
  }
}

export function writeCustomPresetCategoriesToStorage(
  categories: GeCustomPresetCategoryMeta[]
): void {
  try {
    if (typeof localStorage !== 'undefined') {
      const sanitized = categories
        .filter((c) => c.isCustom && !DEFAULT_CUSTOM_CATEGORY_ID_SET.has(c.id))
        .slice(0, 20)
        .map((c) => {
          const customHex = normalizeCategoryCustomHex(c.customHex);
          return {
            ...c,
            ...(customHex ? { customHex } : { customHex: undefined }),
          };
        });
      localStorage.setItem(GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY, JSON.stringify(sanitized));
    }
  } catch {
    // ignore storage quota/privacy restrictions
  }
}

export const isGeCustomPresetCategory = (
  value: unknown,
  extraCategories: GeCustomPresetCategoryMeta[] = []
): value is GeCustomPresetCategory => {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (DEFAULT_CUSTOM_CATEGORY_ID_SET.has(trimmed)) return true;
  if (extraCategories.some((c) => c.id === trimmed)) return true;
  return /^cat-[a-z0-9_-]{1,64}$/i.test(trimmed);
};

export const normalizeCustomPresetCategory = (
  value: unknown,
  _inputs?: Partial<GeCustomPresetInputs>,
  extraCategories: GeCustomPresetCategoryMeta[] = []
): GeCustomPresetCategory => {
  if (isGeCustomPresetCategory(value, extraCategories)) return value;
  return 'other';
};

export interface GeCustomPresetInputs {
  sourceType: GeSourceType;
  materialId: GeMaterialId;
  filmId: GeFilmId;
  technique: GeTechniqueGeometry;
  filmLoadingMode: GeFilmLoadingMode;
  secondaryFilmId: GeFilmId;
  hasInterleafScreen: boolean;
  wideLatitudeGov: GeWideLatitudeGoverning;
  compositeTimeCorrectionFactor: number;
  materialThicknessMm: number;
  weldReinforcementMm: number;
  sfdCm: number;
  pipeOuterDiameterMm: number;
  initialActivityCi: number;
  initialCalibrationDate: string;
  measurementDate: string;
  tubeKv: number;
  tubeMa: number;
  targetOpticalDensity: number;
  hasLeadScreens: boolean;
  hasCollimator: boolean;
}

export interface GeCustomUserPreset {
  id: string;
  name: string;
  category: GeCustomPresetCategory;
  createdAt: string;
  updatedAt: string;
  inputs: GeCustomPresetInputs;
}

export function readCustomUserPresetsFromStorage(): GeCustomUserPreset[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const savedCategories = readCustomPresetCategoriesFromStorage();
    return parsed
      .filter((item): item is Omit<GeCustomUserPreset, 'category'> & { category?: unknown } => {
        if (!item || typeof item !== 'object') return false;
        const candidate = item as Partial<GeCustomUserPreset>;
        if (typeof candidate.id !== 'string' || typeof candidate.name !== 'string' || !candidate.name.trim()) {
          return false;
        }
        const inp = candidate.inputs as Partial<GeCustomPresetInputs> | undefined;
        if (!inp || typeof inp !== 'object') return false;
        return (
          typeof inp.sourceType === 'string' &&
          inp.sourceType in GE_ISOTOPES &&
          typeof inp.materialId === 'string' &&
          inp.materialId in GE_MATERIALS &&
          typeof inp.filmId === 'string' &&
          inp.filmId in GE_STRUCTURIX_FILMS &&
          typeof inp.technique === 'string' &&
          inp.technique in GE_TECHNIQUES &&
          Number.isFinite(inp.materialThicknessMm) &&
          Number.isFinite(inp.sfdCm)
        );
      })
      .map((item) => ({
        ...item,
        category: normalizeCustomPresetCategory(item.category, item.inputs, savedCategories),
      }))
      .slice(0, 25);
  } catch {
    return [];
  }
}

export function writeCustomUserPresetsToStorage(presets: GeCustomUserPreset[]): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(GE_CUSTOM_PRESETS_STORAGE_KEY, JSON.stringify(presets.slice(0, 25)));
    }
  } catch {
    // ignore storage quota/privacy restrictions
  }
}

const GE_AUTO_PRESET_ISOTOPE_LABELS: Record<GeSourceType, string> = {
  ir192: 'Ir-192',
  se75: 'Se-75',
  co60: 'Co-60',
  yb169: 'Yb-169',
  xray_dir: 'X-Ray',
  xray_pano: 'X-Pano',
};

export function buildAutoCustomPresetName(
  sourceType: GeSourceType,
  thicknessMm: number,
  unitSystem: GeUnitSystem = 'metric'
): string {
  const isoLabel = GE_AUTO_PRESET_ISOTOPE_LABELS[sourceType] ?? String(sourceType).toUpperCase();
  const safeMm = Number.isFinite(thicknessMm) ? Math.max(0.5, thicknessMm) : 12;
  if (unitSystem === 'imperial') {
    const inches = (safeMm / 25.4).toFixed(2).replace(/\.?0+$/, '');
    return `${isoLabel} · ${inches}in`;
  }
  const mmFormatted = Number.isInteger(safeMm)
    ? String(safeMm)
    : safeMm.toFixed(1).replace(/\.0$/, '');
  return `${isoLabel} · ${mmFormatted}mm`;
}

export interface GeCustomPresetsJsonExport {
  schemaVersion: string;
  exportFormat: string;
  exportedAt: string;
  storageKey: string;
  presetCount: number;
  customCategories?: GeCustomPresetCategoryMeta[];
  presets: GeCustomUserPreset[];
}

export const buildCustomPresetsJson = (
  presets: GeCustomUserPreset[],
  exportedAt?: string,
  customCategories: GeCustomPresetCategoryMeta[] = []
): string => {
  const effectiveCustomCategories =
    customCategories.length > 0 ? customCategories : readCustomPresetCategoriesFromStorage();
  const doc: GeCustomPresetsJsonExport = {
    schemaVersion: '1.0',
    exportFormat: 'insco-ge-custom-presets-json',
    exportedAt: exportedAt ?? new Date().toISOString(),
    storageKey: GE_CUSTOM_PRESETS_STORAGE_KEY,
    presetCount: presets.length,
    ...(effectiveCustomCategories.length > 0
      ? { customCategories: effectiveCustomCategories }
      : {}),
    presets: presets.map((p) => ({
      ...p,
      category: normalizeCustomPresetCategory(p.category, p.inputs, effectiveCustomCategories),
    })),
  };
  return JSON.stringify(doc, null, 2);
};

export const GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY = 'ge_app_pb_photoelectron_paths_visible';
export const GE_PB_GHOST_TRAIL_VISIBLE_STORAGE_KEY = 'ge_app_pb_ghost_trail_visible';
export type GePbGhostTrailLength = 'short' | 'medium' | 'long';
export const GE_PB_GHOST_TRAIL_LENGTH_STORAGE_KEY = 'ge_app_pb_ghost_trail_length';

export interface GePbGhostTrailTierSpec {
  reachFactor: number;
  lagDelay: number;
  enterDuration: number;
  exitDuration: number;
  flowDurationSec: number;
  wakeDurationSec: number;
  dashArray: string;
  peakOpacity: number;
  settledOpacity: number;
  strokeWidthMultiplier: number;
}

export interface GePbGhostTrailAnimationConfig {
  length: GePbGhostTrailLength;
  labelEn: string;
  labelAr: string;
  primary: GePbGhostTrailTierSpec;
  residual: GePbGhostTrailTierSpec;
}

export const GE_PB_GHOST_TRAIL_CONFIGS: Record<GePbGhostTrailLength, GePbGhostTrailAnimationConfig> = {
  short: {
    length: 'short',
    labelEn: 'Short',
    labelAr: 'قصير',
    primary: {
      reachFactor: 0.7,
      lagDelay: 0.025,
      enterDuration: 0.19,
      exitDuration: 0.12,
      flowDurationSec: 0.9,
      wakeDurationSec: 1.25,
      dashArray: '1.9 1.6',
      peakOpacity: 0.52,
      settledOpacity: 0.24,
      strokeWidthMultiplier: 0.9,
    },
    residual: {
      reachFactor: 0.54,
      lagDelay: 0.045,
      enterDuration: 0.22,
      exitDuration: 0.14,
      flowDurationSec: 1.1,
      wakeDurationSec: 1.5,
      dashArray: '2.1 2.0',
      peakOpacity: 0.26,
      settledOpacity: 0.1,
      strokeWidthMultiplier: 0.88,
    },
  },
  medium: {
    length: 'medium',
    labelEn: 'Medium',
    labelAr: 'متوسط',
    primary: {
      reachFactor: 1.0,
      lagDelay: 0.04,
      enterDuration: 0.27,
      exitDuration: 0.165,
      flowDurationSec: 1.25,
      wakeDurationSec: 1.8,
      dashArray: '2.8 1.5',
      peakOpacity: 0.62,
      settledOpacity: 0.34,
      strokeWidthMultiplier: 1.0,
    },
    residual: {
      reachFactor: 1.0,
      lagDelay: 0.08,
      enterDuration: 0.32,
      exitDuration: 0.2,
      flowDurationSec: 1.55,
      wakeDurationSec: 2.2,
      dashArray: '3.2 1.8',
      peakOpacity: 0.36,
      settledOpacity: 0.16,
      strokeWidthMultiplier: 1.0,
    },
  },
  long: {
    length: 'long',
    labelEn: 'Long',
    labelAr: 'طويل',
    primary: {
      reachFactor: 1.38,
      lagDelay: 0.065,
      enterDuration: 0.38,
      exitDuration: 0.23,
      flowDurationSec: 1.65,
      wakeDurationSec: 2.55,
      dashArray: '4.2 1.3',
      peakOpacity: 0.72,
      settledOpacity: 0.44,
      strokeWidthMultiplier: 1.1,
    },
    residual: {
      reachFactor: 1.65,
      lagDelay: 0.12,
      enterDuration: 0.46,
      exitDuration: 0.28,
      flowDurationSec: 2.05,
      wakeDurationSec: 3.1,
      dashArray: '5.2 1.5',
      peakOpacity: 0.44,
      settledOpacity: 0.22,
      strokeWidthMultiplier: 1.12,
    },
  },
};

export const getPbGhostTrailAnimationConfig = (
  length: GePbGhostTrailLength = 'medium'
): GePbGhostTrailAnimationConfig =>
  GE_PB_GHOST_TRAIL_CONFIGS[length] ?? GE_PB_GHOST_TRAIL_CONFIGS.medium;

export const computePbGhostTrailEndpoint = (
  originX: number,
  originY: number,
  targetX: number,
  targetY: number,
  reachFactor: number
): { x2: number; y2: number } => ({
  x2: Number((originX + (targetX - originX) * reachFactor).toFixed(2)),
  y2: Number((originY + (targetY - originY) * reachFactor).toFixed(2)),
});

interface PbGhostTrailLinesProps {
  origin: 'front_pb' | 'back_pb' | 'interleaf_pb';
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  enterDelay: number;
  gradientId: string;
  baseResidualWidth: number;
  basePrimaryWidth: number;
  originAnchorX: 0 | 1;
  opacityScale?: number;
  config: GePbGhostTrailAnimationConfig;
}

const PbGhostTrailLines: React.FC<PbGhostTrailLinesProps> = ({
  origin,
  originX,
  originY,
  targetX,
  targetY,
  enterDelay,
  gradientId,
  baseResidualWidth,
  basePrimaryWidth,
  originAnchorX,
  opacityScale = 1,
  config,
}) => {
  const residualEnd = computePbGhostTrailEndpoint(originX, originY, targetX, targetY, config.residual.reachFactor);
  const primaryEnd = computePbGhostTrailEndpoint(originX, originY, targetX, targetY, config.primary.reachFactor);
  const residualPeak = Number((config.residual.peakOpacity * opacityScale).toFixed(3));
  const residualSettled = Number((config.residual.settledOpacity * opacityScale).toFixed(3));
  const primaryPeak = Number((config.primary.peakOpacity * opacityScale).toFixed(3));
  const primarySettled = Number((config.primary.settledOpacity * opacityScale).toFixed(3));

  return (
    <>
      <motion.line
        data-ghost-trail={origin}
        data-trail-tier="residual"
        data-trail-length={config.length}
        data-trail-reach={config.residual.reachFactor}
        data-flow-duration={`${config.residual.flowDurationSec}s`}
        data-wake-duration={`${config.residual.wakeDurationSec}s`}
        data-trail-blur="2.1px"
        data-stagger-delay={(enterDelay + config.residual.lagDelay).toFixed(3)}
        x1={originX}
        y1={originY}
        stroke={`url(#${gradientId})`}
        strokeWidth={Number((baseResidualWidth * config.residual.strokeWidthMultiplier).toFixed(2))}
        strokeLinecap="round"
        strokeDasharray={config.residual.dashArray}
        className={`rt-pb-electron-ghost-trail-residual rt-pb-ghost-len-${config.length}`}
        style={{ originX: originAnchorX, originY: 0.5 }}
        initial={{ x2: originX, y2: originY, scale: 0.08, opacity: 0 }}
        animate={{
          x2: residualEnd.x2,
          y2: residualEnd.y2,
          scale: [0.08, 1.12, 1],
          opacity: [0, residualPeak, residualSettled],
          transition: {
            x2: { duration: config.residual.enterDuration, delay: enterDelay + config.residual.lagDelay, ease: [0.16, 1, 0.3, 1] },
            y2: { duration: config.residual.enterDuration, delay: enterDelay + config.residual.lagDelay, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: config.residual.enterDuration + 0.04, delay: enterDelay + config.residual.lagDelay, ease: [0.16, 1, 0.3, 1], times: [0, 0.62, 1] },
            opacity: { duration: config.residual.enterDuration + 0.04, delay: enterDelay + config.residual.lagDelay, ease: 'easeOut', times: [0, 0.45, 1] },
          },
        }}
        exit={{
          x2: originX,
          y2: originY,
          scale: 0.05,
          opacity: 0,
          transition: { duration: config.residual.exitDuration, ease: 'easeIn' },
        }}
      />
      <motion.line
        data-ghost-trail={origin}
        data-trail-tier="primary"
        data-trail-length={config.length}
        data-trail-reach={config.primary.reachFactor}
        data-flow-duration={`${config.primary.flowDurationSec}s`}
        data-wake-duration={`${config.primary.wakeDurationSec}s`}
        data-trail-blur="1.1px"
        data-stagger-delay={(enterDelay + config.primary.lagDelay).toFixed(3)}
        x1={originX}
        y1={originY}
        stroke={`url(#${gradientId})`}
        strokeWidth={Number((basePrimaryWidth * config.primary.strokeWidthMultiplier).toFixed(2))}
        strokeLinecap="round"
        strokeDasharray={config.primary.dashArray}
        className={`rt-pb-electron-ghost-trail-primary rt-pb-ghost-len-${config.length}`}
        style={{ originX: originAnchorX, originY: 0.5 }}
        initial={{ x2: originX, y2: originY, scale: 0.08, opacity: 0 }}
        animate={{
          x2: primaryEnd.x2,
          y2: primaryEnd.y2,
          scale: [0.08, 1.13, 1],
          opacity: [0, primaryPeak, primarySettled],
          transition: {
            x2: { duration: config.primary.enterDuration, delay: enterDelay + config.primary.lagDelay, ease: [0.16, 1, 0.3, 1] },
            y2: { duration: config.primary.enterDuration, delay: enterDelay + config.primary.lagDelay, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: config.primary.enterDuration + 0.05, delay: enterDelay + config.primary.lagDelay, ease: [0.16, 1, 0.3, 1], times: [0, 0.62, 1] },
            opacity: { duration: config.primary.enterDuration + 0.04, delay: enterDelay + config.primary.lagDelay, ease: 'easeOut', times: [0, 0.45, 1] },
          },
        }}
        exit={{
          x2: originX,
          y2: originY,
          scale: 0.05,
          opacity: 0,
          transition: { duration: config.primary.exitDuration, ease: 'easeIn' },
        }}
      />
    </>
  );
};

const readInitialPbPhotoelectronPathsState = (): boolean => {
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY);
      if (stored === 'true') return true;
      if (stored === 'false') return false;
    }
  } catch {
    // ignore storage access issues
  }
  return true;
};

const readInitialPbGhostTrailLength = (): GePbGhostTrailLength => {
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(GE_PB_GHOST_TRAIL_LENGTH_STORAGE_KEY);
      if (stored === 'short' || stored === 'medium' || stored === 'long') {
        return stored;
      }
    }
  } catch {
    // ignore storage access issues
  }
  return 'medium';
};

const readInitialPbGhostTrailVisible = (): boolean => {
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(GE_PB_GHOST_TRAIL_VISIBLE_STORAGE_KEY);
      if (stored === 'true') return true;
      if (stored === 'false') return false;
    }
  } catch {
    // ignore storage access issues
  }
  return true;
};

export interface GeConversionLogEntry {
  id: string;
  timestamp: string;
  fromUnit: GeUnitSystem;
  toUnit: GeUnitSystem;
  thicknessMm: number;
  thicknessInches: number;
  sfdCm: number;
  sfdInches: number;
  sfdFeet: number;
  sourceType: GeSourceType;
  sourceLabel: string;
  calculatedTotalSeconds: number;
  formattedDuration: string;
}

const escapeCsvField = (value: string | number): string => {
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

export const buildConversionLogCsv = (entries: GeConversionLogEntry[]): string => {
  const headers = [
    'Timestamp',
    'From Unit',
    'To Unit',
    'Thickness (mm)',
    'Thickness (in)',
    'SFD (cm)',
    'SFD (in)',
    'SFD (ft)',
    'Source Type',
    'Source Label',
    'Exposure Time (s)',
    'Formatted Duration'
  ];

  const rows = entries.map((entry) => [
    entry.timestamp,
    entry.fromUnit,
    entry.toUnit,
    entry.thicknessMm,
    entry.thicknessInches,
    entry.sfdCm,
    entry.sfdInches,
    entry.sfdFeet,
    entry.sourceType,
    entry.sourceLabel,
    entry.calculatedTotalSeconds,
    entry.formattedDuration
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvField).join(','))
    .join('\n');
};

export interface GeExposureCsvSnapshot {
  timestamp: string;
  sourceType: GeSourceType;
  source: string;
  materialId: GeMaterialId;
  material: string;
  thicknessMm: number;
  thicknessInches: number;
  sfdCm: number;
  sfdInches: number;
  calculatedTotalSeconds: number;
  calculatedDuration: string;
  filmCode: string;
  technique: GeTechniqueGeometry;
  effectiveSteelThicknessMm: number;
  targetOpticalDensity: number;
  geometricUnsharpnessMm: number;
}

export const buildExposureLogCsv = (entries: GeExposureCsvSnapshot[]): string => {
  const headers = [
    'Timestamp',
    'Source',
    'Source Type',
    'Material',
    'Material ID',
    'Thickness (mm)',
    'Thickness (in)',
    'SFD (cm)',
    'SFD (in)',
    'Calculated Duration (s)',
    'Calculated Duration',
    'Film',
    'Technique',
    'Effective Thickness (mm)',
    'Target OD',
    'Geometric Unsharpness Ug (mm)'
  ];

  const rows = entries.map((entry) => [
    entry.timestamp,
    entry.source,
    entry.sourceType,
    entry.material,
    entry.materialId,
    entry.thicknessMm,
    entry.thicknessInches,
    entry.sfdCm,
    entry.sfdInches,
    entry.calculatedTotalSeconds,
    entry.calculatedDuration,
    entry.filmCode,
    entry.technique,
    entry.effectiveSteelThicknessMm,
    entry.targetOpticalDensity,
    entry.geometricUnsharpnessMm
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvField).join(','))
    .join('\n');
};

export interface GeConversionLogJsonPayload {
  entries: GeConversionLogEntry[];
  activeUnitSystem: GeUnitSystem;
  source: {
    sourceType: GeSourceType;
    name: string;
    category: 'gamma' | 'xray';
    chemicalSymbol: string;
    focalSpotMm: number;
    initialActivityCi?: number;
    initialCalibrationDate?: string;
    measurementDate?: string;
    decayDaysElapsed?: number;
    currentLiveActivityCi?: number;
    tubeKv?: number;
    tubeMa?: number;
  };
  material: {
    materialId: GeMaterialId;
    name: string;
    densityGcm3: number;
    nominalThicknessMm: number;
    weldReinforcementMm: number;
    effectiveSteelThicknessMm: number;
    halfValueLayersCount: number;
  };
  technique: {
    techniqueId: GeTechniqueGeometry;
    name: string;
    wallsPenetrated: 1 | 2;
    sfdCm: number;
    pipeOuterDiameterMm?: number;
    hasLeadScreens: boolean;
    hasCollimator: boolean;
  };
  filmLoading: {
    mode: GeFilmLoadingMode;
    primaryFilmId: GeFilmId;
    primaryFilmCode: string;
    secondaryFilmId?: GeFilmId;
    secondaryFilmCode?: string;
    hasInterleafLeadScreen: boolean;
    wideLatitudeGoverning: GeWideLatitudeGoverning;
    targetOpticalDensity: number;
    isMultiFilm: boolean;
    film1PredictedDensity: number;
    film2PredictedDensity?: number;
    compositeSuperimposedDensity?: number;
    multiFilmTimeFactor: number;
    speedRatioDescription?: string;
  };
  exposureAndCompliance: {
    calculatedExposureSeconds: number;
    formattedExposureDuration: string;
    exposureInCurieMinutes: number;
    calculatedUgMm: number;
    maxAllowedUgMm: number;
    passesAsmeUg: boolean;
    essentialWireIdentity: string;
    essentialWireDiameterMm: number;
    iqiSetDesignation: string;
    controlledAreaPerimeter2mR_Meters: number;
    publicBarricadePerimeter075mR_Meters: number;
  };
  exportedAt?: string;
}

export interface GeConversionLogJsonExport {
  schemaVersion: string;
  exportFormat: string;
  exportedAt: string;
  standard: string;
  activeUnitSystem: GeUnitSystem;
  radiographicContext: {
    source: GeConversionLogJsonPayload['source'];
    material: GeConversionLogJsonPayload['material'];
    technique: GeConversionLogJsonPayload['technique'];
    filmLoading: GeConversionLogJsonPayload['filmLoading'];
    exposureAndCompliance: GeConversionLogJsonPayload['exposureAndCompliance'];
  };
  entryCount: number;
  entries: GeConversionLogEntry[];
}

export const buildConversionLogJson = (payload: GeConversionLogJsonPayload): string => {
  const doc: GeConversionLogJsonExport = {
    schemaVersion: '1.0',
    exportFormat: 'insco-ge-conversion-log-json',
    exportedAt: payload.exportedAt ?? new Date().toISOString(),
    standard: 'ASME Section V Article 2',
    activeUnitSystem: payload.activeUnitSystem,
    radiographicContext: {
      source: payload.source,
      material: payload.material,
      technique: payload.technique,
      filmLoading: payload.filmLoading,
      exposureAndCompliance: payload.exposureAndCompliance,
    },
    entryCount: payload.entries.length,
    entries: payload.entries,
  };
  return JSON.stringify(doc, null, 2);
};

export interface GeStandaloneConversionLogJsonExport {
  schemaVersion: string;
  exportFormat: string;
  exportedAt: string;
  entryCount: number;
  entries: GeConversionLogEntry[];
}

export const buildStandaloneConversionLogJson = (
  entries: GeConversionLogEntry[],
  exportedAt?: string
): string => {
  const doc: GeStandaloneConversionLogJsonExport = {
    schemaVersion: '1.0',
    exportFormat: 'insco-ge-conversion-log-entries-json',
    exportedAt: exportedAt ?? new Date().toISOString(),
    entryCount: entries.length,
    entries,
  };
  return JSON.stringify(doc, null, 2);
};

export interface BeamDecayPoint {
  normX: number;
  physicalDepthMm: number;
  effectiveSteelDepthMm: number;
  intensityPct: number;
  hvlAtDepth: number;
  inCavity: boolean;
}

export interface BeamDecayWallSegment {
  id: 'wall_1' | 'cavity' | 'wall_2' | 'weld_cap';
  labelEn: string;
  labelAr: string;
  startNorm: number;
  endNorm: number;
  physicalThicknessMm: number;
  effectiveSteelThicknessMm: number;
  entryIntensityPct: number;
  exitIntensityPct: number;
}

export interface BeamDecayHvlMarker {
  hvlIndex: number;
  normX: number;
  intensityPct: number;
  steelDepthMm: number;
}

export interface BeamDecayProfile {
  sourceType: GeSourceType;
  materialId: GeMaterialId;
  technique: GeTechniqueGeometry;
  wallsPenetrated: 1 | 2;
  rFactor: number;
  effectiveHvlMm: number;
  materialPhysicalHvlMm: number;
  muSteelPerMm: number;
  muMaterialPerMm: number;
  wallThicknessMm: number;
  weldReinforcementMm: number;
  totalPhysicalThicknessMm: number;
  effectiveSteelThicknessMm: number;
  totalHvlCount: number;
  exitIntensityPct: number;
  attenuationFactor: number;
  wallSegments: BeamDecayWallSegment[];
  hvlMarkers: BeamDecayHvlMarker[];
  points: BeamDecayPoint[];
}

export interface ComputeBeamDecayProfileInput {
  sourceType: GeSourceType;
  materialId: GeMaterialId;
  technique: GeTechniqueGeometry;
  materialThicknessMm: number;
  weldReinforcementMm: number;
  samples?: number;
}

export const computeBeamDecayProfile = ({
  sourceType,
  materialId,
  technique,
  materialThicknessMm,
  weldReinforcementMm,
  samples = 72
}: ComputeBeamDecayProfileInput): BeamDecayProfile => {
  const isotope = GE_ISOTOPES[sourceType];
  const material = GE_MATERIALS[materialId];
  const techSpec = GE_TECHNIQUES[technique];

  const safeThickness = Math.max(0.5, materialThicknessMm);
  const safeWeld = Math.max(0, weldReinforcementMm);

  const rFactor =
    sourceType === 'ir192'
      ? material.rFactorIr192
      : sourceType === 'se75'
        ? material.rFactorSe75
        : sourceType === 'co60'
          ? material.rFactorCo60
          : material.rFactorXray;

  const effectiveHvlMm = isotope.steelHvlMm;
  const materialPhysicalHvlMm = Number((effectiveHvlMm / Math.max(0.05, rFactor)).toFixed(2));
  const muSteelPerMm = Number((Math.LN2 / effectiveHvlMm).toFixed(4));
  const muMaterialPerMm = Number((Math.LN2 / Math.max(0.1, materialPhysicalHvlMm)).toFixed(4));

  const wallsPenetrated = techSpec.wallsPenetrated;
  const wallEqSteel = safeThickness * rFactor;
  const totalPhysicalThicknessMm = Number((safeThickness * wallsPenetrated + safeWeld).toFixed(2));
  const effectiveSteelThicknessMm = Number((wallEqSteel * wallsPenetrated + safeWeld).toFixed(2));
  const totalHvlCount = Number((effectiveSteelThicknessMm / effectiveHvlMm).toFixed(2));
  const exitIntensityPct = Number((100 * Math.pow(0.5, effectiveSteelThicknessMm / effectiveHvlMm)).toFixed(2));
  const attenuationFactor = Number(Math.pow(2, totalHvlCount).toFixed(1));

  const rawSegments: Array<{
    id: BeamDecayWallSegment['id'];
    labelEn: string;
    labelAr: string;
    startNorm: number;
    endNorm: number;
    physicalThicknessMm: number;
    effectiveSteelThicknessMm: number;
  }> = [];

  if (wallsPenetrated === 2) {
    const weldFrac = safeWeld > 0 ? Math.min(0.14, Math.max(0.05, (safeWeld / Math.max(1, effectiveSteelThicknessMm)) * 0.74)) : 0;
    const wallSpan = (0.74 - weldFrac) / 2;
    const cavityStart = wallSpan;
    const cavityEnd = cavityStart + 0.26;
    const wall2End = cavityEnd + wallSpan;

    rawSegments.push({
      id: 'wall_1',
      labelEn: 'Near Wall',
      labelAr: 'الجدار القريب',
      startNorm: 0,
      endNorm: cavityStart,
      physicalThicknessMm: safeThickness,
      effectiveSteelThicknessMm: wallEqSteel
    });
    rawSegments.push({
      id: 'cavity',
      labelEn: 'Pipe Bore (Air)',
      labelAr: 'تجويف الماسورة',
      startNorm: cavityStart,
      endNorm: cavityEnd,
      physicalThicknessMm: 0,
      effectiveSteelThicknessMm: 0
    });
    rawSegments.push({
      id: 'wall_2',
      labelEn: 'Far Wall',
      labelAr: 'الجدار البعيد',
      startNorm: cavityEnd,
      endNorm: wall2End,
      physicalThicknessMm: safeThickness,
      effectiveSteelThicknessMm: wallEqSteel
    });
    if (safeWeld > 0) {
      rawSegments.push({
        id: 'weld_cap',
        labelEn: 'Weld Cap',
        labelAr: 'تاج اللحام',
        startNorm: wall2End,
        endNorm: 1,
        physicalThicknessMm: safeWeld,
        effectiveSteelThicknessMm: safeWeld
      });
    }
  } else {
    const wallFrac = safeWeld > 0 ? Math.max(0.72, wallEqSteel / Math.max(0.01, wallEqSteel + safeWeld)) : 1;
    rawSegments.push({
      id: 'wall_1',
      labelEn: 'Specimen Wall',
      labelAr: 'جدار العينة',
      startNorm: 0,
      endNorm: wallFrac,
      physicalThicknessMm: safeThickness,
      effectiveSteelThicknessMm: wallEqSteel
    });
    if (safeWeld > 0) {
      rawSegments.push({
        id: 'weld_cap',
        labelEn: 'Weld Cap',
        labelAr: 'تاج اللحام',
        startNorm: wallFrac,
        endNorm: 1,
        physicalThicknessMm: safeWeld,
        effectiveSteelThicknessMm: safeWeld
      });
    }
  }

  let runningPhys = 0;
  let runningSteel = 0;
  const wallSegments: BeamDecayWallSegment[] = rawSegments.map((seg) => {
    const entryIntensityPct = Number((100 * Math.pow(0.5, runningSteel / effectiveHvlMm)).toFixed(2));
    runningPhys += seg.physicalThicknessMm;
    runningSteel += seg.effectiveSteelThicknessMm;
    const segExitIntensityPct = Number((100 * Math.pow(0.5, runningSteel / effectiveHvlMm)).toFixed(2));
    return {
      ...seg,
      entryIntensityPct,
      exitIntensityPct: segExitIntensityPct
    };
  });

  const evaluateAtNorm = (normX: number): BeamDecayPoint => {
    const clamped = Math.max(0, Math.min(1, normX));
    let cumPhys = 0;
    let cumSteel = 0;
    let inCavity = false;

    for (const seg of wallSegments) {
      if (clamped <= seg.endNorm || seg === wallSegments[wallSegments.length - 1]) {
        const span = Math.max(1e-6, seg.endNorm - seg.startNorm);
        const localT = Math.max(0, Math.min(1, (clamped - seg.startNorm) / span));
        cumPhys += seg.physicalThicknessMm * localT;
        cumSteel += seg.effectiveSteelThicknessMm * localT;
        inCavity = seg.id === 'cavity' && clamped > seg.startNorm && clamped < seg.endNorm;
        break;
      }
      cumPhys += seg.physicalThicknessMm;
      cumSteel += seg.effectiveSteelThicknessMm;
    }

    const hvlAtDepth = cumSteel / effectiveHvlMm;
    const intensityPct = 100 * Math.pow(0.5, hvlAtDepth);
    return {
      normX: Number(clamped.toFixed(4)),
      physicalDepthMm: Number(cumPhys.toFixed(2)),
      effectiveSteelDepthMm: Number(cumSteel.toFixed(2)),
      intensityPct: Number(intensityPct.toFixed(2)),
      hvlAtDepth: Number(hvlAtDepth.toFixed(2)),
      inCavity
    };
  };

  // Sample curve densely plus exact segment boundary vertices for crisp corners across pipe bore
  const normSet = new Set<number>();
  for (let i = 0; i <= samples; i++) {
    normSet.add(Number((i / samples).toFixed(4)));
  }
  wallSegments.forEach((seg) => {
    normSet.add(Number(seg.startNorm.toFixed(4)));
    normSet.add(Number(seg.endNorm.toFixed(4)));
  });

  const sortedNorms = Array.from(normSet).sort((a, b) => a - b);
  const points: BeamDecayPoint[] = sortedNorms.map(evaluateAtNorm);

  // Locate exact HVL crossing coordinates along solid segments
  const hvlMarkers: BeamDecayHvlMarker[] = [];
  const maxMarkerCount = Math.min(8, Math.floor(totalHvlCount));
  for (let h = 1; h <= maxMarkerCount; h++) {
    const targetSteel = h * effectiveHvlMm;
    let steelBefore = 0;
    for (const seg of wallSegments) {
      const steelAfter = steelBefore + seg.effectiveSteelThicknessMm;
      if (seg.effectiveSteelThicknessMm > 0 && targetSteel >= steelBefore - 1e-6 && targetSteel <= steelAfter + 1e-6) {
        const frac = (targetSteel - steelBefore) / seg.effectiveSteelThicknessMm;
        const markerNormX = seg.startNorm + frac * (seg.endNorm - seg.startNorm);
        hvlMarkers.push({
          hvlIndex: h,
          normX: Number(markerNormX.toFixed(4)),
          intensityPct: Number((100 * Math.pow(0.5, h)).toFixed(2)),
          steelDepthMm: Number(targetSteel.toFixed(1))
        });
        break;
      }
      steelBefore = steelAfter;
    }
  }

  return {
    sourceType,
    materialId,
    technique,
    wallsPenetrated,
    rFactor,
    effectiveHvlMm,
    materialPhysicalHvlMm,
    muSteelPerMm,
    muMaterialPerMm,
    wallThicknessMm: safeThickness,
    weldReinforcementMm: safeWeld,
    totalPhysicalThicknessMm,
    effectiveSteelThicknessMm,
    totalHvlCount,
    exitIntensityPct,
    attenuationFactor,
    wallSegments,
    hvlMarkers,
    points
  };
};

export const interpolateBeamDecayAtNorm = (profile: BeamDecayProfile, normX: number): BeamDecayPoint => {
  const clamped = Math.max(0, Math.min(1, normX));
  let cumPhys = 0;
  let cumSteel = 0;
  let inCavity = false;

  for (const seg of profile.wallSegments) {
    if (clamped <= seg.endNorm || seg === profile.wallSegments[profile.wallSegments.length - 1]) {
      const span = Math.max(1e-6, seg.endNorm - seg.startNorm);
      const localT = Math.max(0, Math.min(1, (clamped - seg.startNorm) / span));
      cumPhys += seg.physicalThicknessMm * localT;
      cumSteel += seg.effectiveSteelThicknessMm * localT;
      inCavity = seg.id === 'cavity' && clamped > seg.startNorm && clamped < seg.endNorm;
      break;
    }
    cumPhys += seg.physicalThicknessMm;
    cumSteel += seg.effectiveSteelThicknessMm;
  }

  const hvlAtDepth = cumSteel / profile.effectiveHvlMm;
  const intensityPct = 100 * Math.pow(0.5, hvlAtDepth);
  return {
    normX: Number(clamped.toFixed(4)),
    physicalDepthMm: Number(cumPhys.toFixed(2)),
    effectiveSteelDepthMm: Number(cumSteel.toFixed(2)),
    intensityPct: Number(intensityPct.toFixed(2)),
    hvlAtDepth: Number(hvlAtDepth.toFixed(2)),
    inCavity
  };
};

// Resample any BeamDecayPoint array onto a fixed-size uniform normX grid so SVG `d` paths
// always preserve identical vertex count & command topology for smooth CSS morph transitions.
export const sampleUniformCurvePoints = (
  points: BeamDecayPoint[],
  segments: number = 96
): Array<{ normX: number; intensityPct: number }> => {
  if (points.length === 0) return [];
  const sampled: Array<{ normX: number; intensityPct: number }> = [];
  let cursor = 0;
  for (let i = 0; i <= segments; i++) {
    const targetX = i / segments;
    while (cursor < points.length - 2 && points[cursor + 1].normX < targetX) {
      cursor++;
    }
    const p0 = points[cursor];
    const p1 = points[Math.min(points.length - 1, cursor + 1)];
    const span = p1.normX - p0.normX;
    const t = span > 1e-6 ? Math.max(0, Math.min(1, (targetX - p0.normX) / span)) : 0;
    const intensityPct = p0.intensityPct + (p1.intensityPct - p0.intensityPct) * t;
    sampled.push({ normX: targetX, intensityPct });
  }
  return sampled;
};

interface SvgCurveCoord {
  x: number;
  y: number;
}

const buildSvgCurveD = (pts: SvgCurveCoord[]): string =>
  pts.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');

const buildSvgAreaD = (curveD: string, pts: SvgCurveCoord[], plotBottom: number): string => {
  if (!curveD || pts.length === 0) return '';
  return `${curveD} L ${pts[pts.length - 1].x.toFixed(1)} ${plotBottom} L ${pts[0].x.toFixed(1)} ${plotBottom} Z`;
};

export const GE_CROSS_SECTION_BASE_WIDTH = 780;
export const GE_CROSS_SECTION_BASE_HEIGHT = 282;
export const GE_CROSS_SECTION_MIN_ZOOM = 1;
export const GE_CROSS_SECTION_MAX_ZOOM = 4.5;

export interface GeCrossSectionViewport {
  zoom: number;
  panX: number;
  panY: number;
}

export const GE_DEFAULT_CROSS_SECTION_VIEWPORT: GeCrossSectionViewport = {
  zoom: 1,
  panX: 0,
  panY: 0
};

export const computeZoomedCrossSectionViewport = (
  prev: GeCrossSectionViewport,
  deltaY: number,
  relX = 0.5051,
  relY = 0.4823
): GeCrossSectionViewport => {
  if (deltaY === 0) return prev;
  const clampedRelX = Math.max(0, Math.min(1, relX));
  const clampedRelY = Math.max(0, Math.min(1, relY));
  const factor = deltaY < 0 ? 1.18 : 1 / 1.18;
  let nextZoom = Number(
    Math.max(GE_CROSS_SECTION_MIN_ZOOM, Math.min(GE_CROSS_SECTION_MAX_ZOOM, prev.zoom * factor)).toFixed(2)
  );
  if (deltaY > 0 && nextZoom <= 1.04) {
    nextZoom = 1;
  }
  if (nextZoom <= 1) {
    return { zoom: 1, panX: 0, panY: 0 };
  }

  const prevW = GE_CROSS_SECTION_BASE_WIDTH / prev.zoom;
  const prevH = GE_CROSS_SECTION_BASE_HEIGHT / prev.zoom;
  const focusSvgX = prev.panX + clampedRelX * prevW;
  const focusSvgY = prev.panY + clampedRelY * prevH;

  const nextW = GE_CROSS_SECTION_BASE_WIDTH / nextZoom;
  const nextH = GE_CROSS_SECTION_BASE_HEIGHT / nextZoom;
  const maxPanX = Math.max(0, GE_CROSS_SECTION_BASE_WIDTH - nextW);
  const maxPanY = Math.max(0, GE_CROSS_SECTION_BASE_HEIGHT - nextH);

  const panX = Number(Math.max(0, Math.min(maxPanX, focusSvgX - clampedRelX * nextW)).toFixed(2));
  const panY = Number(Math.max(0, Math.min(maxPanY, focusSvgY - clampedRelY * nextH)).toFixed(2));

  return { zoom: nextZoom, panX, panY };
};

interface AnimatedBeamDecayCurveGroupProps {
  targetPoints: SvgCurveCoord[];
  plotBottom: number;
  entryDotPos: { cx: number; cy: number };
  exitDotPos: { cx: number; cy: number };
  is4dViewActive: boolean;
  is4dPlaying: boolean;
  photonAccentColor: string;
  photonCoreColor: string;
  photonDurationSec: number;
  morphOnEnter?: boolean;
  isColorBlindMode?: boolean;
  attenuationIntensityPct: number;
  exposureUpdateKey: string;
}

// Drives on-demand 300ms interpolated updates to the SVG `d` and dot attributes using Framer Motion `animate()`
// whenever curve parameters (e.g. material, SFD distance, thickness, technique, or 4D day) change,
// morphs smoothly from the flat unattenuated beam line when toggled visible,
// and applies a subtle D3 pulse/opacity transition whenever the exposure calculation updates.
const AnimatedBeamDecayCurveGroup: React.FC<AnimatedBeamDecayCurveGroupProps> = ({
  targetPoints,
  plotBottom,
  entryDotPos,
  exitDotPos,
  is4dViewActive,
  is4dPlaying,
  photonAccentColor,
  photonCoreColor,
  photonDurationSec,
  morphOnEnter = false,
  isColorBlindMode = false,
  attenuationIntensityPct,
  exposureUpdateKey
}) => {
  const durationMs = is4dViewActive && is4dPlaying ? 160 : morphOnEnter ? 380 : 300;
  const baseStrokeWidth = isColorBlindMode ? 3.5 : 3;
  const targetCurveD = useMemo(() => buildSvgCurveD(targetPoints), [targetPoints]);
  const targetAreaD = useMemo(
    () => buildSvgAreaD(targetCurveD, targetPoints, plotBottom),
    [targetCurveD, targetPoints, plotBottom]
  );

  const shouldMorphFromFlat =
    morphOnEnter &&
    !(
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

  const initialEnterPoints = useMemo<SvgCurveCoord[]>(
    () =>
      shouldMorphFromFlat
        ? targetPoints.map((pt) => ({ x: pt.x, y: Number(entryDotPos.cy.toFixed(1)) }))
        : targetPoints,
    // Intentionally evaluated only for initial mount geometry via mountInitialRef
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const initialEnterExitDot = shouldMorphFromFlat
    ? { cx: exitDotPos.cx, cy: entryDotPos.cy }
    : exitDotPos;
  const initialEnterCurveD = shouldMorphFromFlat ? buildSvgCurveD(initialEnterPoints) : targetCurveD;
  const initialEnterAreaD = shouldMorphFromFlat
    ? buildSvgAreaD(initialEnterCurveD, initialEnterPoints, plotBottom)
    : targetAreaD;

  const normalizedIntensity = Math.max(0, Math.min(1, attenuationIntensityPct / 100));
  const targetRestingCurveOpacity = Number((0.76 + 0.24 * Math.sqrt(normalizedIntensity)).toFixed(3));
  const targetRestingAreaOpacity = Number((0.68 + 0.32 * Math.sqrt(normalizedIntensity)).toFixed(3));

  // Freeze initial JSX attribute values at mount so React re-renders never stomp mid-flight interpolated DOM attributes
  const mountInitialRef = useRef({
    curveD: initialEnterCurveD,
    areaD: initialEnterAreaD,
    entryCx: entryDotPos.cx.toFixed(1),
    entryCy: entryDotPos.cy.toFixed(1),
    exitCx: initialEnterExitDot.cx.toFixed(1),
    exitCy: initialEnterExitDot.cy.toFixed(1),
    curveOpacity: targetRestingCurveOpacity,
    areaOpacity: targetRestingAreaOpacity
  });

  const areaRef = useRef<SVGPathElement | null>(null);
  const haloRef = useRef<SVGPathElement | null>(null);
  const curveRef = useRef<SVGPathElement | null>(null);
  const flowRef = useRef<SVGPathElement | null>(null);
  const entryDotRef = useRef<SVGCircleElement | null>(null);
  const exitDotRef = useRef<SVGCircleElement | null>(null);

  const renderedStateRef = useRef<{
    points: SvgCurveCoord[];
    entry: { cx: number; cy: number };
    exit: { cx: number; cy: number };
  }>({
    points: initialEnterPoints,
    entry: entryDotPos,
    exit: initialEnterExitDot
  });

  const targetSignature = `${targetCurveD}|${entryDotPos.cx.toFixed(1)},${entryDotPos.cy.toFixed(1)}|${exitDotPos.cx.toFixed(1)},${exitDotPos.cy.toFixed(1)}|${plotBottom}`;
  const lastTargetSignatureRef = useRef<string>(shouldMorphFromFlat ? '__morph_enter__' : targetSignature);
  const activeAnimationRef = useRef<{ stop: () => void } | null>(null);
  const latestTargetsRef = useRef({
    points: targetPoints,
    entry: entryDotPos,
    exit: exitDotPos,
    plotBottom,
    durationMs
  });
  latestTargetsRef.current = {
    points: targetPoints,
    entry: entryDotPos,
    exit: exitDotPos,
    plotBottom,
    durationMs
  };

  const prevExposureUpdateKeyRef = useRef<string>(exposureUpdateKey);
  const d3PulseCountRef = useRef<number>(0);

  useEffect(() => {
    const curveEl = curveRef.current;
    const areaEl = areaRef.current;
    return () => {
      activeAnimationRef.current?.stop();
      activeAnimationRef.current = null;
      if (curveEl) {
        d3.select(curveEl).interrupt('beer-lambert-pulse');
      }
      if (areaEl) {
        d3.select(areaEl).interrupt('beer-lambert-pulse');
      }
    };
  }, []);

  useEffect(() => {
    if (prevExposureUpdateKeyRef.current === exposureUpdateKey) {
      return;
    }
    prevExposureUpdateKeyRef.current = exposureUpdateKey;
    d3PulseCountRef.current += 1;

    const curveEl = curveRef.current;
    const areaEl = areaRef.current;
    if (!curveEl || !areaEl) {
      return;
    }

    curveEl.setAttribute('data-d3-pulse-count', String(d3PulseCountRef.current));
    curveEl.setAttribute('data-attenuation-opacity', String(targetRestingCurveOpacity));

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    d3.select(curveEl).interrupt('beer-lambert-pulse');
    d3.select(areaEl).interrupt('beer-lambert-pulse');

    if (prefersReducedMotion || (is4dViewActive && is4dPlaying)) {
      d3.select(curveEl).attr('opacity', targetRestingCurveOpacity).attr('stroke-width', baseStrokeWidth);
      d3.select(areaEl).attr('opacity', targetRestingAreaOpacity);
      return;
    }

    const pulseCurveOpacity = Number(Math.max(0.56, targetRestingCurveOpacity - 0.22).toFixed(3));
    const pulseAreaOpacity = Number(Math.min(1, targetRestingAreaOpacity + 0.16).toFixed(3));

    d3.select(curveEl)
      .transition('beer-lambert-pulse')
      .duration(180)
      .ease(d3.easeSinOut)
      .attr('opacity', pulseCurveOpacity)
      .attr('stroke-width', baseStrokeWidth + 0.8)
      .transition()
      .duration(320)
      .ease(d3.easeSinInOut)
      .attr('opacity', targetRestingCurveOpacity)
      .attr('stroke-width', baseStrokeWidth);

    d3.select(areaEl)
      .transition('beer-lambert-pulse')
      .duration(180)
      .ease(d3.easeSinOut)
      .attr('opacity', pulseAreaOpacity)
      .transition()
      .duration(320)
      .ease(d3.easeSinInOut)
      .attr('opacity', targetRestingAreaOpacity);
  }, [exposureUpdateKey, targetRestingCurveOpacity, targetRestingAreaOpacity, is4dViewActive, is4dPlaying, baseStrokeWidth]);

  useLayoutEffect(() => {
    if (targetSignature === lastTargetSignatureRef.current) {
      return;
    }
    lastTargetSignatureRef.current = targetSignature;

    const { points: nextPoints, entry: nextEntry, exit: nextExit, plotBottom: nextPlotBottom, durationMs: nextDurationMs } =
      latestTargetsRef.current;

    const applySnapshot = (
      pts: SvgCurveCoord[],
      entry: { cx: number; cy: number },
      exit: { cx: number; cy: number }
    ) => {
      const nextCurveD = buildSvgCurveD(pts);
      const nextAreaD = buildSvgAreaD(nextCurveD, pts, nextPlotBottom);
      areaRef.current?.setAttribute('d', nextAreaD);
      haloRef.current?.setAttribute('d', nextCurveD);
      curveRef.current?.setAttribute('d', nextCurveD);
      flowRef.current?.setAttribute('d', nextCurveD);
      entryDotRef.current?.setAttribute('cx', entry.cx.toFixed(1));
      entryDotRef.current?.setAttribute('cy', entry.cy.toFixed(1));
      exitDotRef.current?.setAttribute('cx', exit.cx.toFixed(1));
      exitDotRef.current?.setAttribute('cy', exit.cy.toFixed(1));
      renderedStateRef.current = { points: pts, entry, exit };
    };

    activeAnimationRef.current?.stop();
    activeAnimationRef.current = null;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || renderedStateRef.current.points.length !== nextPoints.length) {
      applySnapshot(nextPoints, nextEntry, nextExit);
      return;
    }

    const from = renderedStateRef.current;
    const to = {
      points: nextPoints,
      entry: nextEntry,
      exit: nextExit
    };

    // Keep current rendered geometry on commit frame so the visual curve never jumps before interpolating
    applySnapshot(from.points, from.entry, from.exit);

    const controls = animate(0, 1, {
      duration: nextDurationMs / 1000,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (t) => {
        const interpPoints = to.points.map((pt, idx) => {
          const f = from.points[idx] ?? pt;
          return {
            x: f.x + (pt.x - f.x) * t,
            y: f.y + (pt.y - f.y) * t
          };
        });
        const interpEntry = {
          cx: from.entry.cx + (to.entry.cx - from.entry.cx) * t,
          cy: from.entry.cy + (to.entry.cy - from.entry.cy) * t
        };
        const interpExit = {
          cx: from.exit.cx + (to.exit.cx - from.exit.cx) * t,
          cy: from.exit.cy + (to.exit.cy - from.exit.cy) * t
        };
        applySnapshot(interpPoints, interpEntry, interpExit);
      },
      onComplete: () => {
        applySnapshot(to.points, to.entry, to.exit);
        if (activeAnimationRef.current === controls) {
          activeAnimationRef.current = null;
        }
      }
    });

    activeAnimationRef.current = controls;
  }, [targetSignature]);

  const curveFillValue = isColorBlindMode
    ? is4dViewActive
      ? 'url(#geBeerLambertColorBlind4dHatch)'
      : 'url(#geBeerLambertColorBlindHatch)'
    : 'url(#geDecayAreaGrad)';
  const curveStrokeColor = isColorBlindMode
    ? is4dViewActive
      ? '#f0e442'
      : '#ffffff'
    : is4dViewActive
      ? '#22d3ee'
      : photonAccentColor;
  const flowStrokeColor = isColorBlindMode
    ? is4dViewActive
      ? '#020617'
      : '#56b4e9'
    : is4dViewActive
      ? '#cffafe'
      : photonCoreColor;

  return (
    <g
      data-testid="ge-beam-decay-animated-group"
      data-transition-ms={durationMs}
      data-morph-on-enter={shouldMorphFromFlat ? 'true' : 'false'}
      data-colorblind-mode={isColorBlindMode ? 'true' : 'false'}
    >
      <path
        ref={areaRef}
        data-testid="ge-beam-decay-area"
        data-pattern-fill={isColorBlindMode ? 'true' : 'false'}
        d={mountInitialRef.current.areaD}
        opacity={mountInitialRef.current.areaOpacity}
        fill={curveFillValue}
        className="rt-beam-curve-color-transition"
        pointerEvents="none"
      />
      <path
        ref={haloRef}
        data-testid="ge-beam-decay-curve-hc-halo"
        d={mountInitialRef.current.curveD}
        fill="none"
        stroke="#020617"
        strokeWidth="6.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={isColorBlindMode ? 0.94 : 0}
        visibility={isColorBlindMode ? 'visible' : 'hidden'}
        pointerEvents="none"
      />
      <path
        ref={curveRef}
        data-testid="ge-beam-decay-curve-path"
        data-transition-ms={durationMs}
        data-d3-pulse-count={d3PulseCountRef.current}
        data-attenuation-opacity={targetRestingCurveOpacity}
        data-contrast-mode={isColorBlindMode ? 'high-contrast-pattern' : 'standard'}
        d={mountInitialRef.current.curveD}
        opacity={mountInitialRef.current.curveOpacity}
        fill="none"
        stroke={curveStrokeColor}
        strokeWidth={baseStrokeWidth}
        strokeDasharray={isColorBlindMode ? '9 3 2 3' : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="rt-beam-curve-color-transition"
        pointerEvents="none"
      />
      <path
        ref={flowRef}
        data-testid="ge-beam-decay-curve-flow"
        d={mountInitialRef.current.curveD}
        fill="none"
        stroke={flowStrokeColor}
        strokeWidth={isColorBlindMode ? '2.4' : '2.2'}
        strokeDasharray={isColorBlindMode ? '6 10' : '10 18'}
        strokeLinecap="round"
        opacity={isColorBlindMode ? '0.98' : '0.92'}
        className="rt-photon-curve-flow rt-beam-curve-color-transition"
        style={{ '--rt-photon-duration': `${photonDurationSec}s` } as React.CSSProperties}
        pointerEvents="none"
      />

      <circle
        ref={entryDotRef}
        data-testid="ge-beam-decay-entry-dot"
        cx={mountInitialRef.current.entryCx}
        cy={mountInitialRef.current.entryCy}
        r={isColorBlindMode ? '5' : '4'}
        fill={isColorBlindMode ? '#f0e442' : is4dViewActive ? '#22d3ee' : '#fbbf24'}
        stroke="#020617"
        strokeWidth={isColorBlindMode ? '2.2' : '1.5'}
        className="rt-beam-curve-color-transition"
      />
      <circle
        ref={exitDotRef}
        data-testid="ge-beam-decay-exit-dot"
        cx={mountInitialRef.current.exitCx}
        cy={mountInitialRef.current.exitCy}
        r={isColorBlindMode ? '5.2' : '4.5'}
        fill={isColorBlindMode ? '#56b4e9' : '#10b981'}
        stroke={isColorBlindMode ? '#ffffff' : '#020617'}
        strokeWidth={isColorBlindMode ? '2' : '1.5'}
        className="rt-beam-curve-color-transition"
      />
    </g>
  );
};

export interface Ge4dDecayShiftSnapshot {
  dayOffset: number;
  maxHorizonDays: number;
  halfLifeDays: number;
  halfLivesElapsed: number;
  isGammaIsotope: boolean;
  baseCalibrationDate: string;
  projectedDateStr: string;
  decayFraction: number;
  decayPercentRemaining: number;
  liveActivityCi: number;
  initialActivityCi: number;
  doseRate1mRhm: number;
  exposureTimeMultiplier: number;
  day0Result: GeExposureResult;
  shiftedResult: GeExposureResult;
  perimeterShrinkPct: number;
  uncompensatedDensityHd: number;
  isUncompensatedUnderexposed: boolean;
  shiftedBeamPoints: BeamDecayPoint[];
  shiftedExitIntensityPct: number;
  photonDurationSec: number;
  streamCycleSec: number;
  photonParticleCount: number;
  wavefrontDurationSec: number;
}

const addDaysIsoDate = (isoDate: string, deltaDays: number): string => {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  const baseMs = Number.isNaN(parsed.getTime()) ? new Date('2026-10-06T00:00:00Z').getTime() : parsed.getTime();
  const next = new Date(baseMs + Math.round(deltaDays) * 86400000);
  return next.toISOString().slice(0, 10);
};

export const compute4dDecayShiftSnapshot = (
  input: GeExposureInput,
  beamProfile: BeamDecayProfile,
  dayOffset4d: number
): Ge4dDecayShiftSnapshot => {
  const isotope = GE_ISOTOPES[input.sourceType];
  const isGammaIsotope = isotope.category === 'gamma' && isotope.halfLifeDays > 0;
  const halfLifeDays = isGammaIsotope ? isotope.halfLifeDays : 365;
  const maxHorizonDays = isGammaIsotope ? Math.max(2, Math.round(halfLifeDays * 2)) : 365;
  const dayOffset = Math.max(0, Math.min(maxHorizonDays, Math.round(dayOffset4d)));

  const baseCalibrationDate = Number.isNaN(new Date(`${input.initialCalibrationDate}T00:00:00Z`).getTime())
    ? '2026-10-06'
    : input.initialCalibrationDate;
  const projectedDateStr = addDaysIsoDate(baseCalibrationDate, dayOffset);

  const day0Result = calculateGeRadiographicExposure({
    ...input,
    initialCalibrationDate: baseCalibrationDate,
    measurementDate: baseCalibrationDate
  });
  const shiftedResult = calculateGeRadiographicExposure({
    ...input,
    initialCalibrationDate: baseCalibrationDate,
    measurementDate: projectedDateStr
  });

  const decayFraction = isGammaIsotope ? shiftedResult.decayFractionRemaining : 1;
  const decayPercentRemaining = Number((decayFraction * 100).toFixed(1));
  const halfLivesElapsed = isGammaIsotope ? Number((dayOffset / halfLifeDays).toFixed(2)) : 0;

  const doseRate1mRhm = isGammaIsotope
    ? Number(Math.max(0.15, shiftedResult.currentLiveActivityCi * isotope.gammaConstantRhmPerCi).toFixed(2))
    : Number(
        Math.max(
          0.5,
          (input.tubeMa ?? 4.0) * Math.pow(Math.max(60, input.tubeKv ?? 220) / 180, 2) * 3.8
        ).toFixed(2)
      );

  const exposureTimeMultiplier = Number(
    (shiftedResult.calculatedTotalSeconds / Math.max(0.01, day0Result.calculatedTotalSeconds)).toFixed(2)
  );
  const perimeterShrinkPct = Number(
    (
      (1 -
        shiftedResult.controlledAreaPerimeter2mR_Meters /
          Math.max(0.01, day0Result.controlledAreaPerimeter2mR_Meters)) *
      100
    ).toFixed(1)
  );

  const uncompensatedDensityHd = Number((input.targetOpticalDensity * decayFraction).toFixed(2));
  const isUncompensatedUnderexposed = uncompensatedDensityHd < 2.0;

  const shiftedBeamPoints: BeamDecayPoint[] = beamProfile.points.map((pt) => ({
    ...pt,
    intensityPct: Number((pt.intensityPct * decayFraction).toFixed(2))
  }));
  const shiftedExitIntensityPct = Number((beamProfile.exitIntensityPct * decayFraction).toFixed(2));

  const intensityNorm = Math.max(0, Math.min(1, Math.log10(Math.max(1, doseRate1mRhm)) / Math.log10(120)));
  const photonDurationSec = Number((3.1 - intensityNorm * 2.45).toFixed(2));
  const streamCycleSec = Number((photonDurationSec * 0.62).toFixed(2));
  const photonParticleCount = Math.max(3, Math.min(9, Math.round(3 + intensityNorm * 6)));
  const wavefrontDurationSec = Number((2.5 - intensityNorm * 1.1).toFixed(2));

  return {
    dayOffset,
    maxHorizonDays,
    halfLifeDays,
    halfLivesElapsed,
    isGammaIsotope,
    baseCalibrationDate,
    projectedDateStr,
    decayFraction,
    decayPercentRemaining,
    liveActivityCi: shiftedResult.currentLiveActivityCi,
    initialActivityCi: input.initialActivityCi,
    doseRate1mRhm,
    exposureTimeMultiplier,
    day0Result,
    shiftedResult,
    perimeterShrinkPct,
    uncompensatedDensityHd,
    isUncompensatedUnderexposed,
    shiftedBeamPoints,
    shiftedExitIntensityPct,
    photonDurationSec,
    streamCycleSec,
    photonParticleCount,
    wavefrontDurationSec
  };
};

export type GeConversionFormulaKind =
  | 'quick_thickness'
  | 'quick_sfd'
  | 'thickness'
  | 'reinforcement'
  | 'sfd'
  | 'pipe_od';

export interface GeConversionFormulaOptions {
  kind: GeConversionFormulaKind;
  unitSystem: GeUnitSystem;
  isAr: boolean;
  metricValue: number;
  imperialValue: number;
  secondaryImperialValue?: number;
}

export const getUnitConversionFormula = ({
  kind,
  unitSystem,
  isAr,
  metricValue,
  imperialValue,
  secondaryImperialValue = 0
}: GeConversionFormulaOptions): string => {
  if (kind === 'quick_thickness') {
    if (unitSystem === 'imperial') {
      return isAr
        ? `1 بوصة = 25.4 مم · المعادلة: ${imperialValue} بوصة × 25.4 = ${metricValue.toFixed(1)} مم`
        : `1 in = 25.4 mm · Math: ${imperialValue} in × 25.4 = ${metricValue.toFixed(1)} mm`;
    }
    return isAr
      ? `1 بوصة = 25.4 مم · المعادلة: ${metricValue.toFixed(1)} مم ÷ 25.4 = ${imperialValue} بوصة`
      : `1 in = 25.4 mm · Math: ${metricValue.toFixed(1)} mm ÷ 25.4 = ${imperialValue} in`;
  }

  if (kind === 'quick_sfd') {
    if (unitSystem === 'imperial') {
      return isAr
        ? `1 بوصة = 2.54 سم، 1 قدم = 30.48 سم · المعادلة: ${imperialValue} بوصة × 2.54 = ${metricValue} سم (${secondaryImperialValue} قدم × 30.48)`
        : `1 in = 2.54 cm, 1 ft = 30.48 cm · Math: ${imperialValue} in × 2.54 = ${metricValue} cm (${secondaryImperialValue} ft × 30.48)`;
    }
    return isAr
      ? `1 بوصة = 2.54 سم، 1 قدم = 30.48 سم · المعادلة: ${metricValue} سم ÷ 2.54 = ${imperialValue} بوصة (${secondaryImperialValue} قدم)`
      : `1 in = 2.54 cm, 1 ft = 30.48 cm · Math: ${metricValue} cm ÷ 2.54 = ${imperialValue} in (${secondaryImperialValue} ft)`;
  }

  if (kind === 'sfd') {
    if (unitSystem === 'imperial') {
      return isAr
        ? `1 بوصة = 2.54 سم | 1 قدم = 12 بوصة = 30.48 سم (الحالي: ${imperialValue} in / ${secondaryImperialValue} ft ← ${metricValue} cm)`
        : `1 inch = 2.54 cm · 1 ft = 12 in = 30.48 cm (Live: ${imperialValue} in / ${secondaryImperialValue} ft → ${metricValue} cm in Inverse Square Law)`;
    }
    return isAr
      ? `1 سم = 0.3937 بوصة | 1 بوصة = 2.54 سم | 1 قدم = 30.48 سم (الحالي: ${metricValue} cm = ${imperialValue} in / ${secondaryImperialValue} ft)`
      : `1 cm = 0.3937 in · 1 inch = 2.54 cm · 1 ft = 30.48 cm (Live: ${metricValue} cm = ${imperialValue} in / ${secondaryImperialValue} ft)`;
  }

  if (kind === 'reinforcement') {
    if (unitSystem === 'imperial') {
      return isAr
        ? `1 بوصة = 25.4 مم (الحالي: ${imperialValue} in ← ${metricValue.toFixed(1)} mm)`
        : `1 inch = 25.4 mm (Live: ${imperialValue} in → ${metricValue.toFixed(1)} mm added to wall)`;
    }
    return isAr
      ? `1 مم = 0.0394 بوصة | 1 بوصة = 25.4 مم (الحالي: ${metricValue} mm = ${imperialValue} in)`
      : `1 mm = 0.0394 in · 1 inch = 25.4 mm (Live: ${metricValue} mm = ${imperialValue} in)`;
  }

  if (kind === 'pipe_od') {
    if (unitSystem === 'imperial') {
      return isAr
        ? `1 بوصة = 25.4 مم (الحالي: ${imperialValue} in ← ${metricValue} mm)`
        : `1 inch = 25.4 mm (Live: ${imperialValue} in → ${metricValue} mm used for Ug & beam path)`;
    }
    return isAr
      ? `1 مم = 0.0394 بوصة | 1 بوصة = 25.4 مم (الحالي: ${metricValue} mm = ${imperialValue} in)`
      : `1 mm = 0.0394 in · 1 inch = 25.4 mm (Live: ${metricValue} mm = ${imperialValue} in)`;
  }

  // Default: 'thickness'
  if (unitSystem === 'imperial') {
    return isAr
      ? `1 بوصة = 25.4 مم (الحالي: ${imperialValue} in ← ${metricValue.toFixed(1)} mm في معادلة التوهين)`
      : `1 inch = 25.4 mm (Live: ${imperialValue} in → ${metricValue.toFixed(1)} mm used in physics engine)`;
  }
  return isAr
    ? `1 مم = 0.0394 بوصة | 1 بوصة = 25.4 مم (الحالي: ${metricValue} mm = ${imperialValue} in)`
    : `1 mm = 0.0394 in · 1 inch = 25.4 mm (Live: ${metricValue} mm = ${imperialValue} in)`;
};

interface UnitConversionTooltipProps {
  tooltipText: string;
  testId: string;
  isAr: boolean;
}

const UnitConversionTooltip: React.FC<UnitConversionTooltipProps> = ({ tooltipText, testId, isAr }) => {
  const [pinnedOpen, setPinnedOpen] = useState(false);

  return (
    <span className="relative inline-flex items-center group/tip">
      <button
        type="button"
        data-testid={testId}
        title={tooltipText}
        aria-label={tooltipText}
        aria-expanded={pinnedOpen}
        onClick={() => setPinnedOpen((prev) => !prev)}
        onBlur={() => setPinnedOpen(false)}
        className="inline-flex items-center justify-center p-0.5 rounded-full text-slate-400 hover:text-amber-500 focus:text-amber-500 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-500 transition cursor-help"
      >
        <Info className="w-3.5 h-3.5" />
      </button>
      <span
        role="tooltip"
        data-testid={`${testId}-content`}
        className={`pointer-events-none absolute bottom-full mb-2 ${
          isAr ? 'right-0' : 'left-0'
        } z-40 w-64 rounded-xl bg-slate-900 dark:bg-slate-800 text-slate-100 border border-slate-700 px-3 py-2 text-[11px] leading-snug font-mono shadow-xl transition-all duration-150 ${
          pinnedOpen
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible translate-y-1 group-hover/tip:opacity-100 group-hover/tip:visible group-hover/tip:translate-y-0 group-focus-within/tip:opacity-100 group-focus-within/tip:visible group-focus-within/tip:translate-y-0'
        }`}
      >
        <span className="block font-bold text-amber-400 mb-0.5">
          {isAr ? 'تحويل الوحدات النشط:' : 'Active Unit Conversion:'}
        </span>
        <span>{tooltipText}</span>
      </span>
    </span>
  );
};

interface UnitConversionSparklineProps {
  entries: GeConversionLogEntry[];
  unitSystem: GeUnitSystem;
  isAr: boolean;
}

const UnitConversionSparkline: React.FC<UnitConversionSparklineProps> = ({
  entries,
  unitSystem,
  isAr
}) => {
  const width = 84;
  const height = 24;

  const {
    points,
    linePath,
    areaPath,
    metricCount,
    imperialCount,
    metricPct,
    imperialPct
  } = useMemo(() => {
    const recent = [...entries.slice(0, 5)].reverse();
    const mCount = recent.filter((e) => e.toUnit === 'metric').length;
    const iCount = recent.filter((e) => e.toUnit === 'imperial').length;
    const total = mCount + iCount;
    const mPct = total > 0 ? Math.round((mCount / total) * 100) : 0;
    const iPct = total > 0 ? 100 - mPct : 0;

    if (recent.length === 0) {
      return {
        points: [] as Array<{ x: number; y: number; entry: GeConversionLogEntry }>,
        linePath: '',
        areaPath: '',
        metricCount: 0,
        imperialCount: 0,
        metricPct: 0,
        imperialPct: 0
      };
    }

    const xScale = d3
      .scaleLinear()
      .domain([0, Math.max(recent.length - 1, 1)])
      .range(recent.length === 1 ? [width / 2, width / 2] : [6, width - 6]);

    const yScale = d3
      .scaleLinear()
      .domain([0, 1])
      .range([height - 5, 5]);

    const mapped = recent.map((entry, idx) => ({
      x: xScale(idx),
      y: yScale(entry.toUnit === 'imperial' ? 1 : 0),
      entry
    }));

    const lineGenerator = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX);

    const areaGenerator = d3
      .area<{ x: number; y: number }>()
      .x((d) => d.x)
      .y0(height - 3)
      .y1((d) => d.y)
      .curve(d3.curveMonotoneX);

    return {
      points: mapped,
      linePath: mapped.length > 1 ? lineGenerator(mapped) || '' : '',
      areaPath: mapped.length > 1 ? areaGenerator(mapped) || '' : '',
      metricCount: mCount,
      imperialCount: iCount,
      metricPct: mPct,
      imperialPct: iPct
    };
  }, [entries]);

  const strokeColor = unitSystem === 'metric' ? '#0ea5e9' : '#f59e0b';

  return (
    <div
      data-testid="ge-quick-units-sparkline"
      title={
        isAr
          ? `اتجاه آخر 5 تحويلات: متري ${metricCount} (${metricPct}%) مقابل إمبراطوري ${imperialCount} (${imperialPct}%)`
          : `Last 5 conversion switches: Metric ${metricCount} (${metricPct}%) vs Imperial ${imperialCount} (${imperialPct}%)`
      }
      className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/75 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 text-[10px] font-mono"
    >
      <TrendingUp
        className={`w-3 h-3 shrink-0 ${
          unitSystem === 'metric' ? 'text-sky-500' : 'text-amber-500'
        }`}
        aria-hidden="true"
      />
      <svg
        data-testid="ge-quick-units-sparkline-svg"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={
          isAr
            ? `مخطط خطي لتكرار التحويلات: متري ${metricCount} (${metricPct}%) وإمبراطوري ${imperialCount} (${imperialPct}%)`
            : `Conversion trend sparkline: Metric ${metricCount} (${metricPct}%) and Imperial ${imperialCount} (${imperialPct}%)`
        }
        className="overflow-visible shrink-0"
      >
        <line
          x1={4}
          y1={height / 2}
          x2={width - 4}
          y2={height / 2}
          stroke="currentColor"
          strokeOpacity={0.18}
          strokeDasharray="2 2"
          strokeWidth={1}
        />
        {areaPath && (
          <path
            d={areaPath}
            fill={strokeColor}
            fillOpacity={0.16}
          />
        )}
        {linePath && (
          <path
            data-testid="ge-quick-units-sparkline-path"
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth={1.75}
            strokeLinecap="round"
          />
        )}
        {points.map((pt, idx) => (
          <circle
            key={pt.entry.id}
            data-testid={`ge-quick-units-sparkline-point-${idx}`}
            cx={pt.x}
            cy={pt.y}
            r={3}
            fill={pt.entry.toUnit === 'metric' ? '#0ea5e9' : '#f59e0b'}
            stroke="#0f172a"
            strokeWidth={1}
          >
            <title>
              {`${pt.entry.fromUnit === 'metric' ? 'mm/cm' : 'in/ft'} → ${
                pt.entry.toUnit === 'metric' ? 'mm/cm' : 'in/ft'
              } (${pt.entry.timestamp})`}
            </title>
          </circle>
        ))}
      </svg>
      <span
        data-testid="ge-quick-units-sparkline-summary"
        className="flex items-center gap-1 font-bold tabular-nums whitespace-nowrap"
      >
        <span className="text-sky-600 dark:text-sky-400">
          {isAr ? `م:${metricCount}` : `M:${metricCount}`}
        </span>
        <span className="text-slate-400">/</span>
        <span className="text-amber-600 dark:text-amber-400">
          {isAr ? `إ:${imperialCount}` : `I:${imperialCount}`}
        </span>
      </span>
      <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">
        ·
      </span>
      <span
        data-testid="ge-quick-units-sparkline-usage"
        className="flex items-center gap-1 font-bold tabular-nums whitespace-nowrap"
      >
        <span className="text-sky-600 dark:text-sky-400">
          {isAr ? `${metricPct}% متري` : `${metricPct}% Metric`}
        </span>
        <span className="text-slate-400">/</span>
        <span className="text-amber-600 dark:text-amber-400">
          {isAr ? `${imperialPct}% إمبراطوري` : `${imperialPct}% Imperial`}
        </span>
      </span>
    </div>
  );
};

export interface UnitConversionDistributionSlot {
  index: number;
  entry: GeConversionLogEntry;
  toUnit: GeUnitSystem;
  fromUnit: GeUnitSystem;
  cumulativeMetricPct: number;
  cumulativeImperialPct: number;
}

export type UnitConversionWorkflowPattern =
  | 'metric_leaning'
  | 'imperial_leaning'
  | 'balanced'
  | 'empty';

export interface UnitConversionDistributionSummary {
  totalEntries: number;
  metricCount: number;
  imperialCount: number;
  metricPct: number;
  imperialPct: number;
  dominantPattern: UnitConversionWorkflowPattern;
  alternationRatePct: number;
  longestMetricStreak: number;
  longestImperialStreak: number;
  slots: UnitConversionDistributionSlot[];
}

export function computeUnitConversionDistribution(
  entries: GeConversionLogEntry[],
  maxEntries: number = 20
): UnitConversionDistributionSummary {
  const recentChronological = [...entries.slice(0, maxEntries)].reverse();
  const totalEntries = recentChronological.length;

  if (totalEntries === 0) {
    return {
      totalEntries: 0,
      metricCount: 0,
      imperialCount: 0,
      metricPct: 0,
      imperialPct: 0,
      dominantPattern: 'empty',
      alternationRatePct: 0,
      longestMetricStreak: 0,
      longestImperialStreak: 0,
      slots: []
    };
  }

  let runningMetric = 0;
  let runningImperial = 0;
  let metricStreak = 0;
  let imperialStreak = 0;
  let longestMetricStreak = 0;
  let longestImperialStreak = 0;
  let alternations = 0;

  const slots: UnitConversionDistributionSlot[] = recentChronological.map((entry, idx) => {
    if (entry.toUnit === 'metric') {
      runningMetric += 1;
      metricStreak += 1;
      imperialStreak = 0;
      if (metricStreak > longestMetricStreak) longestMetricStreak = metricStreak;
    } else {
      runningImperial += 1;
      imperialStreak += 1;
      metricStreak = 0;
      if (imperialStreak > longestImperialStreak) longestImperialStreak = imperialStreak;
    }

    if (idx > 0 && recentChronological[idx - 1].toUnit !== entry.toUnit) {
      alternations += 1;
    }

    const countSoFar = idx + 1;
    const cumMetricPct = Math.round((runningMetric / countSoFar) * 100);
    return {
      index: idx + 1,
      entry,
      toUnit: entry.toUnit,
      fromUnit: entry.fromUnit,
      cumulativeMetricPct: cumMetricPct,
      cumulativeImperialPct: 100 - cumMetricPct
    };
  });

  const metricPct = Math.round((runningMetric / totalEntries) * 100);
  const imperialPct = 100 - metricPct;
  const alternationRatePct =
    totalEntries > 1 ? Math.round((alternations / (totalEntries - 1)) * 100) : 0;

  let dominantPattern: UnitConversionWorkflowPattern = 'balanced';
  if (metricPct >= 60) {
    dominantPattern = 'metric_leaning';
  } else if (imperialPct >= 60) {
    dominantPattern = 'imperial_leaning';
  }

  return {
    totalEntries,
    metricCount: runningMetric,
    imperialCount: runningImperial,
    metricPct,
    imperialPct,
    dominantPattern,
    alternationRatePct,
    longestMetricStreak,
    longestImperialStreak,
    slots
  };
}

interface UnitConversionDistributionD3ChartProps {
  entries: GeConversionLogEntry[];
  unitSystem: GeUnitSystem;
  isAr: boolean;
}

const UnitConversionDistributionD3Chart: React.FC<UnitConversionDistributionD3ChartProps> = ({
  entries,
  unitSystem,
  isAr
}) => {
  const [hoveredSlotIdx, setHoveredSlotIdx] = useState<number | null>(null);
  const maxWindow = 20;
  const svgWidth = 720;
  const svgHeight = 176;

  const summary = useMemo(
    () => computeUnitConversionDistribution(entries, maxWindow),
    [entries]
  );

  const {
    donutArcs,
    bandScale,
    yPercentScale,
    yMid,
    yMetricTop,
    yImperialBottom,
    trendLinePath,
    slotItems
  } = useMemo(() => {
    const pieData: Array<{ key: 'metric' | 'imperial'; value: number }> = [
      { key: 'metric', value: summary.metricCount },
      { key: 'imperial', value: summary.imperialCount }
    ];

    const pieGen = d3
      .pie<{ key: 'metric' | 'imperial'; value: number }>()
      .value((d) => d.value)
      .sort(null)
      .padAngle(summary.metricCount > 0 && summary.imperialCount > 0 ? 0.04 : 0);

    const arcGen = d3
      .arc<d3.PieArcDatum<{ key: 'metric' | 'imperial'; value: number }>>()
      .innerRadius(34)
      .outerRadius(52)
      .cornerRadius(3);

    const arcs =
      summary.totalEntries > 0
        ? pieGen(pieData)
            .filter((d) => d.data.value > 0)
            .map((d) => ({
              key: d.data.key,
              value: d.data.value,
              path: arcGen(d) || ''
            }))
        : [];

    const timelineLeft = 204;
    const timelineRight = svgWidth - 20;
    const topY = 24;
    const bottomY = svgHeight - 28;
    const midY = (topY + bottomY) / 2;

    const xBand = d3
      .scaleBand<number>()
      .domain(d3.range(maxWindow))
      .range([timelineLeft, timelineRight])
      .padding(0.24);

    const yScale = d3.scaleLinear().domain([0, 100]).range([bottomY, topY]);

    const mappedSlots = summary.slots.map((slot, idx) => {
      const x = xBand(idx) ?? timelineLeft;
      const bw = xBand.bandwidth();
      const centerX = x + bw / 2;
      const trendY = yScale(slot.cumulativeMetricPct);
      return {
        slot,
        idx,
        x,
        width: bw,
        centerX,
        trendY
      };
    });

    const lineGen = d3
      .line<{ centerX: number; trendY: number }>()
      .x((d) => d.centerX)
      .y((d) => d.trendY)
      .curve(d3.curveMonotoneX);

    return {
      donutArcs: arcs,
      bandScale: xBand,
      yPercentScale: yScale,
      yMid: midY,
      yMetricTop: topY + 6,
      yImperialBottom: bottomY - 6,
      trendLinePath: mappedSlots.length > 1 ? lineGen(mappedSlots) || '' : '',
      slotItems: mappedSlots
    };
  }, [summary]);

  const patternBadgeText = (() => {
    switch (summary.dominantPattern) {
      case 'metric_leaning':
        return isAr ? 'نمط عمل متري سائد' : 'Metric-Leaning Workflow';
      case 'imperial_leaning':
        return isAr ? 'نمط عمل إمبراطوري سائد' : 'Imperial-Leaning Workflow';
      case 'balanced':
        return isAr ? 'نمط عمل متوازن ثنائي الوحدات' : 'Balanced Dual-Unit Workflow';
      default:
        return isAr ? 'في انتظار تسجيل التحويلات' : 'Awaiting Unit Switches';
    }
  })();

  const patternBadgeClass = (() => {
    switch (summary.dominantPattern) {
      case 'metric_leaning':
        return 'bg-sky-500/15 border-sky-500/50 text-sky-700 dark:text-sky-300';
      case 'imperial_leaning':
        return 'bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300';
      case 'balanced':
        return 'bg-emerald-500/15 border-emerald-500/50 text-emerald-700 dark:text-emerald-300';
      default:
        return 'bg-slate-200/60 dark:bg-slate-800/80 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400';
    }
  })();

  const hoveredItem =
    hoveredSlotIdx !== null && hoveredSlotIdx >= 0 && hoveredSlotIdx < slotItems.length
      ? slotItems[hoveredSlotIdx]
      : null;

  return (
    <section
      data-testid="ge-conversion-dist-d3-chart"
      aria-label={
        isAr
          ? 'مخطط D3 الثانوي لتوزيع تحويلات الوحدات خلال آخر 20 عملية'
          : 'Secondary D3 Unit Conversion Distribution Chart over Last 20 Entries'
      }
      className={`rounded-2xl border p-4 space-y-3 transition-colors duration-300 ${
        unitSystem === 'imperial'
          ? 'border-amber-500/30 bg-amber-500/[0.03] dark:bg-slate-950/75'
          : 'border-sky-500/30 bg-sky-500/[0.03] dark:bg-slate-950/75'
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <BarChart3
            className="w-4 h-4 shrink-0 text-sky-500"
            aria-hidden="true"
          />
          <h3 className="text-xs font-black tracking-wide text-slate-900 dark:text-white">
            {isAr
              ? 'توزيع تحويلات الوحدات وأنماط سير العمل (آخر 20 عملية · D3)'
              : 'Unit Conversion Distribution & Workflow Patterns (Last 20 Entries · D3)'}
          </h3>
          <span
            data-testid="ge-conversion-dist-d3-count"
            className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold tabular-nums bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
          >
            {summary.totalEntries} / {maxWindow} {isAr ? 'مسجلة' : 'Logged'}
          </span>
          <span
            data-testid="ge-conversion-dist-d3-pattern"
            className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold border ${patternBadgeClass}`}
          >
            {patternBadgeText}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-bold tabular-nums">
          <span
            data-testid="ge-conversion-dist-d3-metric-stat"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-sky-500/15 border border-sky-500/40 text-sky-700 dark:text-sky-300"
          >
            <span className="w-2 h-2 rounded-full bg-sky-500 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `متري: ${summary.metricCount} (${summary.metricPct}%)`
                : `Metric: ${summary.metricCount} (${summary.metricPct}%)`}
            </span>
          </span>
          <span
            data-testid="ge-conversion-dist-d3-imperial-stat"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `إمبراطوري: ${summary.imperialCount} (${summary.imperialPct}%)`
                : `Imperial: ${summary.imperialCount} (${summary.imperialPct}%)`}
            </span>
          </span>
        </div>
      </div>

      {/* D3 Dual Donut + 20-Entry Sequence Plot */}
      <div className="rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-2.5 overflow-x-auto">
        <svg
          data-testid="ge-conversion-dist-d3-svg"
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto min-w-[460px] select-none"
          role="img"
          aria-label={
            isAr
              ? `مخطط D3 لتوزيع تحويلات الوحدات: متري ${summary.metricCount} مقابل إمبراطوري ${summary.imperialCount}`
              : `D3 unit conversion distribution chart: Metric ${summary.metricCount} vs Imperial ${summary.imperialCount}`
          }
          onMouseLeave={() => setHoveredSlotIdx(null)}
        >
          {/* Left Panel: D3 Donut Breakdown */}
          <g transform="translate(88, 86)">
            <circle
              r={43}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.1}
              strokeWidth={16}
            />
            {donutArcs.map((arc) => (
              <path
                key={arc.key}
                data-testid={`ge-conversion-dist-d3-arc-${arc.key}`}
                d={arc.path}
                fill={arc.key === 'metric' ? '#0ea5e9' : '#f59e0b'}
                stroke="#0f172a"
                strokeOpacity={0.18}
                strokeWidth={1}
              />
            ))}
            <text
              data-testid="ge-conversion-dist-d3-donut-center"
              x={0}
              y={-2}
              textAnchor="middle"
              fontSize={13}
              fontFamily="monospace"
              fontWeight="bold"
              fill="currentColor"
              className="text-slate-900 dark:text-white"
            >
              {summary.totalEntries}/{maxWindow}
            </text>
            <text
              x={0}
              y={13}
              textAnchor="middle"
              fontSize={9}
              fontFamily="monospace"
              fill="#64748b"
            >
              {summary.totalEntries > 0
                ? `${summary.metricPct}% M / ${summary.imperialPct}% I`
                : (isAr ? 'لا توجد بيانات' : 'No switches')}
            </text>
          </g>

          <text
            x={88}
            y={svgHeight - 10}
            textAnchor="middle"
            fontSize={9.5}
            fontFamily="monospace"
            fontWeight="bold"
            fill="#64748b"
          >
            {isAr ? 'نسبة التوزيع الإجمالية' : 'Metric vs Imperial Share'}
          </text>

          {/* Divider */}
          <line
            x1={164}
            x2={164}
            y1={16}
            y2={svgHeight - 16}
            stroke="currentColor"
            strokeOpacity={0.12}
          />

          {/* Right Panel Labels & Midline */}
          <text
            x={198}
            y={yMetricTop + 4}
            textAnchor="end"
            fontSize={9.5}
            fontFamily="monospace"
            fontWeight="bold"
            fill="#0ea5e9"
          >
            → mm
          </text>
          <text
            x={198}
            y={yMid + 3}
            textAnchor="end"
            fontSize={9}
            fontFamily="monospace"
            fill="#64748b"
          >
            50%
          </text>
          <text
            x={198}
            y={yImperialBottom}
            textAnchor="end"
            fontSize={9.5}
            fontFamily="monospace"
            fontWeight="bold"
            fill="#f59e0b"
          >
            → in
          </text>

          {/* Reference Guidelines (0%, 50%, 100%) */}
          {[100, 50, 0].map((pct) => (
            <line
              key={pct}
              x1={204}
              x2={svgWidth - 20}
              y1={yPercentScale(pct)}
              y2={yPercentScale(pct)}
              stroke="currentColor"
              strokeOpacity={pct === 50 ? 0.28 : 0.12}
              strokeDasharray={pct === 50 ? '4 3' : '2 3'}
            />
          ))}

          {/* Empty / Capacity Slots (1..20) */}
          {d3.range(maxWindow).map((slotIndex) => {
            const x = bandScale(slotIndex) ?? 204;
            const bw = bandScale.bandwidth();
            return (
              <rect
                key={`slot-bg-${slotIndex}`}
                x={x}
                y={yMetricTop}
                width={bw}
                height={yImperialBottom - yMetricTop}
                rx={3}
                fill="currentColor"
                fillOpacity={0.04}
              />
            );
          })}

          {/* Logged Conversion Bars (up to last 20 entries) */}
          {slotItems.map(({ slot, idx, x, width }) => {
            const isMetric = slot.toUnit === 'metric';
            const isHovered = hoveredSlotIdx === idx;
            const barY = isMetric ? yMetricTop + 4 : yMid + 2;
            const barHeight = Math.max(8, (yImperialBottom - yMetricTop) / 2 - 8);
            return (
              <g key={slot.entry.id}>
                <rect
                  data-testid={`ge-conversion-dist-d3-bar-${idx}`}
                  x={x}
                  y={barY}
                  width={width}
                  height={barHeight}
                  rx={3.5}
                  fill={isMetric ? '#0ea5e9' : '#f59e0b'}
                  fillOpacity={isHovered ? 1 : 0.82}
                  stroke={isHovered ? '#ffffff' : '#0f172a'}
                  strokeWidth={isHovered ? 1.5 : 0.6}
                  className="cursor-pointer transition-opacity"
                  role="button"
                  tabIndex={0}
                  aria-label={`#${slot.index}: ${slot.fromUnit} to ${slot.toUnit} (${slot.entry.thicknessMm} mm)`}
                  onMouseEnter={() => setHoveredSlotIdx(idx)}
                  onFocus={() => setHoveredSlotIdx(idx)}
                >
                  <title>
                    {`#${slot.index} (${slot.entry.timestamp}): ${
                      slot.fromUnit === 'metric' ? 'mm/cm' : 'in/ft'
                    } → ${slot.toUnit === 'metric' ? 'mm/cm' : 'in/ft'} · ${slot.entry.thicknessMm} mm (${slot.entry.thicknessInches} in) · Running Metric ${slot.cumulativeMetricPct}%`}
                  </title>
                </rect>
              </g>
            );
          })}

          {/* Cumulative Metric Share Trend Overlay (D3 curveMonotoneX) */}
          {trendLinePath && (
            <path
              data-testid="ge-conversion-dist-d3-trend-line"
              d={trendLinePath}
              fill="none"
              stroke="#10b981"
              strokeWidth={2}
              strokeLinecap="round"
            />
          )}
          {slotItems.map(({ slot, idx, centerX, trendY }) => (
            <circle
              key={`pt-${slot.entry.id}`}
              cx={centerX}
              cy={trendY}
              r={hoveredSlotIdx === idx ? 4.2 : 2.5}
              fill="#10b981"
              stroke="#0f172a"
              strokeWidth={1}
              pointerEvents="none"
            />
          ))}

          {/* Timeline Footer Axis Label */}
          <text
            x={204}
            y={svgHeight - 10}
            textAnchor="start"
            fontSize={9.5}
            fontFamily="monospace"
            fill="#64748b"
          >
            {isAr ? 'الأقدم (#1)' : 'Oldest (#1)'}
          </text>
          <text
            x={(204 + svgWidth - 20) / 2}
            y={svgHeight - 10}
            textAnchor="middle"
            fontSize={9.5}
            fontFamily="monospace"
            fontWeight="bold"
            fill="#10b981"
          >
            {isAr
              ? '— خط الاتجاه التراكمي لنسبة المتري (%) عبر آخر 20 تحويلاً'
              : '— Cumulative Metric Share (%) Across Last 20 Switches'}
          </text>
          <text
            x={svgWidth - 20}
            y={svgHeight - 10}
            textAnchor="end"
            fontSize={9.5}
            fontFamily="monospace"
            fill="#64748b"
          >
            {isAr ? 'الأحدث (#20)' : 'Newest (#20)'}
          </text>
        </svg>
      </div>

      {/* Workflow Insights / Hover Probe Footer */}
      <div
        data-testid="ge-conversion-dist-d3-probe"
        className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-300"
      >
        {hoveredItem ? (
          <div className="flex flex-wrap items-center gap-2">
            <ArrowLeftRight className="w-3.5 h-3.5 shrink-0 text-sky-500" aria-hidden="true" />
            <span>
              {isAr ? `التحويل #${hoveredItem.slot.index}:` : `Entry #${hoveredItem.slot.index}:`}
            </span>
            <strong className="text-slate-900 dark:text-white">
              {hoveredItem.slot.fromUnit === 'metric' ? 'mm/cm' : 'in/ft'} →{' '}
              {hoveredItem.slot.toUnit === 'metric' ? 'mm/cm' : 'in/ft'}
            </strong>
            <span className="text-slate-400">·</span>
            <span className="tabular-nums">
              {hoveredItem.slot.entry.thicknessMm} mm ({hoveredItem.slot.entry.thicknessInches} in)
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold tabular-nums">
              {isAr
                ? `تراكمي متري: ${hoveredItem.slot.cumulativeMetricPct}%`
                : `Cumulative Metric: ${hoveredItem.slot.cumulativeMetricPct}%`}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <span>
              {isAr ? 'معدل التناوب:' : 'Alternation Rate:'}{' '}
              <strong className="text-slate-900 dark:text-white">
                {summary.alternationRatePct}%
              </strong>
            </span>
            <span className="text-slate-400">·</span>
            <span>
              {isAr ? 'أطول سلسلة متري:' : 'Max Metric Streak:'}{' '}
              <strong className="text-sky-600 dark:text-sky-400">
                {summary.longestMetricStreak}
              </strong>
            </span>
            <span className="text-slate-400">·</span>
            <span>
              {isAr ? 'أطول سلسلة إمبراطوري:' : 'Max Imperial Streak:'}{' '}
              <strong className="text-amber-600 dark:text-amber-400">
                {summary.longestImperialStreak}
              </strong>
            </span>
          </div>
        )}

        <span className="text-[10px] text-slate-500 dark:text-slate-400">
          {isAr
            ? 'يتابع توزيع آخر 20 تبديلاً للوحدات مع الحفاظ على قائمة السجل السريع لآخر 5 عمليات'
            : 'Tracks distribution over last 20 unit switches while quick log keeps last 5 entries'}
        </span>
      </div>
    </section>
  );
};

export interface ThicknessExposureTrendPoint {
  thicknessMm: number;
  thicknessInches: number;
  exposureSeconds: number;
  formattedDuration: string;
  effectiveSteelMm: number;
  passesAsmeUg: boolean;
}

export interface ThicknessExposureTrendResult {
  points: ThicknessExposureTrendPoint[];
  minThicknessMm: number;
  maxThicknessMm: number;
  minSeconds: number;
  maxSeconds: number;
  activePoint: ThicknessExposureTrendPoint;
  wallsPenetrated: 1 | 2;
}

export function computeThicknessExposureTrendSeries(
  input: GeExposureInput,
  opts?: { minMm?: number; maxMm?: number; steps?: number }
): ThicknessExposureTrendResult {
  const isotope = GE_ISOTOPES[input.sourceType];
  const techniqueSpec = GE_TECHNIQUES[input.technique];
  const wallsPenetrated = techniqueSpec.wallsPenetrated;
  const [recMin, recMax] = isotope.recommendedThicknessMm;

  const currentThickness = Math.max(1.0, input.materialThicknessMm);
  const rawMaxBase =
    wallsPenetrated === 2
      ? Math.max(recMin * 1.4, recMax * 0.5)
      : recMax;

  const minThicknessMm = Number(
    (
      opts?.minMm ??
      Math.max(1.5, Math.min(recMin, currentThickness * 0.45))
    ).toFixed(2)
  );
  const maxThicknessMm = Number(
    (
      opts?.maxMm ??
      Math.max(minThicknessMm + 8, rawMaxBase, currentThickness * 1.35)
    ).toFixed(2)
  );

  const steps = Math.max(5, Math.min(30, opts?.steps ?? 15));
  const points: ThicknessExposureTrendPoint[] = [];

  for (let i = 0; i < steps; i++) {
    const tMm = Number(
      (minThicknessMm + ((maxThicknessMm - minThicknessMm) * i) / (steps - 1)).toFixed(2)
    );
    const res = calculateGeRadiographicExposure({
      ...input,
      materialThicknessMm: tMm
    });
    points.push({
      thicknessMm: tMm,
      thicknessInches: Number((tMm / 25.4).toFixed(3)),
      exposureSeconds: res.calculatedTotalSeconds,
      formattedDuration: res.formattedDuration,
      effectiveSteelMm: res.effectiveSteelThicknessMm,
      passesAsmeUg: res.passesAsmeUg
    });
  }

  const activeRes = calculateGeRadiographicExposure(input);
  const activePoint: ThicknessExposureTrendPoint = {
    thicknessMm: Number(currentThickness.toFixed(2)),
    thicknessInches: Number((currentThickness / 25.4).toFixed(3)),
    exposureSeconds: activeRes.calculatedTotalSeconds,
    formattedDuration: activeRes.formattedDuration,
    effectiveSteelMm: activeRes.effectiveSteelThicknessMm,
    passesAsmeUg: activeRes.passesAsmeUg
  };

  const allSeconds = [...points.map((p) => p.exposureSeconds), activePoint.exposureSeconds];
  const minSeconds = Math.min(...allSeconds);
  const maxSeconds = Math.max(...allSeconds);

  return {
    points,
    minThicknessMm,
    maxThicknessMm,
    minSeconds,
    maxSeconds,
    activePoint,
    wallsPenetrated
  };
}

const formatCompactChartSeconds = (seconds: number): string => {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0s';
  if (seconds < 60) return `${Math.round(seconds)}s`;
  if (seconds < 3600) {
    const mins = seconds / 60;
    return mins >= 10 ? `${Math.round(mins)}m` : `${mins.toFixed(1)}m`;
  }
  const hrs = seconds / 3600;
  return `${hrs.toFixed(1)}h`;
};

export interface AsmeWeldThicknessMilestone {
  id: string;
  thicknessMm: number;
  thicknessInches: number;
  shortTagEn: string;
  shortTagAr: string;
  titleEn: string;
  titleAr: string;
  codeRef: string;
  ruleSummaryEn: string;
  ruleSummaryAr: string;
  accentHex: string;
}

export const ASME_WELD_THICKNESS_MILESTONES: AsmeWeldThicknessMilestone[] = [
  {
    id: 'asme-6-35mm',
    thicknessMm: 6.35,
    thicknessInches: 0.25,
    shortTagEn: 'ASME ¼" · #6',
    shortTagAr: 'ASME ¼" · #6',
    titleEn: '¼" Weld · Set A Wire #6',
    titleAr: 'لحام ¼ بوصة · سلك Set A #6',
    codeRef: 'ASME Sec V T-276',
    ruleSummaryEn: 'Essential wire IQI shifts from Wire #5 (0.16 mm) to #6 (0.20 mm)',
    ruleSummaryAr: 'ينتقل مؤشر الجودة الأساسي من السلك #5 (0.16 مم) إلى #6 (0.20 مم)',
    accentHex: '#06b6d4'
  },
  {
    id: 'asme-12-7mm',
    thicknessMm: 12.7,
    thicknessInches: 0.5,
    shortTagEn: 'ASME ½" · Set B',
    shortTagAr: 'ASME ½" · Set B',
    titleEn: '½" Weld · IQI Set A → Set B',
    titleAr: 'لحام ½ بوصة · انتقال إلى Set B',
    codeRef: 'ASME Sec V T-276',
    ruleSummaryEn: 'Wire IQI transitions from Set A to Set B (#7 → #8, 0.33 mm)',
    ruleSummaryAr: 'ينتقل مؤشر IQI من Set A إلى Set B (السلك #7 → #8، 0.33 مم)',
    accentHex: '#10b981'
  },
  {
    id: 'asme-25-4mm',
    thicknessMm: 25.4,
    thicknessInches: 1.0,
    shortTagEn: 'ASME 1" · #10',
    shortTagAr: 'ASME 1" · #10',
    titleEn: '1.0" Weld · IQI Wire #10',
    titleAr: 'لحام 1 بوصة · سلك IQI #10',
    codeRef: 'ASME Sec V T-276',
    ruleSummaryEn: '1.0" nominal weld threshold (Wire #9 → #10, 0.51 mm)',
    ruleSummaryAr: 'حد السماكة القياسي 1 بوصة (السلك #9 → #10، 0.51 مم)',
    accentHex: '#8b5cf6'
  },
  {
    id: 'asme-50-8mm',
    thicknessMm: 50.8,
    thicknessInches: 2.0,
    shortTagEn: 'ASME 2" · Ug 0.76',
    shortTagAr: 'ASME 2" · Ug 0.76',
    titleEn: '2.0" Weld · Ug ≤ 0.76 mm',
    titleAr: 'لحام 2 بوصة · حد Ug 0.76 مم',
    codeRef: 'ASME T-274.2 / T-276',
    ruleSummaryEn: 'Max Ug steps up (0.51 → 0.76 mm) & Set B → Set C boundary',
    ruleSummaryAr: 'ترقية حد عدم الوضوح Ug (0.51 ← 0.76 مم) وبداية Set C',
    accentHex: '#ec4899'
  },
  {
    id: 'asme-76-2mm',
    thicknessMm: 76.2,
    thicknessInches: 3.0,
    shortTagEn: 'ASME 3" · Ug 1.02',
    shortTagAr: 'ASME 3" · Ug 1.02',
    titleEn: '3.0" Heavy Wall · Ug ≤ 1.02 mm',
    titleAr: 'جدار سميك 3 بوصة · Ug 1.02 مم',
    codeRef: 'ASME Sec V T-274.2',
    ruleSummaryEn: 'Heavy-section Ug step (0.76 → 1.02 mm / 0.040")',
    ruleSummaryAr: 'حد عدم الوضوح للقطاعات السميكة (0.76 ← 1.02 مم / 0.040")',
    accentHex: '#f97316'
  },
  {
    id: 'asme-101-6mm',
    thicknessMm: 101.6,
    thicknessInches: 4.0,
    shortTagEn: 'ASME 4" · Ug 1.78',
    shortTagAr: 'ASME 4" · Ug 1.78',
    titleEn: '4.0" Extra-Heavy · Ug ≤ 1.78 mm',
    titleAr: 'سمك فائق 4 بوصة · Ug 1.78 مم',
    codeRef: 'ASME T-274.2 / T-276',
    ruleSummaryEn: 'Max Ug step (1.02 → 1.78 mm / 0.070") & IQI Wire #14',
    ruleSummaryAr: 'ترقية حد Ug (1.02 ← 1.78 مم / 0.070") وسلك IQI #14',
    accentHex: '#ef4444'
  }
];

export interface MappedAsmeWeldMilestone {
  milestone: AsmeWeldThicknessMilestone;
  xVal: number;
  x: number;
  y: number;
  exposureSeconds: number;
  formattedDuration: string;
  effectiveSteelMm: number;
  calculatedUgMm: number;
  maxAllowedUgMm: number;
  passesAsmeUg: boolean;
  essentialWireIdentity: string;
  essentialWireDiameterMm: number;
  iqiSetDesignation: string;
  labelTier: 0 | 1;
  tagX: number;
}

export interface TrendMappedCoordinatePoint {
  point: ThicknessExposureTrendPoint;
  xVal: number;
  x: number;
  y: number;
}

export function buildThicknessExposureTrendExportJson(params: {
  exposureInput: GeExposureInput;
  unitSystem: GeUnitSystem;
  scaleMode: 'linear' | 'log';
  trend: ThicknessExposureTrendResult;
  mappedPoints: TrendMappedCoordinatePoint[];
  activeMapped: TrendMappedCoordinatePoint;
  asmeMilestones?: MappedAsmeWeldMilestone[];
  linePath: string;
  areaPath: string;
  xTicks: Array<{ value: number; pos: number }>;
  yTicks: Array<{ value: number; pos: number }>;
  xDomain: [number, number];
  yDomain: [number, number];
  svgWidth: number;
  svgHeight: number;
  margin: { top: number; right: number; bottom: number; left: number };
  exportedAt?: string;
}): string {
  const {
    exposureInput,
    unitSystem,
    scaleMode,
    trend,
    mappedPoints,
    activeMapped,
    asmeMilestones = [],
    linePath,
    areaPath,
    xTicks,
    yTicks,
    xDomain,
    yDomain,
    svgWidth,
    svgHeight,
    margin,
    exportedAt = new Date().toISOString()
  } = params;

  const isotope = GE_ISOTOPES[exposureInput.sourceType];
  const techniqueSpec = GE_TECHNIQUES[exposureInput.technique];
  const materialSpec = GE_MATERIALS[exposureInput.materialId];
  const plotWidth = Math.max(1, svgWidth - margin.left - margin.right);
  const plotHeight = Math.max(1, svgHeight - margin.top - margin.bottom);

  const mapCoordinates = (coord: TrendMappedCoordinatePoint) => ({
    xValue: Number(coord.xVal.toFixed(4)),
    svgX: Number(coord.x.toFixed(2)),
    svgY: Number(coord.y.toFixed(2)),
    normX: Number(((coord.x - margin.left) / plotWidth).toFixed(4)),
    normY: Number(((coord.y - margin.top) / plotHeight).toFixed(4))
  });

  const payload = {
    schemaVersion: 'ge-thickness-trend-d3-export/1.0',
    exportedAt,
    configuration: {
      unitSystem,
      scaleMode,
      source: {
        id: isotope.id,
        chemicalSymbol: isotope.chemicalSymbol,
        nameEn: isotope.nameEn,
        nameAr: isotope.nameAr,
        category: isotope.category
      },
      technique: {
        id: techniqueSpec.id,
        nameEn: techniqueSpec.nameEn,
        nameAr: techniqueSpec.nameAr,
        wallsPenetrated: trend.wallsPenetrated
      },
      material: {
        id: materialSpec.id,
        nameEn: materialSpec.nameEn,
        nameAr: materialSpec.nameAr
      },
      exposureSetup: {
        materialThicknessMm: exposureInput.materialThicknessMm,
        weldReinforcementMm: exposureInput.weldReinforcementMm,
        sfdCm: exposureInput.sfdCm,
        filmId: exposureInput.filmId,
        targetOpticalDensity: exposureInput.targetOpticalDensity,
        initialActivityCi: exposureInput.initialActivityCi,
        tubeKv: exposureInput.tubeKv ?? null,
        tubeMa: exposureInput.tubeMa ?? null
      }
    },
    coordinateMapping: {
      svgViewport: {
        width: svgWidth,
        height: svgHeight,
        margin,
        plotWidth,
        plotHeight
      },
      xScale: {
        type: 'linear',
        unit: unitSystem === 'imperial' ? 'in' : 'mm',
        domain: xDomain.map((v) => Number(v.toFixed(4))),
        range: [margin.left, svgWidth - margin.right]
      },
      yScale: {
        type: scaleMode,
        unit: 'seconds',
        domain: yDomain.map((v) => Number(v.toFixed(4))),
        range: [svgHeight - margin.bottom, margin.top]
      },
      xTicks: xTicks.map((t) => ({
        value: Number(t.value.toFixed(4)),
        svgX: Number(t.pos.toFixed(2))
      })),
      yTicks: yTicks.map((t) => ({
        value: Number(t.value.toFixed(4)),
        svgY: Number(t.pos.toFixed(2))
      })),
      svgPaths: {
        linePath,
        areaPath
      }
    },
    activeOperatingPoint: {
      data: trend.activePoint,
      coordinates: mapCoordinates(activeMapped)
    },
    asmeMilestones: asmeMilestones.map((m) => ({
      id: m.milestone.id,
      codeRef: m.milestone.codeRef,
      titleEn: m.milestone.titleEn,
      thicknessMm: m.milestone.thicknessMm,
      thicknessInches: m.milestone.thicknessInches,
      exposureSeconds: m.exposureSeconds,
      formattedDuration: m.formattedDuration,
      maxAllowedUgMm: m.maxAllowedUgMm,
      essentialWireIdentity: m.essentialWireIdentity,
      coordinates: {
        xValue: Number(m.xVal.toFixed(4)),
        svgX: Number(m.x.toFixed(2)),
        svgY: Number(m.y.toFixed(2)),
        normX: Number(((m.x - margin.left) / plotWidth).toFixed(4)),
        normY: Number(((m.y - margin.top) / plotHeight).toFixed(4))
      }
    })),
    dataset: {
      pointCount: mappedPoints.length,
      minThicknessMm: trend.minThicknessMm,
      maxThicknessMm: trend.maxThicknessMm,
      minSeconds: trend.minSeconds,
      maxSeconds: trend.maxSeconds,
      points: mappedPoints.map((item, index) => ({
        index,
        data: item.point,
        coordinates: mapCoordinates(item)
      }))
    }
  };

  return JSON.stringify(payload, null, 2);
}

interface RealTimeThicknessExposureD3ChartProps {
  exposureInput: GeExposureInput;
  unitSystem: GeUnitSystem;
  isAr: boolean;
  onSelectThicknessMm: (thicknessMm: number) => void;
}

const GE_D3_MILESTONE_CHIME_STORAGE_KEY = 'ge_d3_milestone_chime_enabled';

type AsmeGlossaryTermId = 'iqi' | 'ug' | 'density' | 'backscatter' | 'technique' | 'sfd';

interface AsmeArticle2GlossaryEntry {
  id: AsmeGlossaryTermId;
  clause: string;
  termEn: string;
  termAr: string;
  shortLabelEn: string;
  shortLabelAr: string;
  definitionEn: string;
  definitionAr: string;
  acceptanceEn: string;
  acceptanceAr: string;
  formula?: string;
  fieldTipEn: string;
  fieldTipAr: string;
  relatedIds: AsmeGlossaryTermId[];
}

const ASME_ARTICLE2_GLOSSARY_TERMS: AsmeArticle2GlossaryEntry[] = [
  {
    id: 'iqi',
    clause: 'T-276 / T-277',
    termEn: 'Essential Wire IQI (Image Quality Indicator)',
    termAr: 'مؤشر جودة الصورة السلكي الأساسي (IQI)',
    shortLabelEn: 'Wire IQI',
    shortLabelAr: 'مؤشر IQI',
    definitionEn:
      'Calibrated ASTM E747 wire sets (Sets A, B, C, D) radiographed alongside the weld to verify radiographic sensitivity, contrast, and definition across the examined material thickness.',
    definitionAr:
      'مجموعات أسلاك معايرة وفق ASTM E747 تُصوّر مع اللحام للتحقق من حساسية التصوير الإشعاعي والتباين والوضوح عبر سُمك المعدن المفحوص.',
    acceptanceEn:
      'The designated essential wire diameter per Table T-276 must appear continuously visible across the weld and adjacent base metal on the film.',
    acceptanceAr:
      'يجب أن يظهر السلك الأساسي المحدد حسب جدول T-276 بوضوح متصل عبر منطقة اللحام والمعدن الأساسي على الفيلم.',
    formula: 'Weld Thickness + Reinforcement -> Table T-276 Set (A/B/C/D) & Wire #',
    fieldTipEn:
      'Place IQI source-side per T-277.1 whenever accessible; if placed film-side, attach a lead letter "F" adjacent to the IQI.',
    fieldTipAr:
      'يوضع مؤشر IQI جهة المصدر حسب T-277.1 متى أمكن؛ وعند تعذر الوصول يوضع جهة الفيلم مع تثبيت حرف رصاص "F" بجانبه.',
    relatedIds: ['ug', 'technique', 'density']
  },
  {
    id: 'ug',
    clause: 'T-274.2 / Table T-274.2',
    termEn: 'Geometric Unsharpness (Ug)',
    termAr: 'عدم الوضوح الهندسي (Ug)',
    shortLabelEn: 'Unsharpness Ug',
    shortLabelAr: 'عدم الوضوح Ug',
    definitionEn:
      'Penumbra edge blur produced by the finite radiation focal spot size (F), object-to-film distance (d), and source-to-object distance (D). Excess Ug blurs fine planar weld defects.',
    definitionAr:
      'الضبابية الحدية الناتجة عن الحجم الفعلي للبؤرة الإشعاعية (F) ومسافة الجسم للفيلم (d) ومسافة المصدر للجسم (D)، وزيادتها تطمس العيوب الدقيقة.',
    acceptanceEn:
      'Table T-274.2 caps Ug at <= 0.51 mm (0.020") for t < 50.8 mm, <= 0.76 mm (0.030") for 50.8–76.2 mm, and <= 1.02 mm (0.040") for > 76.2–101.6 mm.',
    acceptanceAr:
      'يحد جدول T-274.2 قيمة Ug بـ <= 0.51 مم لسُمك أقل من 50.8 مم، و<= 0.76 مم لنطاق 50.8–76.2 مم، و<= 1.02 مم لنطاق > 76.2–101.6 مم.',
    formula: 'Ug = (F × d) / D   where D = SFD - d',
    fieldTipEn:
      'Increase SFD or select a smaller focal spot isotope/X-ray tube when calculated Ug approaches the Table T-274.2 limit.',
    fieldTipAr:
      'قم بزيادة مسافة SFD أو اختيار بؤرة أصغر عندما تقترب قيمة Ug المحسوبة من الحد الأقصى في جدول T-274.2.',
    relatedIds: ['sfd', 'iqi', 'technique']
  },
  {
    id: 'density',
    clause: 'T-282.1 / T-282.2',
    termEn: 'Transmitted Optical Film Density (H&D)',
    termAr: 'الكثافة الضوئية للفيلم (H&D)',
    shortLabelEn: 'Film Density',
    shortLabelAr: 'كثافة الفيلم',
    definitionEn:
      'Logarithmic measure of film blackening (D = log10(I0 / I)) controlling radiographic contrast gradient and crack detectability across the weld root, crown, and heat-affected zone.',
    definitionAr:
      'قياس لوغاريتمي لدرجة إسوداد الفيلم (D = log10(I0 / I)) يتحكم في تباين الصورة وقدرة كشف الشقوق عبر جذر اللحام والتاج والمنطقة المتأثرة بالحرارة.',
    acceptanceEn:
      'Single-film viewing requires 1.8–4.0 H&D for X-ray and 2.0–4.0 H&D for gamma (T-282.1); density variation across weld vs. IQI body must stay within -15% to +30% (T-282.2).',
    acceptanceAr:
      'تتطلب T-282.1 كثافة 1.8–4.0 H&D للأشعة السينية و2.0–4.0 H&D لجاما؛ مع تفاوت مسموح به -15% إلى +30% مقارنة بجسم IQI (T-282.2).',
    formula: '0.85 × D_IQI <= D_weld <= 1.30 × D_IQI',
    fieldTipEn:
      'Verify densitometer calibration per T-262 against a calibrated step wedge before evaluating weld density variation.',
    fieldTipAr:
      'تحقق من معايرة مقياس الكثافة وفق T-262 باستخدام شريحة التدرج المعايرة قبل تقييم تفاوت الكثافة على الفيلم.',
    relatedIds: ['iqi', 'backscatter', 'sfd']
  },
  {
    id: 'backscatter',
    clause: 'T-223',
    termEn: 'Backscatter Check & Lead Letter "B"',
    termAr: 'فحص التشتت الخلفي وحرف الرصاص "B"',
    shortLabelEn: 'Backscatter "B"',
    shortLabelAr: 'التشتت الخلفي "B"',
    definitionEn:
      'Secondary scattered radiation rebounding from walls, floors, or structural steel behind the film cassette, which washes out film contrast and masks subtle weld discontinuities.',
    definitionAr:
      'إشعاع ثانوي مرتد من الجدران أو الهياكل خلف كاسيت الفيلم يؤدي إلى بهتان التباين وإخفاء العيوب الدقيقة في منطقة اللحام.',
    acceptanceEn:
      'Attach a lead letter "B" (min. 13 mm high × 1.5 mm thick) to the back of each film holder. A light image of "B" on a darker background causes rejection.',
    acceptanceAr:
      'يثبّت حرف رصاص "B" (ارتفاع >= 13 مم وسُمك >= 1.5 مم) خلف حامل الفيلم؛ وظهور صورة فاتحة للحرف على خلفية داكنة يوجب الرفض.',
    formula: 'Lead "B" >= 13 mm (1/2") H × 1.5 mm (1/16") thick',
    fieldTipEn:
      'Add a 1.5–3.0 mm lead backing sheet behind the cassette whenever a faint or bright "B" appears on processed films.',
    fieldTipAr:
      'أضف لوح حماية من الرصاص (1.5–3.0 مم) خلف الكاسيت عند ظهور أي أثر باهت أو ساطع لحرف "B" على الفيلم.',
    relatedIds: ['density', 'technique']
  },
  {
    id: 'technique',
    clause: 'T-271',
    termEn: 'Radiographic Exposure Geometry (SWSI / DWSI / DWDI)',
    termAr: 'تقنية وهندسة التصوير الإشعاعي (SWSI / DWSI / DWDI)',
    shortLabelEn: 'Technique T-271',
    shortLabelAr: 'تقنية T-271',
    definitionEn:
      'Defines whether radiation penetrates one wall (SWSI) or two walls (DWSI or DWDI elliptical/superimposed) based on pipe diameter, wall thickness, and internal bore access.',
    definitionAr:
      'يحدد اختراق الحزمة الإشعاعية لجدار واحد (SWSI) أو جدارين (DWSI أو DWDI) بناءً على قطر الأنبوب وسُمكه وإمكانية الوصول للداخل.',
    acceptanceEn:
      'SWSI is preferred whenever accessible; DWDI is restricted to NPS 3.5" (OD <= 89 mm) or smaller unless qualified by procedure.',
    acceptanceAr:
      'يفضّل التصوير أحادي الجدار SWSI عند توفر الوصول؛ بينما يقتصر DWDI على أقطار <= 3.5 بوصة (<= 89 مم) ما لم يُعتمد بإجراء خاص.',
    formula: 'Effective Steel = (Walls Penetrated × Wall Thickness) + Reinforcement',
    fieldTipEn:
      'Double-wall techniques multiply penetrated thickness by 2× for exposure time calculation while IQI selection follows single-wall weld thickness.',
    fieldTipAr:
      'تضاعف تقنيات الجدار المزدوج السُمك المخترق لحساب زمن التعريض، بينما يعتمد اختيار IQI على سُمك جدار اللحام المفرد.',
    relatedIds: ['iqi', 'ug', 'sfd']
  },
  {
    id: 'sfd',
    clause: 'T-274 / Inverse-Square Law',
    termEn: 'Source-to-Film Distance (SFD) & Beam Geometry',
    termAr: 'مسافة المصدر إلى الفيلم (SFD) وقانون التربيع العكسي',
    shortLabelEn: 'SFD Geometry',
    shortLabelAr: 'مسافة SFD',
    definitionEn:
      'Total linear distance from the radiation focal spot to the radiographic film plane, governing both radiation intensity (inverse-square falloff) and geometric magnification/unsharpness.',
    definitionAr:
      'المسافة الخطية الكاملة من البؤرة الإشعاعية إلى مستوى الفيلم، وتتحكم في شدة الإشعاع (قانون التربيع العكسي) والتكبير وعدم الوضوح.',
    acceptanceEn:
      'Minimum SFD must keep Ug within Table T-274.2 limits and prevent distortion along film length edges (overlap/coverage markers per T-275).',
    acceptanceAr:
      'يجب أن تحافظ مسافة SFD على Ug ضمن حدود جدول T-274.2 وتمنع التشوه الهندسي عند أطراف الفيلم (تداخل T-275).',
    formula: 't2 / t1 = (SFD2 / SFD1)^2',
    fieldTipEn:
      'Doubling SFD cuts Ug roughly in half for sharper weld root detail, but requires 4× the exposure duration.',
    fieldTipAr:
      'مضاعفة مسافة SFD تخفض Ug إلى النصف تقريباً لوضوح أعلى لجذر اللحام، لكنها تضاعف زمن التعريض أربع مرات.',
    relatedIds: ['ug', 'technique', 'density']
  }
];

const RealTimeThicknessExposureD3Chart: React.FC<RealTimeThicknessExposureD3ChartProps> = ({
  exposureInput,
  unitSystem,
  isAr,
  onSelectThicknessMm
}) => {
  const [scaleMode, setScaleMode] = useState<'linear' | 'log'>('linear');
  const [scaleToggleEpoch, setScaleToggleEpoch] = useState<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hoveredMilestoneId, setHoveredMilestoneId] = useState<string | null>(null);
  const [pinnedMilestoneId, setPinnedMilestoneId] = useState<string | null>(null);
  const [isArticle2DetailsExpanded, setIsArticle2DetailsExpanded] = useState<boolean>(false);
  const [activeGlossaryTermId, setActiveGlossaryTermId] = useState<AsmeGlossaryTermId | null>(null);
  const [glossarySearchQuery, setGlossarySearchQuery] = useState<string>('');
  const [isActivePointHighlighted, setIsActivePointHighlighted] = useState<boolean>(false);
  const [chartSavedConfirmed, setChartSavedConfirmed] = useState<boolean>(false);
  const [jsonExportedConfirmed, setJsonExportedConfirmed] = useState<boolean>(false);
  const [chimeEnabled, setChimeEnabled] = useState<boolean>(() => {
    try {
      const saved =
        typeof localStorage !== 'undefined'
          ? localStorage.getItem(GE_D3_MILESTONE_CHIME_STORAGE_KEY)
          : null;
      return saved === 'false' ? false : true;
    } catch {
      return true;
    }
  });
  const [isChimePulsing, setIsChimePulsing] = useState<boolean>(false);
  const trendSvgRef = useRef<SVGSVGElement | null>(null);
  const summaryCardRef = useRef<HTMLDivElement | null>(null);
  const saveChartTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveJsonTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const chimeAudioCtxRef = useRef<AudioContext | null>(null);
  const chimePulseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openGlossaryTerm = (termId: AsmeGlossaryTermId) => {
    setActiveGlossaryTermId(termId);
    setGlossarySearchQuery('');
    if (hoveredMilestoneId) {
      setPinnedMilestoneId(hoveredMilestoneId);
    }
  };

  const closeGlossaryModal = () => {
    setActiveGlossaryTermId(null);
    setGlossarySearchQuery('');
  };

  useEffect(() => {
    if (!activeGlossaryTermId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveGlossaryTermId(null);
        setGlossarySearchQuery('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGlossaryTermId]);

  const isSummaryCardTarget = (relatedTarget: EventTarget | null) =>
    typeof Node !== 'undefined' &&
    relatedTarget instanceof Node &&
    Boolean(summaryCardRef.current?.contains(relatedTarget));

  const handleToggleScaleMode = () => {
    setScaleMode((prev) => (prev === 'linear' ? 'log' : 'linear'));
    setScaleToggleEpoch((prev) => prev + 1);
  };

  const playMilestoneChime = (milestoneIdx: number) => {
    setIsChimePulsing(true);
    if (chimePulseTimeoutRef.current) {
      clearTimeout(chimePulseTimeoutRef.current);
    }
    chimePulseTimeoutRef.current = setTimeout(() => {
      setIsChimePulsing(false);
    }, 360);

    try {
      if (typeof window === 'undefined') return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!chimeAudioCtxRef.current || chimeAudioCtxRef.current.state === 'closed') {
        chimeAudioCtxRef.current = new AudioCtx();
      }
      const ctx = chimeAudioCtxRef.current;
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        void ctx.resume();
      }

      const pentatonicNotesHz = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77];
      const normalizedIdx = ((milestoneIdx % pentatonicNotesHz.length) + pentatonicNotesHz.length) % pentatonicNotesHz.length;
      const baseFreq = pentatonicNotesHz[normalizedIdx];
      const harmonicFreq = baseFreq * 1.5;
      const now = ctx.currentTime;

      const primaryOsc = ctx.createOscillator();
      const primaryGain = ctx.createGain();
      primaryOsc.type = 'sine';
      primaryOsc.frequency.setValueAtTime(baseFreq, now);
      primaryGain.gain.setValueAtTime(0.001, now);
      primaryGain.gain.linearRampToValueAtTime(0.11, now + 0.015);
      primaryGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
      primaryOsc.connect(primaryGain);
      primaryGain.connect(ctx.destination);
      primaryOsc.start(now);
      primaryOsc.stop(now + 0.25);

      const harmonicOsc = ctx.createOscillator();
      const harmonicGain = ctx.createGain();
      harmonicOsc.type = 'triangle';
      harmonicOsc.frequency.setValueAtTime(harmonicFreq, now + 0.04);
      harmonicGain.gain.setValueAtTime(0.001, now + 0.04);
      harmonicGain.gain.linearRampToValueAtTime(0.06, now + 0.06);
      harmonicGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
      harmonicOsc.connect(harmonicGain);
      harmonicGain.connect(ctx.destination);
      harmonicOsc.start(now + 0.04);
      harmonicOsc.stop(now + 0.29);
    } catch {
      // Audio playback blocked or unavailable in headless/test runtimes
    }
  };

  const handleToggleMilestoneChime = () => {
    const next = !chimeEnabled;
    setChimeEnabled(next);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(GE_D3_MILESTONE_CHIME_STORAGE_KEY, String(next));
      }
    } catch {
      // Ignore storage write restriction
    }
    if (next) {
      playMilestoneChime(2);
    } else {
      if (chimePulseTimeoutRef.current) {
        clearTimeout(chimePulseTimeoutRef.current);
      }
      setIsChimePulsing(false);
    }
  };

  const handleSelectAsmeMilestone = (milestoneIdx: number, thicknessMm: number) => {
    onSelectThicknessMm(thicknessMm);
    if (chimeEnabled) {
      playMilestoneChime(milestoneIdx);
    }
  };

  useEffect(() => {
    return () => {
      if (saveChartTimeoutRef.current) {
        clearTimeout(saveChartTimeoutRef.current);
      }
      if (saveJsonTimeoutRef.current) {
        clearTimeout(saveJsonTimeoutRef.current);
      }
      if (chimePulseTimeoutRef.current) {
        clearTimeout(chimePulseTimeoutRef.current);
      }
      try {
        if (chimeAudioCtxRef.current && chimeAudioCtxRef.current.state !== 'closed') {
          void chimeAudioCtxRef.current.close?.();
        }
      } catch {
        // Ignore AudioContext close failures on cleanup
      }
    };
  }, []);

  const svgWidth = 720;
  const svgHeight = 200;
  const margin = { top: 28, right: 24, bottom: 36, left: 58 };

  const trend = useMemo(
    () => computeThicknessExposureTrendSeries(exposureInput, { steps: 15 }),
    [exposureInput]
  );

  const isotope = GE_ISOTOPES[exposureInput.sourceType];
  const techniqueSpec = GE_TECHNIQUES[exposureInput.technique];
  const materialSpec = GE_MATERIALS[exposureInput.materialId];

  const {
    mappedPoints,
    activeMapped,
    mappedMilestones,
    linePath,
    areaPath,
    xTicks,
    yTicks,
    xDomain,
    yDomain
  } = useMemo(() => {
    const getXVal = (pt: ThicknessExposureTrendPoint) =>
      unitSystem === 'imperial' ? pt.thicknessInches : pt.thicknessMm;

    const minX = getXVal(trend.points[0] ?? trend.activePoint);
    const maxX = getXVal(trend.points[trend.points.length - 1] ?? trend.activePoint);
    const xDomainMin = Math.min(minX, getXVal(trend.activePoint));
    const xDomainMax = Math.max(maxX, getXVal(trend.activePoint), xDomainMin + 0.1);

    const xScale = d3
      .scaleLinear()
      .domain([xDomainMin, xDomainMax])
      .range([margin.left, svgWidth - margin.right]);

    const safeMinSec = Math.max(0.5, trend.minSeconds * 0.85);
    const safeMaxSec = Math.max(safeMinSec * 2, trend.maxSeconds * 1.12);

    const yScale =
      scaleMode === 'log'
        ? d3
            .scaleLog()
            .domain([safeMinSec, safeMaxSec])
            .range([svgHeight - margin.bottom, margin.top])
            .clamp(true)
        : d3
            .scaleLinear()
            .domain([0, safeMaxSec])
            .nice()
            .range([svgHeight - margin.bottom, margin.top]);

    const mapped = trend.points.map((pt) => ({
      point: pt,
      xVal: getXVal(pt),
      x: xScale(getXVal(pt)),
      y: yScale(Math.max(0.5, pt.exposureSeconds))
    }));

    const activeXVal = getXVal(trend.activePoint);
    const activeCoord = {
      point: trend.activePoint,
      xVal: activeXVal,
      x: xScale(activeXVal),
      y: yScale(Math.max(0.5, trend.activePoint.exposureSeconds))
    };

    let lastTier0TagX = -Infinity;
    const milestones: MappedAsmeWeldMilestone[] = ASME_WELD_THICKNESS_MILESTONES.filter(
      (m) => m.thicknessMm >= trend.minThicknessMm && m.thicknessMm <= trend.maxThicknessMm
    ).map((milestone) => {
      const mRes = calculateGeRadiographicExposure({
        ...exposureInput,
        materialThicknessMm: milestone.thicknessMm
      });
      const xVal = unitSystem === 'imperial' ? milestone.thicknessInches : milestone.thicknessMm;
      const x = xScale(xVal);
      const y = yScale(Math.max(0.5, mRes.calculatedTotalSeconds));
      const clampedTagX = Math.min(svgWidth - margin.right - 42, Math.max(margin.left + 44, x));
      const labelTier: 0 | 1 =
        clampedTagX - lastTier0TagX < 88 && clampedTagX > margin.left + 95 ? 1 : 0;
      if (labelTier === 0) {
        lastTier0TagX = clampedTagX;
      }
      return {
        milestone,
        xVal,
        x,
        y,
        exposureSeconds: mRes.calculatedTotalSeconds,
        formattedDuration: mRes.formattedDuration,
        effectiveSteelMm: mRes.effectiveSteelThicknessMm,
        calculatedUgMm: mRes.calculatedUgMm,
        maxAllowedUgMm: mRes.maxAllowedUgMm,
        passesAsmeUg: mRes.passesAsmeUg,
        essentialWireIdentity: mRes.essentialWireIdentity,
        essentialWireDiameterMm: mRes.essentialWireDiameterMm,
        iqiSetDesignation: mRes.iqiSetDesignation,
        labelTier,
        tagX: clampedTagX
      };
    });

    const lineGenerator = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX);

    const areaGenerator = d3
      .area<{ x: number; y: number }>()
      .x((d) => d.x)
      .y0(svgHeight - margin.bottom)
      .y1((d) => d.y)
      .curve(d3.curveMonotoneX);

    const xTickValues = xScale.ticks(6).map((val) => ({
      value: val,
      pos: xScale(val)
    }));

    const rawYTicks = scaleMode === 'log' ? yScale.ticks(4) : yScale.ticks(4);
    const yTickValues = rawYTicks.map((val) => ({
      value: val,
      pos: yScale(val)
    }));

    const resolvedYDomain = yScale.domain();

    return {
      mappedPoints: mapped,
      activeMapped: activeCoord,
      mappedMilestones: milestones,
      linePath: mapped.length > 1 ? lineGenerator(mapped) || '' : '',
      areaPath: mapped.length > 1 ? areaGenerator(mapped) || '' : '',
      xTicks: xTickValues,
      yTicks: yTickValues,
      xDomain: [xDomainMin, xDomainMax] as [number, number],
      yDomain: [resolvedYDomain[0] ?? 0, resolvedYDomain[1] ?? safeMaxSec] as [number, number]
    };
  }, [trend, exposureInput, unitSystem, scaleMode]);

  const hoveredItem =
    hoveredIdx !== null && hoveredIdx >= 0 && hoveredIdx < mappedPoints.length
      ? mappedPoints[hoveredIdx]
      : null;

  const hoveredMilestone =
    hoveredMilestoneId !== null
      ? mappedMilestones.find((m) => m.milestone.id === hoveredMilestoneId) ?? null
      : null;

  const activeSummaryMilestone =
    hoveredMilestone ??
    (pinnedMilestoneId !== null
      ? mappedMilestones.find((m) => m.milestone.id === pinnedMilestoneId) ?? null
      : null);

  const inspectPoint = hoveredItem ? hoveredItem.point : trend.activePoint;
  const accentStroke = unitSystem === 'imperial' ? '#f59e0b' : '#0ea5e9';
  const accentFill = unitSystem === 'imperial' ? '#f59e0b' : '#38bdf8';

  const formatThicknessValue = (pt: ThicknessExposureTrendPoint) =>
    unitSystem === 'imperial'
      ? `${pt.thicknessInches.toFixed(2)} in`
      : `${pt.thicknessMm.toFixed(1)} mm`;

  const handleSaveChartPng = async () => {
    const svgEl = trendSvgRef.current;
    if (!svgEl) return;
    const exportedDate = new Date().toISOString().slice(0, 10);
    const materialLabel = isAr
      ? materialSpec.nameAr.split('(')[0].trim()
      : materialSpec.nameEn.split('(')[0].trim();
    const saved = await exportThicknessTrendChartPng(svgEl, {
      title: isAr
        ? 'منحنى السُمك مقابل زمن التعريض الفوري'
        : 'Material Thickness vs. Exposure Time Trend',
      subtitle: `${isotope.chemicalSymbol} · ${isotope.id.toUpperCase()} · ${techniqueSpec.id.toUpperCase()} · ${materialLabel}`,
      activeReadout: `${formatThicknessValue(trend.activePoint)} -> ${trend.activePoint.formattedDuration} (${trend.activePoint.exposureSeconds.toFixed(1)}s)`,
      scaleLabel: scaleMode === 'linear' ? (isAr ? 'خطي' : 'Scale: Linear') : (isAr ? 'لوغاريتمي' : 'Scale: Log'),
      exportedDate,
      filename: `ge-thickness-exposure-chart-${isotope.id}-${techniqueSpec.id}-${exportedDate}.png`,
      accentHex: unitSystem === 'imperial' ? '#b45309' : '#0369a1'
    });

    if (saved) {
      setChartSavedConfirmed(true);
      if (saveChartTimeoutRef.current) {
        clearTimeout(saveChartTimeoutRef.current);
      }
      saveChartTimeoutRef.current = setTimeout(() => setChartSavedConfirmed(false), 2000);
    }
  };

  const handleExportTrendJson = () => {
    const exportedAt = new Date().toISOString();
    const exportedDate = exportedAt.slice(0, 10);
    const jsonContent = buildThicknessExposureTrendExportJson({
      exposureInput,
      unitSystem,
      scaleMode,
      trend,
      mappedPoints,
      activeMapped,
      asmeMilestones: mappedMilestones,
      linePath,
      areaPath,
      xTicks,
      yTicks,
      xDomain,
      yDomain,
      svgWidth,
      svgHeight,
      margin,
      exportedAt
    });
    const filename = `ge-thickness-trend-data-${isotope.id}-${techniqueSpec.id}-${exportedDate}.json`;

    try {
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
      const url =
        typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
          ? URL.createObjectURL(blob)
          : `data:application/json;charset=utf-8,${encodeURIComponent(jsonContent)}`;

      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function' && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
    } catch {
      // ignore in restricted environments
    }

    setJsonExportedConfirmed(true);
    if (saveJsonTimeoutRef.current) {
      clearTimeout(saveJsonTimeoutRef.current);
    }
    saveJsonTimeoutRef.current = setTimeout(() => setJsonExportedConfirmed(false), 2000);
  };

  return (
    <section
      id="ge-quick-units-d3-trend-chart"
      data-testid="ge-quick-units-d3-trend-chart"
      aria-label={
        isAr
          ? 'مخطط D3 الفوري للعلاقة بين السُمك وزمن التعريض'
          : 'Real-time D3 Material Thickness vs. Exposure Time Trend Chart'
      }
      className={`rounded-2xl border p-4 space-y-3 transition-colors duration-300 ${
        unitSystem === 'imperial'
          ? 'border-amber-500/35 bg-amber-500/5 dark:bg-slate-950/80'
          : 'border-sky-500/35 bg-sky-500/5 dark:bg-slate-950/80'
      }`}
    >
      {/* Chart Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <TrendingUp
            className={`w-4 h-4 shrink-0 ${
              unitSystem === 'imperial' ? 'text-amber-500' : 'text-sky-500'
            }`}
            aria-hidden="true"
          />
          <h3 className="text-xs font-black tracking-wide text-slate-900 dark:text-white">
            {isAr
              ? 'منحنى السُمك مقابل زمن التعريض الفوري (D3)'
              : 'Real-Time Material Thickness vs. Exposure Time (D3)'}
          </h3>
          <span
            data-testid="ge-quick-units-d3-context-source"
            className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
          >
            {isotope.chemicalSymbol} · {isotope.id.toUpperCase()}
          </span>
          <span
            data-testid="ge-quick-units-d3-context-technique"
            className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
          >
            {techniqueSpec.id.toUpperCase()} ({trend.wallsPenetrated === 2 ? (isAr ? 'جداران' : '2 Walls') : (isAr ? 'جدار واحد' : '1 Wall')})
          </span>
          <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
            {isAr ? materialSpec.nameAr.split('(')[0].trim() : materialSpec.nameEn.split('(')[0].trim()}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            data-testid="ge-quick-units-d3-active-badge"
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold tabular-nums border ${
              unitSystem === 'imperial'
                ? 'bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300'
                : 'bg-sky-500/15 border-sky-500/50 text-sky-700 dark:text-sky-300'
            }`}
          >
            {formatThicknessValue(trend.activePoint)} → {trend.activePoint.formattedDuration} ({trend.activePoint.exposureSeconds.toFixed(1)}s)
          </span>

          <button
            type="button"
            data-testid="ge-quick-units-d3-scale-toggle"
            onClick={handleToggleScaleMode}
            className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-sky-500/60 transition cursor-pointer"
          >
            {scaleMode === 'linear'
              ? (isAr ? 'مقياس خطي (Linear)' : 'Scale: Linear')
              : (isAr ? 'مقياس لوغاريتمي (Log)' : 'Scale: Log')}
          </button>

          <button
            type="button"
            data-testid="ge-quick-units-d3-save-chart-btn"
            onClick={handleSaveChartPng}
            title={
              isAr
                ? 'تصدير المخطط الحالي كصورة PNG لملف الفحص'
                : 'Export current chart as a PNG image for inspection dossiers'
            }
            aria-label={
              isAr
                ? 'حفظ مخطط السُمك مقابل زمن التعريض كصورة PNG'
                : 'Save material thickness vs. exposure trend chart as PNG'
            }
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
              chartSavedConfirmed
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400'
            }`}
          >
            {chartSavedConfirmed ? (
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ImageDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {chartSavedConfirmed
                ? (isAr ? 'تم حفظ المخطط' : 'Chart Saved')
                : (isAr ? 'حفظ المخطط' : 'Save Chart')}
            </span>
          </button>

          <button
            type="button"
            data-testid="ge-quick-units-d3-export-json-btn"
            onClick={handleExportTrendJson}
            title={
              isAr
                ? 'تصدير بيانات منحنى السُمك وإحداثيات المخطط كملف JSON منظم'
                : 'Export active trend curve dataset and computed SVG coordinate mapping as structured JSON'
            }
            aria-label={
              isAr
                ? 'تصدير بيانات منحنى السُمك والإحداثيات كملف JSON'
                : 'Export active trend curve dataset and coordinate mapping as JSON'
            }
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
              jsonExportedConfirmed
                ? 'border-sky-500/60 bg-sky-500/15 text-sky-700 dark:text-sky-300'
                : 'border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400'
            }`}
          >
            {jsonExportedConfirmed ? (
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <FileJson className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {jsonExportedConfirmed
                ? (isAr ? 'تم تصدير JSON' : 'JSON Exported')
                : (isAr ? 'تصدير JSON' : 'Export JSON')}
            </span>
          </button>

          <button
            type="button"
            data-testid="ge-quick-units-d3-chime-toggle"
            aria-pressed={chimeEnabled}
            data-chime-enabled={chimeEnabled ? 'true' : 'false'}
            onClick={handleToggleMilestoneChime}
            title={
              chimeEnabled
                ? (isAr
                    ? 'إيقاف التنبيه الصوتي عند اختيار شارات حدود ASME'
                    : 'Mute audio chime feedback when selecting ASME milestone pills')
                : (isAr
                    ? 'تفعيل التنبيه الصوتي عند اختيار شارات حدود ASME'
                    : 'Enable audio chime feedback when selecting ASME milestone pills')
            }
            aria-label={
              chimeEnabled
                ? (isAr
                    ? 'التنبيه الصوتي لشارات حدود ASME مفعّل — اضغط للكتم'
                    : 'ASME milestone chime feedback on — click to mute')
                : (isAr
                    ? 'التنبيه الصوتي لشارات حدود ASME مكتوم — اضغط للتفعيل'
                    : 'ASME milestone chime feedback muted — click to enable')
            }
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
              chimeEnabled
                ? 'border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:border-amber-500'
                : 'border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:border-slate-400'
            }`}
          >
            {chimeEnabled ? (
              <Volume2
                className="w-3.5 h-3.5 shrink-0 ge-d3-trend-chime-icon"
                data-pulsing={isChimePulsing ? 'true' : 'false'}
                aria-hidden="true"
              />
            ) : (
              <VolumeX
                className="w-3.5 h-3.5 shrink-0 ge-d3-trend-chime-icon"
                data-pulsing="false"
                aria-hidden="true"
              />
            )}
            <span>
              {chimeEnabled
                ? (isAr ? 'تنبيه: مفعّل' : 'Chime On')
                : (isAr ? 'تنبيه: صامت' : 'Chime Muted')}
            </span>
          </button>
        </div>
      </div>

      {/* D3 SVG Plot */}
      <div className="rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-2.5 overflow-x-auto">
        <div className="relative min-w-[460px]">
          <svg
            ref={trendSvgRef}
            data-testid="ge-quick-units-d3-trend-svg"
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto block select-none"
            role="img"
            aria-label={
              isAr
                ? `مخطط خطي D3 للسُمك مقابل زمن التعريض للمصدر ${isotope.nameEn} وتقنية ${techniqueSpec.id}`
                : `D3 thickness vs exposure time line chart for ${isotope.nameEn} with ${techniqueSpec.id}`
            }
            onMouseMove={(e) => {
              if ((e.target as Element | null)?.closest?.('[data-milestone-trigger="true"]')) {
                setHoveredIdx(null);
                return;
              }
              if (mappedPoints.length === 0) return;
              const svgEl = trendSvgRef.current;
              if (!svgEl) return;
              const rect = svgEl.getBoundingClientRect();
              let svgX = margin.left;
              let svgY = margin.top;
              if (rect.width > 0 && rect.height > 0) {
                svgX = ((e.clientX - rect.left) / rect.width) * svgWidth;
                svgY = ((e.clientY - rect.top) / rect.height) * svgHeight;
              } else if (typeof e.nativeEvent.offsetX === 'number' && e.nativeEvent.offsetX > 0) {
                svgX = e.nativeEvent.offsetX;
                svgY = e.nativeEvent.offsetY;
              } else {
                return;
              }
              if (
                svgX < margin.left - 8 ||
                svgX > svgWidth - margin.right + 8 ||
                svgY < margin.top - 8 ||
                svgY > svgHeight - margin.bottom + 8
              ) {
                return;
              }
              setHoveredMilestoneId(null);
              let nearest = 0;
              let bestDist = Infinity;
              mappedPoints.forEach((pt, idx) => {
                const d = Math.abs(pt.x - svgX);
                if (d < bestDist) {
                  bestDist = d;
                  nearest = idx;
                }
              });
              setHoveredIdx((prev) => (prev === nearest ? prev : nearest));
            }}
            onMouseLeave={() => {
              setHoveredIdx(null);
              setHoveredMilestoneId(null);
              setIsActivePointHighlighted(false);
            }}
          >
          <defs>
            <linearGradient id="ge-d3-thickness-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accentFill} stopOpacity={0.32} />
              <stop offset="100%" stopColor={accentFill} stopOpacity={0.02} />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines & Y Ticks */}
          {yTicks.map((tick, idx) => (
            <g key={`y-${idx}`}>
              <line
                x1={margin.left}
                x2={svgWidth - margin.right}
                y1={tick.pos}
                y2={tick.pos}
                stroke="currentColor"
                strokeOpacity={0.14}
                strokeDasharray="3 3"
              />
              <text
                x={margin.left - 8}
                y={tick.pos + 3}
                textAnchor="end"
                fontSize={10}
                fontFamily="monospace"
                fill="#64748b"
              >
                {formatCompactChartSeconds(tick.value)}
              </text>
            </g>
          ))}

          {/* Vertical Gridlines & X Ticks */}
          {xTicks.map((tick, idx) => (
            <g key={`x-${idx}`}>
              <line
                x1={tick.pos}
                x2={tick.pos}
                y1={margin.top}
                y2={svgHeight - margin.bottom}
                stroke="currentColor"
                strokeOpacity={0.1}
                strokeDasharray="3 3"
              />
              <text
                x={tick.pos}
                y={svgHeight - margin.bottom + 14}
                textAnchor="middle"
                fontSize={10}
                fontFamily="monospace"
                fill="#64748b"
              >
                {unitSystem === 'imperial'
                  ? `${tick.value.toFixed(2)}"`
                  : `${tick.value.toFixed(0)}`}
              </text>
            </g>
          ))}

          {/* Main Axes */}
          <line
            x1={margin.left}
            x2={svgWidth - margin.right}
            y1={svgHeight - margin.bottom}
            y2={svgHeight - margin.bottom}
            stroke="#475569"
            strokeWidth={1.25}
          />
          <line
            x1={margin.left}
            x2={margin.left}
            y1={margin.top}
            y2={svgHeight - margin.bottom}
            stroke="#475569"
            strokeWidth={1.25}
          />

          {/* Axis Unit Labels */}
          <text
            x={margin.left + 6}
            y={margin.top + 10}
            fontSize={10}
            fontFamily="monospace"
            fontWeight="bold"
            fill="#64748b"
          >
            {isAr ? '↑ الزمن (s / m)' : '↑ Exposure Time'}
          </text>
          <text
            data-testid="ge-quick-units-d3-xaxis-label"
            x={svgWidth - margin.right}
            y={svgHeight - 6}
            textAnchor="end"
            fontSize={10}
            fontFamily="monospace"
            fontWeight="bold"
            fill="#64748b"
          >
            {unitSystem === 'imperial'
              ? (isAr ? 'السُمك (in) →' : 'Thickness (in) →')
              : (isAr ? 'السُمك (mm) →' : 'Thickness (mm) →')}
          </text>

          {/* D3 Area & Trend Line */}
          {areaPath && (
            <path
              data-testid="ge-quick-units-d3-trend-area"
              d={areaPath}
              fill="url(#ge-d3-thickness-area-grad)"
            />
          )}
          {linePath && (
            <path
              data-testid="ge-quick-units-d3-trend-line"
              d={linePath}
              fill="none"
              stroke={accentStroke}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* ASME Section V Weld Thickness Milestone Annotations */}
          {mappedMilestones.length > 0 && (
            <g data-testid="ge-quick-units-d3-milestones-layer">
              {mappedMilestones.map((m, mIdx) => {
                const isMilestoneHovered = hoveredMilestoneId === m.milestone.id;
                const isCurrentThreshold = Math.abs(exposureInput.materialThicknessMm - m.milestone.thicknessMm) < 0.15;
                const pillY = m.labelTier === 1 ? margin.top + 4 : 6;
                const labelText = isAr ? m.milestone.shortTagAr : m.milestone.shortTagEn;
                const pillWidth = Math.max(70, labelText.length * 5.8 + 14);
                const pillX = Math.min(
                  svgWidth - margin.right - pillWidth,
                  Math.max(margin.left, m.tagX - pillWidth / 2)
                );
                const pillCenterX = pillX + pillWidth / 2;
                const pillCenterY = pillY + 7.5;
                const pillOrigin = { transformOrigin: `${pillCenterX}px ${pillCenterY}px` };
                const connectorTopY = pillY + 15;
                const markerOrigin = { transformOrigin: `${m.x}px ${m.y}px` };

                return (
                  <g
                    key={m.milestone.id}
                    data-testid={`ge-quick-units-d3-milestone-${m.milestone.id}`}
                    data-milestone-trigger="true"
                    data-hovered={isMilestoneHovered ? 'true' : 'false'}
                    data-active-threshold={isCurrentThreshold ? 'true' : 'false'}
                    className="ge-d3-trend-milestone-group cursor-pointer focus:outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label={
                      isAr
                        ? `${m.milestone.titleAr} — ${m.formattedDuration}`
                        : `${m.milestone.titleEn} — ${m.formattedDuration}`
                    }
                    onMouseEnter={() => {
                      setHoveredIdx(null);
                      setHoveredMilestoneId(m.milestone.id);
                    }}
                    onMouseLeave={(e) => {
                      if (isSummaryCardTarget(e.relatedTarget)) {
                        return;
                      }
                      setHoveredMilestoneId((prev) => (prev === m.milestone.id ? null : prev));
                    }}
                    onFocus={() => {
                      setHoveredIdx(null);
                      setHoveredMilestoneId(m.milestone.id);
                    }}
                    onBlur={(e) => {
                      if (isSummaryCardTarget(e.relatedTarget)) {
                        return;
                      }
                      setHoveredMilestoneId((prev) => (prev === m.milestone.id ? null : prev));
                    }}
                    onClick={() => handleSelectAsmeMilestone(mIdx, m.milestone.thicknessMm)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectAsmeMilestone(mIdx, m.milestone.thicknessMm);
                      }
                    }}
                  >
                    <line
                      x1={m.x}
                      x2={m.x}
                      y1={connectorTopY}
                      y2={svgHeight - margin.bottom}
                      stroke={m.milestone.accentHex}
                      strokeWidth={isMilestoneHovered || isCurrentThreshold ? 1.5 : 1}
                      strokeDasharray="2 3"
                      strokeOpacity={isMilestoneHovered || isCurrentThreshold ? 0.88 : 0.48}
                      pointerEvents="none"
                    />
                    <g
                      key={
                        scaleToggleEpoch > 0
                          ? `pill-enter-${m.milestone.id}-${scaleToggleEpoch}`
                          : `pill-enter-${m.milestone.id}`
                      }
                      style={{
                        ...pillOrigin,
                        animationDelay: `${mIdx * 70}ms`
                      }}
                      className="ge-d3-trend-milestone-pill-enter"
                    >
                      <g style={pillOrigin} className="ge-d3-trend-milestone-pill">
                        <rect
                          x={pillX - 2}
                          y={pillY - 2}
                          width={pillWidth + 4}
                          height={19}
                          rx={5.5}
                          fill={m.milestone.accentHex}
                          stroke={m.milestone.accentHex}
                          strokeWidth={1}
                          pointerEvents="none"
                          data-active-glow={isCurrentThreshold ? 'true' : 'false'}
                          style={{
                            ...pillOrigin,
                            color: m.milestone.accentHex
                          }}
                          className="ge-d3-trend-milestone-pill-glow"
                        />
                        <rect
                          x={pillX}
                          y={pillY}
                          width={pillWidth}
                          height={15}
                          rx={4}
                          fill="#0f172a"
                          fillOpacity={isMilestoneHovered || isCurrentThreshold ? 0.96 : 0.85}
                          stroke={m.milestone.accentHex}
                          strokeWidth={isMilestoneHovered || isCurrentThreshold ? 1.5 : 1}
                          style={{ color: m.milestone.accentHex }}
                          className="ge-d3-trend-milestone-pill-rect"
                        />
                        <text
                          x={pillCenterX}
                          y={pillY + 10.5}
                          textAnchor="middle"
                          fontSize={8.5}
                          fontFamily="monospace"
                          fontWeight="bold"
                          fill={isMilestoneHovered || isCurrentThreshold ? '#ffffff' : m.milestone.accentHex}
                        >
                          {labelText}
                        </text>
                      </g>
                    </g>
                    <circle
                      cx={m.x}
                      cy={m.y}
                      r={10}
                      fill="transparent"
                      pointerEvents="all"
                    />
                    <path
                      d={`M ${m.x} ${m.y - 5} L ${m.x + 5} ${m.y} L ${m.x} ${m.y + 5} L ${m.x - 5} ${m.y} Z`}
                      fill={m.milestone.accentHex}
                      stroke="#ffffff"
                      strokeWidth={1.25}
                      style={markerOrigin}
                      className="ge-d3-trend-milestone-marker"
                    >
                      <title>
                        {`${m.milestone.titleEn} (${m.milestone.codeRef}) → ${m.formattedDuration} · ${m.milestone.ruleSummaryEn}`}
                      </title>
                    </path>
                  </g>
                );
              })}
            </g>
          )}

          {/* Active Operating Point Crosshairs */}
          <line
            x1={activeMapped.x}
            x2={activeMapped.x}
            y1={margin.top}
            y2={svgHeight - margin.bottom}
            stroke="#f59e0b"
            strokeWidth={1}
            strokeDasharray="4 3"
            strokeOpacity={0.7}
          />
          <line
            x1={margin.left}
            x2={activeMapped.x}
            y1={activeMapped.y}
            y2={activeMapped.y}
            stroke="#f59e0b"
            strokeWidth={1}
            strokeDasharray="4 3"
            strokeOpacity={0.7}
          />

          {/* Hovered Sample Point Crosshairs */}
          {hoveredItem && (
            <g data-testid="ge-quick-units-d3-hover-crosshair" pointerEvents="none">
              <line
                x1={hoveredItem.x}
                x2={hoveredItem.x}
                y1={margin.top}
                y2={svgHeight - margin.bottom}
                stroke={accentStroke}
                strokeWidth={1}
                strokeDasharray="3 3"
                strokeOpacity={0.5}
              />
              <line
                x1={margin.left}
                x2={hoveredItem.x}
                y1={hoveredItem.y}
                y2={hoveredItem.y}
                stroke={accentStroke}
                strokeWidth={1}
                strokeDasharray="3 3"
                strokeOpacity={0.5}
              />
            </g>
          )}

          {/* Interactive Sample Points */}
          {mappedPoints.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - idx) === 1;
            const isDimmed = hoveredIdx !== null && !isHovered && !isNeighbor;
            const ptOrigin = { transformOrigin: `${item.x}px ${item.y}px` };
            const isScaleSpringActive = scaleToggleEpoch > 0;
            const ptSpringStyle: React.CSSProperties = isScaleSpringActive
              ? {
                  transformOrigin: `${item.x}px ${item.y}px`,
                  animationDelay: `${idx * 24}ms`
                }
              : ptOrigin;
            return (
              <g
                key={`${item.point.thicknessMm}-${idx}`}
                data-hovered={isHovered ? 'true' : 'false'}
                data-neighbor={isNeighbor ? 'true' : 'false'}
                data-dimmed={isDimmed ? 'true' : 'false'}
                className="ge-d3-trend-point-group cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
              >
                <circle
                  cx={item.x}
                  cy={item.y}
                  r={11}
                  fill="transparent"
                  pointerEvents="all"
                  onClick={() => onSelectThicknessMm(item.point.thicknessMm)}
                />
                <g
                  key={isScaleSpringActive ? `spring-${scaleToggleEpoch}` : 'spring-0'}
                  data-scale-entrance={isScaleSpringActive ? 'true' : 'false'}
                  data-scale-epoch={scaleToggleEpoch}
                  data-scale-mode={scaleMode}
                  style={ptSpringStyle}
                  className={isScaleSpringActive ? 'ge-d3-trend-point-spring-enter' : undefined}
                >
                  <circle
                    cx={item.x}
                    cy={item.y}
                    r={5.5}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth={1.5}
                    pointerEvents="none"
                    style={ptOrigin}
                    className="ge-d3-trend-point-pulse"
                  />
                  <circle
                    cx={item.x}
                    cy={item.y}
                    r={6}
                    fill="#f59e0b"
                    pointerEvents="none"
                    style={ptOrigin}
                    className="ge-d3-trend-point-halo"
                  />
                  <circle
                    cx={item.x}
                    cy={item.y}
                    r={7.5}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth={1.5}
                    pointerEvents="none"
                    style={ptOrigin}
                    className="ge-d3-trend-point-focus-ring"
                  />
                  <circle
                    data-testid={`ge-quick-units-d3-point-${idx}`}
                    data-hovered={isHovered ? 'true' : 'false'}
                    data-neighbor={isNeighbor ? 'true' : 'false'}
                    cx={item.x}
                    cy={item.y}
                    r={3.5}
                    fill={isHovered ? '#f59e0b' : accentStroke}
                    stroke="#0f172a"
                    strokeWidth={isHovered ? 1.5 : 1}
                    style={ptOrigin}
                    className="cursor-pointer ge-d3-trend-point focus:outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label={`${formatThicknessValue(item.point)} — ${item.point.formattedDuration}`}
                    onMouseEnter={() => {
                      setHoveredMilestoneId(null);
                      setHoveredIdx(idx);
                    }}
                    onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                    onFocus={() => {
                      setHoveredMilestoneId(null);
                      setHoveredIdx(idx);
                    }}
                    onBlur={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                    onClick={() => onSelectThicknessMm(item.point.thicknessMm)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectThicknessMm(item.point.thicknessMm);
                      }
                    }}
                  >
                    <title>
                      {`${formatThicknessValue(item.point)} → ${item.point.formattedDuration} (${item.point.exposureSeconds.toFixed(1)}s)`}
                    </title>
                  </circle>
                </g>
              </g>
            );
          })}

          {/* Highlighted Active Operating Point */}
          <g
            data-hovered={isActivePointHighlighted ? 'true' : 'false'}
            className="ge-d3-trend-active-group"
            onMouseEnter={() => setIsActivePointHighlighted(true)}
            onMouseLeave={() => setIsActivePointHighlighted(false)}
          >
            <g
              key={scaleToggleEpoch > 0 ? `active-spring-${scaleToggleEpoch}` : 'active-spring-0'}
              data-scale-entrance={scaleToggleEpoch > 0 ? 'true' : 'false'}
              data-scale-epoch={scaleToggleEpoch}
              data-scale-mode={scaleMode}
              style={
                scaleToggleEpoch > 0
                  ? {
                      transformOrigin: `${activeMapped.x}px ${activeMapped.y}px`,
                      animationDelay: `${Math.min(280, mappedPoints.length * 16)}ms`
                    }
                  : { transformOrigin: `${activeMapped.x}px ${activeMapped.y}px` }
              }
              className={scaleToggleEpoch > 0 ? 'ge-d3-trend-point-spring-enter' : undefined}
            >
              <circle
                cx={activeMapped.x}
                cy={activeMapped.y}
                r={8}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={1.5}
                pointerEvents="none"
                style={{ transformOrigin: `${activeMapped.x}px ${activeMapped.y}px` }}
                className="ge-d3-trend-active-pulse"
              />
              <circle
                cx={activeMapped.x}
                cy={activeMapped.y}
                r={9.5}
                fill="#f59e0b"
                pointerEvents="none"
                style={{ transformOrigin: `${activeMapped.x}px ${activeMapped.y}px` }}
                className="ge-d3-trend-active-halo"
              />
              <circle
                cx={activeMapped.x}
                cy={activeMapped.y}
                r={10.5}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={1.5}
                pointerEvents="none"
                style={{ transformOrigin: `${activeMapped.x}px ${activeMapped.y}px` }}
                className="ge-d3-trend-active-focus-ring"
              />
              <circle
                data-testid="ge-quick-units-d3-active-point"
                data-hovered={isActivePointHighlighted ? 'true' : 'false'}
                cx={activeMapped.x}
                cy={activeMapped.y}
                r={6}
                fill="#f59e0b"
                stroke="#ffffff"
                strokeWidth={2}
                tabIndex={0}
                role="img"
                aria-label={
                  isAr
                    ? `نقطة التشغيل الحالية: ${formatThicknessValue(trend.activePoint)} — ${trend.activePoint.formattedDuration}`
                    : `Active operating point: ${formatThicknessValue(trend.activePoint)} — ${trend.activePoint.formattedDuration}`
                }
                style={{ transformOrigin: `${activeMapped.x}px ${activeMapped.y}px` }}
                className="ge-d3-trend-active-point focus:outline-none"
                onMouseEnter={() => setIsActivePointHighlighted(true)}
                onMouseLeave={() => setIsActivePointHighlighted(false)}
                onFocus={() => setIsActivePointHighlighted(true)}
                onBlur={() => setIsActivePointHighlighted(false)}
              />
            </g>
          </g>
          <text
            data-testid="ge-quick-units-d3-active-label"
            x={activeMapped.x > svgWidth - 180 ? activeMapped.x - 10 : activeMapped.x + 10}
            y={Math.max(margin.top + 12, activeMapped.y - 8)}
            textAnchor={activeMapped.x > svgWidth - 180 ? 'end' : 'start'}
            fontSize={10}
            fontFamily="monospace"
            fontWeight="bold"
            fill="#f59e0b"
          >
            {`${formatThicknessValue(trend.activePoint)} · ${trend.activePoint.formattedDuration}`}
          </text>
          </svg>

          {/* Floating Interactive Hover/Focus Tooltip for Sample Point */}
          {!hoveredMilestone && hoveredItem && (() => {
            const flipLeft = hoveredItem.x > svgWidth * 0.58;
            const flipTop = hoveredItem.y > svgHeight * 0.52;
            const leftPct = (hoveredItem.x / svgWidth) * 100;
            const topPct = (hoveredItem.y / svgHeight) * 100;
            const deltaSec = hoveredItem.point.exposureSeconds - trend.activePoint.exposureSeconds;
            const isAtActive = Math.abs(deltaSec) < 0.05;
            const deltaLabel = isAtActive
              ? (isAr ? 'النقطة الحالية' : 'Active Point')
              : `${deltaSec > 0 ? '+' : ''}${deltaSec.toFixed(1)}s`;

            return (
              <div
                data-testid="ge-quick-units-d3-tooltip"
                data-flip-x={flipLeft ? 'left' : 'right'}
                data-flip-y={flipTop ? 'top' : 'bottom'}
                role="status"
                aria-live="polite"
                dir={isAr ? 'rtl' : 'ltr'}
                style={{
                  left: `${leftPct.toFixed(2)}%`,
                  top: `${topPct.toFixed(2)}%`,
                  transform: `translate(${flipLeft ? 'calc(-100% - 14px)' : '14px'}, ${
                    flipTop ? 'calc(-100% - 12px)' : '12px'
                  })`
                }}
                className="ge-d3-trend-tooltip pointer-events-none absolute z-20 w-52"
              >
                <div
                  style={{
                    transformOrigin: `${flipLeft ? 'right' : 'left'} ${flipTop ? 'bottom' : 'top'}`
                  }}
                  className="ge-d3-trend-tooltip-card rounded-xl border border-slate-700/90 bg-slate-950/95 px-3 py-2 text-[11px] font-mono text-slate-100 shadow-lg tabular-nums"
                >
                  <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-800">
                    <span className="inline-flex items-center gap-1.5 font-bold text-white">
                      <span
                        className="inline-block w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: '#f59e0b' }}
                      />
                      <span>{formatThicknessValue(hoveredItem.point)}</span>
                    </span>
                    <span className="font-bold text-amber-400">
                      {hoveredItem.point.formattedDuration}
                    </span>
                  </div>
                  <div className="pt-1.5 space-y-0.5 text-[10px] text-slate-300">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">
                        {isAr ? 'الزمن الدقيق:' : 'Exact Time:'}
                      </span>
                      <span className="font-semibold text-white">
                        {hoveredItem.point.exposureSeconds.toFixed(1)}s
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">
                        {isAr ? 'الصلب المكافئ:' : 'Eff. Steel:'}
                      </span>
                      <span>{hoveredItem.point.effectiveSteelMm.toFixed(1)} mm</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">
                        {isAr ? 'الفرق عن النشط:' : 'vs Active:'}
                      </span>
                      <span className={isAtActive ? 'text-amber-300 font-semibold' : 'text-sky-300'}>
                        {deltaLabel}
                      </span>
                    </div>
                    <div className="pt-1 text-cyan-400/90">
                      {isAr ? 'اضغط على النقطة لتطبيق السُمك' : 'Click point to apply thickness'}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Floating Interactive Hover/Focus Tooltip for ASME Weld Milestone */}
          {hoveredMilestone && (() => {
            const flipLeft = hoveredMilestone.x > svgWidth * 0.56;
            const flipTop = hoveredMilestone.y > svgHeight * 0.52;
            const leftPct = (hoveredMilestone.x / svgWidth) * 100;
            const topPct = (hoveredMilestone.y / svgHeight) * 100;

            return (
              <div
                data-testid="ge-quick-units-d3-milestone-tooltip"
                data-flip-x={flipLeft ? 'left' : 'right'}
                data-flip-y={flipTop ? 'top' : 'bottom'}
                role="status"
                aria-live="polite"
                dir={isAr ? 'rtl' : 'ltr'}
                style={{
                  left: `${leftPct.toFixed(2)}%`,
                  top: `${topPct.toFixed(2)}%`,
                  transform: `translate(${flipLeft ? 'calc(-100% - 14px)' : '14px'}, ${
                    flipTop ? 'calc(-100% - 12px)' : '12px'
                  })`
                }}
                className="ge-d3-trend-tooltip pointer-events-none absolute z-30 w-60"
              >
                <div
                  style={{
                    transformOrigin: `${flipLeft ? 'right' : 'left'} ${flipTop ? 'bottom' : 'top'}`
                  }}
                  className="ge-d3-trend-tooltip-card rounded-xl border border-slate-700/95 bg-slate-950/95 px-3 py-2 text-[11px] font-mono text-slate-100 shadow-lg tabular-nums"
                >
                  <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-800">
                    <span className="inline-flex items-center gap-1.5 font-bold text-white">
                      <span
                        className="inline-block w-2 h-2 rotate-45 shrink-0"
                        style={{ backgroundColor: hoveredMilestone.milestone.accentHex }}
                      />
                      <span>
                        {isAr ? hoveredMilestone.milestone.titleAr : hoveredMilestone.milestone.titleEn}
                      </span>
                    </span>
                    <span className="font-bold text-amber-400">
                      {hoveredMilestone.formattedDuration}
                    </span>
                  </div>
                  <div className="pt-1.5 space-y-0.5 text-[10px] text-slate-300">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">{hoveredMilestone.milestone.codeRef}</span>
                      <span className="font-semibold text-white">
                        {unitSystem === 'imperial'
                          ? `${hoveredMilestone.milestone.thicknessInches.toFixed(2)} in (${hoveredMilestone.milestone.thicknessMm} mm)`
                          : `${hoveredMilestone.milestone.thicknessMm} mm (${hoveredMilestone.milestone.thicknessInches.toFixed(2)}")`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">
                        {isAr ? 'IQI / حد Ug:' : 'IQI / Max Ug:'}
                      </span>
                      <span className="text-sky-300 font-semibold">
                        {hoveredMilestone.essentialWireIdentity} · ≤{hoveredMilestone.maxAllowedUgMm} mm
                      </span>
                    </div>
                    <div className="pt-0.5 text-slate-300 leading-snug">
                      {isAr ? hoveredMilestone.milestone.ruleSummaryAr : hoveredMilestone.milestone.ruleSummaryEn}
                    </div>
                    <div className="pt-1 text-cyan-400/90">
                      {isAr ? 'اضغط لتطبيق حد السُمك ASME' : 'Click milestone to apply ASME threshold'}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Live Probe / Footer Readout */}
      <div
        data-testid="ge-quick-units-d3-hover-readout"
        className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-300"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Crosshair
            className={`w-3.5 h-3.5 shrink-0 ${
              hoveredItem ? 'text-amber-500' : 'text-sky-500'
            }`}
            aria-hidden="true"
          />
          <span>
            {hoveredItem
              ? (isAr ? 'نقطة المعاينة:' : 'Probed Point:')
              : (isAr ? 'نقطة التشغيل الحالية:' : 'Active Operating Point:')}
          </span>
          <strong className="text-slate-900 dark:text-white tabular-nums">
            {formatThicknessValue(inspectPoint)}
          </strong>
          <span className="text-slate-400">·</span>
          <span className="tabular-nums">
            {isAr ? 'الصلب المكافئ:' : 'Eff. Steel:'} {inspectPoint.effectiveSteelMm.toFixed(1)} mm
          </span>
          <span className="text-slate-400">·</span>
          <strong className="text-amber-600 dark:text-amber-400 tabular-nums">
            {inspectPoint.formattedDuration} ({inspectPoint.exposureSeconds.toFixed(1)}s)
          </strong>
        </div>

        <span className="text-[10px] text-slate-500 dark:text-slate-400">
          {isAr
            ? 'مرّر للمعاينة أو انقر على أي نقطة على المنحنى لتطبيق السُمك مباشرة'
            : 'Hover to inspect or click any point on the curve to apply wall thickness'}
        </span>
      </div>

      {/* ASME Section V Weld Thickness Threshold Milestones Bar & Expandable Article 2 Summary Card */}
      {mappedMilestones.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
          <div
            data-testid="ge-quick-units-d3-milestones-bar"
            className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono"
          >
            <span className="font-bold text-slate-600 dark:text-slate-300 me-1">
              {isAr ? 'حدود لحام ASME V:' : 'ASME Weld Milestones:'}
            </span>
            {mappedMilestones.map((m, mIdx) => {
              const isCurrentThreshold =
                Math.abs(exposureInput.materialThicknessMm - m.milestone.thicknessMm) < 0.15;
              const isHovered = activeSummaryMilestone?.milestone.id === m.milestone.id;
              return (
                <button
                  key={`chip-${m.milestone.id}`}
                  type="button"
                  data-testid={`ge-quick-units-d3-milestone-chip-${m.milestone.id}`}
                  onMouseEnter={() => {
                    setHoveredIdx(null);
                    setHoveredMilestoneId(m.milestone.id);
                  }}
                  onMouseLeave={(e) => {
                    if (isSummaryCardTarget(e.relatedTarget)) {
                      return;
                    }
                    setHoveredMilestoneId((prev) => (prev === m.milestone.id ? null : prev));
                  }}
                  onFocus={() => {
                    setHoveredIdx(null);
                    setHoveredMilestoneId(m.milestone.id);
                  }}
                  onBlur={(e) => {
                    if (isSummaryCardTarget(e.relatedTarget)) {
                      return;
                    }
                    setHoveredMilestoneId((prev) => (prev === m.milestone.id ? null : prev));
                  }}
                  onClick={() => handleSelectAsmeMilestone(mIdx, m.milestone.thicknessMm)}
                  title={`${isAr ? m.milestone.titleAr : m.milestone.titleEn} — ${m.formattedDuration}`}
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border transition cursor-pointer tabular-nums ${
                    isCurrentThreshold || isHovered
                      ? 'bg-slate-900 text-white border-amber-400/70 dark:bg-slate-800'
                      : 'bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                  }`}
                >
                  <span
                    className="inline-block w-1.5 h-1.5 rotate-45 shrink-0"
                    style={{ backgroundColor: m.milestone.accentHex }}
                  />
                  <span className="font-bold">
                    {isAr ? m.milestone.shortTagAr : m.milestone.shortTagEn}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span>{m.formattedDuration}</span>
                </button>
              );
            })}
          </div>

          <div
            ref={summaryCardRef}
            data-testid="ge-quick-units-d3-milestone-summary-shell"
            data-expanded={activeSummaryMilestone ? 'true' : 'false'}
            data-glow-active={activeSummaryMilestone ? 'true' : 'false'}
            style={
              activeSummaryMilestone
                ? ({
                    '--milestone-glow-color': activeSummaryMilestone.milestone.accentHex
                  } as React.CSSProperties)
                : undefined
            }
            className="ge-d3-trend-milestone-summary-shell"
            onMouseEnter={() => {
              if (activeSummaryMilestone) {
                setHoveredMilestoneId(activeSummaryMilestone.milestone.id);
              }
            }}
            onMouseLeave={() => {
              setHoveredMilestoneId(null);
            }}
          >
            <div className="ge-d3-trend-milestone-summary-inner">
              {activeSummaryMilestone && (() => {
                const isPinned = pinnedMilestoneId === activeSummaryMilestone.milestone.id;
                const densityRange =
                  isotope.category === 'xray'
                    ? isAr
                      ? '1.8 – 4.0 H&D (أشعة سينية)'
                      : '1.8 – 4.0 H&D (X-Ray)'
                    : isAr
                      ? '2.0 – 4.0 H&D (جاما)'
                      : '2.0 – 4.0 H&D (Gamma)';

                return (
                  <motion.div
                    key={activeSummaryMilestone.milestone.id}
                    data-testid="ge-quick-units-d3-milestone-summary-card"
                    data-glow-active="true"
                    data-details-expanded={isArticle2DetailsExpanded ? 'true' : 'false'}
                    dir={isAr ? 'rtl' : 'ltr'}
                    initial={{ opacity: 0, y: -10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24, mass: 0.85 }}
                    style={
                      {
                        '--milestone-glow-color': activeSummaryMilestone.milestone.accentHex,
                        borderColor: `${activeSummaryMilestone.milestone.accentHex}66`
                      } as React.CSSProperties
                    }
                    className="ge-d3-trend-milestone-summary-card rounded-xl border bg-white/95 dark:bg-slate-950/90 p-3 text-[11px] font-mono shadow-sm space-y-2.5"
                  >
                    {/* Summary Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-block w-2.5 h-2.5 rotate-45 shrink-0"
                          style={{ backgroundColor: activeSummaryMilestone.milestone.accentHex }}
                        />
                        <span className="font-bold text-slate-900 dark:text-white">
                          {isAr
                            ? activeSummaryMilestone.milestone.titleAr
                            : activeSummaryMilestone.milestone.titleEn}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/35 text-[10px] font-bold text-sky-700 dark:text-sky-300">
                          {isAr
                            ? 'ASME القسم الخامس · المادة 2'
                            : 'ASME Section V · Article 2'}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {activeSummaryMilestone.milestone.thicknessMm} mm (
                          {activeSummaryMilestone.milestone.thicknessInches.toFixed(2)}") →{' '}
                          <strong className="text-amber-600 dark:text-amber-400">
                            {activeSummaryMilestone.formattedDuration}
                          </strong>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          data-testid="ge-quick-units-d3-milestone-summary-ug-badge"
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                            activeSummaryMilestone.passesAsmeUg
                              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                              : 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          {activeSummaryMilestone.passesAsmeUg ? (
                            <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                          ) : (
                            <ShieldAlert className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                          <span>
                            Ug {activeSummaryMilestone.calculatedUgMm.toFixed(3)} ≤{' '}
                            {activeSummaryMilestone.maxAllowedUgMm.toFixed(2)} mm (
                            {activeSummaryMilestone.passesAsmeUg
                              ? isAr
                                ? 'مطابق'
                                : 'PASS'
                              : isAr
                                ? 'متجاوز'
                                : 'EXCEEDS'}
                            )
                          </span>
                        </span>

                        <button
                          type="button"
                          data-testid="ge-quick-units-d3-milestone-glossary-btn"
                          onClick={() => {
                            setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                            openGlossaryTerm('iqi');
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-sky-500/40 bg-sky-500/10 text-[10px] font-bold text-sky-700 dark:text-sky-300 hover:bg-sky-500/20 transition cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{isAr ? 'قاموس المادة 2' : 'Code Glossary'}</span>
                        </button>

                        <button
                          type="button"
                          data-testid="ge-quick-units-d3-milestone-summary-toggle"
                          aria-expanded={isArticle2DetailsExpanded}
                          onClick={() => {
                            setIsArticle2DetailsExpanded((prev) => !prev);
                            setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:border-sky-500/60 transition cursor-pointer"
                        >
                          <span>
                            {isArticle2DetailsExpanded
                              ? isAr
                                ? 'طي بنود المادة 2'
                                : 'Collapse Clauses'
                              : isAr
                                ? 'توسيع بنود المادة 2'
                                : 'Expand Article 2'}
                          </span>
                          {isArticle2DetailsExpanded ? (
                            <ChevronUp className="w-3 h-3 shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                        </button>

                        {isPinned && (
                          <button
                            type="button"
                            data-testid="ge-quick-units-d3-milestone-summary-close"
                            aria-label={isAr ? 'إغلاق ملخص ASME' : 'Close ASME summary'}
                            onClick={() => {
                              setPinnedMilestoneId(null);
                              setHoveredMilestoneId(null);
                              setIsArticle2DetailsExpanded(false);
                            }}
                            className="p-0.5 rounded border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
                          >
                            <X className="w-3 h-3" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Core ASME Section V Article 2 Requirements Grid (Clickable for Glossary Definitions) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[10px]">
                      <button
                        type="button"
                        data-testid="ge-quick-units-d3-req-iqi"
                        onClick={() => {
                          setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                          openGlossaryTerm('iqi');
                        }}
                        className="group text-start rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-2 hover:border-sky-500/60 hover:bg-sky-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-1 font-bold text-slate-500 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
                          <span>
                            {isAr ? 'مؤشر الجودة IQI (T-276 / T-277)' : 'Essential Wire IQI (T-276 / T-277)'}
                          </span>
                          <BookOpen className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                        </div>
                        <div className="mt-0.5 font-bold text-slate-900 dark:text-white">
                          {activeSummaryMilestone.essentialWireIdentity} (
                          {activeSummaryMilestone.essentialWireDiameterMm.toFixed(2)} mm) ·{' '}
                          {activeSummaryMilestone.iqiSetDesignation}
                        </div>
                      </button>

                      <button
                        type="button"
                        data-testid="ge-quick-units-d3-req-ug"
                        onClick={() => {
                          setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                          openGlossaryTerm('ug');
                        }}
                        className="group text-start rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-2 hover:border-amber-500/60 hover:bg-amber-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-1 font-bold text-slate-500 dark:text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">
                          <span>
                            {isAr ? 'حد عدم الوضوح Ug (Table T-274.2)' : 'Max Unsharpness Ug (Table T-274.2)'}
                          </span>
                          <BookOpen className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                        </div>
                        <div className="mt-0.5 font-bold text-slate-900 dark:text-white">
                          ≤ {activeSummaryMilestone.maxAllowedUgMm.toFixed(2)} mm (
                          {(activeSummaryMilestone.maxAllowedUgMm / 25.4).toFixed(3)}")
                        </div>
                      </button>

                      <button
                        type="button"
                        data-testid="ge-quick-units-d3-req-density"
                        onClick={() => {
                          setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                          openGlossaryTerm('density');
                        }}
                        className="group text-start rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-2 hover:border-emerald-500/60 hover:bg-emerald-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-1 font-bold text-slate-500 dark:text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                          <span>
                            {isAr ? 'كثافة الفيلم المقبولة (T-282.1)' : 'Film Density Range (T-282.1)'}
                          </span>
                          <BookOpen className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                        </div>
                        <div className="mt-0.5 font-bold text-slate-900 dark:text-white">
                          {densityRange} ·{' '}
                          {isAr ? 'المستهدف:' : 'Target:'}{' '}
                          {exposureInput.targetOpticalDensity.toFixed(1)} H&D
                        </div>
                      </button>

                      <button
                        type="button"
                        data-testid="ge-quick-units-d3-req-backscatter"
                        onClick={() => {
                          setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                          openGlossaryTerm('backscatter');
                        }}
                        className="group text-start rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-2 hover:border-cyan-500/60 hover:bg-cyan-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-1 font-bold text-slate-500 dark:text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                          <span>
                            {isAr ? 'التشتت الخلفي والمرجع (T-223)' : 'Threshold & Scatter (T-223)'}
                          </span>
                          <BookOpen className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                        </div>
                        <div className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                          {isAr
                            ? activeSummaryMilestone.milestone.ruleSummaryAr
                            : activeSummaryMilestone.milestone.ruleSummaryEn}
                        </div>
                      </button>
                    </div>

                    {/* Expandable Full ASME Section V Article 2 Clauses */}
                    <div
                      data-testid="ge-quick-units-d3-milestone-summary-details"
                      data-details-expanded={isArticle2DetailsExpanded ? 'true' : 'false'}
                      aria-hidden={!isArticle2DetailsExpanded}
                      className="ge-d3-trend-milestone-details-shell"
                    >
                      <div className="ge-d3-trend-milestone-summary-inner">
                        <motion.div
                          initial={false}
                          animate={{
                            opacity: isArticle2DetailsExpanded ? 1 : 0,
                            y: isArticle2DetailsExpanded ? 0 : -6,
                            scale: isArticle2DetailsExpanded ? 1 : 0.975
                          }}
                          transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.85 }}
                          className={`pt-2 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-2 text-[10px] text-slate-600 dark:text-slate-300 ${
                            isArticle2DetailsExpanded ? '' : 'pointer-events-none select-none'
                          }`}
                        >
                          <button
                            type="button"
                            tabIndex={isArticle2DetailsExpanded ? 0 : -1}
                            data-testid="ge-quick-units-d3-clause-technique"
                            onClick={() => {
                              setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                              openGlossaryTerm('technique');
                            }}
                            className="text-start rounded-lg bg-sky-500/5 border border-sky-500/20 hover:border-sky-500/50 p-2 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                          >
                            <div className="flex items-center justify-between gap-1 font-bold text-sky-700 dark:text-sky-300">
                              <span>{isAr ? 'T-271 التقنية والاختراق' : 'T-271 Radiographic Technique'}</span>
                              <BookOpen className="w-3 h-3 shrink-0 opacity-75" aria-hidden="true" />
                            </div>
                            <p className="mt-0.5 leading-relaxed">
                              {isAr
                                ? `التقنية: ${techniqueSpec.id.toUpperCase()} (${trend.wallsPenetrated} جدار) · الصلب المكافئ ${activeSummaryMilestone.effectiveSteelMm.toFixed(1)} مم عند مسافة SFD ${exposureInput.sfdCm} سم.`
                                : `Technique ${techniqueSpec.id.toUpperCase()} (${trend.wallsPenetrated} wall${trend.wallsPenetrated === 2 ? 's' : ''}) · Effective steel ${activeSummaryMilestone.effectiveSteelMm.toFixed(1)} mm at ${exposureInput.sfdCm} cm SFD.`}
                            </p>
                          </button>
                          <button
                            type="button"
                            tabIndex={isArticle2DetailsExpanded ? 0 : -1}
                            data-testid="ge-quick-units-d3-clause-iqi"
                            onClick={() => {
                              setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                              openGlossaryTerm('ug');
                            }}
                            className="text-start rounded-lg bg-amber-500/5 border border-amber-500/20 hover:border-amber-500/50 p-2 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                          >
                            <div className="flex items-center justify-between gap-1 font-bold text-amber-700 dark:text-amber-300">
                              <span>{isAr ? 'T-274.2 / T-277 وضع IQI والوضوح' : 'T-274.2 & T-277 IQI Placement'}</span>
                              <BookOpen className="w-3 h-3 shrink-0 opacity-75" aria-hidden="true" />
                            </div>
                            <p className="mt-0.5 leading-relaxed">
                              {isAr
                                ? `Ug = F·d/D ببؤرة ${isotope.focalSpotMm} مم. يوضع السلك ${activeSummaryMilestone.essentialWireIdentity} جهة المصدر (أو جهة الفيلم مع حرف F عند التعذر).`
                                : `Ug = F·d/D with ${isotope.focalSpotMm} mm focal spot. Place ${activeSummaryMilestone.essentialWireIdentity} source-side (or film-side with lead "F" if inaccessible).`}
                            </p>
                          </button>
                          <button
                            type="button"
                            tabIndex={isArticle2DetailsExpanded ? 0 : -1}
                            data-testid="ge-quick-units-d3-clause-backscatter"
                            onClick={() => {
                              setPinnedMilestoneId(activeSummaryMilestone.milestone.id);
                              openGlossaryTerm('density');
                            }}
                            className="text-start rounded-lg bg-emerald-500/5 border border-emerald-500/20 hover:border-emerald-500/50 p-2 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                          >
                            <div className="flex items-center justify-between gap-1 font-bold text-emerald-700 dark:text-emerald-300">
                              <span>{isAr ? 'T-223 / T-282 التشتت وتفاوت الكثافة' : 'T-223 & T-282 Density & "B" Check'}</span>
                              <BookOpen className="w-3 h-3 shrink-0 opacity-75" aria-hidden="true" />
                            </div>
                            <p className="mt-0.5 leading-relaxed">
                              {isAr
                                ? 'حرف رصاص "B" (13 × 1.5 مم) خلف الكاسيت؛ تفاوت الكثافة المسموح به -15% / +30% مقارنة بجسم IQI (T-282.2).'
                                : 'Mount lead "B" (13 × 1.5 mm) behind cassette per T-223; weld density variation within -15% / +30% of IQI body (T-282.2).'}
                            </p>
                          </button>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Interactive ASME Section V Article 2 Glossary Modal */}
      {activeGlossaryTermId && (() => {
        const normalizedQuery = glossarySearchQuery.trim().toLowerCase();
        const filteredTerms = ASME_ARTICLE2_GLOSSARY_TERMS.filter((entry) => {
          if (!normalizedQuery) return true;
          const haystack = [
            entry.clause,
            entry.termEn,
            entry.termAr,
            entry.definitionEn,
            entry.definitionAr,
            entry.acceptanceEn,
            entry.acceptanceAr,
            entry.formula ?? ''
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });

        const selectedEntry =
          ASME_ARTICLE2_GLOSSARY_TERMS.find((e) => e.id === activeGlossaryTermId) ??
          filteredTerms[0] ??
          ASME_ARTICLE2_GLOSSARY_TERMS[0];

        const contextMilestone =
          activeSummaryMilestone ??
          mappedMilestones.find((m) => Math.abs(exposureInput.materialThicknessMm - m.milestone.thicknessMm) < 0.15) ??
          mappedMilestones[0] ??
          null;

        const renderLiveContextText = (termId: AsmeGlossaryTermId): string => {
          if (!contextMilestone) {
            return isAr
              ? `الإعداد الحالي: ${isotope.nameAr} · تقنية ${techniqueSpec.id.toUpperCase()} · SFD ${exposureInput.sfdCm} سم.`
              : `Active Setup: ${isotope.nameEn} · ${techniqueSpec.id.toUpperCase()} · ${exposureInput.sfdCm} cm SFD.`;
          }
          switch (termId) {
            case 'iqi':
              return isAr
                ? `الحد المختار (${contextMilestone.milestone.thicknessMm} مم): السلك الأساسي ${contextMilestone.essentialWireIdentity} (${contextMilestone.essentialWireDiameterMm.toFixed(2)} مم) · ${contextMilestone.iqiSetDesignation}.`
                : `Selected Threshold (${contextMilestone.milestone.thicknessMm} mm): Essential wire ${contextMilestone.essentialWireIdentity} (${contextMilestone.essentialWireDiameterMm.toFixed(2)} mm) · ${contextMilestone.iqiSetDesignation}.`;
            case 'ug':
              return isAr
                ? `عدم الوضوح المحسوب عند ${contextMilestone.milestone.thicknessMm} مم: Ug = ${contextMilestone.calculatedUgMm.toFixed(3)} مم مقابل الحد الأقصى ${contextMilestone.maxAllowedUgMm.toFixed(2)} مم (${contextMilestone.passesAsmeUg ? 'مطابق' : 'متجاوز'}).`
                : `Calculated Ug at ${contextMilestone.milestone.thicknessMm} mm: ${contextMilestone.calculatedUgMm.toFixed(3)} mm vs. ${contextMilestone.maxAllowedUgMm.toFixed(2)} mm limit (${contextMilestone.passesAsmeUg ? 'PASS' : 'EXCEEDS'}).`;
            case 'density':
              return isAr
                ? `النطاق المطلوب لمصدر ${isotope.chemicalSymbol}: ${isotope.category === 'xray' ? '1.8–4.0 H&D' : '2.0–4.0 H&D'} · المستهدف الحالي: ${exposureInput.targetOpticalDensity.toFixed(1)} H&D.`
                : `Required for ${isotope.chemicalSymbol}: ${isotope.category === 'xray' ? '1.8–4.0 H&D' : '2.0–4.0 H&D'} · Active Target: ${exposureInput.targetOpticalDensity.toFixed(1)} H&D.`;
            case 'backscatter':
              return isAr
                ? `مرجع الحد (${contextMilestone.milestone.codeRef}): ${contextMilestone.milestone.ruleSummaryAr}`
                : `Threshold Context (${contextMilestone.milestone.codeRef}): ${contextMilestone.milestone.ruleSummaryEn}`;
            case 'technique':
              return isAr
                ? `التقنية النشطة: ${techniqueSpec.nameAr} (${trend.wallsPenetrated} جدار) · الصلب المكافئ ${contextMilestone.effectiveSteelMm.toFixed(1)} مم.`
                : `Active Technique: ${techniqueSpec.nameEn} (${trend.wallsPenetrated} wall${trend.wallsPenetrated === 2 ? 's' : ''}) · Eff. steel ${contextMilestone.effectiveSteelMm.toFixed(1)} mm.`;
            case 'sfd':
              return isAr
                ? `المسافة النشطة SFD = ${exposureInput.sfdCm} سم · حجم البؤرة = ${isotope.focalSpotMm} مم · زمن التعريض للحد = ${contextMilestone.formattedDuration}.`
                : `Active SFD = ${exposureInput.sfdCm} cm · Focal Spot = ${isotope.focalSpotMm} mm · Threshold Duration = ${contextMilestone.formattedDuration}.`;
          }
        };

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ge-d3-glossary-modal-title"
            data-testid="ge-quick-units-d3-glossary-modal"
            dir={isAr ? 'rtl' : 'ltr'}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              data-testid="ge-quick-units-d3-glossary-backdrop"
              onClick={closeGlossaryModal}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm cursor-default"
            />
            <div className="ge-d3-glossary-modal-panel relative z-10 w-full max-w-3xl max-h-[88vh] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl flex flex-col">
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/70">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-sky-600 dark:text-sky-400">
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="font-bold">
                      {isAr ? 'ASME القسم الخامس · المادة 2' : 'ASME Section V · Article 2'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {selectedEntry.clause}
                    </span>
                  </div>
                  <h3
                    id="ge-d3-glossary-modal-title"
                    className="text-base font-bold text-slate-900 dark:text-white"
                  >
                    {isAr
                      ? 'القاموس التفاعلي لمتطلبات الفحص الإشعاعي'
                      : 'Interactive ASME Section V Article 2 Glossary'}
                  </h3>
                </div>
                <button
                  type="button"
                  data-testid="ge-quick-units-d3-glossary-close"
                  aria-label={isAr ? 'إغلاق القاموس' : 'Close ASME glossary'}
                  onClick={closeGlossaryModal}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 transition cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Search & Body Split */}
              <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12">
                {/* Left Navigation Column */}
                <div className="md:col-span-5 border-b md:border-b-0 md:border-e border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50/40 dark:bg-slate-950/30">
                  <div className="relative">
                    <Search
                      className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      data-testid="ge-quick-units-d3-glossary-search"
                      value={glossarySearchQuery}
                      onChange={(e) => setGlossarySearchQuery(e.target.value)}
                      placeholder={
                        isAr
                          ? 'ابحث عن بند أو مصطلح (مثال: T-274.2، IQI)...'
                          : 'Filter terms or clauses (e.g. T-274.2, IQI)...'
                      }
                      className="w-full ps-8 pe-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  {filteredTerms.length > 0 ? (
                    <div className="space-y-1.5" role="list">
                      {filteredTerms.map((term) => {
                        const isSelected = term.id === selectedEntry.id;
                        return (
                          <button
                            key={term.id}
                            type="button"
                            data-testid={`ge-quick-units-d3-glossary-term-${term.id}`}
                            aria-pressed={isSelected}
                            onClick={() => setActiveGlossaryTermId(term.id)}
                            className={`w-full text-start px-3 py-2 rounded-lg border transition cursor-pointer ${
                              isSelected
                                ? 'border-sky-500/60 bg-sky-500/10 text-slate-900 dark:text-white'
                                : 'border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                              <span>{term.clause}</span>
                              {isSelected && (
                                <span className="font-bold text-sky-600 dark:text-sky-400">
                                  {isAr ? 'محدد' : 'Active'}
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 text-xs font-bold leading-snug">
                              {isAr ? term.termAr : term.termEn}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-center space-y-2">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {isAr ? 'لا توجد مصطلحات مطابقة لبحثك.' : 'No matching Article 2 terms found.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setGlossarySearchQuery('')}
                        className="px-3 py-1 rounded-md border border-slate-300 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-sky-500 transition cursor-pointer"
                      >
                        {isAr ? 'إعادة ضبط البحث' : 'Reset Filter'}
                      </button>
                    </div>
                  )}
                </div>

                {/* Right Detail Panel */}
                <div
                  data-testid="ge-quick-units-d3-glossary-detail"
                  className="md:col-span-7 p-5 space-y-4 text-xs"
                >
                  <div className="space-y-1 pb-3 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-amber-600 dark:text-amber-400 tabular-nums">
                      <span className="font-bold">{selectedEntry.clause}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {isAr ? 'متطلب معتمد ASME V' : 'ASME V Requirement'}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {isAr ? selectedEntry.termAr : selectedEntry.termEn}
                    </h4>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {isAr ? 'التعريف الهندسي' : 'Technical Definition'}
                    </div>
                    <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                      {isAr ? selectedEntry.definitionAr : selectedEntry.definitionEn}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {isAr ? 'معيار القبول وفق الكود' : 'Code Acceptance Criteria'}
                    </div>
                    <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                      {isAr ? selectedEntry.acceptanceAr : selectedEntry.acceptanceEn}
                    </p>
                  </div>

                  {selectedEntry.formula && (
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2.5 font-mono text-[11px] text-slate-800 dark:text-slate-200 tabular-nums">
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-0.5">
                        {isAr ? 'العلاقة / المرجع القياسي' : 'Governing Equation / Rule'}
                      </div>
                      <div className="font-bold">{selectedEntry.formula}</div>
                    </div>
                  )}

                  <div
                    data-testid="ge-quick-units-d3-glossary-live-context"
                    className="rounded-xl border border-sky-500/30 bg-sky-500/5 px-3 py-2.5 space-y-1"
                  >
                    <div className="text-[10px] font-mono font-bold text-sky-700 dark:text-sky-300">
                      {isAr ? 'الربط مع حساب المخطط الحالي' : 'Applied Chart Calculation Context'}
                    </div>
                    <p className="text-[11px] font-mono text-slate-800 dark:text-slate-200 tabular-nums leading-relaxed">
                      {renderLiveContextText(selectedEntry.id)}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {isAr ? 'توصية ميدانية للمفتش' : 'Field Inspection Guidance'}
                    </div>
                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                      {isAr ? selectedEntry.fieldTipAr : selectedEntry.fieldTipEn}
                    </p>
                  </div>

                  {selectedEntry.relatedIds.length > 0 && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        {isAr ? 'مصطلحات ذات صلة:' : 'Related Terms:'}
                      </span>
                      {selectedEntry.relatedIds.map((relId) => {
                        const relEntry = ASME_ARTICLE2_GLOSSARY_TERMS.find((t) => t.id === relId);
                        if (!relEntry) return null;
                        return (
                          <button
                            key={relId}
                            type="button"
                            data-testid={`ge-quick-units-d3-glossary-related-${relId}`}
                            onClick={() => setActiveGlossaryTermId(relId)}
                            className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-[11px] font-mono font-bold text-slate-700 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-300 transition cursor-pointer whitespace-nowrap shrink-0"
                          >
                            {isAr ? relEntry.shortLabelAr : relEntry.shortLabelEn} ({relEntry.clause})
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};

const CHARACTERISTIC_FILM_COLORS: Record<GeFilmId, string> = {
  d2: '#ec4899',
  d3: '#8b5cf6',
  d4: '#10b981',
  d5: '#0ea5e9',
  d7: '#f59e0b',
  d8: '#ef4444',
  f8: '#06b6d4'
};

interface GeCharacteristicCurvesD3ChartProps {
  exposureInput: GeExposureInput;
  calcResult: GeExposureResult;
  unitSystem: GeUnitSystem;
  isAr: boolean;
  onSelectFilmId: (filmId: GeFilmId) => void;
}

const GeCharacteristicCurvesD3Chart: React.FC<GeCharacteristicCurvesD3ChartProps> = ({
  exposureInput,
  calcResult,
  unitSystem,
  isAr,
  onSelectFilmId
}) => {
  const [scaleMode, setScaleMode] = useState<'linear' | 'log'>('log');
  const [hoveredStepIdx, setHoveredStepIdx] = useState<number | null>(null);
  const [chartSavedConfirmed, setChartSavedConfirmed] = useState<boolean>(false);
  const chartSvgRef = useRef<SVGSVGElement | null>(null);
  const saveChartTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (saveChartTimeoutRef.current) {
        clearTimeout(saveChartTimeoutRef.current);
      }
    };
  }, []);

  const svgWidth = 720;
  const svgHeight = 216;
  const margin = { top: 20, right: 26, bottom: 38, left: 60 };

  const isotope = GE_ISOTOPES[exposureInput.sourceType];
  const materialSpec = GE_MATERIALS[exposureInput.materialId];
  const activeFilm = GE_STRUCTURIX_FILMS[exposureInput.filmId];

  const filmIds = useMemo<GeFilmId[]>(() => {
    const base: GeFilmId[] = ['d4', 'd5', 'd7'];
    if (!base.includes(exposureInput.filmId)) {
      base.unshift(exposureInput.filmId);
    }
    return base;
  }, [exposureInput.filmId]);

  const {
    filmSeriesList,
    xTicks,
    yTicks,
    activeCoord,
    stepThicknessesMm
  } = useMemo(() => {
    const rawSeries = filmIds.map((id) => ({
      film: GE_STRUCTURIX_FILMS[id],
      isActiveFilm: id === exposureInput.filmId,
      color: CHARACTERISTIC_FILM_COLORS[id] || '#38bdf8',
      series: computeThicknessExposureTrendSeries(
        {
          ...exposureInput,
          filmId: id,
          multiFilmConfig: {
            ...(exposureInput.multiFilmConfig ?? { mode: 'single', primaryFilmId: id }),
            mode: 'single',
            primaryFilmId: id
          }
        },
        { steps: 14 }
      )
    }));

    const getXVal = (pt: ThicknessExposureTrendPoint) =>
      unitSystem === 'imperial' ? pt.thicknessInches : pt.thicknessMm;

    const allPts = rawSeries.flatMap((entry) => entry.series.points);
    const minX = d3.min(allPts, getXVal) ?? 1;
    const maxX = Math.max(d3.max(allPts, getXVal) ?? 50, minX + 0.1);
    const activeThicknessVal =
      unitSystem === 'imperial'
        ? Number((exposureInput.materialThicknessMm / 25.4).toFixed(2))
        : exposureInput.materialThicknessMm;

    const xScale = d3
      .scaleLinear()
      .domain([Math.min(minX, activeThicknessVal), Math.max(maxX, activeThicknessVal)])
      .range([margin.left, svgWidth - margin.right]);

    const minSec = Math.max(0.5, (d3.min(allPts, (d) => d.exposureSeconds) ?? 1) * 0.85);
    const maxSec = Math.max(minSec * 2, (d3.max(allPts, (d) => d.exposureSeconds) ?? 60) * 1.15);

    const yScale =
      scaleMode === 'log'
        ? d3
            .scaleLog()
            .domain([minSec, maxSec])
            .range([svgHeight - margin.bottom, margin.top])
            .clamp(true)
        : d3
            .scaleLinear()
            .domain([0, maxSec])
            .nice()
            .range([svgHeight - margin.bottom, margin.top]);

    const lineGen = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX);

    const mappedSeries = rawSeries.map((entry) => {
      const coords = entry.series.points.map((pt) => ({
        point: pt,
        x: xScale(getXVal(pt)),
        y: yScale(Math.max(0.5, pt.exposureSeconds))
      }));
      return {
        ...entry,
        coords,
        pathD: coords.length > 1 ? lineGen(coords) || '' : ''
      };
    });

    const activeEntry =
      mappedSeries.find((s) => s.isActiveFilm) ?? mappedSeries[0];
    const activePt = activeEntry?.series.activePoint;
    const activeX = xScale(activeThicknessVal);
    const activeY = yScale(Math.max(0.5, activePt?.exposureSeconds ?? calcResult.calculatedTotalSeconds));

    return {
      filmSeriesList: mappedSeries,
      xTicks: xScale.ticks(6).map((v) => ({ value: v, pos: xScale(v) })),
      yTicks: yScale.ticks(4).map((v) => ({ value: v, pos: yScale(v) })),
      activeCoord: { x: activeX, y: activeY },
      stepThicknessesMm: rawSeries[0]?.series.points.map((p) => p.thicknessMm) ?? []
    };
  }, [filmIds, exposureInput, unitSystem, scaleMode, calcResult.calculatedTotalSeconds]);

  const hoveredReadout = useMemo(() => {
    if (hoveredStepIdx === null || hoveredStepIdx < 0 || hoveredStepIdx >= stepThicknessesMm.length) {
      return null;
    }
    const basePts = filmSeriesList.map((entry) => ({
      film: entry.film,
      color: entry.color,
      isActiveFilm: entry.isActiveFilm,
      coord: entry.coords[hoveredStepIdx]
    }));
    const refPoint = basePts[0]?.coord?.point;
    if (!refPoint) return null;
    return {
      x: basePts[0].coord.x,
      thicknessLabel:
        unitSystem === 'imperial'
          ? `${refPoint.thicknessInches.toFixed(2)} in`
          : `${refPoint.thicknessMm.toFixed(1)} mm`,
      films: basePts
    };
  }, [hoveredStepIdx, stepThicknessesMm.length, filmSeriesList, unitSystem]);

  const handleSaveCharChartPng = async () => {
    const svgEl = chartSvgRef.current;
    if (!svgEl) return;
    const exportedDate = new Date().toISOString().slice(0, 10);
    const materialLabel = isAr
      ? materialSpec.nameAr.split('(')[0].trim()
      : materialSpec.nameEn.split('(')[0].trim();
    const thicknessStr =
      unitSystem === 'imperial'
        ? `${(exposureInput.materialThicknessMm / 25.4).toFixed(2)} in`
        : `${exposureInput.materialThicknessMm.toFixed(1)} mm`;

    const saved = await exportDossierChartPng(svgEl, {
      title: isAr
        ? 'منحنيات ستركتركس المميزة (GE Characteristic Curves)'
        : 'Exposure Time vs. Thickness (GE Structurix Characteristic Curves)',
      subtitle: `${isotope.chemicalSymbol} · ${activeFilm.code} · SFD ${exposureInput.sfdCm}cm · ${materialLabel}`,
      activeReadout: `${thicknessStr} -> ${calcResult.formattedDuration}`,
      scaleLabel: scaleMode === 'log' ? (isAr ? 'لوغاريتمي' : 'Scale: Log') : (isAr ? 'خطي' : 'Scale: Linear'),
      exportedDate,
      filename: `ge-characteristic-curves-${isotope.id}-${activeFilm.id}-${exportedDate}.png`,
      accentHex: '#b45309',
      sourceWidth: svgWidth,
      sourceHeight: svgHeight
    });

    if (saved) {
      setChartSavedConfirmed(true);
      if (saveChartTimeoutRef.current) {
        clearTimeout(saveChartTimeoutRef.current);
      }
      saveChartTimeoutRef.current = setTimeout(() => setChartSavedConfirmed(false), 2000);
    }
  };

  return (
    <div
      data-testid="ge-characteristic-curves-card"
      className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
          <TrendingUp className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? 'منحنى زمن التعريض مقابل السُمك (GE Characteristic Curves)'
              : 'Exposure Time vs. Thickness Curve (GE Characteristic Curves)'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-500">
            {isotope.nameEn} · {activeFilm.code} · SFD {exposureInput.sfdCm}cm
          </span>

          <button
            type="button"
            data-testid="ge-char-curves-scale-toggle"
            onClick={() => setScaleMode((prev) => (prev === 'log' ? 'linear' : 'log'))}
            className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-amber-500/60 transition cursor-pointer"
          >
            {scaleMode === 'log'
              ? (isAr ? 'مقياس لوغاريتمي (Log)' : 'Scale: Log')
              : (isAr ? 'مقياس خطي (Linear)' : 'Scale: Linear')}
          </button>

          <button
            type="button"
            data-testid="ge-char-curves-save-chart-btn"
            onClick={handleSaveCharChartPng}
            title={
              isAr
                ? 'حفظ منحنيات ستركتركس المميزة كصورة PNG لملف الفحص'
                : 'Save GE Structurix characteristic curves chart as PNG for inspection dossiers'
            }
            aria-label={
              isAr
                ? 'حفظ منحنى زمن التعريض المميز كصورة PNG'
                : 'Save characteristic curves chart as PNG'
            }
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition inline-flex items-center gap-1.5 cursor-pointer ${
              chartSavedConfirmed
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400'
            }`}
          >
            {chartSavedConfirmed ? (
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ImageDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {chartSavedConfirmed
                ? (isAr ? 'تم حفظ المخطط' : 'Chart Saved')
                : (isAr ? 'حفظ المخطط' : 'Save Chart')}
            </span>
          </button>
        </div>
      </div>

      {/* Multi-Film Interactive Legend */}
      <div
        data-testid="ge-char-curves-legend"
        className="flex flex-wrap items-center gap-2 text-[11px] font-mono"
      >
        {filmSeriesList.map((entry) => (
          <button
            key={entry.film.id}
            type="button"
            data-testid={`ge-char-curves-film-btn-${entry.film.id}`}
            onClick={() => onSelectFilmId(entry.film.id)}
            aria-pressed={entry.isActiveFilm}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition cursor-pointer ${
              entry.isActiveFilm
                ? 'border-amber-500/60 bg-amber-500/15 text-slate-900 dark:text-white font-bold shadow-sm'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-slate-400'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: entry.color }}
              aria-hidden="true"
            />
            <span>{entry.film.code.replace('Structurix ', '')}</span>
            <span className="text-[10px] opacity-75">({entry.film.astmClass})</span>
          </button>
        ))}
      </div>

      {/* Multi-Film D3 Characteristic Curve SVG */}
      <div className="relative overflow-x-auto rounded-2xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800">
        <svg
          ref={chartSvgRef}
          data-testid="ge-char-curves-svg"
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto min-w-[500px] select-none"
          role="img"
          aria-label={
            isAr
              ? `منحنيات التعريض المميزة لأفلام ستراكتركس للمصدر ${isotope.nameAr}`
              : `Structurix film characteristic exposure curves for ${isotope.nameEn}`
          }
          onMouseLeave={() => setHoveredStepIdx(null)}
        >
          {/* Horizontal gridlines & Y ticks */}
          {yTicks.map((tick, idx) => (
            <g key={`cy-${idx}`}>
              <line
                x1={margin.left}
                x2={svgWidth - margin.right}
                y1={tick.pos}
                y2={tick.pos}
                stroke="currentColor"
                strokeOpacity={0.14}
                strokeDasharray="3 3"
              />
              <text
                x={margin.left - 8}
                y={tick.pos + 3}
                textAnchor="end"
                fontSize={10}
                fontFamily="monospace"
                fill="#64748b"
              >
                {formatCompactChartSeconds(tick.value)}
              </text>
            </g>
          ))}

          {/* Vertical gridlines & X ticks */}
          {xTicks.map((tick, idx) => (
            <g key={`cx-${idx}`}>
              <line
                x1={tick.pos}
                x2={tick.pos}
                y1={margin.top}
                y2={svgHeight - margin.bottom}
                stroke="currentColor"
                strokeOpacity={0.1}
                strokeDasharray="3 3"
              />
              <text
                x={tick.pos}
                y={svgHeight - margin.bottom + 14}
                textAnchor="middle"
                fontSize={10}
                fontFamily="monospace"
                fill="#64748b"
              >
                {unitSystem === 'imperial'
                  ? `${tick.value.toFixed(2)}"`
                  : `${tick.value.toFixed(0)}`}
              </text>
            </g>
          ))}

          {/* Axes */}
          <line
            x1={margin.left}
            x2={svgWidth - margin.right}
            y1={svgHeight - margin.bottom}
            y2={svgHeight - margin.bottom}
            stroke="#475569"
            strokeWidth={1.3}
          />
          <line
            x1={margin.left}
            x2={margin.left}
            y1={margin.top}
            y2={svgHeight - margin.bottom}
            stroke="#475569"
            strokeWidth={1.3}
          />

          <text x={margin.left + 8} y={margin.top + 10} fill="#64748b" fontSize={10} fontFamily="monospace" fontWeight="bold">
            {isAr ? '↑ زمن التعريض' : '↑ Exposure Time'}
          </text>
          <text
            x={svgWidth - margin.right}
            y={svgHeight - 6}
            fill="#64748b"
            fontSize={10}
            fontFamily="monospace"
            fontWeight="bold"
            textAnchor="end"
          >
            {unitSystem === 'imperial'
              ? (isAr ? 'السُمك (in) →' : 'Thickness (in) →')
              : (isAr ? 'السُمك (mm) →' : 'Thickness (mm) →')}
          </text>

          {/* Real physics-computed Structurix film curves */}
          {filmSeriesList.map((entry) => (
            <g key={entry.film.id}>
              <path
                data-testid={`ge-char-curves-path-${entry.film.id}`}
                d={entry.pathD}
                fill="none"
                stroke={entry.color}
                strokeWidth={entry.isActiveFilm ? 3 : 1.75}
                strokeDasharray={entry.isActiveFilm ? undefined : '5 3'}
                strokeOpacity={entry.isActiveFilm ? 1 : 0.78}
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Hover vertical guideline */}
          {hoveredReadout && (
            <line
              x1={hoveredReadout.x}
              x2={hoveredReadout.x}
              y1={margin.top}
              y2={svgHeight - margin.bottom}
              stroke="#38bdf8"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
          )}

          {/* Hover sample trigger zones */}
          {stepThicknessesMm.map((tMm, idx) => {
            const xCenter = filmSeriesList[0]?.coords[idx]?.x ?? margin.left;
            const prevX = idx > 0 ? (filmSeriesList[0]?.coords[idx - 1]?.x ?? xCenter) : margin.left;
            const nextX =
              idx < stepThicknessesMm.length - 1
                ? (filmSeriesList[0]?.coords[idx + 1]?.x ?? xCenter)
                : svgWidth - margin.right;
            const sliceLeft = idx === 0 ? margin.left : (prevX + xCenter) / 2;
            const sliceRight = idx === stepThicknessesMm.length - 1 ? svgWidth - margin.right : (xCenter + nextX) / 2;
            return (
              <rect
                key={`hover-band-${tMm}-${idx}`}
                data-testid={`ge-char-curves-hover-band-${idx}`}
                x={sliceLeft}
                y={margin.top}
                width={Math.max(4, sliceRight - sliceLeft)}
                height={svgHeight - margin.top - margin.bottom}
                fill="transparent"
                onMouseEnter={() => setHoveredStepIdx(idx)}
              />
            );
          })}

          {/* Active operating point */}
          <circle
            data-testid="ge-char-curves-active-point"
            cx={activeCoord.x}
            cy={activeCoord.y}
            r={6}
            fill="#f59e0b"
            stroke="#ffffff"
            strokeWidth={2}
          />
          <text
            x={activeCoord.x > svgWidth - 200 ? activeCoord.x - 10 : activeCoord.x + 10}
            y={Math.max(margin.top + 14, activeCoord.y - 8)}
            textAnchor={activeCoord.x > svgWidth - 200 ? 'end' : 'start'}
            fill="#f59e0b"
            fontSize={10.5}
            fontWeight="bold"
            fontFamily="monospace"
          >
            {`${activeFilm.code.replace('Structurix ', '')}: ${calcResult.formattedDuration} (${calcResult.effectiveSteelThicknessMm}mm Eq)`}
          </text>
        </svg>
      </div>

      {/* Comparative Readout Strip */}
      <div
        data-testid="ge-char-curves-hover-readout"
        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono tabular-nums"
      >
        <span className="text-slate-600 dark:text-slate-300 font-bold">
          {hoveredReadout
            ? `${isAr ? 'مقارنة عند' : 'Compare @'} ${hoveredReadout.thicknessLabel}:`
            : `${isAr ? 'نقطة التشغيل الحالية:' : 'Operating Point:'} ${calcResult.effectiveSteelThicknessMm} mm Eq`}
        </span>
        <div className="flex flex-wrap items-center gap-3">
          {(hoveredReadout
            ? hoveredReadout.films
            : filmSeriesList.map((entry) => ({
                film: entry.film,
                color: entry.color,
                isActiveFilm: entry.isActiveFilm,
                coord: { point: entry.series.activePoint }
              }))
          ).map((item) => (
            <span key={item.film.id} className="inline-flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className={item.isActiveFilm ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}>
                {item.film.code.replace('Structurix ', '')}:
              </span>
              <strong className={item.isActiveFilm ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-slate-200'}>
                {item.coord?.point.formattedDuration ?? '—'}
              </strong>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

interface GeRadiographicExposureTimeAppProps {
  language: Language;
  onApplyTimeToLab?: (seconds: number) => void;
  onClose?: () => void;
  className?: string;
  initialSource?: GeSourceType;
  initialThicknessMm?: number;
  initialSfdCm?: number;
  initialPbGhostTrailLength?: GePbGhostTrailLength;
  initialPbGhostTrailVisible?: boolean;
}

export const GeRadiographicExposureTimeApp: React.FC<GeRadiographicExposureTimeAppProps> = ({
  language,
  onApplyTimeToLab,
  onClose,
  className = '',
  initialSource = 'ir192',
  initialThicknessMm = 12.0,
  initialSfdCm = 70,
  initialPbGhostTrailLength,
  initialPbGhostTrailVisible,
}) => {
  const isAr = language === 'ar';

  // Measurement Unit System (Metric: mm/cm, Imperial: in/ft)
  const [unitSystem, setUnitSystem] = useState<GeUnitSystem>(() =>
    resolveCalculatorInitialUnitSystem(GE_APP_UNIT_OVERRIDE_KEY)
  );

  useEffect(() => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(GE_APP_UNIT_OVERRIDE_KEY, unitSystem);
      }
    } catch {
      // ignore
    }
  }, [unitSystem]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleGlobalDefaultChange = (event: Event) => {
      const custom = event as CustomEvent<GeUnitSystem>;
      const next = custom.detail ? normalizeUnitSystem(custom.detail) : readDefaultUnitSystem();
      setUnitSystem(next);
    };
    window.addEventListener(DEFAULT_UNIT_SYSTEM_CHANGE_EVENT, handleGlobalDefaultChange);
    return () => {
      window.removeEventListener(DEFAULT_UNIT_SYSTEM_CHANGE_EVENT, handleGlobalDefaultChange);
    };
  }, []);

  // Conversion Log (retains up to 20 entries for workflow distribution D3 analytics; top 5 shown in quick logs)
  const [fullConversionLog, setFullConversionLog] = useState<GeConversionLogEntry[]>(() => {
    try {
      const stored = localStorage.getItem('ge_app_conversion_log');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed.slice(0, 20);
        }
      }
    } catch {
      // ignore
    }
    return [];
  });
  const conversionLog = useMemo(() => fullConversionLog.slice(0, 5), [fullConversionLog]);
  const [showConversionLog, setShowConversionLog] = useState<boolean>(false);
  const [showClearLogConfirm, setShowClearLogConfirm] = useState<boolean>(false);
  const [showQuickUnitsHistory, setShowQuickUnitsHistory] = useState<boolean>(false);
  const unitTogglerRef = useRef<HTMLDivElement | null>(null);
  const quickUnitsHistoryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showConversionLog) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (unitTogglerRef.current && !unitTogglerRef.current.contains(event.target as Node)) {
        setShowConversionLog(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showConversionLog]);

  useEffect(() => {
    if (!showQuickUnitsHistory) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (quickUnitsHistoryRef.current && !quickUnitsHistoryRef.current.contains(event.target as Node)) {
        setShowQuickUnitsHistory(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showQuickUnitsHistory]);

  // Calculator Inputs
  const [sourceType, setSourceType] = useState<GeSourceType>(initialSource);
  const [materialId, setMaterialId] = useState<GeMaterialId>('carbon_steel');
  const [filmId, setFilmId] = useState<GeFilmId>('d7');
  const [technique, setTechnique] = useState<GeTechniqueGeometry>('dwsi_contact');

  // Multi-Film Loading Configuration (ASME Section V T-282.1 / Wide-Latitude)
  const [filmLoadingMode, setFilmLoadingMode] = useState<GeFilmLoadingMode>('single');
  const [secondaryFilmId, setSecondaryFilmId] = useState<GeFilmId>('d7');
  const [hasInterleafScreen, setHasInterleafScreen] = useState<boolean>(false);
  const [wideLatitudeGov, setWideLatitudeGov] = useState<GeWideLatitudeGoverning>('primary_film');
  const [compositeTimeCorrectionFactor, setCompositeTimeCorrectionFactor] = useState<number>(0.55);

  const handleSelectFilmLoadingMode = (nextMode: GeFilmLoadingMode) => {
    setFilmLoadingMode(nextMode);
    if (nextMode === 'dual_different') {
      if (secondaryFilmId === filmId) {
        setSecondaryFilmId(filmId === 'd4' ? 'd7' : 'd4');
      }
      if (wideLatitudeGov === 'primary_film') {
        setWideLatitudeGov('balanced_latitude');
      }
    }
  };

  // Recent Sources tracking (tracks last 3 selected sources)
  const [recentSources, setRecentSources] = useState<GeSourceType[]>(() => {
    try {
      const stored = localStorage.getItem('ge_app_recent_sources');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const validSources: GeSourceType[] = parsed.filter((s: any) => s in GE_ISOTOPES);
          if (validSources.length > 0) {
            return validSources.slice(0, 3);
          }
        }
      }
    } catch {
      // ignore
    }
    return ['ir192', 'se75', 'xray_dir'];
  });

  const selectAndTrackSource = (src: GeSourceType) => {
    setSourceType(src);
    setRecentSources((prev) => {
      const updated = [src, ...prev.filter((s) => s !== src)].slice(0, 3);
      try {
        localStorage.setItem('ge_app_recent_sources', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const [materialThicknessMm, setMaterialThicknessMm] = useState<number>(initialThicknessMm);
  const [weldReinforcementMm, setWeldReinforcementMm] = useState<number>(2.5);
  const [sfdCm, setSfdCm] = useState<number>(initialSfdCm);
  const [pipeOuterDiameterMm, setPipeOuterDiameterMm] = useState<number>(114.3); // 4" pipe

  // Imperial unit conversion getters and helpers
  const thicknessInches = Number((materialThicknessMm / 25.4).toFixed(3));
  const reinforcementInches = Number((weldReinforcementMm / 25.4).toFixed(3));
  const sfdInches = Number((sfdCm / 2.54).toFixed(1));
  const sfdFeet = Number((sfdCm / 30.48).toFixed(2));
  const pipeOdInches = Number((pipeOuterDiameterMm / 25.4).toFixed(2));

  // Handlers for Imperial input edits (which automatically update metric state & triggers calculations)
  const handleThicknessChangeInches = (valIn: number) => {
    const clamped = Math.max(0.08, Math.min(3.5, valIn));
    setMaterialThicknessMm(Number((clamped * 25.4).toFixed(2)));
  };

  const handleReinforcementChangeInches = (valIn: number) => {
    const clamped = Math.max(0, Math.min(0.25, valIn));
    setWeldReinforcementMm(Number((clamped * 25.4).toFixed(2)));
  };

  const handleSfdChangeInches = (valIn: number) => {
    const clamped = Math.max(10, Math.min(60, valIn));
    setSfdCm(Math.round(clamped * 2.54));
  };

  const handlePipeOdChangeInches = (valIn: number) => {
    const clamped = Math.max(1.0, Math.min(14.0, valIn));
    setPipeOuterDiameterMm(Number((clamped * 25.4).toFixed(1)));
  };

  // Source Activity & Decay Inputs
  const [initialActivityCi, setInitialActivityCi] = useState<number>(45);
  // Default calibration date 30 days prior for realistic decay
  const [initialCalibrationDate, setInitialCalibrationDate] = useState<string>('2026-10-06');
  const [measurementDate, setMeasurementDate] = useState<string>('2026-11-05');

  // X-Ray Specifics
  const [tubeKv, setTubeKv] = useState<number>(220);
  const [tubeMa, setTubeMa] = useState<number>(4.0);

  // Quality & Setup
  const [targetOpticalDensity, setTargetOpticalDensity] = useState<number>(2.5);
  const [hasLeadScreens, setHasLeadScreens] = useState<boolean>(true);
  const [hasCollimator, setHasCollimator] = useState<boolean>(true);

  // Active Timer State
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(0);
  const [isTimerCompleted, setIsTimerCompleted] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const timerIntervalRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Technique Card Modal
  const [showTechniqueSheetModal, setShowTechniqueSheetModal] = useState<boolean>(false);
  const [copiedTechniqueSummary, setCopiedTechniqueSummary] = useState<boolean>(false);

  // PDF Report Export State
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [pdfSuccessMessage, setPdfSuccessMessage] = useState<string | null>(null);

  // Keyboard Shortcuts UI & Scoped Dispatch State
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState<boolean>(false);
  const [lastShortcutFeedback, setLastShortcutFeedback] = useState<string | null>(null);
  const appContainerRef = useRef<HTMLDivElement | null>(null);
  const presetSearchInputRef = useRef<HTMLInputElement | null>(null);
  const handledShortcutEventsRef = useRef<WeakSet<Event>>(new WeakSet());
  const shortcutFeedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (shortcutFeedbackTimeoutRef.current) {
        clearTimeout(shortcutFeedbackTimeoutRef.current);
      }
    };
  }, []);

  // Interactive Scrub Probe along Live Beam Intensity Decay Overlay
  const [beamHoverNormX, setBeamHoverNormX] = useState<number | null>(null);

  // 4D Time-Based Isotope Decay Animation Overlay State
  const [showBeamOverlay, setShowBeamOverlay] = useState<boolean>(true);
  const [showLeadScreenOverlay, setShowLeadScreenOverlay] = useState<boolean>(true);
  const [showPbPhotoelectronPaths, setShowPbPhotoelectronPaths] = useState<boolean>(() =>
    readInitialPbPhotoelectronPathsState()
  );
  useEffect(() => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY, String(showPbPhotoelectronPaths));
      }
    } catch {
      // ignore storage write issues
    }
  }, [showPbPhotoelectronPaths]);
  const [pbGhostTrailLength, setPbGhostTrailLength] = useState<GePbGhostTrailLength>(
    () => initialPbGhostTrailLength ?? readInitialPbGhostTrailLength()
  );
  useEffect(() => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(GE_PB_GHOST_TRAIL_LENGTH_STORAGE_KEY, pbGhostTrailLength);
      }
    } catch {
      // ignore storage write issues
    }
  }, [pbGhostTrailLength]);
  const [showPbGhostTrails, setShowPbGhostTrails] = useState<boolean>(
    () => initialPbGhostTrailVisible ?? readInitialPbGhostTrailVisible()
  );
  useEffect(() => {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(GE_PB_GHOST_TRAIL_VISIBLE_STORAGE_KEY, String(showPbGhostTrails));
      }
    } catch {
      // ignore storage write issues
    }
  }, [showPbGhostTrails]);
  const [hasInteractedWithGhostTrails, setHasInteractedWithGhostTrails] = useState<boolean>(false);
  const pbGhostTrailConfig = useMemo(
    () => getPbGhostTrailAnimationConfig(pbGhostTrailLength),
    [pbGhostTrailLength]
  );
  const [hasInteractedWithPbPaths, setHasInteractedWithPbPaths] = useState<boolean>(false);
  const [showPbPhysicsTooltip, setShowPbPhysicsTooltip] = useState<boolean>(false);
  const [showWeldProfileOverlay, setShowWeldProfileOverlay] = useState<boolean>(true);
  const [showBeerLambertCurve, setShowBeerLambertCurve] = useState<boolean>(true);
  const [hasInteractedWithBeerLambertCurve, setHasInteractedWithBeerLambertCurve] = useState<boolean>(false);
  const [isColorBlindMode, setIsColorBlindMode] = useState<boolean>(false);
  const [crossSectionViewport, setCrossSectionViewport] = useState<GeCrossSectionViewport>(
    GE_DEFAULT_CROSS_SECTION_VIEWPORT
  );
  const beamSvgRef = useRef<SVGSVGElement | null>(null);
  const panDragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
    moved: boolean;
  } | null>(null);
  const [is4dViewActive, setIs4dViewActive] = useState<boolean>(false);
  const [is4dPlaying, setIs4dPlaying] = useState<boolean>(false);
  const [playbackSpeed4d, setPlaybackSpeed4d] = useState<0.5 | 1 | 2>(1);
  const [dayOffset4d, setDayOffset4d] = useState<number>(30);

  // Real-Time Primary Exposure 4D Isotope Decay Playback State
  const [isRealtime4dPlaying, setIsRealtime4dPlaying] = useState<boolean>(false);
  const [realtime4dSpeed, setRealtime4dSpeed] = useState<0.5 | 1 | 2>(1);
  const [realtime4dHorizonHalfLives, setRealtime4dHorizonHalfLives] = useState<2 | 3 | 5>(3);

  // Quick Industry Presets Categorized Tabs, Complexity Filter, Dropdown & Search Filter State
  const [presetCategoryTab, setPresetCategoryTab] = useState<GeCustomPresetCategory>('pipe');
  const [presetComplexityFilter, setPresetComplexityFilter] = useState<GePresetComplexityFilter>('all');
  const [activePresetId, setActivePresetId] = useState<GePresetId | null>(null);
  const [presetSearchQuery, setPresetSearchQuery] = useState<string>(() =>
    readPresetSearchQueryFromStorage()
  );
  useEffect(() => {
    writePresetSearchQueryToStorage(presetSearchQuery);
  }, [presetSearchQuery]);

  // Custom User Saved Presets & User-Defined Categories State (persisted in localStorage)
  const [customPresets, setCustomPresets] = useState<GeCustomUserPreset[]>(() =>
    readCustomUserPresetsFromStorage()
  );
  const [userPresetCategories, setUserPresetCategories] = useState<GeCustomPresetCategoryMeta[]>(
    () => readCustomPresetCategoriesFromStorage()
  );
  const [builtinCategoryColors, setBuiltinCategoryColors] = useState<GeBuiltinCategoryColorMap>(
    () => readBuiltinCategoryColorsFromStorage()
  );
  const [categorySortOrder, setCategorySortOrder] = useState<GeCategorySortOrder>(() =>
    readCategorySortOrderFromStorage()
  );
  useEffect(() => {
    writeCategorySortOrderToStorage(categorySortOrder);
  }, [categorySortOrder]);
  const allPresetCategories = useMemo<GeCustomPresetCategoryMeta[]>(
    () => [
      ...GE_CUSTOM_PRESET_CATEGORIES.map((cat) => {
        const override = builtinCategoryColors[cat.id];
        return override
          ? { ...cat, color: override.color, customHex: override.customHex }
          : cat;
      }),
      ...userPresetCategories,
    ],
    [userPresetCategories, builtinCategoryColors]
  );
  const sortedPresetCategories = useMemo<GeCustomPresetCategoryMeta[]>(
    () => sortPresetCategories(allPresetCategories, categorySortOrder, isAr, customPresets),
    [allPresetCategories, categorySortOrder, isAr, customPresets]
  );
  const [showCategoryManager, setShowCategoryManager] = useState<boolean>(true);
  const [newCategoryNameInput, setNewCategoryNameInput] = useState<string>('');
  const [newCategoryColor, setNewCategoryColor] = useState<GeCustomCategoryColor>('sky');
  const [newCategoryCustomHex, setNewCategoryCustomHex] = useState<string>('');
  const [editingColorCategoryId, setEditingColorCategoryId] = useState<string | null>(null);
  const [renamingCategoryId, setRenamingCategoryId] = useState<string | null>(null);
  const [renamingCategoryName, setRenamingCategoryName] = useState<string>('');
  const [categoryFeedback, setCategoryFeedback] = useState<{
    type: 'saved' | 'deleted' | 'error';
    message: string;
  } | null>(null);
  const categoryFeedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const newCategoryNameInputRef = useRef<HTMLInputElement | null>(null);
  const customPresetNameInputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    return () => {
      if (categoryFeedbackTimeoutRef.current) {
        clearTimeout(categoryFeedbackTimeoutRef.current);
      }
    };
  }, []);
  const [activeCustomPresetId, setActiveCustomPresetId] = useState<string | null>(null);
  const [customPresetNameInput, setCustomPresetNameInput] = useState<string>('');
  const [customPresetCategoryInput, setCustomPresetCategoryInput] =
    useState<GeCustomPresetCategory>('pipe');
  const [customPresetCategoryFilter, setCustomPresetCategoryFilter] =
    useState<'all' | GeCustomPresetCategory>('all');
  const [renamingCustomPresetId, setRenamingCustomPresetId] = useState<string | null>(null);
  const [renamingCustomPresetName, setRenamingCustomPresetName] = useState<string>('');
  const [pendingDeleteCustomPreset, setPendingDeleteCustomPreset] =
    useState<GeCustomUserPreset | null>(null);
  const [customPresetFeedback, setCustomPresetFeedback] = useState<{
    type: 'saved' | 'applied' | 'deleted' | 'error';
    message: string;
  } | null>(null);
  const [batchPresetsExportConfirmed, setBatchPresetsExportConfirmed] = useState<boolean>(false);
  const customPresetFeedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const batchPresetsExportTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (customPresetFeedbackTimeoutRef.current) {
        clearTimeout(customPresetFeedbackTimeoutRef.current);
      }
      if (batchPresetsExportTimeoutRef.current) {
        clearTimeout(batchPresetsExportTimeoutRef.current);
      }
    };
  }, []);
  useEffect(() => {
    if (!pendingDeleteCustomPreset) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPendingDeleteCustomPreset(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingDeleteCustomPreset]);

  // Ultrasonic Longitudinal Waves Simulation Option inside #ge-exposure-calculator-app
  const [showLongitudinalWaveSim, setShowLongitudinalWaveSim] = useState<boolean>(false);

  // Audio tone helper
  const playBeep = (freq: number = 880, durationMs: number = 180) => {
    if (!soundEnabled) return;
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + durationMs / 1000);
    } catch {
      // Audio not permitted or running in test environment
    }
  };

  // Compute Results dynamically
  const exposureInput: GeExposureInput = useMemo(() => {
    const multiFilmConfig: GeMultiFilmConfig = {
      mode: filmLoadingMode,
      primaryFilmId: filmId,
      secondaryFilmId: filmLoadingMode !== 'single' ? secondaryFilmId : undefined,
      hasInterleafLeadScreen: hasInterleafScreen,
      wideLatitudeGoverning: wideLatitudeGov,
      compositeTimeCorrectionFactor:
        filmLoadingMode === 'dual_composite' ? compositeTimeCorrectionFactor : undefined
    };

    return {
      sourceType,
      materialId,
      filmId,
      technique,
      materialThicknessMm,
      weldReinforcementMm,
      sfdCm,
      pipeOuterDiameterMm: technique.includes('dw') || technique === 'swsi_panoramic' ? pipeOuterDiameterMm : undefined,
      initialActivityCi,
      initialCalibrationDate,
      measurementDate,
      tubeKv,
      tubeMa,
      targetOpticalDensity,
      hasLeadScreens,
      hasCollimator,
      multiFilmConfig
    };
  }, [
    sourceType,
    materialId,
    filmId,
    technique,
    materialThicknessMm,
    weldReinforcementMm,
    sfdCm,
    pipeOuterDiameterMm,
    initialActivityCi,
    initialCalibrationDate,
    measurementDate,
    tubeKv,
    tubeMa,
    targetOpticalDensity,
    hasLeadScreens,
    hasCollimator,
    filmLoadingMode,
    secondaryFilmId,
    hasInterleafScreen,
    wideLatitudeGov,
    compositeTimeCorrectionFactor
  ]);

  const calcResult: GeExposureResult = useMemo(
    () => calculateGeRadiographicExposure(exposureInput),
    [exposureInput]
  );

  const singleBaselineResult: GeExposureResult = useMemo(
    () =>
      exposureInput.multiFilmConfig?.mode === 'single'
        ? calcResult
        : calculateGeRadiographicExposure({
            ...exposureInput,
            multiFilmConfig: {
              mode: 'single',
              primaryFilmId: filmId,
            },
          }),
    [exposureInput, calcResult, filmId]
  );

  // Live Beer-Lambert / HVL Beam Intensity Decay Profile along the Exposure Path
  const beamDecayProfile: BeamDecayProfile = useMemo(() => {
    return computeBeamDecayProfile({
      sourceType,
      materialId,
      technique,
      materialThicknessMm,
      weldReinforcementMm
    });
  }, [sourceType, materialId, technique, materialThicknessMm, weldReinforcementMm]);

  const beamDecayProbePoint: BeamDecayPoint | null = useMemo(() => {
    if (beamHoverNormX === null) return null;
    return interpolateBeamDecayAtNorm(beamDecayProfile, beamHoverNormX);
  }, [beamDecayProfile, beamHoverNormX]);

  const shift4d: Ge4dDecayShiftSnapshot = useMemo(
    () => compute4dDecayShiftSnapshot(exposureInput, beamDecayProfile, dayOffset4d),
    [exposureInput, beamDecayProfile, dayOffset4d]
  );

  const realtime4dSnapshot = useMemo(() => {
    const isotopeSpec = GE_ISOTOPES[sourceType];
    const isGamma = isotopeSpec.category === 'gamma' && isotopeSpec.halfLifeDays > 0;
    const halfLifeDays = isGamma ? isotopeSpec.halfLifeDays : 365;
    const maxDays = isGamma ? Math.max(2, Math.round(halfLifeDays * realtime4dHorizonHalfLives)) : 180;
    const currentDay = Math.max(0, Math.min(maxDays, calcResult.decayDaysElapsed));
    const baseCalib = Number.isNaN(new Date(`${initialCalibrationDate}T00:00:00Z`).getTime())
      ? '2026-10-06'
      : initialCalibrationDate;
    const day0Res = calculateGeRadiographicExposure({
      ...exposureInput,
      initialCalibrationDate: baseCalib,
      measurementDate: baseCalib
    });
    const exposureMultiplier = Number(
      (calcResult.calculatedTotalSeconds / Math.max(0.01, day0Res.calculatedTotalSeconds)).toFixed(2)
    );
    const percentRemaining = isGamma ? Number((calcResult.decayFractionRemaining * 100).toFixed(1)) : 100;
    const halfLivesElapsed = isGamma ? Number((currentDay / halfLifeDays).toFixed(2)) : 0;

    // Mini exponential 4D waveform geometry (220x32 SVG)
    const w = 220;
    const h = 32;
    const padX = 4;
    const padY = 4;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;
    const curvePts: string[] = [];
    for (let i = 0; i <= 32; i++) {
      const fracX = i / 32;
      const d = fracX * maxDays;
      const yFrac = isGamma ? Math.pow(0.5, d / halfLifeDays) : 1;
      const px = padX + fracX * innerW;
      const py = padY + (1 - yFrac) * innerH;
      curvePts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    const markerFracX = maxDays > 0 ? Math.max(0, Math.min(1, currentDay / maxDays)) : 0;
    const markerFracY = isGamma ? Math.pow(0.5, currentDay / halfLifeDays) : 1;
    const markerX = Number((padX + markerFracX * innerW).toFixed(1));
    const markerY = Number((padY + (1 - markerFracY) * innerH).toFixed(1));

    return {
      isGamma,
      halfLifeDays,
      maxDays,
      currentDay,
      baseCalib,
      day0Seconds: day0Res.calculatedTotalSeconds,
      exposureMultiplier,
      percentRemaining,
      halfLivesElapsed,
      sparklinePath: curvePts.join(' '),
      markerX,
      markerY
    };
  }, [
    sourceType,
    realtime4dHorizonHalfLives,
    calcResult.decayDaysElapsed,
    calcResult.calculatedTotalSeconds,
    calcResult.decayFractionRemaining,
    initialCalibrationDate,
    exposureInput
  ]);

  const handleRealtime4dDayChange = (targetDay: number) => {
    const clamped = Math.max(0, Math.min(realtime4dSnapshot.maxDays, Math.round(targetDay)));
    setMeasurementDate(addDaysIsoDate(realtime4dSnapshot.baseCalib, clamped));
  };

  // Stop real-time 4D playback if source switches to non-decaying X-ray tube
  useEffect(() => {
    if (!realtime4dSnapshot.isGamma && isRealtime4dPlaying) {
      setIsRealtime4dPlaying(false);
    }
  }, [realtime4dSnapshot.isGamma, isRealtime4dPlaying]);

  // Real-time 4D Isotope Decay Auto-Playback Loop (directly drives measurementDate & calcResult)
  useEffect(() => {
    if (!isRealtime4dPlaying || !realtime4dSnapshot.isGamma) return;
    const maxDays = realtime4dSnapshot.maxDays;
    const baseCalib = realtime4dSnapshot.baseCalib;
    const baseMs = new Date(`${baseCalib}T00:00:00Z`).getTime();
    const stepDays = Math.max(1, Math.round((maxDays / 60) * realtime4dSpeed));
    const timer = setInterval(() => {
      setMeasurementDate((prevDate) => {
        const parsedMs = new Date(`${prevDate}T00:00:00Z`).getTime();
        const prevDays = Number.isNaN(parsedMs) ? 0 : Math.max(0, Math.round((parsedMs - baseMs) / 86400000));
        const nextDays = prevDays + stepDays > maxDays ? 0 : prevDays + stepDays;
        return addDaysIsoDate(baseCalib, nextDays);
      });
    }, 180);
    if (typeof (timer as { unref?: () => void }).unref === 'function') {
      (timer as { unref: () => void }).unref();
    }
    return () => clearInterval(timer);
  }, [
    isRealtime4dPlaying,
    realtime4dSnapshot.isGamma,
    realtime4dSnapshot.maxDays,
    realtime4dSnapshot.baseCalib,
    realtime4dSpeed
  ]);

  // Clamp 4D offset when isotope horizon shrinks
  useEffect(() => {
    if (dayOffset4d > shift4d.maxHorizonDays) {
      setDayOffset4d(shift4d.maxHorizonDays);
    }
  }, [dayOffset4d, shift4d.maxHorizonDays]);

  // 4D Time-Based Decay Auto-Playback Loop
  useEffect(() => {
    if (!is4dViewActive || !is4dPlaying) return;
    const stepDays = Math.max(1, Math.round((shift4d.maxHorizonDays / 60) * playbackSpeed4d));
    const timer = setInterval(() => {
      setDayOffset4d((prev) => {
        const next = prev + stepDays;
        return next > shift4d.maxHorizonDays ? 0 : next;
      });
    }, 180);
    if (typeof (timer as { unref?: () => void }).unref === 'function') {
      (timer as { unref: () => void }).unref();
    }
    return () => clearInterval(timer);
  }, [is4dViewActive, is4dPlaying, playbackSpeed4d, shift4d.maxHorizonDays]);

  // Non-passive wheel listener on the material cross-section SVG for cursor-anchored scroll-to-zoom
  useEffect(() => {
    const svgEl = beamSvgRef.current;
    if (!svgEl || !showBeamOverlay) return;

    const handleWheelZoom = (e: WheelEvent) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      e.stopPropagation();

      const rect = svgEl.getBoundingClientRect();
      let relX = 0.5051;
      let relY = 0.4823;
      if (rect.width > 0 && rect.height > 0) {
        relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      } else if (e.clientX > 0 || e.clientY > 0) {
        relX = Math.max(0, Math.min(1, e.clientX / GE_CROSS_SECTION_BASE_WIDTH));
        relY = Math.max(0, Math.min(1, e.clientY / GE_CROSS_SECTION_BASE_HEIGHT));
      }

      setCrossSectionViewport((prev) => computeZoomedCrossSectionViewport(prev, e.deltaY, relX, relY));
    };

    svgEl.addEventListener('wheel', handleWheelZoom, { passive: false });
    return () => {
      svgEl.removeEventListener('wheel', handleWheelZoom);
    };
  }, [showBeamOverlay]);

  const handleStepCrossSectionZoom = (direction: 'in' | 'out' | 'reset') => {
    if (direction === 'reset') {
      setCrossSectionViewport(GE_DEFAULT_CROSS_SECTION_VIEWPORT);
      return;
    }
    const syntheticDeltaY = direction === 'in' ? -120 : 120;
    setCrossSectionViewport((prev) => computeZoomedCrossSectionViewport(prev, syntheticDeltaY));
  };

  const handleToggle4dView = () => {
    setIs4dViewActive((prev) => {
      const next = !prev;
      if (next) {
        const clampedCurrent = Math.max(0, Math.min(shift4d.maxHorizonDays, calcResult.decayDaysElapsed || 30));
        setDayOffset4d(clampedCurrent);
      } else {
        setIs4dPlaying(false);
      }
      return next;
    });
  };

  const toggleUnitSystem = (targetUnit: GeUnitSystem) => {
    if (targetUnit !== unitSystem) {
      const entry: GeConversionLogEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        fromUnit: unitSystem,
        toUnit: targetUnit,
        thicknessMm: Number(materialThicknessMm.toFixed(1)),
        thicknessInches,
        sfdCm,
        sfdInches,
        sfdFeet,
        sourceType,
        sourceLabel: GE_ISOTOPES[sourceType].chemicalSymbol,
        calculatedTotalSeconds: calcResult.calculatedTotalSeconds,
        formattedDuration: calcResult.formattedDuration
      };

      setFullConversionLog((prev) => {
        const updated = [entry, ...prev].slice(0, 20);
        try {
          localStorage.setItem('ge_app_conversion_log', JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
    }

    setUnitSystem(targetUnit);
  };

  const handleClearConversionLog = () => {
    setFullConversionLog([]);
    setShowClearLogConfirm(false);
    try {
      localStorage.removeItem('ge_app_conversion_log');
    } catch {
      // ignore
    }
  };

  const handleRestoreConversionEntry = (entry: GeConversionLogEntry) => {
    setMaterialThicknessMm(entry.thicknessMm);
    setSfdCm(entry.sfdCm);
    setUnitSystem(entry.toUnit);
    setShowConversionLog(false);
    setShowQuickUnitsHistory(false);
  };

  const [resetConfirmed, setResetConfirmed] = useState<boolean>(false);
  const [unitsResetConfirmed, setUnitsResetConfirmed] = useState<boolean>(false);
  const [csvExportedConfirmed, setCsvExportedConfirmed] = useState<boolean>(false);
  const [exposureCsvLog, setExposureCsvLog] = useState<GeExposureCsvSnapshot[]>([]);
  const [exposureCsvLoggedConfirmed, setExposureCsvLoggedConfirmed] = useState<boolean>(false);
  const [jsonExportedConfirmed, setJsonExportedConfirmed] = useState<boolean>(false);
  const [standaloneJsonExportedConfirmed, setStandaloneJsonExportedConfirmed] = useState<boolean>(false);
  const [conversionPdfExportedConfirmed, setConversionPdfExportedConfirmed] = useState<boolean>(false);
  const [copiedUnitsConfirmed, setCopiedUnitsConfirmed] = useState<boolean>(false);
  const [unitTransitionPulse, setUnitTransitionPulse] = useState<boolean>(false);
  const unitsResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const csvExportTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exposureCsvTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const jsonExportTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const standaloneJsonExportTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const conversionPdfExportTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyUnitsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unitTransitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevUnitSystemRef = useRef<GeUnitSystem>(unitSystem);

  useEffect(() => {
    if (prevUnitSystemRef.current !== unitSystem) {
      prevUnitSystemRef.current = unitSystem;
      setUnitTransitionPulse(true);
      if (unitTransitionTimeoutRef.current) {
        clearTimeout(unitTransitionTimeoutRef.current);
      }
      unitTransitionTimeoutRef.current = setTimeout(() => setUnitTransitionPulse(false), 550);
    }
  }, [unitSystem]);

  useEffect(() => {
    return () => {
      if (unitsResetTimeoutRef.current) {
        clearTimeout(unitsResetTimeoutRef.current);
      }
      if (csvExportTimeoutRef.current) {
        clearTimeout(csvExportTimeoutRef.current);
      }
      if (exposureCsvTimeoutRef.current) {
        clearTimeout(exposureCsvTimeoutRef.current);
      }
      if (jsonExportTimeoutRef.current) {
        clearTimeout(jsonExportTimeoutRef.current);
      }
      if (standaloneJsonExportTimeoutRef.current) {
        clearTimeout(standaloneJsonExportTimeoutRef.current);
      }
      if (conversionPdfExportTimeoutRef.current) {
        clearTimeout(conversionPdfExportTimeoutRef.current);
      }
      if (copyUnitsTimeoutRef.current) {
        clearTimeout(copyUnitsTimeoutRef.current);
      }
      if (unitTransitionTimeoutRef.current) {
        clearTimeout(unitTransitionTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyQuickUnits = async () => {
    const formattedText =
      unitSystem === 'metric'
        ? `Thickness (t): ${materialThicknessMm.toFixed(1)} mm · SFD: ${sfdCm} cm`
        : `Thickness (t): ${thicknessInches}" · SFD: ${sfdInches}" (${sfdFeet} ft)`;

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(formattedText);
      } else if (typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = formattedText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand?.('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // ignore in restricted environments
    }

    setCopiedUnitsConfirmed(true);
    if (copyUnitsTimeoutRef.current) {
      clearTimeout(copyUnitsTimeoutRef.current);
    }
    copyUnitsTimeoutRef.current = setTimeout(() => setCopiedUnitsConfirmed(false), 2000);
  };

  const handleExportConversionLogCsv = () => {
    if (conversionLog.length === 0) return;
    const csvContent = buildConversionLogCsv(conversionLog);
    const filename = `ge-conversion-log-${new Date().toISOString().slice(0, 10)}.csv`;

    try {
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
        ? URL.createObjectURL(blob)
        : `data:text/csv;charset=utf-8,${encodeURIComponent(csvContent)}`;

      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function' && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
    } catch {
      // ignore in restricted environments
    }

    setCsvExportedConfirmed(true);
    if (csvExportTimeoutRef.current) {
      clearTimeout(csvExportTimeoutRef.current);
    }
    csvExportTimeoutRef.current = setTimeout(() => setCsvExportedConfirmed(false), 2000);
  };

  const handleLogExposureToCsv = () => {
    const isotope = GE_ISOTOPES[sourceType];
    const material = GE_MATERIALS[materialId];
    const filmCode =
      calcResult.isMultiFilm && calcResult.secondaryFilmSpec
        ? `${calcResult.primaryFilmSpec.code}+${calcResult.secondaryFilmSpec.code}`
        : calcResult.primaryFilmSpec.code;

    const snapshot: GeExposureCsvSnapshot = {
      timestamp: new Date().toISOString(),
      sourceType,
      source: isotope.nameEn,
      materialId,
      material: material.nameEn,
      thicknessMm: Number(materialThicknessMm.toFixed(1)),
      thicknessInches,
      sfdCm: Number(sfdCm.toFixed(1)),
      sfdInches,
      calculatedTotalSeconds: calcResult.calculatedTotalSeconds,
      calculatedDuration: `${calcResult.minutesPortion}m ${calcResult.secondsPortion.toString().padStart(2, '0')}s`,
      filmCode,
      technique,
      effectiveSteelThicknessMm: calcResult.effectiveSteelThicknessMm,
      targetOpticalDensity,
      geometricUnsharpnessMm: calcResult.calculatedUgMm
    };

    const nextEntries = [...exposureCsvLog, snapshot];
    setExposureCsvLog(nextEntries);

    const csvContent = buildExposureLogCsv(nextEntries);
    const filename = `ge-exposure-log-${new Date().toISOString().slice(0, 10)}.csv`;

    try {
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
        ? URL.createObjectURL(blob)
        : `data:text/csv;charset=utf-8,${encodeURIComponent(csvContent)}`;

      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function' && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
    } catch {
      // ignore in restricted environments
    }

    setExposureCsvLoggedConfirmed(true);
    if (exposureCsvTimeoutRef.current) {
      clearTimeout(exposureCsvTimeoutRef.current);
    }
    exposureCsvTimeoutRef.current = setTimeout(() => setExposureCsvLoggedConfirmed(false), 2000);
  };

  const handleExportConversionLogJson = () => {
    if (conversionLog.length === 0) return;
    const isXray = sourceType.startsWith('xray');
    const jsonContent = buildConversionLogJson({
      entries: conversionLog,
      activeUnitSystem: unitSystem,
      source: {
        sourceType,
        name: selectedIsotope.nameEn,
        category: selectedIsotope.category,
        chemicalSymbol: selectedIsotope.chemicalSymbol,
        focalSpotMm: selectedIsotope.focalSpotMm,
        ...(isXray
          ? { tubeKv, tubeMa }
          : {
              initialActivityCi,
              initialCalibrationDate,
              measurementDate,
              decayDaysElapsed: calcResult.decayDaysElapsed,
              currentLiveActivityCi: calcResult.currentLiveActivityCi,
            }),
      },
      material: {
        materialId,
        name: selectedMaterial.nameEn,
        densityGcm3: selectedMaterial.densityGcm3,
        nominalThicknessMm: materialThicknessMm,
        weldReinforcementMm,
        effectiveSteelThicknessMm: calcResult.effectiveSteelThicknessMm,
        halfValueLayersCount: calcResult.halfValueLayersCount,
      },
      technique: {
        techniqueId: technique,
        name: selectedTechnique.nameEn,
        wallsPenetrated: selectedTechnique.wallsPenetrated,
        sfdCm,
        ...(technique.includes('dw') || technique === 'swsi_panoramic' ? { pipeOuterDiameterMm } : {}),
        hasLeadScreens,
        hasCollimator,
      },
      filmLoading: {
        mode: filmLoadingMode,
        primaryFilmId: filmId,
        primaryFilmCode: calcResult.primaryFilmSpec.code,
        ...(calcResult.secondaryFilmSpec
          ? {
              secondaryFilmId: calcResult.secondaryFilmSpec.id,
              secondaryFilmCode: calcResult.secondaryFilmSpec.code,
            }
          : {}),
        hasInterleafLeadScreen: Boolean(calcResult.hasInterleafLeadScreen),
        wideLatitudeGoverning: wideLatitudeGov,
        targetOpticalDensity,
        isMultiFilm: Boolean(calcResult.isMultiFilm),
        film1PredictedDensity: calcResult.film1PredictedDensity,
        ...(calcResult.film2PredictedDensity !== undefined ? { film2PredictedDensity: calcResult.film2PredictedDensity } : {}),
        ...(calcResult.compositeSuperimposedDensity !== undefined
          ? { compositeSuperimposedDensity: calcResult.compositeSuperimposedDensity }
          : {}),
        multiFilmTimeFactor: calcResult.multiFilmTimeFactor,
        ...(calcResult.speedRatioDescription ? { speedRatioDescription: calcResult.speedRatioDescription } : {}),
      },
      exposureAndCompliance: {
        calculatedExposureSeconds: calcResult.calculatedTotalSeconds,
        formattedExposureDuration: calcResult.formattedDuration,
        exposureInCurieMinutes: calcResult.exposureInCurieMinutes,
        calculatedUgMm: calcResult.calculatedUgMm,
        maxAllowedUgMm: calcResult.maxAllowedUgMm,
        passesAsmeUg: calcResult.passesAsmeUg,
        essentialWireIdentity: calcResult.essentialWireIdentity,
        essentialWireDiameterMm: calcResult.essentialWireDiameterMm,
        iqiSetDesignation: calcResult.iqiSetDesignation,
        controlledAreaPerimeter2mR_Meters: calcResult.controlledAreaPerimeter2mR_Meters,
        publicBarricadePerimeter075mR_Meters: calcResult.publicBarricadePerimeter075mR_Meters,
      },
    });
    const filename = `ge-conversion-log-${new Date().toISOString().slice(0, 10)}.json`;

    try {
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
      const url = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
        ? URL.createObjectURL(blob)
        : `data:application/json;charset=utf-8,${encodeURIComponent(jsonContent)}`;

      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function' && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
    } catch {
      // ignore in restricted environments
    }

    setJsonExportedConfirmed(true);
    if (jsonExportTimeoutRef.current) {
      clearTimeout(jsonExportTimeoutRef.current);
    }
    jsonExportTimeoutRef.current = setTimeout(() => setJsonExportedConfirmed(false), 2000);
  };

  const handleExportStandaloneConversionLogJson = () => {
    if (conversionLog.length === 0) return;
    const nowIso = new Date().toISOString();
    const jsonContent = buildStandaloneConversionLogJson(conversionLog, nowIso);
    const timestampSlug = nowIso.replace(/[:.]/g, '-');
    const filename = `ge-conversion-log-entries-${timestampSlug}.json`;

    try {
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
      const url = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
        ? URL.createObjectURL(blob)
        : `data:application/json;charset=utf-8,${encodeURIComponent(jsonContent)}`;

      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function' && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
    } catch {
      // ignore in restricted environments
    }

    setStandaloneJsonExportedConfirmed(true);
    if (standaloneJsonExportTimeoutRef.current) {
      clearTimeout(standaloneJsonExportTimeoutRef.current);
    }
    standaloneJsonExportTimeoutRef.current = setTimeout(() => setStandaloneJsonExportedConfirmed(false), 2000);
  };

  const handleResetUnitsOnly = () => {
    const savedUnitSystem = resolveCalculatorInitialUnitSystem(GE_APP_UNIT_OVERRIDE_KEY);

    setUnitSystem(savedUnitSystem);
    setMaterialThicknessMm(initialThicknessMm);
    setWeldReinforcementMm(2.5);
    setSfdCm(initialSfdCm);
    setPipeOuterDiameterMm(114.3);
    setShowQuickUnitsHistory(false);

    setUnitsResetConfirmed(true);
    if (unitsResetTimeoutRef.current) {
      clearTimeout(unitsResetTimeoutRef.current);
    }
    unitsResetTimeoutRef.current = setTimeout(() => setUnitsResetConfirmed(false), 2000);
  };

  const handleResetAllInputs = () => {
    setUnitSystem(readDefaultUnitSystem());
    setShowConversionLog(false);
    setShowQuickUnitsHistory(false);

    setSourceType(initialSource);
    setMaterialId('carbon_steel');
    setFilmId('d7');
    setTechnique('dwsi_contact');

    setFilmLoadingMode('single');
    setSecondaryFilmId('d7');
    setHasInterleafScreen(false);
    setWideLatitudeGov('primary_film');
    setCompositeTimeCorrectionFactor(0.55);

    setMaterialThicknessMm(initialThicknessMm);
    setWeldReinforcementMm(2.5);
    setSfdCm(initialSfdCm);
    setPipeOuterDiameterMm(114.3);

    setInitialActivityCi(45);
    setInitialCalibrationDate('2026-10-06');
    setMeasurementDate('2026-11-05');

    setTubeKv(220);
    setTubeMa(4.0);

    setTargetOpticalDensity(2.5);
    setHasLeadScreens(true);
    setHasCollimator(true);

    setIsTimerRunning(false);
    setIsTimerCompleted(false);
    setShowTechniqueSheetModal(false);
    setShowBeamOverlay(true);
    setShowLeadScreenOverlay(true);
    setShowPbPhotoelectronPaths(true);
    setShowPbGhostTrails(true);
    setPbGhostTrailLength('medium');
    setShowWeldProfileOverlay(true);
    setIs4dPlaying(false);
    setIsRealtime4dPlaying(false);
    setRealtime4dHorizonHalfLives(3);
    setPresetCategoryTab('pipe');
    setActivePresetId(null);
    setPresetSearchQuery('');
    setShowLongitudinalWaveSim(false);

    setResetConfirmed(true);
    setTimeout(() => setResetConfirmed(false), 2000);
  };

  // Dynamic visual indicator tokens for all input fields based on active unit system
  const unitInputBorderClass =
    unitSystem === 'metric'
      ? 'border-sky-400/80 dark:border-sky-500/60 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30 transition-colors'
      : 'border-amber-400/90 dark:border-amber-500/70 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors';
  const unitRangeAccentClass =
    unitSystem === 'metric' ? 'accent-sky-500' : 'accent-amber-500';
  const unitTagClass =
    unitSystem === 'metric'
      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/40'
      : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40';

  // Dynamic conversion formula strings derived from active unit system & live dimensions
  const conversionFormulas = useMemo(() => ({
    quickThickness: getUnitConversionFormula({
      kind: 'quick_thickness',
      unitSystem,
      isAr,
      metricValue: materialThicknessMm,
      imperialValue: thicknessInches
    }),
    quickSfd: getUnitConversionFormula({
      kind: 'quick_sfd',
      unitSystem,
      isAr,
      metricValue: sfdCm,
      imperialValue: sfdInches,
      secondaryImperialValue: sfdFeet
    }),
    thickness: getUnitConversionFormula({
      kind: 'thickness',
      unitSystem,
      isAr,
      metricValue: materialThicknessMm,
      imperialValue: thicknessInches
    }),
    reinforcement: getUnitConversionFormula({
      kind: 'reinforcement',
      unitSystem,
      isAr,
      metricValue: weldReinforcementMm,
      imperialValue: reinforcementInches
    }),
    sfd: getUnitConversionFormula({
      kind: 'sfd',
      unitSystem,
      isAr,
      metricValue: sfdCm,
      imperialValue: sfdInches,
      secondaryImperialValue: sfdFeet
    }),
    pipeOd: getUnitConversionFormula({
      kind: 'pipe_od',
      unitSystem,
      isAr,
      metricValue: pipeOuterDiameterMm,
      imperialValue: pipeOdInches
    })
  }), [
    unitSystem,
    isAr,
    materialThicknessMm,
    thicknessInches,
    weldReinforcementMm,
    reinforcementInches,
    sfdCm,
    sfdInches,
    sfdFeet,
    pipeOuterDiameterMm,
    pipeOdInches
  ]);

  // Sync initial timer duration when calculated seconds update and timer is idle
  useEffect(() => {
    if (!isTimerRunning && !isTimerCompleted) {
      setTimerSecondsLeft(calcResult.calculatedTotalSeconds);
    }
  }, [calcResult.calculatedTotalSeconds, isTimerRunning, isTimerCompleted]);

  // Timer Tick
  useEffect(() => {
    if (!isTimerRunning) {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      return;
    }

    timerIntervalRef.current = setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerIntervalRef.current);
          setIsTimerRunning(false);
          setIsTimerCompleted(true);
          playBeep(1200, 600); // Completion sound
          return 0;
        }
        if (prev <= 5) {
          playBeep(700, 100); // Beep during last 5 seconds
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isTimerRunning, soundEnabled]);

  const handleStartTimer = () => {
    if (timerSecondsLeft <= 0) {
      setTimerSecondsLeft(calcResult.calculatedTotalSeconds);
    }
    setIsTimerCompleted(false);
    setIsTimerRunning(true);
    playBeep(440, 250);
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(false);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setIsTimerCompleted(false);
    setTimerSecondsLeft(calcResult.calculatedTotalSeconds);
  };

  // Quick Preset Loader
  const loadPreset = (presetKey: GePresetId) => {
    const matchedMeta = GE_INDUSTRY_PRESETS.find((item) => item.id === presetKey);
    if (matchedMeta) {
      setPresetCategoryTab(matchedMeta.category);
      if (presetComplexityFilter !== 'all' && matchedMeta.complexity !== presetComplexityFilter) {
        setPresetComplexityFilter('all');
      }
    }
    setActiveCustomPresetId(null);
    setActivePresetId(presetKey);
    if (presetKey === 'pipe_2in_ir') {
      selectAndTrackSource('ir192');
      setTechnique('dwdi_elliptical');
      setMaterialThicknessMm(5.5);
      setPipeOuterDiameterMm(60.3); // 2" OD
      setWeldReinforcementMm(2.0);
      setSfdCm(60);
      setFilmId('d4');
      setInitialActivityCi(45);
      setTargetOpticalDensity(2.5);
    } else if (presetKey === 'pipe_6in_ir') {
      selectAndTrackSource('ir192');
      setTechnique('dwsi_contact');
      setMaterialThicknessMm(7.1);
      setPipeOuterDiameterMm(168.3); // 6" OD
      setWeldReinforcementMm(2.5);
      setSfdCm(70);
      setFilmId('d7');
      setInitialActivityCi(50);
      setTargetOpticalDensity(2.5);
    } else if (presetKey === 'plate_se75') {
      selectAndTrackSource('se75');
      setTechnique('swsi_plate');
      setMaterialThicknessMm(10.0);
      setWeldReinforcementMm(2.0);
      setSfdCm(50);
      setFilmId('d4');
      setInitialActivityCi(60);
      setTargetOpticalDensity(2.5);
    } else if (presetKey === 'vessel_co60') {
      selectAndTrackSource('co60');
      setTechnique('swsi_plate');
      setMaterialThicknessMm(65.0);
      setWeldReinforcementMm(3.5);
      setSfdCm(90);
      setFilmId('d7');
      setInitialActivityCi(40);
      setTargetOpticalDensity(2.5);
    } else if (presetKey === 'tube_xray') {
      selectAndTrackSource('xray_dir');
      setTechnique('swsi_plate');
      setMaterialThicknessMm(6.0);
      setWeldReinforcementMm(1.5);
      setSfdCm(70);
      setTubeKv(180);
      setTubeMa(4.0);
      setFilmId('d5');
      setTargetOpticalDensity(2.2);
    }
  };

  const showCustomPresetNotice = (
    type: 'saved' | 'applied' | 'deleted' | 'error',
    message: string
  ) => {
    setCustomPresetFeedback({ type, message });
    if (customPresetFeedbackTimeoutRef.current) {
      clearTimeout(customPresetFeedbackTimeoutRef.current);
    }
    customPresetFeedbackTimeoutRef.current = setTimeout(() => {
      setCustomPresetFeedback(null);
    }, 2600);
  };

  const handleSaveCustomPreset = (overrideName?: string) => {
    const trimmedName = (overrideName ?? customPresetNameInput).trim();
    if (!trimmedName) {
      showCustomPresetNotice(
        'error',
        isAr ? 'أدخل اسماً للنموذج قبل الحفظ.' : 'Enter a preset name before saving.'
      );
      return;
    }

    const nowIso = new Date().toISOString();
    const snapshotInputs: GeCustomPresetInputs = {
      sourceType,
      materialId,
      filmId,
      technique,
      filmLoadingMode,
      secondaryFilmId,
      hasInterleafScreen,
      wideLatitudeGov,
      compositeTimeCorrectionFactor,
      materialThicknessMm,
      weldReinforcementMm,
      sfdCm,
      pipeOuterDiameterMm,
      initialActivityCi,
      initialCalibrationDate,
      measurementDate,
      tubeKv,
      tubeMa,
      targetOpticalDensity,
      hasLeadScreens,
      hasCollimator,
    };

    const existingMatch = customPresets.find(
      (p) => p.name.trim().toLowerCase() === trimmedName.toLowerCase()
    );
    const savedId =
      existingMatch?.id ?? `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const nextEntry: GeCustomUserPreset = {
      id: savedId,
      name: trimmedName,
      category: customPresetCategoryInput,
      createdAt: existingMatch?.createdAt ?? nowIso,
      updatedAt: nowIso,
      inputs: snapshotInputs,
    };

    const nextPresets = [
      nextEntry,
      ...customPresets.filter((p) => p.id !== savedId),
    ].slice(0, 25);

    setCustomPresets(nextPresets);
    writeCustomUserPresetsToStorage(nextPresets);
    setActivePresetId(null);
    setActiveCustomPresetId(savedId);
    if (!overrideName) {
      setCustomPresetNameInput('');
    }
    if (customPresetCategoryFilter !== 'all' && customPresetCategoryFilter !== customPresetCategoryInput) {
      setCustomPresetCategoryFilter('all');
    }
    showCustomPresetNotice(
      'saved',
      isAr ? `تم حفظ النموذج "${trimmedName}".` : `Saved preset "${trimmedName}".`
    );
  };

  const applyCustomPreset = (preset: GeCustomUserPreset) => {
    const inp = preset.inputs;
    selectAndTrackSource(inp.sourceType);
    setMaterialId(inp.materialId);
    setFilmId(inp.filmId);
    setTechnique(inp.technique);
    setFilmLoadingMode(inp.filmLoadingMode ?? 'single');
    setSecondaryFilmId(inp.secondaryFilmId ?? inp.filmId);
    setHasInterleafScreen(Boolean(inp.hasInterleafScreen));
    setWideLatitudeGov(inp.wideLatitudeGov ?? 'primary_film');
    setCompositeTimeCorrectionFactor(
      Number.isFinite(inp.compositeTimeCorrectionFactor) ? inp.compositeTimeCorrectionFactor : 0.55
    );
    setMaterialThicknessMm(inp.materialThicknessMm);
    setWeldReinforcementMm(
      Number.isFinite(inp.weldReinforcementMm) ? inp.weldReinforcementMm : 2.5
    );
    setSfdCm(inp.sfdCm);
    setPipeOuterDiameterMm(
      Number.isFinite(inp.pipeOuterDiameterMm) ? inp.pipeOuterDiameterMm : 114.3
    );
    setInitialActivityCi(Number.isFinite(inp.initialActivityCi) ? inp.initialActivityCi : 45);
    if (inp.initialCalibrationDate) setInitialCalibrationDate(inp.initialCalibrationDate);
    if (inp.measurementDate) setMeasurementDate(inp.measurementDate);
    setTubeKv(Number.isFinite(inp.tubeKv) ? inp.tubeKv : 220);
    setTubeMa(Number.isFinite(inp.tubeMa) ? inp.tubeMa : 4.0);
    setTargetOpticalDensity(
      Number.isFinite(inp.targetOpticalDensity) ? inp.targetOpticalDensity : 2.5
    );
    setHasLeadScreens(typeof inp.hasLeadScreens === 'boolean' ? inp.hasLeadScreens : true);
    setHasCollimator(typeof inp.hasCollimator === 'boolean' ? inp.hasCollimator : true);

    setActivePresetId(null);
    setActiveCustomPresetId(preset.id);
    showCustomPresetNotice(
      'applied',
      isAr ? `تم تطبيق النموذج "${preset.name}".` : `Applied "${preset.name}".`
    );
  };

  const handleStartRenameCustomPreset = (preset: GeCustomUserPreset) => {
    setPendingDeleteCustomPreset(null);
    setRenamingCustomPresetId(preset.id);
    setRenamingCustomPresetName(preset.name);
  };

  const handleCancelRenameCustomPreset = () => {
    setRenamingCustomPresetId(null);
    setRenamingCustomPresetName('');
  };

  const handleConfirmRenameCustomPreset = (presetId: string) => {
    const targetPreset = customPresets.find((p) => p.id === presetId);
    if (!targetPreset) {
      handleCancelRenameCustomPreset();
      return;
    }

    const trimmedName = renamingCustomPresetName.trim();
    if (!trimmedName) {
      showCustomPresetNotice(
        'error',
        isAr ? 'أدخل اسماً صالحاً للنموذج.' : 'Enter a valid preset name.'
      );
      return;
    }

    const duplicatePreset = customPresets.find(
      (p) => p.id !== presetId && p.name.trim().toLowerCase() === trimmedName.toLowerCase()
    );
    if (duplicatePreset) {
      showCustomPresetNotice(
        'error',
        isAr
          ? `يوجد نموذج آخر بالاسم "${trimmedName}" بالفعل.`
          : `Another preset named "${trimmedName}" already exists.`
      );
      return;
    }

    if (trimmedName === targetPreset.name) {
      handleCancelRenameCustomPreset();
      return;
    }

    const nowIso = new Date().toISOString();
    const nextPresets = customPresets.map((p) =>
      p.id === presetId ? { ...p, name: trimmedName, updatedAt: nowIso } : p
    );
    setCustomPresets(nextPresets);
    writeCustomUserPresetsToStorage(nextPresets);
    handleCancelRenameCustomPreset();
    showCustomPresetNotice(
      'saved',
      isAr ? `تمت إعادة تسمية النموذج إلى "${trimmedName}".` : `Renamed preset to "${trimmedName}".`
    );
  };

  const handleRequestDeleteCustomPreset = (preset: GeCustomUserPreset) => {
    if (renamingCustomPresetId === preset.id) {
      handleCancelRenameCustomPreset();
    }
    setPendingDeleteCustomPreset(preset);
  };

  const handleDeleteCustomPreset = (presetId: string) => {
    const removed = customPresets.find((p) => p.id === presetId);
    const nextPresets = customPresets.filter((p) => p.id !== presetId);
    setCustomPresets(nextPresets);
    writeCustomUserPresetsToStorage(nextPresets);
    if (activeCustomPresetId === presetId) {
      setActiveCustomPresetId(null);
    }
    if (renamingCustomPresetId === presetId) {
      handleCancelRenameCustomPreset();
    }
    setPendingDeleteCustomPreset(null);
    if (removed) {
      showCustomPresetNotice(
        'deleted',
        isAr ? `تم حذف "${removed.name}".` : `Deleted "${removed.name}".`
      );
    }
  };

  const showCategoryNotice = (type: 'saved' | 'deleted' | 'error', message: string) => {
    setCategoryFeedback({ type, message });
    if (categoryFeedbackTimeoutRef.current) {
      clearTimeout(categoryFeedbackTimeoutRef.current);
    }
    categoryFeedbackTimeoutRef.current = setTimeout(() => {
      setCategoryFeedback(null);
    }, 2600);
  };

  const resolveCategoryBadgeVisual = (catMeta: GeCustomPresetCategoryMeta) => {
    const cleanHex = normalizeCategoryCustomHex(catMeta.customHex);
    if (cleanHex) {
      return {
        hasBadgeColor: true,
        colorAttr: 'custom',
        hexAttr: cleanHex,
        badgeClass: 'border font-bold',
        badgeStyle: {
          backgroundColor: `${cleanHex}24`,
          borderColor: `${cleanHex}66`,
          color: cleanHex,
        } as React.CSSProperties,
        dotClass: '',
        dotStyle: {
          backgroundColor: cleanHex,
        } as React.CSSProperties,
      };
    }

    const colorSpec =
      catMeta.color || catMeta.isCustom
        ? GE_CUSTOM_CATEGORY_COLOR_OPTIONS.find((col) => col.id === catMeta.color) ??
          (catMeta.isCustom ? GE_CUSTOM_CATEGORY_COLOR_OPTIONS[1] : undefined)
        : undefined;

    if (colorSpec) {
      return {
        hasBadgeColor: true,
        colorAttr: colorSpec.id,
        hexAttr: undefined as string | undefined,
        badgeClass: colorSpec.badgeClass,
        badgeStyle: undefined as React.CSSProperties | undefined,
        dotClass: colorSpec.dotClass,
        dotStyle: undefined as React.CSSProperties | undefined,
      };
    }

    return {
      hasBadgeColor: false,
      colorAttr: 'default',
      hexAttr: undefined as string | undefined,
      badgeClass:
        'bg-slate-100 dark:bg-slate-800 border-transparent text-slate-600 dark:text-slate-300',
      badgeStyle: undefined as React.CSSProperties | undefined,
      dotClass: '',
      dotStyle: undefined as React.CSSProperties | undefined,
    };
  };

  const handleCreateCustomCategory = () => {
    const trimmed = newCategoryNameInput.trim();
    if (!trimmed) {
      showCategoryNotice(
        'error',
        isAr ? 'أدخل اسماً للفئة الجديدة قبل الإضافة.' : 'Enter a category name before creating.'
      );
      return;
    }
    if (userPresetCategories.length >= 20) {
      showCategoryNotice(
        'error',
        isAr ? 'تم بلوغ الحد الأقصى (20 فئة مخصصة).' : 'Maximum of 20 custom categories reached.'
      );
      return;
    }

    const lower = trimmed.toLowerCase();
    const duplicate = allPresetCategories.find(
      (c) =>
        c.labelEn.trim().toLowerCase() === lower || c.labelAr.trim().toLowerCase() === lower
    );
    if (duplicate) {
      showCategoryNotice(
        'error',
        isAr
          ? `الفئة "${trimmed}" موجودة بالفعل.`
          : `Category "${trimmed}" already exists.`
      );
      return;
    }

    const slug = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32);
    const id = `cat-${slug || 'custom'}-${Date.now().toString(36).slice(-4)}`;
    const cleanHex = normalizeCategoryCustomHex(newCategoryCustomHex);
    const nextCategory: GeCustomPresetCategoryMeta = {
      id,
      labelEn: trimmed,
      labelAr: trimmed,
      isCustom: true,
      color: newCategoryColor,
      ...(cleanHex ? { customHex: cleanHex } : {}),
      createdAt: new Date().toISOString(),
    };

    const nextCategories = [...userPresetCategories, nextCategory];
    setUserPresetCategories(nextCategories);
    writeCustomPresetCategoriesToStorage(nextCategories);
    setNewCategoryNameInput('');
    setNewCategoryCustomHex('');
    setCustomPresetCategoryInput(id);
    showCategoryNotice(
      'saved',
      isAr
        ? `تم إنشاء الفئة "${trimmed}" وتحديدها للحفظ.`
        : `Created category "${trimmed}" and selected it for saving.`
    );
  };

  const handleUpdateCategoryColor = (
    catId: string,
    nextColor?: GeCustomCategoryColor,
    nextCustomHex?: string
  ) => {
    const cleanHex = normalizeCategoryCustomHex(nextCustomHex);
    const targetCat = allPresetCategories.find((c) => c.id === catId);
    if (!targetCat) return;

    if (DEFAULT_CUSTOM_CATEGORY_ID_SET.has(catId)) {
      const nextMap: GeBuiltinCategoryColorMap = { ...builtinCategoryColors };
      if (!nextColor && !cleanHex) {
        delete nextMap[catId];
      } else {
        nextMap[catId] = {
          ...(cleanHex ? {} : nextColor ? { color: nextColor } : {}),
          ...(cleanHex ? { customHex: cleanHex } : {}),
        };
      }
      setBuiltinCategoryColors(nextMap);
      writeBuiltinCategoryColorsToStorage(nextMap);
    } else {
      const nextCategories = userPresetCategories.map((c) => {
        if (c.id !== catId) return c;
        return {
          ...c,
          color: nextColor ?? c.color ?? 'sky',
          customHex: cleanHex,
        };
      });
      setUserPresetCategories(nextCategories);
      writeCustomPresetCategoriesToStorage(nextCategories);
    }

    const catLabel = isAr ? targetCat.labelAr : targetCat.labelEn;
    showCategoryNotice(
      'saved',
      isAr
        ? `تم تحديث لون شارة الفئة "${catLabel}".`
        : `Updated badge color for "${catLabel}".`
    );
  };

  const handleStartRenameCategory = (cat: GeCustomPresetCategoryMeta) => {
    setEditingColorCategoryId(null);
    setRenamingCategoryId(cat.id);
    setRenamingCategoryName(isAr ? cat.labelAr : cat.labelEn);
  };

  const handleConfirmRenameCategory = (catId: string) => {
    const trimmed = renamingCategoryName.trim();
    if (!trimmed) {
      showCategoryNotice(
        'error',
        isAr ? 'أدخل اسماً صالحاً للفئة.' : 'Enter a valid category name.'
      );
      return;
    }
    const lower = trimmed.toLowerCase();
    const duplicate = allPresetCategories.find(
      (c) =>
        c.id !== catId &&
        (c.labelEn.trim().toLowerCase() === lower || c.labelAr.trim().toLowerCase() === lower)
    );
    if (duplicate) {
      showCategoryNotice(
        'error',
        isAr ? `توجد فئة أخرى بالاسم "${trimmed}".` : `Another category named "${trimmed}" already exists.`
      );
      return;
    }

    const nextCategories = userPresetCategories.map((c) =>
      c.id === catId ? { ...c, labelEn: trimmed, labelAr: trimmed } : c
    );
    setUserPresetCategories(nextCategories);
    writeCustomPresetCategoriesToStorage(nextCategories);
    setRenamingCategoryId(null);
    setRenamingCategoryName('');
    showCategoryNotice(
      'saved',
      isAr ? `تمت إعادة تسمية الفئة إلى "${trimmed}".` : `Renamed category to "${trimmed}".`
    );
  };

  const handleDeleteCustomCategory = (catId: string) => {
    const target = userPresetCategories.find((c) => c.id === catId);
    const nextCategories = userPresetCategories.filter((c) => c.id !== catId);
    setUserPresetCategories(nextCategories);
    writeCustomPresetCategoriesToStorage(nextCategories);

    // Reassign presets belonging to deleted category back to 'other' so none are orphaned
    let reassignedCount = 0;
    const nextPresets = customPresets.map((p) => {
      if (p.category === catId) {
        reassignedCount += 1;
        return { ...p, category: 'other' as GeCustomPresetCategory };
      }
      return p;
    });
    if (reassignedCount > 0) {
      setCustomPresets(nextPresets);
      writeCustomUserPresetsToStorage(nextPresets);
    }

    if (presetCategoryTab === catId) {
      setPresetCategoryTab('pipe');
    }
    if (customPresetCategoryInput === catId) {
      setCustomPresetCategoryInput('pipe');
    }
    if (customPresetCategoryFilter === catId) {
      setCustomPresetCategoryFilter('all');
    }
    if (editingColorCategoryId === catId) {
      setEditingColorCategoryId(null);
    }
    if (renamingCategoryId === catId) {
      setRenamingCategoryId(null);
      setRenamingCategoryName('');
    }
    if (target) {
      showCategoryNotice(
        'deleted',
        isAr
          ? `تم حذف الفئة "${target.labelAr}"${reassignedCount > 0 ? ` ونقل ${reassignedCount} نموذجاً إلى أخرى/عام` : ''}.`
          : `Deleted category "${target.labelEn}"${reassignedCount > 0 ? ` (${reassignedCount} preset${reassignedCount === 1 ? '' : 's'} moved to Other)` : ''}.`
      );
    }
  };

  const triggerJsonFileDownload = (jsonContent: string, filename: string) => {
    try {
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
      const url =
        typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
          ? URL.createObjectURL(blob)
          : `data:application/json;charset=utf-8,${encodeURIComponent(jsonContent)}`;

      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function' && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
    } catch {
      // ignore in restricted environments
    }
  };

  const handleExportCustomPresetsJson = () => {
    if (customPresets.length === 0) return;
    const nowIso = new Date().toISOString();
    const jsonContent = buildCustomPresetsJson(customPresets, nowIso, userPresetCategories);
    const timestampSlug = nowIso.replace(/[:.]/g, '-');
    const filename = `ge-custom-presets-${timestampSlug}.json`;

    triggerJsonFileDownload(jsonContent, filename);

    showCustomPresetNotice(
      'saved',
      isAr
        ? `تم تصدير ${customPresets.length} نموذجاً مخصصاً إلى ملف JSON.`
        : `Exported ${customPresets.length} custom preset${customPresets.length === 1 ? '' : 's'} to JSON.`
    );
  };

  const handleBatchExportAllPresets = () => {
    if (customPresets.length === 0) return;
    const nowIso = new Date().toISOString();
    const jsonContent = buildCustomPresetsJson(customPresets, nowIso, userPresetCategories);
    const timestampSlug = nowIso.replace(/[:.]/g, '-');
    const filename = `ge-all-presets-batch-${timestampSlug}.json`;

    triggerJsonFileDownload(jsonContent, filename);

    setBatchPresetsExportConfirmed(true);
    if (batchPresetsExportTimeoutRef.current) {
      clearTimeout(batchPresetsExportTimeoutRef.current);
    }
    batchPresetsExportTimeoutRef.current = setTimeout(() => {
      setBatchPresetsExportConfirmed(false);
    }, 2000);

    showCustomPresetNotice(
      'saved',
      isAr
        ? `تم تصدير جميع النماذج المحفوظة (${customPresets.length}) دفعة واحدة إلى ملف JSON.`
        : `Batch exported all ${customPresets.length} saved preset${customPresets.length === 1 ? '' : 's'} into a single JSON file.`
    );
  };

  const normalizedPresetSearch = presetSearchQuery.trim().toLowerCase();
  const isCustomCategoryTabActive = useMemo(
    () => userPresetCategories.some((c) => c.id === presetCategoryTab),
    [userPresetCategories, presetCategoryTab]
  );

  const visiblePresets = useMemo(() => {
    const complexityMatches = (preset: GeIndustryPresetMeta) =>
      presetComplexityFilter === 'all' || preset.complexity === presetComplexityFilter;

    if (normalizedPresetSearch) {
      const searchTokens = normalizedPresetSearch.split(/\s+/).filter(Boolean);
      return GE_INDUSTRY_PRESETS.filter((preset) => {
        if (!complexityMatches(preset)) return false;
        const catMeta = GE_PRESET_CATEGORIES.find((c) => c.id === preset.category);
        const compMeta = GE_PRESET_COMPLEXITIES.find((c) => c.id === preset.complexity);
        const haystack = [
          preset.id,
          preset.labelEn,
          preset.labelAr,
          preset.sourceLabel,
          preset.category,
          preset.complexity,
          compMeta?.labelEn ?? '',
          compMeta?.labelAr ?? '',
          preset.searchKeywords,
          catMeta?.labelEn ?? '',
          catMeta?.labelAr ?? ''
        ]
          .join(' ')
          .toLowerCase();
        return searchTokens.every((token) => haystack.includes(token));
      });
    }
    return GE_INDUSTRY_PRESETS.filter(
      (preset) => preset.category === presetCategoryTab && complexityMatches(preset)
    );
  }, [normalizedPresetSearch, presetCategoryTab, presetComplexityFilter]);

  const visibleCustomBarPresets = useMemo(() => {
    const matchesComplexity = (preset: GeCustomUserPreset) =>
      presetComplexityFilter === 'all' ||
      getCustomPresetComplexity(preset) === presetComplexityFilter;

    if (normalizedPresetSearch) {
      const searchTokens = normalizedPresetSearch.split(/\s+/).filter(Boolean);
      return customPresets.filter((preset) => {
        if (!matchesComplexity(preset)) return false;
        const catMeta = allPresetCategories.find((c) => c.id === preset.category);
        const isoMeta = GE_ISOTOPES[preset.inputs.sourceType];
        const filmMeta = GE_STRUCTURIX_FILMS[preset.inputs.filmId];
        const haystack = [
          preset.name,
          preset.category,
          catMeta?.labelEn ?? '',
          catMeta?.labelAr ?? '',
          isoMeta.chemicalSymbol,
          filmMeta.code,
        ]
          .join(' ')
          .toLowerCase();
        return searchTokens.every((token) => haystack.includes(token));
      });
    }

    if (isCustomCategoryTabActive) {
      return sortCustomUserPresets(
        customPresets.filter(
          (preset) => preset.category === presetCategoryTab && matchesComplexity(preset)
        ),
        categorySortOrder,
        isAr
      );
    }

    return [];
  }, [
    customPresets,
    normalizedPresetSearch,
    isCustomCategoryTabActive,
    presetCategoryTab,
    presetComplexityFilter,
    allPresetCategories,
    categorySortOrder,
    isAr,
  ]);

  const formatMinSec = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const selectedIsotope = GE_ISOTOPES[sourceType];
  const selectedFilm = GE_STRUCTURIX_FILMS[filmId];
  const selectedMaterial = GE_MATERIALS[materialId];
  const selectedTechnique = GE_TECHNIQUES[technique];

  // PDF Report Export Handler
  const handleExportPdfReport = () => {
    try {
      setIsExportingPdf(true);
      const reportNumber = `RT-EXP-${Math.floor(100000 + Math.random() * 900000)}`;
      const todayStr = new Date().toISOString().split('T')[0];

      const pdfData: GeRadiographicPdfReportData = {
        reportNumber,
        reportDate: measurementDate || todayStr,
        clientName: 'INSCO NDT Industrial Operations',
        projectFacility: 'Field Radiographic Testing Station',
        weldJointId: 'W-01 (ASME Sec V Circumferential Butt)',
        leadRadiographer: 'Certified RT Inspector',
        radiographerLevel: 'Level II',
        inspectorCertNumber: 'INSCO-RT-ISO9712-4421',

        sourceType,
        isotopeSpec: selectedIsotope,
        initialActivityCi,
        initialCalibrationDate,
        measurementDate,
        decayDaysElapsed: calcResult.decayDaysElapsed,
        currentLiveActivityCi: calcResult.currentLiveActivityCi,
        tubeKv: sourceType.startsWith('xray') ? tubeKv : undefined,
        tubeMa: sourceType.startsWith('xray') ? tubeMa : undefined,

        materialSpec: selectedMaterial,
        nominalThicknessMm: materialThicknessMm,
        weldReinforcementMm,
        pipeOuterDiameterMm: technique.includes('dw') || technique === 'swsi_panoramic' ? pipeOuterDiameterMm : undefined,
        techniqueSpec: selectedTechnique,
        sfdCm,

        filmLoadingMode,
        primaryFilmSpec: calcResult.primaryFilmSpec,
        secondaryFilmSpec: calcResult.secondaryFilmSpec,
        hasInterleafLeadScreen: calcResult.hasInterleafLeadScreen,
        wideLatitudeGoverning: wideLatitudeGov,
        hasLeadScreens,
        hasCollimator,
        targetOpticalDensity,

        calculatedExposureSeconds: calcResult.calculatedTotalSeconds,
        formattedExposureDuration: calcResult.formattedDuration,
        exposureInCurieMinutes: calcResult.exposureInCurieMinutes,
        effectiveSteelThicknessMm: calcResult.effectiveSteelThicknessMm,
        halfValueLayersCount: calcResult.halfValueLayersCount,
        attenuationFactor: calcResult.attenuationFactor,
        calculatedUgMm: calcResult.calculatedUgMm,
        maxAllowedUgMm: calcResult.maxAllowedUgMm,
        passesAsmeUg: calcResult.passesAsmeUg,
        essentialWireIdentity: calcResult.essentialWireIdentity,
        essentialWireDiameterMm: calcResult.essentialWireDiameterMm,
        iqiSetDesignation: calcResult.iqiSetDesignation,
        controlledAreaPerimeter2mR_Meters: calcResult.controlledAreaPerimeter2mR_Meters,
        publicBarricadePerimeter075mR_Meters: calcResult.publicBarricadePerimeter075mR_Meters,

        isMultiFilm: calcResult.isMultiFilm,
        film1PredictedDensity: calcResult.film1PredictedDensity,
        film2PredictedDensity: calcResult.film2PredictedDensity,
        compositeSuperimposedDensity: calcResult.compositeSuperimposedDensity,
        multiFilmTimeFactor: calcResult.multiFilmTimeFactor,
        speedRatioDescription: calcResult.speedRatioDescription,
      };

      const doc = generateGeRadiographicExposurePdf(pdfData);
      const fileName = `GE_Radiographic_Exposure_Report_${sourceType.toUpperCase()}_${todayStr}.pdf`;
      doc.save(fileName);

      setPdfSuccessMessage(isAr ? `تم تصدير تقرير PDF بنجاح: ${fileName}` : `PDF Report successfully exported: ${fileName}`);
      setTimeout(() => setPdfSuccessMessage(null), 4500);
    } catch (err) {
      console.error('Failed to export PDF report', err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Unit Conversion Log Structured PDF Export Handler
  const handleExportConversionLogPdf = () => {
    if (conversionLog.length === 0) return;

    try {
      const reportNumber = `RT-CONV-${Math.floor(100000 + Math.random() * 900000)}`;
      const todayStr = new Date().toISOString().split('T')[0];

      const pdfData: GeConversionLogPdfReportData = {
        reportNumber,
        reportDate: measurementDate || todayStr,
        clientName: 'INSCO NDT Industrial Operations',
        projectFacility: 'Field Radiographic Testing Station',
        weldJointId: 'W-01 (ASME Sec V Circumferential Butt)',
        leadRadiographer: 'Certified RT Inspector',
        radiographerLevel: 'Level II',
        inspectorCertNumber: 'INSCO-RT-ISO9712-4421',

        sourceType,
        isotopeSpec: selectedIsotope,
        initialActivityCi,
        initialCalibrationDate,
        measurementDate,
        decayDaysElapsed: calcResult.decayDaysElapsed,
        currentLiveActivityCi: calcResult.currentLiveActivityCi,
        tubeKv: sourceType.startsWith('xray') ? tubeKv : undefined,
        tubeMa: sourceType.startsWith('xray') ? tubeMa : undefined,

        materialSpec: selectedMaterial,
        nominalThicknessMm: materialThicknessMm,
        weldReinforcementMm,
        pipeOuterDiameterMm: technique.includes('dw') || technique === 'swsi_panoramic' ? pipeOuterDiameterMm : undefined,
        techniqueSpec: selectedTechnique,
        sfdCm,

        filmLoadingMode,
        primaryFilmSpec: calcResult.primaryFilmSpec,
        secondaryFilmSpec: calcResult.secondaryFilmSpec,
        hasInterleafLeadScreen: calcResult.hasInterleafLeadScreen,
        wideLatitudeGoverning: wideLatitudeGov,
        hasLeadScreens,
        hasCollimator,
        targetOpticalDensity,

        calculatedExposureSeconds: calcResult.calculatedTotalSeconds,
        formattedExposureDuration: calcResult.formattedDuration,
        exposureInCurieMinutes: calcResult.exposureInCurieMinutes,
        effectiveSteelThicknessMm: calcResult.effectiveSteelThicknessMm,
        halfValueLayersCount: calcResult.halfValueLayersCount,
        attenuationFactor: calcResult.attenuationFactor,
        calculatedUgMm: calcResult.calculatedUgMm,
        maxAllowedUgMm: calcResult.maxAllowedUgMm,
        passesAsmeUg: calcResult.passesAsmeUg,
        essentialWireIdentity: calcResult.essentialWireIdentity,
        essentialWireDiameterMm: calcResult.essentialWireDiameterMm,
        iqiSetDesignation: calcResult.iqiSetDesignation,
        controlledAreaPerimeter2mR_Meters: calcResult.controlledAreaPerimeter2mR_Meters,
        publicBarricadePerimeter075mR_Meters: calcResult.publicBarricadePerimeter075mR_Meters,

        isMultiFilm: calcResult.isMultiFilm,
        film1PredictedDensity: calcResult.film1PredictedDensity,
        film2PredictedDensity: calcResult.film2PredictedDensity,
        compositeSuperimposedDensity: calcResult.compositeSuperimposedDensity,
        multiFilmTimeFactor: calcResult.multiFilmTimeFactor,
        speedRatioDescription: calcResult.speedRatioDescription,

        activeUnitSystem: unitSystem,
        conversionEntries: conversionLog,
      };

      const doc = generateGeConversionLogPdf(pdfData);
      const fileName = `ge-conversion-log-${todayStr}.pdf`;
      doc.save(fileName);

      setConversionPdfExportedConfirmed(true);
      if (conversionPdfExportTimeoutRef.current) {
        clearTimeout(conversionPdfExportTimeoutRef.current);
      }
      conversionPdfExportTimeoutRef.current = setTimeout(() => setConversionPdfExportedConfirmed(false), 2000);
    } catch (err) {
      console.error('Failed to export conversion log PDF report', err);
    }
  };

  const announceShortcutAction = (msgEn: string, msgAr: string) => {
    setLastShortcutFeedback(isAr ? msgAr : msgEn);
    if (shortcutFeedbackTimeoutRef.current) {
      clearTimeout(shortcutFeedbackTimeoutRef.current);
    }
    shortcutFeedbackTimeoutRef.current = setTimeout(() => {
      setLastShortcutFeedback(null);
    }, 2400);
  };

  const stepMaterialThicknessByDirection = (direction: 1 | -1, coarse: boolean = false) => {
    if (unitSystem === 'metric') {
      const stepMm = coarse ? 2.0 : 0.5;
      const nextMm = Number(
        Math.max(2.0, Math.min(120.0, materialThicknessMm + direction * stepMm)).toFixed(2)
      );
      setMaterialThicknessMm(nextMm);
      announceShortcutAction(
        `Thickness: ${nextMm} mm`,
        `سُمك المعدن: ${nextMm} مم`
      );
      return nextMm;
    }
    const stepIn = coarse ? 0.1 : 0.025;
    const nextIn = Number(
      Math.max(0.08, Math.min(3.5, materialThicknessMm / 25.4 + direction * stepIn)).toFixed(3)
    );
    handleThicknessChangeInches(nextIn);
    announceShortcutAction(
      `Thickness: ${nextIn} in`,
      `سُمك المعدن: ${nextIn} بوصة`
    );
    return nextIn;
  };

  const shortcutRuntimeRef = useRef<{
    handleExposureKeyDown: (event: KeyboardEvent, preventDefault: () => void) => void;
  }>({
    handleExposureKeyDown: () => {},
  });

  shortcutRuntimeRef.current.handleExposureKeyDown = (
    event: KeyboardEvent,
    preventDefault: () => void
  ) => {
    if (handledShortcutEventsRef.current.has(event)) return;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (renamingCustomPresetId !== null || renamingCategoryId !== null) return;

    const target = event.target as HTMLElement | null;
    const targetTag = target?.tagName?.toUpperCase() ?? '';
    const isDocumentRoot =
      !target ||
      target === (window as unknown as HTMLElement) ||
      target === (document as unknown as HTMLElement) ||
      target === (document.body as unknown as HTMLElement) ||
      target === (document.documentElement as unknown as HTMLElement);
    const isInsideApp = Boolean(
      appContainerRef.current &&
        target &&
        typeof Node !== 'undefined' &&
        target instanceof Node &&
        appContainerRef.current.contains(target)
    );
    if (!isInsideApp && !isDocumentRoot) return;

    if (event.key === 'Escape') {
      if (pendingDeleteCustomPreset) {
        handledShortcutEventsRef.current.add(event);
        preventDefault();
        setPendingDeleteCustomPreset(null);
        return;
      }
      if (showTechniqueSheetModal) {
        handledShortcutEventsRef.current.add(event);
        preventDefault();
        setShowTechniqueSheetModal(false);
        return;
      }
      if (showKeyboardShortcuts) {
        handledShortcutEventsRef.current.add(event);
        preventDefault();
        setShowKeyboardShortcuts(false);
        return;
      }
    }

    if (pendingDeleteCustomPreset || showTechniqueSheetModal) return;

    const inputType =
      targetTag === 'INPUT' ? ((target as HTMLInputElement).type || 'text').toLowerCase() : '';
    const targetTestId = target?.getAttribute?.('data-testid') ?? '';
    const isThicknessNumberInput =
      targetTestId === 'ge-thickness-number-input' ||
      targetTestId === 'ge-thickness-imperial-input';
    const isThicknessSlider = targetTestId === 'ge-thickness-slider';
    const isTextLikeInput =
      (targetTag === 'INPUT' &&
        inputType !== 'range' &&
        inputType !== 'checkbox' &&
        inputType !== 'radio' &&
        inputType !== 'button') ||
      targetTag === 'TEXTAREA' ||
      targetTag === 'SELECT' ||
      Boolean(target?.isContentEditable);
    const isInteractiveElement =
      targetTag === 'BUTTON' ||
      targetTag === 'A' ||
      targetTag === 'INPUT' ||
      targetTag === 'SELECT' ||
      targetTag === 'TEXTAREA' ||
      target?.getAttribute?.('role') === 'button' ||
      target?.getAttribute?.('role') === 'switch' ||
      target?.getAttribute?.('role') === 'slider';

    // Arrow keys: increment / decrement material thickness
    if (
      event.key === 'ArrowUp' ||
      event.key === 'ArrowDown' ||
      event.key === 'ArrowRight' ||
      event.key === 'ArrowLeft'
    ) {
      const isVerticalArrow = event.key === 'ArrowUp' || event.key === 'ArrowDown';
      const canHandleArrowsOnTarget = isThicknessNumberInput
        ? isVerticalArrow
        : isThicknessSlider || (!isTextLikeInput && targetTag !== 'INPUT' && targetTag !== 'SELECT' && targetTag !== 'TEXTAREA');

      if (canHandleArrowsOnTarget) {
        handledShortcutEventsRef.current.add(event);
        preventDefault();
        const direction: 1 | -1 =
          event.key === 'ArrowUp' || event.key === 'ArrowRight' ? 1 : -1;
        stepMaterialThicknessByDirection(direction, event.shiftKey);
        return;
      }
      return;
    }

    // Space: start / pause exposure timer (skip native clickable controls & text fields)
    if (event.key === ' ' || event.code === 'Space') {
      if (isTextLikeInput || isInteractiveElement) return;
      handledShortcutEventsRef.current.add(event);
      preventDefault();
      if (isTimerRunning) {
        handlePauseTimer();
        announceShortcutAction('Space: Timer Paused', 'مسافة: إيقاف العداد مؤقتاً');
      } else {
        handleStartTimer();
        announceShortcutAction('Space: Exposure Started', 'مسافة: بدء عداد التعريض');
      }
      return;
    }

    if (isTextLikeInput || targetTag === 'INPUT' || targetTag === 'SELECT' || targetTag === 'TEXTAREA') {
      return;
    }

    const lowerKey = event.key.toLowerCase();
    if (lowerKey === 'r') {
      handledShortcutEventsRef.current.add(event);
      preventDefault();
      handleResetTimer();
      announceShortcutAction('R: Timer Reset', 'R: إعادة ضبط العداد');
    } else if (lowerKey === 'm') {
      handledShortcutEventsRef.current.add(event);
      preventDefault();
      setSoundEnabled((prev) => {
        const next = !prev;
        announceShortcutAction(
          next ? 'M: Beep Sound On' : 'M: Beep Sound Muted',
          next ? 'M: تشغيل صوت المنبه' : 'M: كتم الصوت'
        );
        return next;
      });
    } else if (lowerKey === 'u') {
      handledShortcutEventsRef.current.add(event);
      preventDefault();
      const nextUnit = unitSystem === 'metric' ? 'imperial' : 'metric';
      toggleUnitSystem(nextUnit);
      announceShortcutAction(
        nextUnit === 'metric' ? 'U: Metric Units (mm/cm)' : 'U: Imperial Units (in/ft)',
        nextUnit === 'metric' ? 'U: الوحدات المترية (mm/cm)' : 'U: الوحدات الإمبراطورية (in/ft)'
      );
    } else if (lowerKey === 'c') {
      handledShortcutEventsRef.current.add(event);
      preventDefault();
      setIsColorBlindMode((prev) => {
        const next = !prev;
        announceShortcutAction(
          next ? 'C: Color-Blind Curve Mode On' : 'C: Color-Blind Curve Mode Off',
          next ? 'C: تفعيل وضع عمى الألوان' : 'C: إيقاف وضع عمى الألوان'
        );
        return next;
      });
    } else if (event.key === '/') {
      handledShortcutEventsRef.current.add(event);
      preventDefault();
      presetSearchInputRef.current?.focus();
      presetSearchInputRef.current?.select?.();
      announceShortcutAction('/: Preset Search Focused', '/: التركيز على بحث النماذج');
    } else if (event.key === '?') {
      handledShortcutEventsRef.current.add(event);
      preventDefault();
      setShowKeyboardShortcuts((prev) => !prev);
    }
  };

  useEffect(() => {
    const onWindowKeyDown = (event: KeyboardEvent) => {
      shortcutRuntimeRef.current.handleExposureKeyDown(event, () => event.preventDefault());
    };
    window.addEventListener('keydown', onWindowKeyDown);
    return () => window.removeEventListener('keydown', onWindowKeyDown);
  }, []);

  return (
    <div
      id="ge-exposure-calculator-app"
      ref={appContainerRef}
      tabIndex={0}
      onKeyDown={(e) => {
        shortcutRuntimeRef.current.handleExposureKeyDown(e.nativeEvent, () => e.preventDefault());
      }}
      dir={isAr ? 'rtl' : 'ltr'}
      data-testid="ge-exposure-calculator-app"
      className={`rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xl p-6 sm:p-8 space-y-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 ${className}`}
    >
      {/* -------------------------------------------------------------------
          TOP HEADER STRIP
      ------------------------------------------------------------------- */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400 font-mono font-bold tracking-wider">
            <Radio className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>{isAr ? 'حاسبة وقت التعريض الإشعاعي المعتمدة' : 'GE / Waygate Radiographic Exposure Time App'}</span>
            <span aria-hidden="true">·</span>
            <span>Agfa Structurix Exposure Curves</span>
            <span aria-hidden="true">·</span>
            <span>ASME Section V Art 2</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {isAr
              ? 'حاسبة زمن التعريض الإشعاعي الصناعي (محاكي تطبيق GE Exposure Calculator)'
              : 'Industrial Radiography Exposure Time & Decay Calculator (GE App Edition)'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
            {isAr
              ? 'حساب فيزيائي دقيق لزمن التعريض بالأشعة السينية وجاما (Ir-192 / Se-75 / Co-60) وفق منحنيات أفلام Agfa Structurix، مع التتبع التلقائي لتحلل النظير الإشعاعي وحساب أبعاد الأمان والوضوح الهندسي Ug.'
              : 'Precision physics engine calculating gamma (Ir-192, Se-75, Co-60, Yb-169) and X-ray exposure times calibrated to Agfa Structurix film characteristic curves, real-time isotope decay, geometric unsharpness Ug, and radiation safety perimeters.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Unit System Toggle (Metric mm/cm vs Imperial in/ft) + Conversion Log */}
          <div ref={unitTogglerRef} className="relative">
            <div
              role="group"
              aria-label={isAr ? 'نظام وحدات القياس وسجل التحويلات' : 'Measurement Unit System & Conversion Log'}
              className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-mono"
            >
              <button
                id="ge-unit-toggle-metric"
                type="button"
                data-testid="ge-unit-toggle-metric"
                onClick={() => toggleUnitSystem('metric')}
                className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  unitSystem === 'metric'
                    ? 'bg-sky-500 text-white shadow-sm font-black'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${unitSystem === 'metric' ? 'bg-white' : 'bg-sky-500/70'}`} aria-hidden="true" />
                <span>{isAr ? 'متري (mm/cm)' : 'Metric (mm/cm)'}</span>
              </button>
              <button
                id="ge-unit-toggle-imperial"
                type="button"
                data-testid="ge-unit-toggle-imperial"
                onClick={() => toggleUnitSystem('imperial')}
                className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  unitSystem === 'imperial'
                    ? 'bg-amber-500 text-slate-950 shadow-sm font-black'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${unitSystem === 'imperial' ? 'bg-slate-950' : 'bg-amber-500/70'}`} aria-hidden="true" />
                <span>{isAr ? 'إمبراطوري (in/ft)' : 'Imperial (in/ft)'}</span>
              </button>

              <span className="h-5 w-px bg-slate-300 dark:bg-slate-700 mx-1" aria-hidden="true" />

              <button
                type="button"
                data-testid="ge-conversion-log-toggle"
                onClick={() => setShowConversionLog((prev) => !prev)}
                aria-expanded={showConversionLog}
                title={isAr ? 'سجل آخر 5 تحويلات للوحدات' : 'View last 5 unit conversions'}
                className={`px-2.5 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  showConversionLog
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                <span>{isAr ? 'السجل' : 'Log'}</span>
                <span
                  data-testid="ge-conversion-log-count"
                  className={`px-1.5 py-0.2 rounded-md text-[10px] font-black tabular-nums ${
                    showConversionLog
                      ? 'bg-white/20 text-white'
                      : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  {conversionLog.length}
                </span>
              </button>
            </div>

            {/* Conversion Log Dropdown Popover */}
            <AnimatePresence>
              {showConversionLog && (
                <motion.div
                  key="ge-conversion-log-panel"
                  data-testid="ge-conversion-log-panel"
                  initial={{ opacity: 0, x: isAr ? -32 : 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isAr ? -32 : 32 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute top-full mt-2 ${
                    isAr ? 'left-0' : 'right-0'
                  } z-50 w-80 sm:w-96 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-4 space-y-3 text-xs font-mono`}
                >
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                    <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                      <ArrowLeftRight className="w-4 h-4 shrink-0 text-amber-500" />
                      <span>{isAr ? 'سجل تحويلات الوحدات (آخر 5)' : 'Conversion Log (Last 5)'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {conversionLog.length > 0 && (
                        <>
                          <button
                            type="button"
                            data-testid="ge-conversion-log-export-entries-json-btn"
                            onClick={handleExportStandaloneConversionLogJson}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold transition flex items-center gap-1 cursor-pointer ${
                              standaloneJsonExportedConfirmed
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'text-sky-600 dark:text-sky-400 hover:bg-sky-500/10'
                            }`}
                            title={isAr ? 'تصدير قيود السجل فقط بصيغة JSON مستقلة مع طابع زمني' : 'Export standalone conversion log entries as timestamped JSON'}
                          >
                            <FileJson className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>
                              {standaloneJsonExportedConfirmed
                                ? (isAr ? 'تم السجل' : 'Entries Saved')
                                : (isAr ? 'سجل JSON' : 'Entries JSON')}
                            </span>
                          </button>
                          <button
                            type="button"
                            data-testid="ge-conversion-log-export-json-btn"
                            onClick={handleExportConversionLogJson}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold transition flex items-center gap-1 cursor-pointer ${
                              jsonExportedConfirmed
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10'
                            }`}
                            title={isAr ? 'تصدير السجل بصيغة JSON المدمجة لقواعد البيانات' : 'Export combined conversion log as JSON for external databases'}
                          >
                            <FileJson className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>
                              {jsonExportedConfirmed
                                ? (isAr ? 'تم JSON' : 'JSON Exported')
                                : (isAr ? 'تصدير JSON' : 'Export JSON')}
                            </span>
                          </button>
                          <button
                            type="button"
                            data-testid="ge-conversion-log-export-pdf-btn"
                            onClick={handleExportConversionLogPdf}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold transition flex items-center gap-1 cursor-pointer ${
                              conversionPdfExportedConfirmed
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'text-amber-600 dark:text-amber-400 hover:bg-amber-500/10'
                            }`}
                            title={isAr ? 'تصدير السجل كملف PDF منسق' : 'Export conversion log as structured PDF report'}
                          >
                            <FileText className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>
                              {conversionPdfExportedConfirmed
                                ? (isAr ? 'تم التصدير' : 'PDF Exported')
                                : (isAr ? 'تصدير PDF' : 'Export PDF')}
                            </span>
                          </button>
                          <button
                            type="button"
                            data-testid="ge-conversion-log-clear-btn"
                            onClick={() => setShowClearLogConfirm(true)}
                            aria-expanded={showClearLogConfirm}
                            className="px-2 py-1 rounded-lg text-[10px] text-red-500 hover:bg-red-500/10 transition flex items-center gap-1 cursor-pointer"
                            title={isAr ? 'مسح السجل' : 'Clear Conversion Log'}
                          >
                            <Trash2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>{isAr ? 'مسح' : 'Clear'}</span>
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        data-testid="ge-conversion-log-close-btn"
                        onClick={() => {
                          setShowClearLogConfirm(false);
                          setShowConversionLog(false);
                        }}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                        aria-label={isAr ? 'إغلاق السجل' : 'Close Conversion Log'}
                      >
                        <X className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  </div>

                  {/* Confirmation Dialog to Prevent Accidental Deletion */}
                  {showClearLogConfirm && conversionLog.length > 0 && (
                    <div
                      role="alertdialog"
                      aria-modal="false"
                      aria-labelledby="ge-conversion-log-clear-title"
                      aria-describedby="ge-conversion-log-clear-desc"
                      data-testid="ge-conversion-log-clear-confirm-dialog"
                      className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 space-y-2.5 text-[11px]"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0 text-red-500 mt-0.5" aria-hidden="true" />
                        <div className="space-y-0.5">
                          <div
                            id="ge-conversion-log-clear-title"
                            className="font-bold text-red-700 dark:text-red-300"
                          >
                            {isAr ? 'تأكيد مسح سجل التحويلات؟' : 'Clear Conversion History?'}
                          </div>
                          <p
                            id="ge-conversion-log-clear-desc"
                            className="text-slate-700 dark:text-slate-300 leading-relaxed"
                          >
                            {isAr
                              ? `سيتم حذف جميع السجلات المحفوظة (${conversionLog.length}) نهائياً ولا يمكن التراجع عن ذلك.`
                              : `This will permanently delete all ${conversionLog.length} saved conversion records.`}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          data-testid="ge-conversion-log-clear-cancel-btn"
                          onClick={() => setShowClearLogConfirm(false)}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
                        >
                          {isAr ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button
                          type="button"
                          data-testid="ge-conversion-log-clear-confirm-btn"
                          onClick={handleClearConversionLog}
                          className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold transition flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{isAr ? 'تأكيد المسح' : 'Confirm Clear'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {conversionLog.length === 0 ? (
                    <div
                      data-testid="ge-conversion-log-empty"
                      className="py-5 text-center text-[11px] text-slate-500 dark:text-slate-400 space-y-1"
                    >
                      <History className="w-6 h-6 shrink-0 mx-auto text-slate-400 opacity-60" />
                      <p>
                        {isAr
                          ? 'لا توجد تحويلات مسجلة بعد. بدّل بين المتري والإمبراطوري لحفظ السجل تلقائياً.'
                          : 'No conversions logged yet. Switch between Metric & Imperial to record history.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5">
                      {conversionLog.map((entry, idx) => (
                        <div
                          key={entry.id}
                          data-testid={`ge-conversion-log-entry-${idx}`}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 hover:border-amber-500/40 transition"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold text-[10px]">
                              <span>{entry.fromUnit === 'metric' ? 'mm/cm' : 'in/ft'}</span>
                              <ArrowRight className="w-2.5 h-2.5 shrink-0" />
                              <span>{entry.toUnit === 'metric' ? 'mm/cm' : 'in/ft'}</span>
                            </span>
                            <span className="text-[10px] text-slate-400 tabular-nums">{entry.timestamp}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                            <div>
                              <span className="text-slate-400 block text-[9px]">
                                {isAr ? 'السُمك (t):' : 'Wall (t):'}
                              </span>
                              <strong>
                                {entry.thicknessMm} mm ⇄ {entry.thicknessInches} in
                              </strong>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[9px]">
                                {isAr ? 'المسافة (SFD):' : 'SFD:'}
                              </span>
                              <strong>
                                {entry.sfdCm} cm ⇄ {entry.sfdInches} in
                              </strong>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-1 border-t border-slate-200/70 dark:border-slate-800/70 text-[10px]">
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                              {entry.sourceLabel} · {entry.formattedDuration} ({entry.calculatedTotalSeconds}s)
                            </span>
                            <button
                              type="button"
                              data-testid={`ge-conversion-log-restore-${idx}`}
                              onClick={() => handleRestoreConversionEntry(entry)}
                              className="px-2 py-0.5 rounded-md bg-sky-500/10 hover:bg-sky-500 hover:text-white text-sky-600 dark:text-sky-400 font-bold transition cursor-pointer"
                            >
                              {isAr ? 'تطبيق' : 'Apply'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            data-testid="ge-reset-all-inputs-btn"
            onClick={handleResetAllInputs}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer shadow-sm ${
              resetConfirmed
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-300 dark:border-slate-700 hover:bg-red-500/10 hover:border-red-400/50 hover:text-red-600 dark:hover:text-red-400 text-slate-700 dark:text-slate-200'
            }`}
            title={isAr ? 'استعادة كافة المدخلات والإعدادات للقيم الافتراضية' : 'Restore all inputs and settings to defaults'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>
              {resetConfirmed
                ? (isAr ? 'تمت الاستعادة' : 'Defaults Restored')
                : (isAr ? 'إعادة ضبط الكل' : 'Reset All Inputs')}
            </span>
          </button>

          <button
            type="button"
            data-testid="ge-technique-sheet-btn"
            onClick={() => setShowTechniqueSheetModal(true)}
            className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-1.5 cursor-pointer shadow-sm text-slate-800 dark:text-slate-200"
          >
            <FileText className="w-3.5 h-3.5 text-amber-500" />
            <span>{isAr ? 'كارت تقنية RT' : 'RT Technique Sheet'}</span>
          </button>

          <button
            type="button"
            data-testid="ge-export-pdf-report-btn"
            onClick={handleExportPdfReport}
            disabled={isExportingPdf}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 transition flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
            title={isAr ? 'تصدير تقرير فحص PDF معتمد' : 'Export Formatted PDF Report'}
          >
            <Download className="w-3.5 h-3.5 text-amber-500" />
            <span>{isExportingPdf ? (isAr ? 'جاري التصدير...' : 'Exporting...') : (isAr ? 'تصدير تقرير PDF' : 'Export PDF Report')}</span>
          </button>

          <button
            type="button"
            data-testid="ge-log-exposure-csv-btn"
            onClick={handleLogExposureToCsv}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer shadow-sm ${
              exposureCsvLoggedConfirmed
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
            }`}
            title={
              isAr
                ? 'حفظ معاملات التعريض الحالية (المصدر، المادة، السماكة، المسافة SFD) والمدة المحسوبة إلى ملف CSV'
                : 'Log current exposure parameters (Source, Material, Thickness, SFD) and calculated duration to a client-side CSV file'
            }
          >
            {exposureCsvLoggedConfirmed ? (
              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
            ) : (
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
            )}
            <span>
              {exposureCsvLoggedConfirmed
                ? isAr
                  ? 'تم الحفظ CSV'
                  : 'CSV Logged'
                : isAr
                  ? 'تسجيل إلى CSV'
                  : 'Log to CSV'}
            </span>
            {exposureCsvLog.length > 0 && (
              <span
                data-testid="ge-log-exposure-csv-count"
                className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-[10px] font-mono tabular-nums"
              >
                {exposureCsvLog.length}
              </span>
            )}
          </button>

          <button
            type="button"
            data-testid="ge-keyboard-shortcuts-toggle"
            onClick={() => setShowKeyboardShortcuts((prev) => !prev)}
            aria-expanded={showKeyboardShortcuts}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer shadow-sm ${
              showKeyboardShortcuts
                ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
            }`}
            title={isAr ? 'عرض اختصارات لوحة المفاتيح (?)' : 'Toggle keyboard shortcuts (?)'}
          >
            <Keyboard className="w-3.5 h-3.5 shrink-0 text-amber-500" aria-hidden="true" />
            <span>{isAr ? 'اختصارات (?)' : 'Shortcuts (?)'}</span>
          </button>

          {onApplyTimeToLab && (
            <button
              type="button"
              data-testid="ge-apply-to-lab-btn"
              onClick={() => onApplyTimeToLab(calcResult.calculatedTotalSeconds)}
              className="px-4 py-2 rounded-xl text-xs font-black bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center gap-1.5 cursor-pointer shadow"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>{isAr ? 'تطبيق الوقت بالمعمل' : 'Apply to RT Lab'}</span>
            </button>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              aria-label={isAr ? 'إغلاق' : 'Close'}
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* -------------------------------------------------------------------
          KEYBOARD SHORTCUTS LEGEND & LIVE FEEDBACK
      ------------------------------------------------------------------- */}
      {(showKeyboardShortcuts || lastShortcutFeedback) && (
        <div className="space-y-2">
          {lastShortcutFeedback && (
            <div
              role="status"
              aria-live="polite"
              data-testid="ge-shortcut-feedback"
              className="px-3.5 py-2 rounded-xl border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-mono font-bold flex items-center gap-2"
            >
              <Keyboard className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{lastShortcutFeedback}</span>
            </div>
          )}

          {showKeyboardShortcuts && (
            <div
              data-testid="ge-keyboard-shortcuts-panel"
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/80 p-4 text-xs font-mono space-y-3 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <Keyboard className="w-4 h-4 shrink-0 text-amber-500" aria-hidden="true" />
                  <span>{isAr ? 'اختصارات لوحة المفاتيح لمحاكي التعريض' : 'Exposure Simulator Keyboard Shortcuts'}</span>
                </div>
                <button
                  type="button"
                  data-testid="ge-keyboard-shortcuts-close"
                  onClick={() => setShowKeyboardShortcuts(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                  aria-label={isAr ? 'إغلاق قائمة الاختصارات' : 'Close keyboard shortcuts'}
                >
                  <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {[
                  {
                    keys: 'Space',
                    descEn: 'Start / Pause exposure timer',
                    descAr: 'بدء / إيقاف مؤقت لعداد التعريض'
                  },
                  {
                    keys: '↑ / ↓ / ← / →',
                    descEn: 'Increment / Decrement material thickness (Shift = 4×)',
                    descAr: 'زيادة / تقليل سُمك المعدن (Shift = خطوة 4×)'
                  },
                  {
                    keys: 'R',
                    descEn: 'Reset exposure timer',
                    descAr: 'إعادة ضبط عداد التعريض'
                  },
                  {
                    keys: 'U',
                    descEn: 'Toggle Metric / Imperial units',
                    descAr: 'التبديل بين المتري والإمبراطوري'
                  },
                  {
                    keys: 'M',
                    descEn: 'Mute / Unmute audio beep',
                    descAr: 'كتم / تشغيل صوت المنبه'
                  },
                  {
                    keys: '/',
                    descEn: 'Focus preset search input',
                    descAr: 'التركيز على حقل البحث في النماذج'
                  },
                  {
                    keys: 'C / ?',
                    descEn: 'Color-blind mode / Toggle this legend',
                    descAr: 'وضع عمى الألوان / إظهار الاختصارات'
                  }
                ].map((item) => (
                  <div
                    key={item.keys}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  >
                    <span className="text-[11px] text-slate-600 dark:text-slate-300">
                      {isAr ? item.descAr : item.descEn}
                    </span>
                    <kbd className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[10px] font-black text-amber-600 dark:text-amber-400 shrink-0">
                      {item.keys}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* -------------------------------------------------------------------
          PDF EXPORT SUCCESS NOTIFICATION TOAST
      ------------------------------------------------------------------- */}
      {pdfSuccessMessage && (
        <div
          data-testid="ge-pdf-success-banner"
          className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-mono flex items-center justify-between gap-3 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span className="font-bold">{pdfSuccessMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setPdfSuccessMessage(null)}
            className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* -------------------------------------------------------------------
          SIMULATION MODE SELECTOR (RT EXPOSURE vs ULTRASONIC LONGITUDINAL WAVES)
      ------------------------------------------------------------------- */}
      <div
        data-testid="ge-simulation-mode-bar"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-3 text-xs"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Activity className="w-4 h-4 shrink-0 text-cyan-500" aria-hidden="true" />
            <span>{isAr ? 'نمط محاكاة الفحص والاختراق:' : 'Penetration Simulation Mode:'}</span>
          </span>

          <div
            role="group"
            aria-label={isAr ? 'خيارات المحاكاة داخل التطبيق' : 'In-App Simulation Modes'}
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              data-testid="ge-mode-rt-btn"
              aria-pressed={!showLongitudinalWaveSim}
              onClick={() => setShowLongitudinalWaveSim(false)}
              className={`px-3 py-1.5 rounded-xl border font-bold transition flex items-center gap-1.5 cursor-pointer ${
                !showLongitudinalWaveSim
                  ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500/60'
              }`}
            >
              <Radio className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'التصوير الإشعاعي (RT)' : 'Radiographic Exposure (RT)'}</span>
            </button>

            <button
              id="ge-longitudinal-wave-option"
              type="button"
              data-testid="ge-longitudinal-wave-option-btn"
              aria-pressed={showLongitudinalWaveSim}
              onClick={() => setShowLongitudinalWaveSim((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border font-bold transition flex items-center gap-1.5 cursor-pointer ${
                showLongitudinalWaveSim
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-sm font-black'
                  : 'bg-white dark:bg-slate-900 border-cyan-500/40 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/10'
              }`}
            >
              <Waves className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'الموجات الطولية (Longitudinal Waves)'
                  : 'Longitudinal Waves (الموجات الطولية)'}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-slate-950/15 text-[10px] font-mono uppercase">
                {showLongitudinalWaveSim ? (isAr ? 'نشط' : 'ON') : 'UT'}
              </span>
            </button>
          </div>
        </div>

        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
          {showLongitudinalWaveSim
            ? (isAr
                ? 'يعرض شكل الموجة الطولية وتغيّر كثافة التضاغط عند اختراق المادة المختارة'
                : 'Showing longitudinal compression/rarefaction shape & penetration density shift')
            : (isAr
                ? 'فعّل "الموجات الطولية" لمحاكاة شكل الموجة وتغير كثافتها عند الاختراق'
                : 'Select "Longitudinal Waves" to simulate ultrasonic wave shape & density on penetration')}
        </span>
      </div>

      {/* Ultrasonic Longitudinal Waves Penetration Simulator (Activated via Longitudinal Waves option) */}
      {showLongitudinalWaveSim && (
        <LongitudinalWavePenetrationSim
          language={language}
          materialId={materialId}
          onChangeMaterialId={setMaterialId}
          materialThicknessMm={materialThicknessMm}
          onChangeThicknessMm={setMaterialThicknessMm}
          unitSystem={unitSystem}
        />
      )}

      {/* -------------------------------------------------------------------
          QUICK FIELD PRESETS BAR (CATEGORIZED TABS, DROPDOWN & SEARCH)
      ------------------------------------------------------------------- */}
      <div
        data-testid="ge-quick-presets-bar"
        className="flex flex-wrap items-center gap-2 text-xs rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/50 p-2.5"
      >
        <span className="font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5 me-1">
          <Sliders className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>{isAr ? 'نماذج الاختبار السريعة الجاهزة:' : 'Quick Industry Presets:'}</span>
        </span>

        {/* Categorized Tabs (Built-in + User Custom Categories with Color Badges) */}
        <div
          role="tablist"
          aria-label={isAr ? 'تصنيفات نماذج الاختبار' : 'Preset Categories'}
          data-testid="ge-preset-category-tabs"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-1"
        >
          {GE_PRESET_CATEGORIES.map((category) => {
            const count = GE_INDUSTRY_PRESETS.filter(
              (p) =>
                p.category === category.id &&
                (presetComplexityFilter === 'all' || p.complexity === presetComplexityFilter)
            ).length;
            const isSelected = !normalizedPresetSearch && presetCategoryTab === category.id;
            const fullCatMeta =
              allPresetCategories.find((c) => c.id === category.id) ??
              GE_CUSTOM_PRESET_CATEGORIES[0];
            const catBadgeVis = resolveCategoryBadgeVisual(fullCatMeta);
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`ge-preset-tab-${category.id}`}
                data-category-color={catBadgeVis.colorAttr}
                onClick={() => {
                  setPresetCategoryTab(category.id);
                  if (presetSearchQuery) {
                    setPresetSearchQuery('');
                  }
                }}
                className={`px-2.5 py-1 rounded-lg font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {catBadgeVis.hasBadgeColor && (
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 ${catBadgeVis.dotClass}`}
                    style={catBadgeVis.dotStyle}
                  />
                )}
                <span>{isAr ? category.labelAr : category.labelEn}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono tabular-nums ${
                    isSelected
                      ? 'bg-slate-950/15 text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          {userPresetCategories.map((customCat) => {
            const count = customPresets.filter(
              (p) =>
                p.category === customCat.id &&
                (presetComplexityFilter === 'all' ||
                  getCustomPresetComplexity(p) === presetComplexityFilter)
            ).length;
            const isSelected = !normalizedPresetSearch && presetCategoryTab === customCat.id;
            const badgeVis = resolveCategoryBadgeVisual(customCat);
            return (
              <button
                key={customCat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`ge-preset-tab-${customCat.id}`}
                data-category-color={badgeVis.colorAttr}
                data-category-hex={badgeVis.hexAttr}
                onClick={() => {
                  setPresetCategoryTab(customCat.id);
                  setCustomPresetCategoryInput(customCat.id);
                  if (presetSearchQuery) {
                    setPresetSearchQuery('');
                  }
                }}
                style={isSelected && badgeVis.badgeStyle ? badgeVis.badgeStyle : undefined}
                className={`px-2.5 py-1 rounded-lg font-semibold transition flex items-center gap-1.5 cursor-pointer border ${
                  isSelected
                    ? badgeVis.badgeStyle
                      ? 'shadow-sm'
                      : `${badgeVis.badgeClass} shadow-sm`
                    : 'border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {badgeVis.hasBadgeColor && (
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 ${badgeVis.dotClass}`}
                    style={badgeVis.dotStyle}
                  />
                )}
                <span>{isAr ? customCat.labelAr : customCat.labelEn}</span>
                <span
                  className="px-1.5 py-0.5 rounded-full text-[10px] font-mono tabular-nums bg-slate-950/10 dark:bg-slate-800 text-current"
                >
                  {count}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            data-testid="ge-preset-bar-new-category-btn"
            onClick={() => {
              setShowCategoryManager(true);
              setTimeout(() => {
                newCategoryNameInputRef.current?.focus();
              }, 0);
            }}
            title={
              isAr
                ? 'إنشاء أو إدارة فئات النماذج المخصصة وألوان شاراتها'
                : 'Create or manage custom preset categories and color badges'
            }
            aria-label={isAr ? 'إضافة فئة مخصصة في شريط النماذج' : 'Add custom category'}
            className="px-2 py-1 rounded-lg font-semibold transition inline-flex items-center gap-1 text-sky-700 dark:text-sky-300 hover:bg-sky-500/10 cursor-pointer"
          >
            <FolderPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? '+ فئة' : '+ Category'}</span>
          </button>
        </div>

        {/* Complexity Level Filter Toggle */}
        <div
          role="group"
          aria-label={isAr ? 'تصفية النماذج حسب مستوى التعقيد' : 'Filter presets by complexity'}
          data-testid="ge-preset-complexity-filter"
          className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-1"
        >
          {GE_PRESET_COMPLEXITIES.map((opt) => {
            const isPressed = presetComplexityFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isPressed}
                data-testid={`ge-preset-complexity-${opt.id}`}
                onClick={() => setPresetComplexityFilter(opt.id)}
                className={`px-2 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  isPressed
                    ? opt.id === 'advanced'
                      ? 'bg-violet-500 text-white shadow-sm'
                      : opt.id === 'basic'
                        ? 'bg-emerald-500 text-slate-950 shadow-sm'
                        : 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {isAr ? opt.labelAr : opt.labelEn}
              </button>
            );
          })}
        </div>

        {/* Categorized Quick-Select Dropdown */}
        <select
          aria-label={isAr ? 'اختر نموذجاً سريعاً حسب الفئة' : 'Quick select preset by category'}
          data-testid="ge-preset-category-select"
          value={
            activeCustomPresetId
              ? `custom:${activeCustomPresetId}`
              : (activePresetId ?? '')
          }
          onChange={(e) => {
            const val = e.target.value;
            if (!val) return;
            if (val.startsWith('custom:')) {
              const targetId = val.slice('custom:'.length);
              const found = customPresets.find((p) => p.id === targetId);
              if (found) {
                applyCustomPreset(found);
                setPresetCategoryTab(found.category);
              }
            } else {
              loadPreset(val as GePresetId);
            }
          }}
          className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 font-medium focus:outline-none focus:border-amber-500 cursor-pointer"
        >
          <option value="">{isAr ? 'انتقال سريع حسب الفئة...' : 'Jump to preset...'}</option>
          {GE_PRESET_CATEGORIES.map((category) => (
            <optgroup key={category.id} label={isAr ? category.labelAr : category.labelEn}>
              {GE_INDUSTRY_PRESETS.filter(
                (p) =>
                  p.category === category.id &&
                  (presetComplexityFilter === 'all' || p.complexity === presetComplexityFilter)
              ).map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {isAr ? preset.labelAr : preset.labelEn}
                </option>
              ))}
            </optgroup>
          ))}
          {userPresetCategories.map((customCat) => {
            const matchingPresets = customPresets.filter(
              (p) =>
                p.category === customCat.id &&
                (presetComplexityFilter === 'all' ||
                  getCustomPresetComplexity(p) === presetComplexityFilter)
            );
            if (matchingPresets.length === 0) return null;
            return (
              <optgroup
                key={customCat.id}
                label={isAr ? customCat.labelAr : customCat.labelEn}
              >
                {matchingPresets.map((preset) => (
                  <option key={preset.id} value={`custom:${preset.id}`}>
                    {preset.name}
                  </option>
                ))}
              </optgroup>
            );
          })}
        </select>

        {/* Persistent Search Input Filter by Name, Source Type, or Category Keywords */}
        <div className="relative flex items-center gap-1.5 min-w-[210px] flex-1 sm:flex-initial">
          <div className="relative flex items-center flex-1">
            <Search
              className="w-3.5 h-3.5 text-slate-400 shrink-0 absolute start-2.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={presetSearchInputRef}
              type="text"
              value={presetSearchQuery}
              onChange={(e) => setPresetSearchQuery(e.target.value)}
              data-testid="ge-preset-search-input"
              aria-label={
                isAr
                  ? 'ابحث في النماذج الصناعية بالاسم أو نوع المصدر أو الفئة'
                  : 'Search industry presets by name, source type, or category keywords'
              }
              placeholder={
                isAr
                  ? 'بحث بالاسم، المصدر، أو الفئة (Ir-192, ألواح)...'
                  : 'Filter by name, source (Ir-192), or category...'
              }
              className="w-full ps-8 pe-7 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
            />
            {presetSearchQuery ? (
              <button
                type="button"
                data-testid="ge-preset-search-clear"
                aria-label={isAr ? 'مسح البحث' : 'Clear preset search'}
                onClick={() => setPresetSearchQuery('')}
                className="absolute end-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                data-testid="ge-preset-search-shortcut-badge"
                className="absolute end-2 px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 pointer-events-none"
              >
                /
              </kbd>
            )}
          </div>
          {normalizedPresetSearch && (
            <span
              data-testid="ge-preset-search-match-count"
              role="status"
              className="px-2 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-700 dark:text-amber-300 text-[10.5px] font-mono font-bold"
            >
              {isAr
                ? `${visiblePresets.length}/${GE_INDUSTRY_PRESETS.length} مطابق`
                : `${visiblePresets.length}/${GE_INDUSTRY_PRESETS.length} match${visiblePresets.length === 1 ? '' : 'es'}`}
            </span>
          )}
        </div>

        {/* Active Category, Complexity or Search Match Preset Buttons */}
        <div
          data-testid="ge-preset-buttons-list"
          className="flex flex-wrap items-center gap-2 basis-full sm:basis-auto"
        >
          {isCustomCategoryTabActive && !normalizedPresetSearch ? (
            visibleCustomBarPresets.length > 0 ? (
              visibleCustomBarPresets.map((preset) => {
                const isActive = activeCustomPresetId === preset.id;
                const catMeta =
                  allPresetCategories.find((c) => c.id === preset.category) ??
                  GE_CUSTOM_PRESET_CATEGORIES[4];
                const badgeVis = resolveCategoryBadgeVisual(catMeta);
                const isoMeta = GE_ISOTOPES[preset.inputs.sourceType];
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`ge-preset-bar-custom-preset-${preset.id}`}
                    onClick={() => applyCustomPreset(preset)}
                    className={`px-3 py-1.5 rounded-xl border font-mono transition cursor-pointer inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                    }`}
                  >
                    <span
                      data-category-color={badgeVis.colorAttr}
                      data-category-hex={badgeVis.hexAttr}
                      style={badgeVis.badgeStyle}
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-sans font-bold border ${badgeVis.badgeClass}`}
                    >
                      {badgeVis.hasBadgeColor && (
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${badgeVis.dotClass}`}
                          style={badgeVis.dotStyle}
                        />
                      )}
                      <span>{isAr ? catMeta.labelAr : catMeta.labelEn}</span>
                    </span>
                    <span>{preset.name}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {isoMeta.chemicalSymbol} · {preset.inputs.materialThicknessMm.toFixed(1)}mm
                    </span>
                  </button>
                );
              })
            ) : (
              <div
                data-testid="ge-preset-custom-tab-empty"
                className="flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400"
              >
                <span>
                  {isAr
                    ? 'لا توجد نماذج محفوظة في هذه الفئة المخصصة بعد.'
                    : 'No saved presets in this custom category yet.'}
                </span>
                <button
                  type="button"
                  data-testid="ge-preset-custom-tab-save-cta"
                  onClick={() => {
                    setCustomPresetCategoryInput(presetCategoryTab);
                    customPresetNameInputRef.current?.focus();
                  }}
                  className="text-amber-600 dark:text-amber-400 font-bold underline cursor-pointer"
                >
                  {isAr ? 'حفظ الإعداد الحالي هنا' : 'Save current setup here'}
                </button>
              </div>
            )
          ) : visiblePresets.length > 0 || (normalizedPresetSearch && visibleCustomBarPresets.length > 0) ? (
            <>
              {visiblePresets.map((preset) => {
                const isActive = activePresetId === preset.id;
                const complexityMeta = GE_PRESET_COMPLEXITIES.find((c) => c.id === preset.complexity);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={preset.testId}
                    data-complexity={preset.complexity}
                    onClick={() => loadPreset(preset.id)}
                    className={`px-3 py-1.5 rounded-xl border font-mono transition cursor-pointer inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                    }`}
                  >
                    <span>{isAr ? preset.labelAr : preset.labelEn}</span>
                    <span
                      data-testid={`${preset.testId}-complexity`}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-sans font-semibold ${
                        preset.complexity === 'advanced'
                          ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {isAr ? complexityMeta?.labelAr : complexityMeta?.labelEn}
                    </span>
                  </button>
                );
              })}

              {normalizedPresetSearch &&
                visibleCustomBarPresets.map((preset) => {
                  const isActive = activeCustomPresetId === preset.id;
                  const catMeta =
                    allPresetCategories.find((c) => c.id === preset.category) ??
                    GE_CUSTOM_PRESET_CATEGORIES[4];
                  const badgeVis = resolveCategoryBadgeVisual(catMeta);
                  return (
                    <button
                      key={`search-custom-${preset.id}`}
                      type="button"
                      data-testid={`ge-preset-bar-custom-preset-${preset.id}`}
                      onClick={() => applyCustomPreset(preset)}
                      className={`px-3 py-1.5 rounded-xl border font-mono transition cursor-pointer inline-flex items-center gap-1.5 ${
                        isActive
                          ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                      }`}
                    >
                      <span
                        data-category-color={badgeVis.colorAttr}
                        data-category-hex={badgeVis.hexAttr}
                        style={badgeVis.badgeStyle}
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-sans font-bold border ${badgeVis.badgeClass}`}
                      >
                        {badgeVis.hasBadgeColor && (
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${badgeVis.dotClass}`}
                            style={badgeVis.dotStyle}
                          />
                        )}
                        <span>{isAr ? catMeta.labelAr : catMeta.labelEn}</span>
                      </span>
                      <span>{preset.name}</span>
                    </button>
                  );
                })}
            </>
          ) : (
            <div
              data-testid="ge-preset-search-empty"
              className="flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400"
            >
              <span>
                {normalizedPresetSearch
                  ? isAr
                    ? `لا توجد نماذج مطابقة لـ "${presetSearchQuery}"`
                    : `No presets matching "${presetSearchQuery}"`
                  : isAr
                    ? `لا توجد نماذج بمستوى "${GE_PRESET_COMPLEXITIES.find((c) => c.id === presetComplexityFilter)?.labelAr ?? presetComplexityFilter}" في هذه الفئة`
                    : `No ${presetComplexityFilter} presets in this category`}
              </span>
              <button
                type="button"
                data-testid="ge-preset-filter-reset"
                onClick={() => {
                  setPresetSearchQuery('');
                  setPresetComplexityFilter('all');
                }}
                className="text-amber-600 dark:text-amber-400 font-bold underline cursor-pointer"
              >
                {isAr ? 'إعادة ضبط' : 'Clear'}
              </button>
            </div>
          )}
        </div>

        {/* Visual Complexity Legend */}
        <div
          role="note"
          data-testid="ge-preset-complexity-legend"
          aria-label={isAr ? 'دليل مستويات تعقيد النماذج الهندسية' : 'Engineering preset complexity legend'}
          className="basis-full pt-2 mt-0.5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600 dark:text-slate-400"
        >
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
            <Info className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'دليل مستويات التعقيد:' : 'Complexity Legend:'}</span>
          </span>

          {GE_PRESET_COMPLEXITIES.filter(
            (opt): opt is GePresetComplexityMeta & { id: GePresetComplexity } => opt.id !== 'all'
          ).map((opt) => {
            const isAdvanced = opt.id === 'advanced';
            const isHighlighted = presetComplexityFilter === opt.id;
            const isDimmed = presetComplexityFilter !== 'all' && !isHighlighted;
            return (
              <div
                key={opt.id}
                data-testid={`ge-preset-complexity-legend-${opt.id}`}
                data-active={isHighlighted ? 'true' : 'false'}
                className={`inline-flex flex-wrap items-center gap-1.5 rounded-lg px-2 py-0.5 border transition ${
                  isHighlighted
                    ? isAdvanced
                      ? 'border-violet-500/45 bg-violet-500/10 text-slate-800 dark:text-slate-100'
                      : 'border-emerald-500/45 bg-emerald-500/10 text-slate-800 dark:text-slate-100'
                    : isDimmed
                      ? 'border-transparent opacity-60'
                      : 'border-transparent'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isAdvanced ? 'bg-violet-500' : 'bg-emerald-500'
                  }`}
                />
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                    isAdvanced
                      ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                      : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {isAr ? opt.labelAr : opt.labelEn}
                </span>
                <span>{isAr ? opt.descriptionAr : opt.descriptionEn}</span>
              </div>
            );
          })}
        </div>

        {/* Custom User Presets (Save Current Exposure Setup to localStorage) */}
        <div
          id="ge-custom-presets-section"
          data-testid="ge-custom-presets-section"
          className="basis-full pt-2.5 mt-0.5 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-300">
              <Bookmark className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'نماذجي المحفوظة:' : 'My Saved Presets:'}</span>
              <span
                data-testid="ge-custom-presets-count"
                className="px-1.5 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-[10px] font-mono tabular-nums text-slate-700 dark:text-slate-300"
              >
                {customPresets.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 flex-1 sm:flex-initial">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveCustomPreset();
                }}
                className="flex flex-wrap items-center gap-1.5 flex-1 sm:flex-initial"
              >
                <input
                  ref={customPresetNameInputRef}
                  type="text"
                  maxLength={60}
                  value={customPresetNameInput}
                  onChange={(e) => setCustomPresetNameInput(e.target.value)}
                  data-testid="ge-custom-preset-name-input"
                  aria-label={isAr ? 'اسم النموذج المخصص' : 'Custom preset name'}
                  placeholder={
                    isAr
                      ? 'اسم النموذج (مثال: أنبوب 8 بوصة Ir-192)...'
                      : 'Name current setup (e.g. 8in Pipe Ir-192)...'
                  }
                  className="min-w-[180px] flex-1 sm:w-52 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
                />
                <select
                  value={customPresetCategoryInput}
                  onChange={(e) => setCustomPresetCategoryInput(e.target.value as GeCustomPresetCategory)}
                  data-testid="ge-custom-preset-category-select"
                  aria-label={isAr ? 'فئة النموذج المخصص' : 'Preset Category'}
                  title={isAr ? 'فئة النموذج المخصص' : 'Preset Category'}
                  className="px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 text-[11px] font-semibold focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  {sortedPresetCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {isAr ? cat.labelAr : cat.labelEn}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  data-testid="ge-open-new-category-btn"
                  onClick={() => {
                    setShowCategoryManager(true);
                    setTimeout(() => {
                      newCategoryNameInputRef.current?.focus();
                    }, 0);
                  }}
                  title={
                    isAr
                      ? 'فتح منشئ الفئات المخصصة مع اختيار لون الشارة'
                      : 'Jump to custom category creator with color tag selector'
                  }
                  aria-label={isAr ? 'فتح منشئ الفئة الجديدة' : 'Open New Category Creator'}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 text-[11px] font-bold transition cursor-pointer"
                >
                  <FolderPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isAr ? '+ فئة' : '+ New'}</span>
                </button>
                <button
                  type="submit"
                  data-testid="ge-custom-preset-save-btn"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'حفظ الإعدادات' : 'Save Preset'}</span>
                </button>
                {(() => {
                  const autoPresetName = buildAutoCustomPresetName(
                    sourceType,
                    materialThicknessMm,
                    unitSystem
                  );
                  return (
                    <button
                      type="button"
                      data-testid="ge-custom-preset-auto-save-btn"
                      onClick={() => handleSaveCustomPreset(autoPresetName)}
                      title={
                        isAr
                          ? `حفظ سريع لإعدادات التعرض الحالية باسم تلقائي: ${autoPresetName}`
                          : `Auto-save current exposure setup as "${autoPresetName}"`
                      }
                      aria-label={
                        isAr
                          ? `حفظ تلقائي للإعدادات باسم ${autoPresetName}`
                          : `Auto-save current setup as ${autoPresetName}`
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-amber-500/45 bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-200 font-bold transition cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                      <span>
                        {isAr ? `حفظ سريع: ${autoPresetName}` : `Quick Save: ${autoPresetName}`}
                      </span>
                    </button>
                  );
                })()}
              </form>

              <select
                value={customPresetCategoryFilter}
                onChange={(e) =>
                  setCustomPresetCategoryFilter(e.target.value as 'all' | GeCustomPresetCategory)
                }
                data-testid="ge-custom-preset-filter-category-select"
                aria-label={isAr ? 'تصفية النماذج المخصصة حسب الفئة' : 'Filter presets by category'}
                title={isAr ? 'تصفية النماذج المخصصة حسب الفئة' : 'Filter presets by category'}
                className="px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 text-[11px] font-semibold focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="all">{isAr ? 'كل الفئات' : 'All Categories'}</option>
                {sortedPresetCategories.map((cat) => {
                  const catCount = customPresets.filter((p) => p.category === cat.id).length;
                  return (
                    <option key={cat.id} value={cat.id}>
                      {isAr ? cat.labelAr : cat.labelEn} ({catCount})
                    </option>
                  );
                })}
              </select>

              <button
                type="button"
                data-testid="ge-custom-presets-export-json-btn"
                disabled={customPresets.length === 0}
                onClick={handleExportCustomPresetsJson}
                title={
                  isAr
                    ? 'تصدير جميع النماذج المحفوظة كملف JSON احتياطي'
                    : 'Export all saved custom presets as JSON backup'
                }
                aria-label={
                  isAr
                    ? 'تصدير جميع النماذج المخصصة المحفوظة إلى JSON'
                    : 'Export all saved custom presets to JSON'
                }
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-amber-500 text-slate-700 dark:text-slate-200 font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <FileJson className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
              </button>

              <button
                type="button"
                data-testid="ge-custom-presets-batch-export-btn"
                disabled={customPresets.length === 0}
                onClick={handleBatchExportAllPresets}
                title={
                  isAr
                    ? 'تصدير جميع النماذج المحفوظة دفعة واحدة في ملف JSON واحد بغض النظر عن التصفية'
                    : 'Serialize and download all saved user presets into a single JSON file regardless of active filter'
                }
                aria-label={
                  isAr
                    ? 'تصدير كل النماذج دفعة واحدة'
                    : 'Batch Export All Presets'
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  batchPresetsExportConfirmed
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {batchPresetsExportConfirmed ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                )}
                <span>{isAr ? 'تصدير كل النماذج دفعة واحدة' : 'Batch Export All Presets'}</span>
                {customPresets.length > 0 && (
                  <span
                    data-testid="ge-custom-presets-batch-export-count"
                    className="px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 text-[10px] font-bold"
                  >
                    {customPresets.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {customPresetFeedback && (
            <div
              role={customPresetFeedback.type === 'error' ? 'alert' : 'status'}
              data-testid="ge-custom-preset-feedback"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                customPresetFeedback.type === 'error'
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
              }`}
            >
              <span>{customPresetFeedback.message}</span>
            </div>
          )}

          {customPresets.length > 0 ? (
            (() => {
              const filteredCustomPresets =
                customPresetCategoryFilter === 'all'
                  ? customPresets
                  : customPresets.filter((p) => p.category === customPresetCategoryFilter);
              const displayedCustomPresets = sortCustomUserPresets(
                filteredCustomPresets,
                categorySortOrder,
                isAr
              );

              if (displayedCustomPresets.length === 0) {
                return (
                  <div
                    data-testid="ge-custom-presets-filter-empty"
                    className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400"
                  >
                    <span>
                      {isAr
                        ? 'لا توجد نماذج مخصصة محفوظة ضمن هذه الفئة.'
                        : 'No saved custom presets match the selected category.'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCustomPresetCategoryFilter('all')}
                      className="text-amber-600 dark:text-amber-400 font-bold underline cursor-pointer"
                    >
                      {isAr ? 'عرض كل الفئات' : 'Show all categories'}
                    </button>
                  </div>
                );
              }

              return (
                <motion.div
                  layout
                  data-testid="ge-custom-presets-list"
                  className="flex flex-wrap items-center gap-2"
                >
                  {displayedCustomPresets.map((preset) => {
                    const isActive = activeCustomPresetId === preset.id;
                    const isRenaming = renamingCustomPresetId === preset.id;
                    const isoMeta = GE_ISOTOPES[preset.inputs.sourceType];
                    const filmMeta = GE_STRUCTURIX_FILMS[preset.inputs.filmId];
                    const catMeta =
                      allPresetCategories.find((c) => c.id === preset.category) ??
                      GE_CUSTOM_PRESET_CATEGORIES[4];
                    const catBadgeVis = resolveCategoryBadgeVisual(catMeta);
                    return (
                      <motion.div
                        key={preset.id}
                        layout
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          layout: { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 },
                          opacity: { duration: 0.16, ease: 'easeOut' },
                          scale: { duration: 0.16, ease: 'easeOut' },
                        }}
                        data-testid={`ge-custom-preset-item-${preset.id}`}
                        data-layout-animated="true"
                        className={`ge-custom-preset-item-${preset.id} inline-flex items-center rounded-xl border transition-colors ${
                          isActive
                            ? 'border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-200'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-amber-500/60'
                        }`}
                      >
                        {isRenaming ? (
                          <form
                            data-testid={`ge-custom-preset-rename-form-${preset.id}`}
                            onSubmit={(e) => {
                              e.preventDefault();
                              handleConfirmRenameCustomPreset(preset.id);
                            }}
                            className="flex items-center gap-1 px-2 py-1"
                          >
                            <input
                              type="text"
                              maxLength={60}
                              autoFocus
                              value={renamingCustomPresetName}
                              onChange={(e) => setRenamingCustomPresetName(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Escape') {
                                  e.preventDefault();
                                  handleCancelRenameCustomPreset();
                                }
                              }}
                              data-testid={`ge-custom-preset-rename-input-${preset.id}`}
                              aria-label={
                                isAr ? `الاسم الجديد للنموذج ${preset.name}` : `New name for ${preset.name}`
                              }
                              className="w-36 sm:w-44 px-2 py-0.5 rounded-lg border border-amber-500/60 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                            />
                            <button
                              type="submit"
                              data-testid={`ge-custom-preset-rename-confirm-${preset.id}`}
                              aria-label={
                                isAr ? `حفظ الاسم الجديد للنموذج ${preset.name}` : `Save new name for ${preset.name}`
                              }
                              className="p-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25 transition cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              data-testid={`ge-custom-preset-rename-cancel-${preset.id}`}
                              onClick={handleCancelRenameCustomPreset}
                              aria-label={isAr ? 'إلغاء إعادة التسمية' : 'Cancel rename'}
                              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </button>
                          </form>
                        ) : (
                          <>
                            <button
                              type="button"
                              data-testid={`ge-custom-preset-apply-${preset.id}`}
                              onClick={() => applyCustomPreset(preset)}
                              className="px-2.5 py-1 text-start inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <span
                                data-testid={`ge-custom-preset-category-badge-${preset.id}`}
                                data-category-color={catBadgeVis.colorAttr}
                                data-category-hex={catBadgeVis.hexAttr}
                                style={catBadgeVis.badgeStyle}
                                className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${catBadgeVis.badgeClass}`}
                              >
                                {catBadgeVis.hasBadgeColor && (
                                  <span
                                    aria-hidden="true"
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${catBadgeVis.dotClass}`}
                                    style={catBadgeVis.dotStyle}
                                  />
                                )}
                                <span>{isAr ? catMeta.labelAr : catMeta.labelEn}</span>
                              </span>
                              <span className="font-bold">{preset.name}</span>
                              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                                {isoMeta.chemicalSymbol} · {preset.inputs.materialThicknessMm.toFixed(1)}mm ·{' '}
                                {filmMeta.code}
                              </span>
                            </button>
                            <button
                              type="button"
                              data-testid={`ge-custom-preset-rename-${preset.id}`}
                              onClick={() => handleStartRenameCustomPreset(preset)}
                              aria-label={
                                isAr ? `إعادة تسمية النموذج ${preset.name}` : `Rename preset ${preset.name}`
                              }
                              className="px-2 py-1 border-s border-slate-200/80 dark:border-slate-800 text-slate-400 hover:text-amber-500 transition cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              data-testid={`ge-custom-preset-delete-${preset.id}`}
                              onClick={() => handleRequestDeleteCustomPreset(preset)}
                              aria-label={
                                isAr ? `حذف النموذج ${preset.name}` : `Delete preset ${preset.name}`
                              }
                              className="px-2 py-1 border-s border-slate-200/80 dark:border-slate-800 text-slate-400 hover:text-rose-500 transition cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </button>
                          </>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              );
            })()
          ) : (
            <p
              data-testid="ge-custom-presets-empty"
              className="text-[11px] text-slate-500 dark:text-slate-400"
            >
              {isAr
                ? 'لا توجد نماذج مخصصة محفوظة بعد — أدخل اسماً أعلاه لحفظ إعدادات التعريض الحالية وإعادة تطبيقها لاحقاً.'
                : 'No saved custom presets yet — enter a name above to save and quickly re-apply your current exposure settings.'}
            </p>
          )}

          {/* Custom Preset Categories Management Section */}
          <div
            data-testid="ge-custom-categories-manager"
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-950/75 p-3 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                <Tag className="w-3.5 h-3.5 text-sky-500 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'إدارة فئات النماذج المخصصة:' : 'Manage Exposure Preset Categories:'}</span>
                <span
                  data-testid="ge-custom-categories-count"
                  className="px-1.5 py-0.5 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono tabular-nums"
                >
                  {userPresetCategories.length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <label className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
                  <ArrowUpDown className="w-3.5 h-3.5 text-sky-500 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'ترتيب:' : 'Sort:'}</span>
                  <select
                    value={categorySortOrder}
                    onChange={(e) => setCategorySortOrder(e.target.value as GeCategorySortOrder)}
                    data-testid="ge-categories-sort-select"
                    aria-label={
                      isAr
                        ? 'ترتيب الفئات والنماذج حسب تاريخ الإنشاء أو الاسم أو مستوى التعقيد'
                        : 'Sort categories and presets by Date Created, Name, or Complexity'
                    }
                    title={
                      isAr
                        ? 'ترتيب الفئات والنماذج حسب تاريخ الإنشاء أو الاسم أو مستوى التعقيد'
                        : 'Sort categories and presets by Date Created, Name, or Complexity'
                    }
                    className="px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-[10.5px] font-semibold focus:outline-none focus:border-sky-500 cursor-pointer"
                  >
                    <option value="date_asc">
                      {isAr ? 'تاريخ الإنشاء (الأقدم أولاً)' : 'Date Created (Oldest First)'}
                    </option>
                    <option value="date_desc">
                      {isAr ? 'تاريخ الإنشاء (الأحدث أولاً)' : 'Date Created (Newest First)'}
                    </option>
                    <option value="name_asc">
                      {isAr ? 'الاسم (أ → ي / A–Z)' : 'Name (A–Z)'}
                    </option>
                    <option value="name_desc">
                      {isAr ? 'الاسم (ي → أ / Z–A)' : 'Name (Z–A)'}
                    </option>
                    <option value="complexity_asc">
                      {isAr ? 'مستوى التعقيد (أساسي ← متقدم)' : 'Complexity (Basic → Advanced)'}
                    </option>
                  </select>
                </label>

                <button
                  type="button"
                  data-testid="ge-manage-categories-toggle"
                  onClick={() => setShowCategoryManager((prev) => !prev)}
                  aria-expanded={showCategoryManager}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-800 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300 hover:border-sky-500 cursor-pointer transition"
                >
                  {showCategoryManager ? (
                    <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{showCategoryManager ? (isAr ? 'إخفاء' : 'Collapse') : isAr ? 'إدارة الفئات' : 'Manage'}</span>
                </button>
              </div>
            </div>

            {showCategoryManager && (
              <div className="space-y-2.5 pt-1 border-t border-slate-200/70 dark:border-slate-800/70">
                <form
                  data-testid="ge-create-category-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleCreateCustomCategory();
                  }}
                  className="space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <input
                      ref={newCategoryNameInputRef}
                      type="text"
                      maxLength={32}
                      value={newCategoryNameInput}
                      onChange={(e) => setNewCategoryNameInput(e.target.value)}
                      data-testid="ge-new-category-name-input"
                      aria-label={isAr ? 'اسم الفئة الجديدة' : 'New category name'}
                      placeholder={
                        isAr
                          ? 'فئة جديدة (مثال: خطوط بحرية، لحامات مواسير)...'
                          : 'New category name (e.g. Offshore Risers, Tank Floors)...'
                      }
                      className="min-w-[190px] flex-1 sm:max-w-xs px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
                    />

                    {(() => {
                      const previewVis = resolveCategoryBadgeVisual({
                        id: 'preview',
                        labelEn: 'Preview',
                        labelAr: 'معاينة',
                        isCustom: true,
                        color: newCategoryColor,
                        customHex: newCategoryCustomHex,
                      });
                      return (
                        <span
                          data-testid="ge-new-category-badge-preview"
                          data-category-color={previewVis.colorAttr}
                          data-category-hex={previewVis.hexAttr}
                          style={previewVis.badgeStyle}
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10.5px] font-bold border ${previewVis.badgeClass}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 rounded-full shrink-0 ${previewVis.dotClass}`}
                            style={previewVis.dotStyle}
                          />
                          <span>
                            {newCategoryNameInput.trim() ||
                              (isAr ? 'معاينة شارة الفئة' : 'Badge Preview')}
                          </span>
                        </span>
                      );
                    })()}

                    <button
                      type="submit"
                      data-testid="ge-create-category-btn"
                      aria-label={isAr ? 'إضافة فئة جديدة' : 'Add New Category'}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold transition cursor-pointer"
                    >
                      <FolderPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'إضافة فئة جديدة' : 'Add New Category'}</span>
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label={isAr ? 'لون شارة الفئة' : 'Category color tag'}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 p-2 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
                      <span>{isAr ? 'لون الشارة:' : 'Color Tag:'}</span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400">
                          {isAr
                            ? 'يُطبَّق اللون المختار على شارات جميع النماذج المنشأة ضمن هذه الفئة'
                            : 'Selected color badge applies to all presets created in this category'}
                        </span>
                        <label
                          data-testid="ge-new-category-custom-hex-picker"
                          className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                        >
                          <span>{isAr ? 'لون مخصص:' : 'Custom Hex:'}</span>
                          <input
                            type="color"
                            value={normalizeCategoryCustomHex(newCategoryCustomHex) ?? '#0ea5e9'}
                            onChange={(e) => setNewCategoryCustomHex(e.target.value)}
                            data-testid="ge-new-category-custom-hex-color-input"
                            aria-label={isAr ? 'اختر لون شارة مخصصاً' : 'Pick custom badge hex color'}
                            className="w-5 h-5 rounded border border-slate-300 dark:border-slate-700 bg-transparent cursor-pointer p-0"
                          />
                          <input
                            type="text"
                            maxLength={7}
                            value={newCategoryCustomHex}
                            onChange={(e) => setNewCategoryCustomHex(e.target.value)}
                            data-testid="ge-new-category-custom-hex-input"
                            placeholder="#0ea5e9"
                            aria-label={isAr ? 'رمز اللون السداسي' : 'Badge hex color code'}
                            className="w-20 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-[10px] text-slate-800 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                          />
                          {newCategoryCustomHex && (
                            <button
                              type="button"
                              data-testid="ge-new-category-custom-hex-clear"
                              onClick={() => setNewCategoryCustomHex('')}
                              aria-label={isAr ? 'مسح اللون المخصص' : 'Clear custom hex color'}
                              className="text-slate-400 hover:text-rose-500 cursor-pointer"
                            >
                              <X className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </button>
                          )}
                        </label>
                      </div>
                    </div>

                    <div
                      data-testid="ge-new-category-color-grid"
                      className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
                    >
                      {GE_CUSTOM_CATEGORY_COLOR_OPTIONS.map((colorOpt) => {
                        const isSelected = !newCategoryCustomHex && newCategoryColor === colorOpt.id;
                        return (
                          <button
                            key={colorOpt.id}
                            type="button"
                            data-testid={`ge-new-category-color-${colorOpt.id}`}
                            aria-pressed={isSelected}
                            aria-label={isAr ? colorOpt.labelAr : colorOpt.labelEn}
                            title={isAr ? colorOpt.labelAr : colorOpt.labelEn}
                            onClick={() => {
                              setNewCategoryColor(colorOpt.id);
                              setNewCategoryCustomHex('');
                            }}
                            className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer ${
                              isSelected
                                ? `${colorOpt.badgeClass} ring-1 ring-inset ring-current shadow-xs`
                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden="true"
                                className={`w-3 h-3 rounded-full shrink-0 ${colorOpt.dotClass}`}
                              />
                              <span>{isAr ? colorOpt.labelAr : colorOpt.labelEn}</span>
                            </span>
                            {isSelected && (
                              <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </form>

                {categoryFeedback && (
                  <div
                    role={categoryFeedback.type === 'error' ? 'alert' : 'status'}
                    data-testid="ge-category-feedback"
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                      categoryFeedback.type === 'error'
                        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30'
                        : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    <span>{categoryFeedback.message}</span>
                  </div>
                )}

                <div
                  data-testid="ge-categories-manager-list"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {sortedPresetCategories.map((cat) => {
                    const count = customPresets.filter((p) => p.category === cat.id).length;
                    const isSelectedFilter = customPresetCategoryFilter === cat.id;
                    const isRenamingThis = renamingCategoryId === cat.id;
                    const isEditingColor = editingColorCategoryId === cat.id;
                    const badgeVis = resolveCategoryBadgeVisual(cat);

                    if (isRenamingThis) {
                      return (
                        <form
                          key={cat.id}
                          data-testid={`ge-custom-category-rename-form-${cat.id}`}
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleConfirmRenameCategory(cat.id);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xl border border-sky-500 bg-white dark:bg-slate-900"
                        >
                          <input
                            type="text"
                            maxLength={32}
                            autoFocus
                            value={renamingCategoryName}
                            onChange={(e) => setRenamingCategoryName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Escape') {
                                e.preventDefault();
                                setRenamingCategoryId(null);
                                setRenamingCategoryName('');
                              }
                            }}
                            data-testid={`ge-custom-category-rename-input-${cat.id}`}
                            aria-label={isAr ? 'الاسم الجديد للفئة' : 'New category name'}
                            className="w-28 px-1.5 py-0.5 rounded bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-[11px] text-slate-900 dark:text-white focus:outline-none"
                          />
                          <button
                            type="submit"
                            data-testid={`ge-custom-category-rename-confirm-${cat.id}`}
                            aria-label={isAr ? 'حفظ اسم الفئة' : 'Confirm rename category'}
                            className="p-0.5 rounded text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/15 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            data-testid={`ge-custom-category-rename-cancel-${cat.id}`}
                            onClick={() => {
                              setRenamingCategoryId(null);
                              setRenamingCategoryName('');
                            }}
                            aria-label={isAr ? 'إلغاء' : 'Cancel'}
                            className="p-0.5 rounded text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </button>
                        </form>
                      );
                    }

                    return (
                      <div
                        key={cat.id}
                        data-testid={`ge-custom-category-item-${cat.id}`}
                        className={`inline-flex items-center rounded-xl border text-[11px] transition ${
                          isSelectedFilter
                            ? 'border-sky-500 bg-sky-500/15 text-sky-800 dark:text-sky-200 font-bold'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <button
                          type="button"
                          data-testid={`ge-custom-category-filter-btn-${cat.id}`}
                          onClick={() =>
                            setCustomPresetCategoryFilter((prev) =>
                              prev === cat.id ? 'all' : cat.id
                            )
                          }
                          className="px-2 py-1 inline-flex items-center gap-1.5 cursor-pointer"
                          title={
                            isAr
                              ? `تصفية النماذج المحفوظة حسب ${cat.labelAr}`
                              : `Filter saved presets by ${cat.labelEn}`
                          }
                        >
                          {badgeVis.hasBadgeColor && (
                            <span
                              aria-hidden="true"
                              className={`w-2 h-2 rounded-full shrink-0 ${badgeVis.dotClass}`}
                              style={badgeVis.dotStyle}
                            />
                          )}
                          <span>{isAr ? cat.labelAr : cat.labelEn}</span>
                          <span
                            data-testid={`ge-custom-category-count-${cat.id}`}
                            className="px-1 py-0.2 rounded bg-slate-200/80 dark:bg-slate-800 text-[9.5px] font-mono tabular-nums"
                          >
                            {count}
                          </span>
                        </button>

                        <button
                          type="button"
                          data-testid={`ge-custom-category-color-btn-${cat.id}`}
                          aria-expanded={isEditingColor}
                          onClick={() =>
                            setEditingColorCategoryId((prev) =>
                              prev === cat.id ? null : cat.id
                            )
                          }
                          aria-label={
                            isAr
                              ? `تغيير لون شارة الفئة ${cat.labelAr}`
                              : `Change badge color for ${cat.labelEn}`
                          }
                          title={
                            isAr
                              ? `تعيين لون شارة مخصص لفئة ${cat.labelAr}`
                              : `Assign custom badge color to ${cat.labelEn}`
                          }
                          className={`px-1.5 py-1 border-s border-slate-200 dark:border-slate-800 transition cursor-pointer ${
                            isEditingColor
                              ? 'text-sky-500 bg-sky-500/10'
                              : 'text-slate-400 hover:text-sky-500'
                          }`}
                        >
                          <Palette className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </button>

                        {cat.isCustom && (
                          <>
                            <button
                              type="button"
                              data-testid={`ge-custom-category-rename-${cat.id}`}
                              onClick={() => handleStartRenameCategory(cat)}
                              aria-label={
                                isAr
                                  ? `إعادة تسمية الفئة ${cat.labelAr}`
                                  : `Rename category ${cat.labelEn}`
                              }
                              className="px-1.5 py-1 border-s border-slate-200 dark:border-slate-800 text-slate-400 hover:text-amber-500 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              data-testid={`ge-custom-category-delete-${cat.id}`}
                              onClick={() => handleDeleteCustomCategory(cat.id)}
                              aria-label={
                                isAr
                                  ? `حذف الفئة ${cat.labelAr}`
                                  : `Delete category ${cat.labelEn}`
                              }
                              className="px-1.5 py-1 border-s border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-500 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </button>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>

                {editingColorCategoryId && (() => {
                  const targetCat = sortedPresetCategories.find(
                    (c) => c.id === editingColorCategoryId
                  );
                  if (!targetCat) return null;
                  const targetVis = resolveCategoryBadgeVisual(targetCat);
                  return (
                    <div
                      data-testid={`ge-custom-category-color-picker-${targetCat.id}`}
                      role="region"
                      aria-label={
                        isAr
                          ? `اختيار لون الشارة للفئة ${targetCat.labelAr}`
                          : `Assign color badge for ${targetCat.labelEn}`
                      }
                      className="rounded-xl border border-sky-500/35 bg-sky-500/5 p-2.5 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
                        <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
                          <Palette className="w-3.5 h-3.5 text-sky-500 shrink-0" aria-hidden="true" />
                          <span>
                            {isAr
                              ? `تخصيص لون شارة "${targetCat.labelAr}":`
                              : `Badge color for "${targetCat.labelEn}":`}
                          </span>
                          <span
                            data-testid={`ge-custom-category-color-preview-${targetCat.id}`}
                            data-category-color={targetVis.colorAttr}
                            data-category-hex={targetVis.hexAttr}
                            style={targetVis.badgeStyle}
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${targetVis.badgeClass}`}
                          >
                            {targetVis.hasBadgeColor && (
                              <span
                                aria-hidden="true"
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${targetVis.dotClass}`}
                                style={targetVis.dotStyle}
                              />
                            )}
                            <span>{isAr ? targetCat.labelAr : targetCat.labelEn}</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {!targetCat.isCustom && targetVis.hasBadgeColor && (
                            <button
                              type="button"
                              data-testid={`ge-custom-category-color-reset-${targetCat.id}`}
                              onClick={() => handleUpdateCategoryColor(targetCat.id)}
                              className="px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-600 dark:text-slate-300 hover:border-amber-500 cursor-pointer"
                            >
                              {isAr ? 'الافتراضي' : 'Reset'}
                            </button>
                          )}
                          <button
                            type="button"
                            data-testid={`ge-custom-category-color-close-${targetCat.id}`}
                            onClick={() => setEditingColorCategoryId(null)}
                            aria-label={isAr ? 'إغلاق منتقي الألوان' : 'Close color picker'}
                            className="p-0.5 rounded text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {GE_CUSTOM_CATEGORY_COLOR_OPTIONS.map((colorOpt) => {
                          const isSelected =
                            !targetCat.customHex && targetCat.color === colorOpt.id;
                          return (
                            <button
                              key={colorOpt.id}
                              type="button"
                              data-testid={`ge-custom-category-color-option-${targetCat.id}-${colorOpt.id}`}
                              aria-pressed={isSelected}
                              onClick={() => handleUpdateCategoryColor(targetCat.id, colorOpt.id)}
                              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[10.5px] font-bold transition cursor-pointer ${
                                isSelected
                                  ? `${colorOpt.badgeClass} ring-1 ring-inset ring-current`
                                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`w-2.5 h-2.5 rounded-full shrink-0 ${colorOpt.dotClass}`}
                              />
                              <span>{isAr ? colorOpt.labelAr : colorOpt.labelEn}</span>
                            </button>
                          );
                        })}

                        <label className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
                          <span>{isAr ? 'لون مخصص:' : 'Hex:'}</span>
                          <input
                            type="color"
                            value={normalizeCategoryCustomHex(targetCat.customHex) ?? '#0ea5e9'}
                            onChange={(e) =>
                              handleUpdateCategoryColor(targetCat.id, undefined, e.target.value)
                            }
                            data-testid={`ge-custom-category-hex-color-${targetCat.id}`}
                            aria-label={isAr ? 'تحديد لون سداسي مخصص' : 'Choose custom hex badge color'}
                            className="w-4 h-4 rounded border-0 bg-transparent cursor-pointer p-0"
                          />
                          <input
                            type="text"
                            maxLength={7}
                            value={targetCat.customHex ?? ''}
                            placeholder="#0ea5e9"
                            onChange={(e) => {
                              const cleaned = normalizeCategoryCustomHex(e.target.value);
                              if (cleaned) {
                                handleUpdateCategoryColor(targetCat.id, undefined, cleaned);
                              }
                            }}
                            data-testid={`ge-custom-category-hex-input-${targetCat.id}`}
                            aria-label={isAr ? 'كود اللون السداسي للفئة' : 'Category hex color input'}
                            className="w-16 bg-transparent font-mono text-[10px] text-slate-800 dark:text-slate-100 focus:outline-none"
                          />
                        </label>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------
          PRIMARY READOUT HUD (THE SIGNATURE GE DISPLAY)
      ------------------------------------------------------------------- */}
      <div className="rounded-3xl border-2 border-amber-500/40 bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-950 p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-500/20 pb-4 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                {isAr ? 'زمن التعريض المحسوب بدقة GE' : 'Calculated Radiographic Exposure Time'}
              </span>
              <button
                type="button"
                data-testid="ge-hud-toggle-beam-overlay"
                data-overlay-visible={showBeamOverlay ? 'true' : 'false'}
                aria-pressed={!showBeamOverlay}
                onClick={() => {
                  setShowBeamOverlay((prev) => {
                    if (prev) setIs4dPlaying(false);
                    return !prev;
                  });
                }}
                title={
                  showBeamOverlay
                    ? isAr
                      ? 'إخفاء مخطط 4D وكثافة الحزمة للتركيز على الحسابات الرقمية الأساسية'
                      : 'Hide 4D / Beam Intensity overlay to focus on basic numeric calculations'
                    : isAr
                    ? 'إظهار مخطط 4D وكثافة الحزمة'
                    : 'Show 4D / Beam Intensity overlay'
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition cursor-pointer ${
                  showBeamOverlay
                    ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white hover:border-amber-500/50'
                    : 'bg-amber-500/20 border-amber-500/60 text-amber-300 hover:bg-amber-500/30'
                }`}
              >
                {showBeamOverlay ? (
                  <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {showBeamOverlay
                    ? isAr
                      ? 'إخفاء مخطط 4D والحزمة'
                      : 'Hide 4D / Beam Overlay'
                    : isAr
                    ? 'إظهار مخطط 4D والحزمة'
                    : 'Show 4D / Beam Overlay'}
                </span>
              </button>

              <button
                type="button"
                data-testid="ge-hud-toggle-lead-screen-overlay"
                data-layer-active={showLeadScreenOverlay ? 'true' : 'false'}
                aria-pressed={showLeadScreenOverlay}
                onClick={() => setShowLeadScreenOverlay((prev) => !prev)}
                title={
                  isAr
                    ? 'إظهار أو إخفاء طبقة شدة شاشات الرصاص (Pb) داخل مخطط 4D'
                    : 'Toggle Lead-Screen (Pb) intensity intensification overlay inside the 4D beam visualizer'
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition cursor-pointer ${
                  showLeadScreenOverlay
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/25'
                    : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-slate-200'
                } ${!showBeamOverlay ? 'opacity-60' : ''}`}
              >
                <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {showLeadScreenOverlay
                    ? isAr
                      ? 'شدة شاشات Pb: ظاهر'
                      : 'Pb Screen Intensity: ON'
                    : isAr
                    ? 'شدة شاشات Pb: مخفي'
                    : 'Pb Screen Intensity: OFF'}
                </span>
              </button>

              <button
                type="button"
                data-testid="ge-hud-toggle-weld-profile-overlay"
                data-layer-active={showWeldProfileOverlay ? 'true' : 'false'}
                aria-pressed={showWeldProfileOverlay}
                onClick={() => setShowWeldProfileOverlay((prev) => !prev)}
                title={
                  isAr
                    ? 'إظهار أو إخفاء مُصوِّر مقطع تقوية اللحام داخل مخطط 4D'
                    : 'Toggle Weld-Reinforcement profile visualizer inside the 4D beam visualizer'
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition cursor-pointer ${
                  showWeldProfileOverlay
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-300 hover:bg-amber-500/25'
                    : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-slate-200'
                } ${!showBeamOverlay ? 'opacity-60' : ''}`}
              >
                <Activity className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {showWeldProfileOverlay
                    ? isAr
                      ? 'مقطع تقوية اللحام: ظاهر'
                      : 'Weld Profile Visualizer: ON'
                    : isAr
                    ? 'مقطع تقوية اللحام: مخفي'
                    : 'Weld Profile Visualizer: OFF'}
                </span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <span
                data-testid="ge-calculated-exposure-display"
                className="text-4xl sm:text-6xl font-black font-mono tracking-tight text-slate-900 dark:text-white tabular-nums"
              >
                {calcResult.minutesPortion}m {calcResult.secondsPortion.toString().padStart(2, '0')}s
              </span>
              <span className="text-lg sm:text-2xl font-mono font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                ({calcResult.calculatedTotalSeconds}s)
              </span>
              <button
                type="button"
                data-testid="ge-hud-print-technique-card-btn"
                onClick={() => setShowTechniqueSheetModal(true)}
                aria-label={isAr ? 'طباعة كارت تقنية التصوير الإشعاعي' : 'Print Technique Card'}
                title={isAr ? 'فتح وطباعة كارت تقنية التصوير الإشعاعي (ASME Sec V)' : 'Print Technique Card (ASME Sec V)'}
                className="inline-flex items-center justify-center p-2 rounded-xl border border-amber-500/40 bg-slate-800/80 hover:bg-amber-500/20 hover:border-amber-400 text-amber-300 hover:text-amber-200 transition cursor-pointer shadow-sm"
              >
                <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            {calcResult.isMultiFilm && (
              <div
                data-testid="ge-multi-film-badge"
                className="mt-2 inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-xs font-mono"
              >
                <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="font-bold text-amber-300">
                  {calcResult.filmLoadingMode === 'dual_composite'
                    ? (isAr ? 'فيلم مزدوج متراكب (ASME T-282.1)' : 'Dual Composite Superimposed (ASME T-282.1)')
                    : (isAr ? 'مزيج فيلمين واسع المدى التبايني' : 'Wide-Latitude Dual Combination')}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-200">
                  {calcResult.filmLoadingMode === 'dual_composite' ? (
                    <>
                      <span>
                        D₁ ({calcResult.film1PredictedDensity.toFixed(2)}) + D₂ ({calcResult.film2PredictedDensity?.toFixed(2)}) ={' '}
                        <strong className="text-amber-400">{calcResult.compositeSuperimposedDensity?.toFixed(2)} H&D</strong>
                      </span>
                      <span className="ms-1.5 text-emerald-400 font-bold">
                        ({Math.round((calcResult.multiFilmTimeFactor - 1) * 100)}% time · ×{calcResult.multiFilmTimeFactor.toFixed(2)})
                      </span>
                    </>
                  ) : (
                    <>
                      <span>
                        F1({calcResult.primaryFilmSpec.code}): <strong>{calcResult.film1PredictedDensity.toFixed(2)} D</strong>
                      </span>
                      <span className="mx-1">/</span>
                      <span>
                        F2({calcResult.secondaryFilmSpec?.code}): <strong>{calcResult.film2PredictedDensity?.toFixed(2)} D</strong>
                      </span>
                      {calcResult.hasInterleafLeadScreen && (
                        <span className="ms-1.5 text-sky-400 font-bold">(+0.025mm Pb Interleaf)</span>
                      )}
                    </>
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Interactive Exposure Run Timer */}
          <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-800 backdrop-blur space-y-2 text-xs">
            <div className="flex items-center justify-between gap-3 text-slate-500 dark:text-slate-400">
              <span className="font-bold flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>{isAr ? 'عداد التشغيل الميداني:' : 'Live Shot Timer:'}</span>
              </span>
              <button
                type="button"
                onClick={() => setSoundEnabled((p) => !p)}
                className="text-slate-400 hover:text-slate-200 cursor-pointer"
                title={isAr ? 'كتم/تشغيل الصوت' : 'Toggle Beep Sound'}
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-amber-400" /> : <VolumeX className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div
                data-testid="ge-live-countdown-clock"
                className={`text-2xl font-black font-mono tabular-nums px-3 py-1 rounded-xl border ${
                  isTimerRunning
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500 animate-pulse'
                    : isTimerCompleted
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500'
                    : 'bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white border-slate-300 dark:border-slate-800'
                }`}
              >
                {formatMinSec(timerSecondsLeft)}
              </div>

              <div className="flex items-center gap-1.5">
                {!isTimerRunning ? (
                  <button
                    type="button"
                    data-testid="ge-timer-start-btn"
                    onClick={handleStartTimer}
                    className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black transition cursor-pointer shadow"
                    title={isAr ? 'بدء العد التنازلي' : 'Start Exposure'}
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                ) : (
                  <button
                    type="button"
                    data-testid="ge-timer-pause-btn"
                    onClick={handlePauseTimer}
                    className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black transition cursor-pointer shadow"
                    title={isAr ? 'إيقاف مؤقت' : 'Pause Exposure'}
                  >
                    <Pause className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  data-testid="ge-timer-reset-btn"
                  onClick={handleResetTimer}
                  className="p-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  title={isAr ? 'إعادة ضبط' : 'Reset Timer'}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {isTimerRunning && (
              <div className="flex items-center gap-1.5 text-[10px] text-red-500 font-mono font-bold animate-pulse">
                <Radio className="w-3 h-3" />
                <span>{isAr ? '⚠️ إشعاع نشط (BEAM ACTIVE)' : '⚠️ RADIATION ON (BEAM ACTIVE)'}</span>
              </div>
            )}
            {isTimerCompleted && (
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-500 font-mono font-bold">
                <CheckCircle2 className="w-3 h-3" />
                <span>{isAr ? 'تم اكتمال التعريض وسحب المصدر' : 'Exposure Complete — Source Safely Stowed'}</span>
              </div>
            )}
            <div
              data-testid="ge-timer-shortcut-hint"
              className="text-[10px] font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5 pt-0.5"
            >
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[9px] font-bold text-amber-600 dark:text-amber-400">
                Space
              </kbd>
              <span>{isAr ? 'بدء/إيقاف' : 'Start/Pause'}</span>
              <span aria-hidden="true">·</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[9px] font-bold text-slate-600 dark:text-slate-300">
                R
              </kbd>
              <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
            </div>
          </div>
        </div>

        {/* Essential Physics Telemetry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10 text-xs font-mono">
          <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
              {sourceType.startsWith('xray') ? (isAr ? 'جرعة المللي أمبير' : 'Exposure (mA·min)') : (isAr ? 'جرعة الكيوري' : 'Exposure (Ci·min)')}
            </span>
            <div data-testid="ge-curie-minutes" className="text-xl font-black text-amber-600 dark:text-amber-400 tabular-nums">
              {calcResult.exposureInCurieMinutes}{' '}
              <span className="text-xs font-normal">{sourceType.startsWith('xray') ? 'mA·min' : 'Ci·min'}</span>
            </div>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              {sourceType.startsWith('xray') ? `at ${tubeMa} mA` : `at ${calcResult.currentLiveActivityCi} Ci`}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
              {isAr ? 'سُمك الصلب المكافئ' : 'Equivalent Steel Thickness'}
            </span>
            <div data-testid="ge-effective-thickness" className="text-xl font-black text-sky-600 dark:text-sky-400 tabular-nums">
              {unitSystem === 'imperial' ? (
                <>
                  {(calcResult.effectiveSteelThicknessMm / 25.4).toFixed(3)} <span className="text-xs font-normal">in</span>
                </>
              ) : (
                <>
                  {calcResult.effectiveSteelThicknessMm} <span className="text-xs font-normal">mm</span>
                </>
              )}
            </div>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              {unitSystem === 'imperial'
                ? `${calcResult.effectiveSteelThicknessMm} mm · ${calcResult.halfValueLayersCount} HVL`
                : `${(calcResult.effectiveSteelThicknessMm / 25.4).toFixed(3)} in · ${calcResult.halfValueLayersCount} HVL`}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
              {isAr ? 'الوضوح الهندسي (Ug)' : 'Geometric Unsharpness (Ug)'}
            </span>
            <div
              data-testid="ge-ug-metric"
              className={`text-xl font-black tabular-nums ${
                calcResult.passesAsmeUg ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'
              }`}
            >
              {unitSystem === 'imperial' ? (
                <>
                  {(calcResult.calculatedUgMm / 25.4).toFixed(4)} <span className="text-xs font-normal">in</span>
                </>
              ) : (
                <>
                  {calcResult.calculatedUgMm} <span className="text-xs font-normal">mm</span>
                </>
              )}
            </div>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              {unitSystem === 'imperial'
                ? (calcResult.passesAsmeUg
                    ? `ASME Pass (≤ ${(calcResult.maxAllowedUgMm / 25.4).toFixed(4)}" / ${calcResult.maxAllowedUgMm}mm)`
                    : `Exceeds ASME (max ${(calcResult.maxAllowedUgMm / 25.4).toFixed(4)}")`)
                : (calcResult.passesAsmeUg
                    ? `ASME Pass (≤ ${calcResult.maxAllowedUgMm}mm / ${(calcResult.maxAllowedUgMm / 25.4).toFixed(4)}")`
                    : `Exceeds ASME (max ${calcResult.maxAllowedUgMm}mm)`)}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
              {isAr ? 'سلك حساسية ASME IQI' : 'Essential ASME Wire IQI'}
            </span>
            <div data-testid="ge-essential-wire" className="text-xl font-black text-purple-600 dark:text-purple-400">
              {calcResult.essentialWireIdentity}
            </div>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              Ø {calcResult.essentialWireDiameterMm} mm ({calcResult.iqiSetDesignation.split(' ')[0]})
            </span>
          </div>
        </div>

        {/* Radiation Safety Boundary Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-black/40 border border-amber-500/20 text-xs">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-slate-300">
              {isAr ? 'نطاق حدود الأمان الإشعاعي الميداني المحسوب:' : 'Calculated Field Radiation Safety Distances:'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono">
            <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {isAr ? 'منطقة محكومة (2 mR/hr):' : 'Controlled (2 mR/hr):'}{' '}
              <strong className="text-white">{calcResult.controlledAreaPerimeter2mR_Meters} m</strong>
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-red-500/20 text-red-300 border border-red-500/30">
              {isAr ? 'حاجز الجمهور (0.75 mR/hr):' : 'Barricade (0.75 mR/hr):'}{' '}
              <strong className="text-white">{calcResult.publicBarricadePerimeter075mR_Meters} m</strong>
            </span>
          </div>
        </div>

        {/* Real-Time 4D Isotope Activity Decay Automated Playback Slider */}
        <div
          data-testid="ge-decay-4d-playback-panel"
          className="relative z-10 rounded-2xl border border-slate-300/70 dark:border-slate-700/80 bg-white/85 dark:bg-slate-950/85 p-3.5 sm:p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <Activity className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {isAr
                  ? 'محاكي التمرير التلقائي لتحلل النظير 4D (تحديث لحظي لزمن التعريض)'
                  : '4D Isotope Activity Decay Playback (Real-Time Exposure Sync)'}
              </span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {realtime4dSnapshot.isGamma
                  ? `T½ = ${realtime4dSnapshot.halfLifeDays}d · ${measurementDate}`
                  : isAr
                    ? 'X-Ray بجهد ثابت (بدون اضمحلال)'
                    : 'Constant-Potential X-Ray (No Decay)'}
              </span>
            </div>

            {realtime4dSnapshot.isGamma && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="ge-decay-4d-play-btn"
                  aria-pressed={isRealtime4dPlaying}
                  onClick={() => setIsRealtime4dPlaying((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isRealtime4dPlaying
                      ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-sm'
                      : 'bg-sky-600 text-white hover:bg-sky-500 shadow-sm'
                  }`}
                >
                  {isRealtime4dPlaying ? (
                    <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {isRealtime4dPlaying
                      ? isAr
                        ? 'إيقاف 4D'
                        : 'Pause Decay'
                      : isAr
                        ? 'تشغيل 4D تلقائي'
                        : 'Play Decay'}
                  </span>
                </button>

                <div
                  role="group"
                  aria-label={isAr ? 'سرعة محاكاة 4D' : '4D Playback Speed'}
                  className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden text-[11px] font-mono"
                >
                  {([0.5, 1, 2] as const).map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      data-testid={`ge-decay-4d-speed-${spd}`}
                      onClick={() => setRealtime4dSpeed(spd)}
                      className={`px-2 py-1 font-bold transition cursor-pointer ${
                        realtime4dSpeed === spd
                          ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  data-testid="ge-decay-4d-reset-btn"
                  onClick={() => {
                    setIsRealtime4dPlaying(false);
                    handleRealtime4dDayChange(0);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'تصفير t₀' : 'Reset t₀'}</span>
                </button>
              </div>
            )}
          </div>

          {realtime4dSnapshot.isGamma ? (
            <>
              {/* Live 4D Decay Curve Visualization + Real-Time Activity/Exposure Telemetry */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                <div className="lg:col-span-5 flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 px-3 py-2">
                  <svg
                    viewBox="0 0 220 32"
                    className="w-44 sm:w-52 h-8 shrink-0"
                    aria-hidden="true"
                  >
                    <line x1="4" x2="216" y1="28" y2="28" stroke="#475569" strokeOpacity="0.35" strokeWidth="1" />
                    <path
                      d={realtime4dSnapshot.sparklinePath}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1={realtime4dSnapshot.markerX}
                      x2={realtime4dSnapshot.markerX}
                      y1="2"
                      y2="30"
                      stroke="#0ea5e9"
                      strokeWidth="1.25"
                      strokeDasharray="2 2"
                    />
                    <circle
                      cx={realtime4dSnapshot.markerX}
                      cy={realtime4dSnapshot.markerY}
                      r="3.5"
                      fill="#0ea5e9"
                      stroke="#ffffff"
                      strokeWidth="1.25"
                    />
                  </svg>

                  <div className="flex-1 min-w-0 space-y-1 font-mono tabular-nums">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span>A(t) / A₀</span>
                      <span className="font-bold text-amber-600 dark:text-amber-400">
                        {realtime4dSnapshot.percentRemaining.toFixed(1)}%
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 100 6"
                      data-testid="ge-decay-4d-activity-bar"
                      className="w-full h-1.5 rounded-full overflow-hidden"
                      aria-hidden="true"
                    >
                      <rect x="0" y="0" width="100" height="6" rx="3" fill="#1e293b" fillOpacity="0.25" />
                      <rect
                        x="0"
                        y="0"
                        width={Math.max(2, Math.min(100, realtime4dSnapshot.percentRemaining))}
                        height="6"
                        rx="3"
                        fill={realtime4dSnapshot.percentRemaining <= 25 ? '#ef4444' : '#f59e0b'}
                      />
                    </svg>
                  </div>
                </div>

                <div
                  data-testid="ge-decay-4d-activity-readout"
                  className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 px-3 py-2 text-xs font-mono tabular-nums flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      {isAr ? 'النشاط عند الزمن t' : 'Live Activity A(t)'}
                    </span>
                    <strong className="text-amber-600 dark:text-amber-400">
                      {calcResult.currentLiveActivityCi} Ci / {initialActivityCi} Ci
                    </strong>
                  </div>
                  <div className="text-end">
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      t = +{realtime4dSnapshot.currentDay}d
                    </span>
                    <strong className="text-sky-600 dark:text-sky-400">
                      {realtime4dSnapshot.halfLivesElapsed.toFixed(2)} T½
                    </strong>
                  </div>
                </div>

                <div
                  data-testid="ge-decay-4d-multiplier-readout"
                  className="lg:col-span-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 px-3 py-2 text-xs font-mono tabular-nums flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      {isAr ? 'معامل الزمن المحسوب' : 'Live Exposure Sync'}
                    </span>
                    <strong className="text-emerald-600 dark:text-emerald-400">
                      ×{realtime4dSnapshot.exposureMultiplier.toFixed(2)} t₀
                    </strong>
                  </div>
                  <strong className="text-slate-900 dark:text-white">
                    {calcResult.formattedDuration}
                  </strong>
                </div>
              </div>

              {/* Continuous Real-Time Timeline Slider & Milestone Steps */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex-1 flex items-center gap-2.5">
                  <span className="text-[10px] font-mono text-slate-500 shrink-0 tabular-nums">0d</span>
                  <input
                    type="range"
                    data-testid="ge-decay-4d-slider"
                    aria-label={isAr ? 'شريط التمرير الزمني لتحلل النظير 4D' : '4D Isotope Activity Decay Playback Slider'}
                    min={0}
                    max={realtime4dSnapshot.maxDays}
                    step={1}
                    value={realtime4dSnapshot.currentDay}
                    onChange={(e) => {
                      setIsRealtime4dPlaying(false);
                      handleRealtime4dDayChange(Number(e.target.value));
                    }}
                    className={`w-full ${unitRangeAccentClass} cursor-pointer`}
                  />
                  <span className="text-[10px] font-mono text-slate-500 shrink-0 tabular-nums">
                    {realtime4dSnapshot.maxDays}d
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                  {[
                    { id: 't0', label: 't₀ (100%)', days: 0 },
                    { id: 'half', label: '½ T½ (71%)', days: Math.round(realtime4dSnapshot.halfLifeDays * 0.5) },
                    { id: '1hl', label: '1×T½ (50%)', days: Math.round(realtime4dSnapshot.halfLifeDays) },
                    { id: '2hl', label: '2×T½ (25%)', days: Math.round(realtime4dSnapshot.halfLifeDays * 2) }
                  ].map((step) => (
                    <button
                      key={step.id}
                      type="button"
                      data-testid={`ge-decay-4d-jump-${step.id}`}
                      onClick={() => {
                        setIsRealtime4dPlaying(false);
                        handleRealtime4dDayChange(step.days);
                      }}
                      className={`px-2 py-1 rounded-lg border transition cursor-pointer tabular-nums ${
                        Math.abs(realtime4dSnapshot.currentDay - step.days) <= 1
                          ? 'bg-amber-500/20 border-amber-500 text-amber-700 dark:text-amber-300 font-bold'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-amber-500/50'
                      }`}
                    >
                      {step.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-sky-600 dark:text-sky-400 py-1">
              <span>
                {isAr
                  ? 'أنبوب الأشعة السينية يعمل بجهد مستمر (kV/mA ثابتة — 100% خرج إشعاعي بدون تحلل زمني).'
                  : 'Constant-Potential X-Ray Tube Generator — 100% steady output (0% radioactive isotope decay).'}
              </span>
              <span className="tabular-nums font-bold">
                {tubeKv} kV · {tubeMa} mA · {calcResult.formattedDuration}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* -------------------------------------------------------------------
          QUICK UNITS HIGH-VISIBILITY SWITCH BAR (DIRECTLY ABOVE MAIN INPUTS)
      ------------------------------------------------------------------- */}
      <div
        id="ge-quick-units-bar"
        data-testid="ge-quick-units-bar"
        data-unit-mode={unitSystem}
        data-unit-transitioning={unitTransitionPulse ? 'true' : 'false'}
        className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 transition-all duration-500 ease-in-out ${
          unitSystem === 'metric'
            ? `bg-sky-500/10 border-sky-500/60 shadow-[0_0_18px_rgba(14,165,233,0.16)] dark:bg-sky-950/35 dark:border-sky-500/50 ${
                unitTransitionPulse ? 'ring-4 ring-sky-400/45 scale-[1.01]' : 'ring-0 ring-transparent scale-100'
              }`
            : `bg-amber-500/10 border-amber-500/70 shadow-[0_0_18px_rgba(245,158,11,0.22)] dark:bg-amber-950/35 dark:border-amber-500/60 ${
                unitTransitionPulse ? 'ring-4 ring-amber-400/50 scale-[1.01]' : 'ring-0 ring-transparent scale-100'
              }`
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <ArrowLeftRight
              className={`w-4 h-4 shrink-0 transition-all duration-500 ease-in-out ${
                unitSystem === 'metric'
                  ? 'text-sky-600 dark:text-sky-400 rotate-0 scale-100'
                  : 'text-amber-600 dark:text-amber-400 rotate-180 scale-110'
              }`}
              aria-hidden="true"
            />
            <span className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
              {isAr ? 'تبديل الوحدات السريع (Quick Units)' : 'Quick Units'}
            </span>
          </div>

          <span
            data-testid="ge-quick-units-active-cue"
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-black border flex items-center gap-1.5 transition-all duration-500 ease-in-out ${
              unitTransitionPulse ? 'scale-105' : 'scale-100'
            } ${
              unitSystem === 'metric'
                ? 'bg-sky-500 text-white border-sky-600 shadow-sm'
                : 'bg-amber-500 text-slate-950 border-amber-600 shadow-sm'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full transition-colors duration-500 ease-in-out ${
                unitSystem === 'metric' ? 'bg-white' : 'bg-slate-950'
              }`}
              aria-hidden="true"
            />
            <span>
              {unitSystem === 'metric'
                ? (isAr ? 'الوضع النشط: متري (mm / cm)' : 'ACTIVE: METRIC (mm / cm)')
                : (isAr ? 'الوضع النشط: إمبراطوري (in / ft)' : 'ACTIVE: IMPERIAL (in / ft)')}
            </span>
          </span>

          <button
            type="button"
            data-testid="ge-quick-units-copy-btn"
            onClick={handleCopyQuickUnits}
            aria-label={
              copiedUnitsConfirmed
                ? (isAr ? 'تم نسخ قيم السُمك و SFD' : 'Copied thickness and SFD values')
                : (isAr ? 'نسخ قيم السُمك و SFD الحالية للحافظة' : 'Copy current thickness and SFD values to clipboard')
            }
            title={
              copiedUnitsConfirmed
                ? (isAr ? 'تم النسخ!' : 'Copied!')
                : (isAr ? 'نسخ السُمك و SFD إلى الحافظة' : 'Copy Thickness & SFD to Clipboard')
            }
            className={`p-1.5 rounded-lg border transition-colors duration-300 ease-in-out cursor-pointer inline-flex items-center gap-1 text-[11px] font-mono font-bold ${
              copiedUnitsConfirmed
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'bg-white/75 dark:bg-slate-900/75 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400'
            }`}
          >
            {copiedUnitsConfirmed ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAr ? 'تم النسخ' : 'Copied'}</span>
              </>
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <div
            data-testid="ge-quick-units-preview"
            className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-slate-700 dark:text-slate-300 transition-colors duration-500 ease-in-out"
          >
            <span className="inline-flex items-center gap-1">
              <span>
                {unitSystem === 'metric'
                  ? `Thickness (t): ${materialThicknessMm.toFixed(1)} mm`
                  : `Thickness (t): ${thicknessInches}"`}
              </span>
              <UnitConversionTooltip
                testId="ge-quick-units-tooltip-thickness"
                isAr={isAr}
                tooltipText={conversionFormulas.quickThickness}
              />
            </span>

            <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>

            <span className="inline-flex items-center gap-1">
              <span>
                {unitSystem === 'metric'
                  ? `SFD: ${sfdCm} cm`
                  : `SFD: ${sfdInches}" (${sfdFeet} ft)`}
              </span>
              <UnitConversionTooltip
                testId="ge-quick-units-tooltip-sfd"
                isAr={isAr}
                tooltipText={conversionFormulas.quickSfd}
              />
            </span>

            <UnitConversionSparkline
              entries={conversionLog}
              unitSystem={unitSystem}
              isAr={isAr}
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            data-testid="ge-quick-units-metric"
            onClick={() => toggleUnitSystem('metric')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-colors duration-300 ease-in-out cursor-pointer ${
              unitSystem === 'metric'
                ? 'bg-sky-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            mm / cm
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={unitSystem === 'imperial'}
            aria-label={isAr ? 'تبديل سريع بين النظام المتري والإمبراطوري' : 'Quick Units toggle switch between Metric and Imperial'}
            data-testid="ge-quick-units-switch"
            onClick={() => toggleUnitSystem(unitSystem === 'metric' ? 'imperial' : 'metric')}
            className={`relative inline-flex h-7 w-14 shrink-0 items-center rounded-lg border-2 p-0.5 transition-colors duration-500 ease-in-out cursor-pointer focus:outline-none focus:ring-2 ${
              unitSystem === 'metric'
                ? 'bg-sky-500/25 border-sky-500 focus:ring-sky-500/40'
                : 'bg-amber-500/30 border-amber-500 focus:ring-amber-500/40'
            }`}
          >
            <span
              aria-hidden="true"
              className={`inline-block h-5 w-6 rounded-md shadow-sm transition-all duration-300 ease-in-out ${
                unitSystem === 'imperial'
                  ? (isAr ? '-translate-x-6 bg-amber-500' : 'translate-x-6 bg-amber-500')
                  : 'translate-x-0 bg-sky-500'
              }`}
            />
          </button>

          <button
            type="button"
            data-testid="ge-quick-units-imperial"
            onClick={() => toggleUnitSystem('imperial')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-colors duration-300 ease-in-out cursor-pointer ${
              unitSystem === 'imperial'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            in / ft
          </button>

          <span className="h-5 w-px bg-slate-300/80 dark:bg-slate-700/80 mx-0.5" aria-hidden="true" />

          {/* Quick Conversion History Dropdown inside #ge-quick-units-bar */}
          <div ref={quickUnitsHistoryRef} className="relative">
            <button
              type="button"
              data-testid="ge-quick-units-history-toggle"
              aria-expanded={showQuickUnitsHistory}
              aria-haspopup="menu"
              onClick={() => setShowQuickUnitsHistory((prev) => !prev)}
              title={isAr ? 'استعراض وإعادة تطبيق آخر 5 تحويلات' : 'View & re-apply last 5 unit conversions'}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors duration-300 ease-in-out cursor-pointer flex items-center gap-1.5 ${
                showQuickUnitsHistory
                  ? unitSystem === 'metric'
                    ? 'bg-sky-500 text-white border-sky-600 shadow-sm'
                    : 'bg-amber-500 text-slate-950 border-amber-600 shadow-sm'
                  : 'bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              <History className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'آخر 5' : 'History'}</span>
              <span
                data-testid="ge-quick-units-history-count"
                className={`px-1.5 py-0.2 rounded-md text-[10px] font-black tabular-nums ${
                  showQuickUnitsHistory
                    ? 'bg-black/15 text-current'
                    : unitSystem === 'metric'
                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                      : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                }`}
              >
                {conversionLog.length}
              </span>
            </button>

            {showQuickUnitsHistory && (
              <div
                role="menu"
                data-testid="ge-quick-units-history-menu"
                aria-label={isAr ? 'قائمة آخر 5 تحويلات للوحدات' : 'Last 5 unit conversions'}
                className={`absolute top-full mt-2 ${
                  isAr ? 'left-0' : 'right-0'
                } z-50 w-72 sm:w-80 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-3 space-y-2.5 text-xs font-mono`}
              >
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                    <ArrowLeftRight
                      className={`w-3.5 h-3.5 ${
                        unitSystem === 'metric' ? 'text-sky-500' : 'text-amber-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{isAr ? 'سجل التحويلات (آخر 5)' : 'Recent Conversions (Last 5)'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {conversionLog.length > 0 && (
                      <button
                        type="button"
                        data-testid="ge-quick-units-history-clear"
                        onClick={handleClearConversionLog}
                        className="px-1.5 py-0.5 rounded-md text-[10px] text-red-500 hover:bg-red-500/10 transition flex items-center gap-1 cursor-pointer"
                        title={isAr ? 'مسح السجل' : 'Clear history'}
                      >
                        <Trash2 className="w-3 h-3" aria-hidden="true" />
                        <span>{isAr ? 'مسح' : 'Clear'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      data-testid="ge-quick-units-history-close"
                      onClick={() => setShowQuickUnitsHistory(false)}
                      className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                      aria-label={isAr ? 'إغلاق القائمة' : 'Close conversion history menu'}
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {conversionLog.length === 0 ? (
                  <div
                    data-testid="ge-quick-units-history-empty"
                    className="py-4 text-center text-[11px] text-slate-500 dark:text-slate-400 space-y-1"
                  >
                    <History className="w-5 h-5 mx-auto text-slate-400 opacity-60" aria-hidden="true" />
                    <p>
                      {isAr
                        ? 'لا توجد تحويلات بعد. بدّل بين المتري والإمبراطوري للتسجيل.'
                        : 'No conversions yet. Toggle units to record your last 5 conversions.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5 max-h-64 overflow-y-auto pr-0.5">
                    {conversionLog.slice(0, 5).map((entry, idx) => (
                      <div
                        key={entry.id}
                        role="menuitem"
                        data-testid={`ge-quick-units-history-item-${idx}`}
                        className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-sky-500/50 transition space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              entry.toUnit === 'imperial'
                                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                            }`}
                          >
                            <span>{entry.fromUnit === 'metric' ? 'mm/cm' : 'in/ft'}</span>
                            <ArrowRight className="w-2.5 h-2.5" aria-hidden="true" />
                            <span>{entry.toUnit === 'metric' ? 'mm/cm' : 'in/ft'}</span>
                          </span>
                          <span className="text-[10px] text-slate-400 tabular-nums">{entry.timestamp}</span>
                        </div>

                        <div className="text-[10px] text-slate-700 dark:text-slate-300 flex flex-wrap gap-x-2">
                          <span>
                            t: <strong>{entry.thicknessMm} mm</strong> ⇄ <strong>{entry.thicknessInches} in</strong>
                          </span>
                          <span>
                            SFD: <strong>{entry.sfdCm} cm</strong> ⇄ <strong>{entry.sfdInches} in</strong>
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-slate-200/70 dark:border-slate-800/70 text-[10px]">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                            {entry.sourceLabel} · {entry.formattedDuration}
                          </span>
                          <button
                            type="button"
                            data-testid={`ge-quick-units-history-apply-${idx}`}
                            onClick={() => handleRestoreConversionEntry(entry)}
                            className="px-2 py-0.5 rounded-md bg-sky-500/15 hover:bg-sky-500 hover:text-white text-sky-600 dark:text-sky-400 font-bold transition cursor-pointer"
                          >
                            {isAr ? 'تطبيق' : 'Re-apply'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Export Conversion Log CSV Button inside #ge-quick-units-bar */}
          <button
            type="button"
            data-testid="ge-quick-units-export-csv-btn"
            onClick={handleExportConversionLogCsv}
            disabled={conversionLog.length === 0}
            title={
              conversionLog.length === 0
                ? (isAr ? 'بدّل الوحدات أولاً لتسجيل تحويلات قابلة للتصدير' : 'Switch units at least once to export conversion log CSV')
                : (isAr ? 'تصدير سجل التحويلات الحالي كملف CSV' : 'Export current conversion log as CSV')
            }
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors duration-300 ease-in-out flex items-center gap-1.5 ${
              conversionLog.length === 0
                ? 'bg-slate-100 dark:bg-slate-900/40 text-slate-400 dark:text-slate-600 border-slate-200 dark:border-slate-800 cursor-not-allowed opacity-60'
                : csvExportedConfirmed
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-pointer'
                  : 'bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-sky-500/10 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer'
            }`}
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {csvExportedConfirmed
                ? (isAr ? 'تم تصدير CSV' : 'CSV Exported')
                : (isAr ? 'تصدير CSV' : 'Export CSV')}
            </span>
          </button>

          {/* Export Conversion Log Structured PDF Report Button inside #ge-quick-units-bar */}
          <button
            type="button"
            data-testid="ge-quick-units-export-pdf-btn"
            onClick={handleExportConversionLogPdf}
            disabled={conversionLog.length === 0}
            title={
              conversionLog.length === 0
                ? (isAr ? 'بدّل الوحدات أولاً لتصدير تقرير PDF منسق' : 'Switch units at least once to export conversion log PDF report')
                : (isAr ? 'تصدير سجل التحويلات الحالي كتقرير PDF رسمي منسق' : 'Export current unit conversion log as a structured PDF report')
            }
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors duration-300 ease-in-out flex items-center gap-1.5 ${
              conversionLog.length === 0
                ? 'bg-slate-100 dark:bg-slate-900/40 text-slate-400 dark:text-slate-600 border-slate-200 dark:border-slate-800 cursor-not-allowed opacity-60'
                : conversionPdfExportedConfirmed
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-pointer'
                  : 'bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-amber-500/10 hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {conversionPdfExportedConfirmed
                ? (isAr ? 'تم تصدير PDF' : 'PDF Exported')
                : (isAr ? 'تصدير PDF' : 'Export PDF')}
            </span>
          </button>

          {/* Export Conversion Log Combined JSON Button inside #ge-quick-units-bar */}
          <button
            type="button"
            data-testid="ge-quick-units-export-json-btn"
            onClick={handleExportConversionLogJson}
            disabled={conversionLog.length === 0}
            title={
              conversionLog.length === 0
                ? (isAr ? 'بدّل الوحدات أولاً لتصدير سجل التحويلات كملف JSON مدمج' : 'Switch units at least once to export combined conversion log JSON')
                : (isAr ? 'تصدير سجل التحويلات الحالي بصيغة JSON مدمجة لقواعد بيانات الفحص' : 'Export current conversion log as a combined JSON file for external databases')
            }
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors duration-300 ease-in-out flex items-center gap-1.5 ${
              conversionLog.length === 0
                ? 'bg-slate-100 dark:bg-slate-900/40 text-slate-400 dark:text-slate-600 border-slate-200 dark:border-slate-800 cursor-not-allowed opacity-60'
                : jsonExportedConfirmed
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-pointer'
                  : 'bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-cyan-500/10 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer'
            }`}
          >
            <FileJson className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {jsonExportedConfirmed
                ? (isAr ? 'تم تصدير JSON' : 'JSON Exported')
                : (isAr ? 'تصدير JSON' : 'Export JSON')}
            </span>
          </button>

          {/* Export Standalone Conversion Log Entries JSON Button inside #ge-quick-units-bar */}
          <button
            type="button"
            data-testid="ge-quick-units-export-entries-json-btn"
            onClick={handleExportStandaloneConversionLogJson}
            disabled={conversionLog.length === 0}
            title={
              conversionLog.length === 0
                ? (isAr ? 'بدّل الوحدات أولاً لتصدير قيود السجل كملف JSON مستقل' : 'Switch units at least once to export standalone log entries JSON')
                : (isAr ? 'تصدير قيود سجل التحويلات فقط كملف JSON مستقل باسم مؤرخ' : 'Export standalone conversion log entries JSON with timestamped filename')
            }
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors duration-300 ease-in-out flex items-center gap-1.5 ${
              conversionLog.length === 0
                ? 'bg-slate-100 dark:bg-slate-900/40 text-slate-400 dark:text-slate-600 border-slate-200 dark:border-slate-800 cursor-not-allowed opacity-60'
                : standaloneJsonExportedConfirmed
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-pointer'
                  : 'bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-sky-500/10 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer'
            }`}
          >
            <FileJson className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {standaloneJsonExportedConfirmed
                ? (isAr ? 'تم سجل JSON' : 'Entries JSON Exported')
                : (isAr ? 'سجل JSON' : 'Entries JSON')}
            </span>
          </button>

          {/* Reset Units Only Button inside #ge-quick-units-bar */}
          <button
            type="button"
            data-testid="ge-quick-units-reset-only-btn"
            onClick={handleResetUnitsOnly}
            title={
              isAr
                ? 'إعادة ضبط مدخلات السُمك والمسافة فقط إلى القيم الافتراضية دون تصفير باقي الحاسبة'
                : 'Reset only thickness & distance inputs to last saved system defaults without a full app reset'
            }
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors duration-300 ease-in-out cursor-pointer flex items-center gap-1.5 ${
              unitsResetConfirmed
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-red-500/10 hover:border-red-400/50 hover:text-red-600 dark:hover:text-red-400'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {unitsResetConfirmed
                ? (isAr ? 'تم ضبط الوحدات' : 'Units Reset')
                : (isAr ? 'إعادة ضبط الوحدات فقط' : 'Reset Units Only')}
            </span>
          </button>
        </div>
      </div>

      {/* -------------------------------------------------------------------
          INPUT CONFIGURATION SECTIONS (STEP 1, STEP 2, STEP 3)
      ------------------------------------------------------------------- */}
      <div className="grid lg:grid-cols-3 gap-6 pt-2">
        {/* =================================================================
            COLUMN 1: RADIATION SOURCE & ISOTOPE DECAY TRACKER
        ================================================================= */}
        <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400">
            <Radio className="w-4 h-4" />
            <span>{isAr ? '1. المصدر الإشعاعي وتتبع التحلل' : '1. Radiation Source & Decay'}</span>
          </div>

          {/* Recent Sources Quick-Switch Chips Bar */}
          <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>{isAr ? 'المصادر الأخيرة (تبديل سريع):' : 'Recent Sources (Quick Switch):'}</span>
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">Top 3</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {recentSources.map((srcKey) => {
                const spec = GE_ISOTOPES[srcKey];
                const isActive = sourceType === srcKey;
                return (
                  <button
                    key={srcKey}
                    type="button"
                    data-testid={`recent-source-chip-${srcKey}`}
                    onClick={() => selectAndTrackSource(srcKey)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 ring-2 ring-amber-400 font-black shadow-amber-500/20'
                        : 'bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-400'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-slate-950 animate-ping' : 'bg-amber-500'}`} />
                    <span>{spec.chemicalSymbol || (spec.id === 'xray_dir' ? 'X-Ray Dir' : spec.id === 'xray_pano' ? 'X-Ray Pano' : spec.id.toUpperCase())}</span>
                    <span className="text-[10px] font-normal opacity-75">
                      {spec.category === 'xray' ? 'kV' : 'γ'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Source Selection Cards */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              {isAr ? 'نظير جاما / أنبوبة إكس راي:' : 'Isotope / X-Ray Tube:'}
            </label>
            <select
              data-testid="ge-select-source-type"
              data-unit-mode={unitSystem}
              value={sourceType}
              onChange={(e) => selectAndTrackSource(e.target.value as GeSourceType)}
              className={`w-full bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none cursor-pointer`}
            >
              <option value="ir192">Ir-192 — Iridium-192 (10–75 mm Steel)</option>
              <option value="se75">Se-75 — Selenium-75 Soft Gamma (4–30 mm)</option>
              <option value="co60">Co-60 — Cobalt-60 Heavy Steel (40–160 mm)</option>
              <option value="yb169">Yb-169 — Ytterbium-169 Thin Wall (1.5–15 mm)</option>
              <option value="xray_dir">X-Ray Tube — Directional (Constant Potential)</option>
              <option value="xray_pano">X-Ray Tube — 360° Panoramic Crawler</option>
            </select>
          </div>

          {/* Isotope Decay Calculator Strip (for Gamma) */}
          {selectedIsotope.category === 'gamma' ? (
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>{isAr ? 'حساب تحلل النظير التلقائي:' : 'Automatic Isotope Decay:'}</span>
                <span className="text-amber-500 font-bold">T½: {selectedIsotope.halfLifeDays}d</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-500">{isAr ? 'النشاط الأولي (Ci):' : 'Initial Activity (Ci):'}</span>
                  <input
                    type="number"
                    data-testid="ge-initial-curie-input"
                    data-unit-mode={unitSystem}
                    value={initialActivityCi}
                    min={1}
                    max={200}
                    onChange={(e) => setInitialActivityCi(Math.max(1, Number(e.target.value)))}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border ${unitInputBorderClass} rounded-lg px-2.5 py-1 text-xs text-slate-900 dark:text-white font-mono focus:outline-none`}
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-slate-500">{isAr ? 'تاريخ المعايرة الأولية:' : 'Calib. Date:'}</span>
                  <input
                    type="date"
                    data-testid="ge-calib-date-input"
                    data-unit-mode={unitSystem}
                    value={initialCalibrationDate}
                    onChange={(e) => setInitialCalibrationDate(e.target.value)}
                    className={`w-full bg-slate-50 dark:bg-slate-950 border ${unitInputBorderClass} rounded-lg px-2 py-1 text-[11px] text-slate-900 dark:text-white font-mono focus:outline-none`}
                  />
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>{isAr ? 'تاريخ التصوير الفعلي:' : 'Shot Date (Today):'}</span>
                  <button
                    type="button"
                    onClick={() => setMeasurementDate('2026-11-05')}
                    className="text-[10px] text-amber-500 hover:underline cursor-pointer"
                  >
                    {isAr ? 'اليوم' : 'Today'}
                  </button>
                </div>
                <input
                  type="date"
                  data-testid="ge-shot-date-input"
                  data-unit-mode={unitSystem}
                  value={measurementDate}
                  onChange={(e) => setMeasurementDate(e.target.value)}
                  className={`w-full bg-slate-50 dark:bg-slate-950 border ${unitInputBorderClass} rounded-lg px-2 py-1 text-[11px] text-slate-900 dark:text-white font-mono focus:outline-none`}
                />
              </div>

              {/* Decayed Activity Result Badge */}
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] space-y-0.5 font-mono">
                <div className="flex justify-between text-slate-700 dark:text-slate-300">
                  <span>{isAr ? 'الأيام المنقضية:' : 'Elapsed Decay:'}</span>
                  <strong>{calcResult.decayDaysElapsed} days</strong>
                </div>
                <div className="flex justify-between text-amber-600 dark:text-amber-400 font-bold">
                  <span>{isAr ? 'النشاط الحالي الفعال:' : 'Live Current Activity:'}</span>
                  <strong data-testid="ge-live-curie-badge">{calcResult.currentLiveActivityCi} Ci</strong>
                </div>
              </div>
            </div>
          ) : (
            /* X-Ray Tube Controls */
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">{isAr ? 'جهد الأنبوبة (kV):' : 'Tube Voltage (kV):'}</span>
                  <strong className="font-mono text-amber-500">{tubeKv} kV</strong>
                </div>
                <input
                  type="range"
                  data-testid="ge-tube-kv-slider"
                  data-unit-mode={unitSystem}
                  min={100}
                  max={320}
                  step={5}
                  value={tubeKv}
                  onChange={(e) => setTubeKv(Number(e.target.value))}
                  className={`w-full ${unitRangeAccentClass} cursor-pointer`}
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">{isAr ? 'تيار الأنبوبة (mA):' : 'Tube Current (mA):'}</span>
                  <strong className="font-mono text-amber-500">{tubeMa} mA</strong>
                </div>
                <input
                  type="range"
                  data-testid="ge-tube-ma-slider"
                  data-unit-mode={unitSystem}
                  min={1.0}
                  max={10.0}
                  step={0.5}
                  value={tubeMa}
                  onChange={(e) => setTubeMa(Number(e.target.value))}
                  className={`w-full ${unitRangeAccentClass} cursor-pointer`}
                />
              </div>
            </div>
          )}

          {/* Focal Spot and Attenuation Details */}
          <div className="text-[11px] text-slate-500 space-y-1 font-mono">
            <div className="flex justify-between">
              <span>{isAr ? 'الحجم البؤري للمصدر:' : 'Focal Spot Size:'}</span>
              <strong className="text-slate-800 dark:text-slate-200">{selectedIsotope.focalSpotMm} mm</strong>
            </div>
            <div className="flex justify-between">
              <span>{isAr ? 'طبقة النصف الفولاذية HVL:' : 'Steel Half-Value Layer:'}</span>
              <strong className="text-slate-800 dark:text-slate-200">{selectedIsotope.steelHvlMm} mm</strong>
            </div>
          </div>
        </div>

        {/* =================================================================
            COLUMN 2: MATERIAL & GEOMETRIC TECHNIQUE PARAMETERS
        ================================================================= */}
        <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400">
              <Layers className="w-4 h-4" />
              <span>{isAr ? '2. المادة والهندسة والمسافة' : '2. Material, Geometry & SFD'}</span>
            </div>
            <div
              data-testid="ge-unit-mode-badge"
              data-unit-mode={unitSystem}
              className={`px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold border ${unitTagClass}`}
            >
              {unitSystem === 'metric'
                ? (isAr ? 'النظام: متري (mm/cm)' : 'Unit: Metric (mm/cm)')
                : (isAr ? 'النظام: إمبراطوري (in/ft)' : 'Unit: Imperial (in/ft)')}
            </div>
          </div>

          {/* Material Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              {isAr ? 'مادة الفحص ومعامل التكافؤ R:' : 'Material & Radiographic Equivalence:'}
            </label>
            <select
              data-testid="ge-select-material"
              data-unit-mode={unitSystem}
              value={materialId}
              onChange={(e) => setMaterialId(e.target.value as GeMaterialId)}
              className={`w-full bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none cursor-pointer`}
            >
              {(Object.keys(GE_MATERIALS) as GeMaterialId[]).map((mKey) => {
                const mat = GE_MATERIALS[mKey];
                return (
                  <option key={mKey} value={mKey}>
                    {isAr ? mat.nameAr : mat.nameEn} (R={mat.rFactorIr192})
                  </option>
                );
              })}
            </select>
          </div>

          {/* Technique Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              {isAr ? 'طريقة التصوير ومسار الأشعة:' : 'Shooting Technique Geometry:'}
            </label>
            <select
              data-testid="ge-select-technique"
              data-unit-mode={unitSystem}
              value={technique}
              onChange={(e) => setTechnique(e.target.value as GeTechniqueGeometry)}
              className={`w-full bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none cursor-pointer`}
            >
              {(Object.keys(GE_TECHNIQUES) as GeTechniqueGeometry[]).map((tKey) => {
                const tech = GE_TECHNIQUES[tKey];
                return (
                  <option key={tKey} value={tKey}>
                    {isAr ? tech.nameAr : tech.nameEn}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Wall Thickness & Weld Reinforcement Inputs (Metric mm / Imperial in) */}
          <div className="space-y-3 pt-1">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 inline-flex items-center gap-1.5">
                  <span>
                    {unitSystem === 'metric'
                      ? (isAr ? 'سُمك الجدار الاسمي (t):' : 'Nominal Wall Thickness (t):')
                      : (isAr ? 'سُمك الجدار الاسمي (t - بالبوصة):' : 'Nominal Wall Thickness (t - in):')}
                  </span>
                  <UnitConversionTooltip
                    testId="ge-tooltip-thickness"
                    isAr={isAr}
                    tooltipText={conversionFormulas.thickness}
                  />
                </span>
                <div className="flex items-center gap-2 font-mono">
                  {unitSystem === 'metric' ? (
                    <>
                      <span className="text-[11px] text-slate-400">({thicknessInches} in)</span>
                      <strong className="text-sky-600 dark:text-sky-400">{materialThicknessMm} mm</strong>
                    </>
                  ) : (
                    <>
                      <span className="text-[11px] text-slate-400">({materialThicknessMm.toFixed(1)} mm)</span>
                      <strong className="text-amber-600 dark:text-amber-400">{thicknessInches} in</strong>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  data-testid="ge-thickness-slider"
                  data-unit-mode={unitSystem}
                  min={unitSystem === 'metric' ? 2.0 : 0.08}
                  max={unitSystem === 'metric' ? 90.0 : 3.5}
                  step={unitSystem === 'metric' ? 0.5 : 0.025}
                  value={unitSystem === 'metric' ? materialThicknessMm : thicknessInches}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (unitSystem === 'metric') {
                      setMaterialThicknessMm(val);
                    } else {
                      handleThicknessChangeInches(val);
                    }
                  }}
                  className={`w-full ${unitRangeAccentClass} cursor-pointer`}
                />
                <div className="flex items-center gap-1 shrink-0">
                  {unitSystem === 'metric' ? (
                    <input
                      type="number"
                      data-testid="ge-thickness-number-input"
                      data-unit-mode={unitSystem}
                      min={2.0}
                      max={120.0}
                      step={0.5}
                      value={materialThicknessMm}
                      onChange={(e) => setMaterialThicknessMm(Math.max(1.0, Math.min(150.0, Number(e.target.value))))}
                      className={`w-16 px-2 py-1 text-xs font-mono bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-lg text-slate-900 dark:text-white text-end focus:outline-none`}
                      title={isAr ? 'أدخل السُمك بالملليمتر' : 'Enter thickness in mm'}
                    />
                  ) : (
                    <input
                      type="number"
                      data-testid="ge-thickness-imperial-input"
                      data-unit-mode={unitSystem}
                      min={0.08}
                      max={5.0}
                      step={0.025}
                      value={thicknessInches}
                      onChange={(e) => handleThicknessChangeInches(Number(e.target.value))}
                      className={`w-20 px-2 py-1 text-xs font-mono bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-lg text-slate-900 dark:text-white text-end focus:outline-none`}
                      title={isAr ? 'أدخل السُمك بالبوصة' : 'Enter thickness in inches'}
                    />
                  )}
                  <span
                    data-testid="ge-unit-tag-thickness"
                    data-unit-mode={unitSystem}
                    className={`px-1.5 py-0.5 rounded-md border text-[10px] font-mono font-bold ${unitTagClass}`}
                  >
                    {unitSystem === 'metric' ? 'mm' : 'in'}
                  </span>
                </div>
              </div>
              <div
                data-testid="ge-thickness-shortcut-hint"
                className="text-[10px] font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5"
              >
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[9px] font-bold text-sky-600 dark:text-sky-400">
                  ↑ / ↓
                </kbd>
                <span>
                  {isAr
                    ? `تعديل السُمك (${unitSystem === 'metric' ? '±0.5 مم' : '±0.025 بوصة'} · Shift = 4×)`
                    : `Adjust thickness (${unitSystem === 'metric' ? '±0.5 mm' : '±0.025 in'} · Shift = 4×)`}
                </span>
              </div>
              {unitSystem === 'imperial' && (
                <div className="flex flex-wrap items-center gap-1 pt-0.5 text-[10px] font-mono text-slate-500">
                  <span className="text-slate-400">{isAr ? 'سماكات شائعة:' : 'Common:'}</span>
                  {[0.25, 0.375, 0.5, 0.75, 1.0, 1.5].map((inchVal) => (
                    <button
                      key={inchVal}
                      type="button"
                      onClick={() => handleThicknessChangeInches(inchVal)}
                      className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-500 hover:text-slate-950 transition cursor-pointer"
                    >
                      {inchVal}"
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 inline-flex items-center gap-1.5">
                  <span>
                    {unitSystem === 'metric'
                      ? (isAr ? 'تعزيز درزة اللحام (Crown/Root):' : 'Weld Reinforcement:')
                      : (isAr ? 'تعزيز درزة اللحام (بالبوصة):' : 'Weld Reinforcement (in):')}
                  </span>
                  <UnitConversionTooltip
                    testId="ge-tooltip-reinforcement"
                    isAr={isAr}
                    tooltipText={conversionFormulas.reinforcement}
                  />
                </span>
                <div className="flex items-center gap-2 font-mono">
                  {unitSystem === 'metric' ? (
                    <>
                      <span className="text-[11px] text-slate-400">({reinforcementInches} in)</span>
                      <strong className="text-sky-600 dark:text-sky-400">{weldReinforcementMm} mm</strong>
                    </>
                  ) : (
                    <>
                      <span className="text-[11px] text-slate-400">({weldReinforcementMm.toFixed(1)} mm)</span>
                      <strong className="text-amber-600 dark:text-amber-400">{reinforcementInches} in</strong>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  data-testid="ge-reinforcement-slider"
                  data-unit-mode={unitSystem}
                  min={0}
                  max={unitSystem === 'metric' ? 6.0 : 0.25}
                  step={unitSystem === 'metric' ? 0.5 : 0.01}
                  value={unitSystem === 'metric' ? weldReinforcementMm : reinforcementInches}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (unitSystem === 'metric') {
                      setWeldReinforcementMm(val);
                    } else {
                      handleReinforcementChangeInches(val);
                    }
                  }}
                  className={`w-full ${unitRangeAccentClass} cursor-pointer`}
                />
                <div className="flex items-center gap-1 shrink-0">
                  {unitSystem === 'metric' ? (
                    <input
                      type="number"
                      data-testid="ge-reinforcement-number-input"
                      data-unit-mode={unitSystem}
                      min={0}
                      max={6.0}
                      step={0.5}
                      value={weldReinforcementMm}
                      onChange={(e) => setWeldReinforcementMm(Math.max(0, Math.min(8.0, Number(e.target.value))))}
                      className={`w-16 px-2 py-1 text-xs font-mono bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-lg text-slate-900 dark:text-white text-end focus:outline-none`}
                    />
                  ) : (
                    <input
                      type="number"
                      data-testid="ge-reinforcement-imperial-input"
                      data-unit-mode={unitSystem}
                      min={0}
                      max={0.25}
                      step={0.01}
                      value={reinforcementInches}
                      onChange={(e) => handleReinforcementChangeInches(Number(e.target.value))}
                      className={`w-16 px-2 py-1 text-xs font-mono bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-lg text-slate-900 dark:text-white text-end focus:outline-none`}
                    />
                  )}
                  <span
                    data-testid="ge-unit-tag-reinforcement"
                    data-unit-mode={unitSystem}
                    className={`px-1.5 py-0.5 rounded-md border text-[10px] font-mono font-bold ${unitTagClass}`}
                  >
                    {unitSystem === 'metric' ? 'mm' : 'in'}
                  </span>
                </div>
              </div>
            </div>

            {/* Source to Film Distance (SFD) */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 inline-flex items-center gap-1.5">
                  <span>
                    {unitSystem === 'metric'
                      ? (isAr ? 'المسافة البؤرية (SFD / FFD):' : 'Source-Film Distance (SFD):')
                      : (isAr ? 'المسافة البؤرية (SFD - بوصة/قدم):' : 'Source-Film Distance (SFD - in/ft):')}
                  </span>
                  <UnitConversionTooltip
                    testId="ge-tooltip-sfd"
                    isAr={isAr}
                    tooltipText={conversionFormulas.sfd}
                  />
                </span>
                <strong className={`font-mono ${unitSystem === 'metric' ? 'text-sky-600 dark:text-sky-400' : 'text-amber-600 dark:text-amber-400'}`}>
                  {unitSystem === 'metric' ? (
                    `${sfdCm} cm (${sfdInches} in / ${sfdFeet} ft)`
                  ) : (
                    `${sfdInches} in (${sfdFeet} ft) — ${sfdCm} cm`
                  )}
                </strong>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  data-testid="ge-sfd-slider"
                  data-unit-mode={unitSystem}
                  min={unitSystem === 'metric' ? 25 : 10}
                  max={unitSystem === 'metric' ? 150 : 60}
                  step={unitSystem === 'metric' ? 1 : 0.5}
                  value={unitSystem === 'metric' ? sfdCm : sfdInches}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (unitSystem === 'metric') {
                      setSfdCm(val);
                    } else {
                      handleSfdChangeInches(val);
                    }
                  }}
                  className={`w-full ${unitRangeAccentClass} cursor-pointer`}
                />
                <div className="flex items-center gap-1 shrink-0">
                  {unitSystem === 'metric' ? (
                    <input
                      type="number"
                      data-testid="ge-sfd-number-input"
                      data-unit-mode={unitSystem}
                      min={20}
                      max={200}
                      step={1}
                      value={sfdCm}
                      onChange={(e) => setSfdCm(Math.max(20, Math.min(200, Number(e.target.value))))}
                      className={`w-16 px-2 py-1 text-xs font-mono bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-lg text-slate-900 dark:text-white text-end focus:outline-none`}
                      title={isAr ? 'أدخل المسافة بالسنتيمتر' : 'Enter distance in cm'}
                    />
                  ) : (
                    <input
                      type="number"
                      data-testid="ge-sfd-imperial-input"
                      data-unit-mode={unitSystem}
                      min={10}
                      max={80}
                      step={0.5}
                      value={sfdInches}
                      onChange={(e) => handleSfdChangeInches(Number(e.target.value))}
                      className={`w-16 px-2 py-1 text-xs font-mono bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-lg text-slate-900 dark:text-white text-end focus:outline-none`}
                      title={isAr ? 'أدخل المسافة بالبوصة' : 'Enter distance in inches'}
                    />
                  )}
                  <span
                    data-testid="ge-unit-tag-sfd"
                    data-unit-mode={unitSystem}
                    className={`px-1.5 py-0.5 rounded-md border text-[10px] font-mono font-bold ${unitTagClass}`}
                  >
                    {unitSystem === 'metric' ? 'cm' : 'in'}
                  </span>
                </div>
              </div>
              {unitSystem === 'imperial' && (
                <div className="flex flex-wrap items-center gap-1 pt-0.5 text-[10px] font-mono text-slate-500">
                  <span className="text-slate-400">{isAr ? 'مسافات شائعة:' : 'Standard SFD:'}</span>
                  {[16, 20, 24, 28, 36, 48].map((inDist) => (
                    <button
                      key={inDist}
                      type="button"
                      onClick={() => handleSfdChangeInches(inDist)}
                      className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-500 hover:text-slate-950 transition cursor-pointer"
                    >
                      {inDist}"
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pipe Outer Diameter (if pipe geometry) */}
            {selectedTechnique.wallsPenetrated === 2 && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 inline-flex items-center gap-1.5">
                    <span>
                      {unitSystem === 'metric'
                        ? (isAr ? 'القطر الخارجي للماسورة (OD):' : 'Pipe Outer Diameter (OD):')
                        : (isAr ? 'القطر الخارجي للماسورة (OD - بالبوصة):' : 'Pipe Outer Diameter (OD - in):')}
                    </span>
                    <UnitConversionTooltip
                      testId="ge-tooltip-pipe-od"
                      isAr={isAr}
                      tooltipText={conversionFormulas.pipeOd}
                    />
                  </span>
                  <div className="flex items-center gap-2 font-mono">
                    {unitSystem === 'metric' ? (
                      <>
                        <span className="text-[11px] text-slate-400">({pipeOdInches} in)</span>
                        <strong className="text-sky-600 dark:text-sky-400">{pipeOuterDiameterMm} mm</strong>
                      </>
                    ) : (
                      <>
                        <span className="text-[11px] text-slate-400">({pipeOuterDiameterMm} mm)</span>
                        <strong className="text-amber-600 dark:text-amber-400">{pipeOdInches} in</strong>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    data-testid="ge-pipe-od-slider"
                    data-unit-mode={unitSystem}
                    min={unitSystem === 'metric' ? 25 : 1.0}
                    max={unitSystem === 'metric' ? 350 : 14.0}
                    step={unitSystem === 'metric' ? 5 : 0.25}
                    value={unitSystem === 'metric' ? pipeOuterDiameterMm : pipeOdInches}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (unitSystem === 'metric') {
                        setPipeOuterDiameterMm(val);
                      } else {
                        handlePipeOdChangeInches(val);
                      }
                    }}
                    className={`w-full ${unitRangeAccentClass} cursor-pointer`}
                  />
                  <div className="flex items-center gap-1 shrink-0">
                    {unitSystem === 'metric' ? (
                      <input
                        type="number"
                        data-testid="ge-pipe-od-number-input"
                        data-unit-mode={unitSystem}
                        min={25}
                        max={350}
                        step={5}
                        value={pipeOuterDiameterMm}
                        onChange={(e) => setPipeOuterDiameterMm(Math.max(15, Math.min(400, Number(e.target.value))))}
                        className={`w-16 px-2 py-1 text-xs font-mono bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-lg text-slate-900 dark:text-white text-end focus:outline-none`}
                      />
                    ) : (
                      <input
                        type="number"
                        data-testid="ge-pipe-od-imperial-input"
                        data-unit-mode={unitSystem}
                        min={1.0}
                        max={14.0}
                        step={0.25}
                        value={pipeOdInches}
                        onChange={(e) => handlePipeOdChangeInches(Number(e.target.value))}
                        className={`w-16 px-2 py-1 text-xs font-mono bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-lg text-slate-900 dark:text-white text-end focus:outline-none`}
                      />
                    )}
                    <span
                      data-testid="ge-unit-tag-pipe-od"
                      data-unit-mode={unitSystem}
                      className={`px-1.5 py-0.5 rounded-md border text-[10px] font-mono font-bold ${unitTagClass}`}
                    >
                      {unitSystem === 'metric' ? 'mm' : 'in'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* =================================================================
            COLUMN 3: FILM SELECTION (AGFA STRUCTURIX) & QUALITY CONTROL
        ================================================================= */}
        <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <Award className="w-4 h-4" />
            <span>{isAr ? '3. طبقات الفيلم ومواصفات الجودة' : '3. Film System & Multi-Film Loading'}</span>
          </div>

          {/* Film Loading Mode Segmented Tabs */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              {isAr ? 'ترتيب طبقات الفيلم (أحادي / مزدوج):' : 'Film Layering & Loading Mode:'}
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-[11px] font-mono">
              <button
                type="button"
                data-testid="ge-film-loading-mode-single"
                onClick={() => handleSelectFilmLoadingMode('single')}
                className={`py-1.5 px-1 rounded-lg font-bold transition text-center cursor-pointer ${
                  filmLoadingMode === 'single'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {isAr ? 'فيلم أحادي' : 'Single'}
              </button>
              <button
                type="button"
                data-testid="ge-film-loading-mode-dual-composite"
                onClick={() => handleSelectFilmLoadingMode('dual_composite')}
                className={`py-1.5 px-1 rounded-lg font-bold transition text-center cursor-pointer ${
                  filmLoadingMode === 'dual_composite'
                    ? 'bg-amber-500 text-slate-950 shadow-sm font-black'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {isAr ? 'مزدوج متراكب' : 'Dual Comp.'}
              </button>
              <button
                type="button"
                data-testid="ge-film-loading-mode-dual-different"
                onClick={() => handleSelectFilmLoadingMode('dual_different')}
                className={`py-1.5 px-1 rounded-lg font-bold transition text-center cursor-pointer ${
                  filmLoadingMode === 'dual_different'
                    ? 'bg-sky-500 text-white shadow-sm font-black'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {isAr ? 'مزدوج مختلف' : 'Wide-Lat.'}
              </button>
            </div>
          </div>

          {/* Primary Film (Front Film 1) Select */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              {filmLoadingMode === 'single'
                ? (isAr ? 'فيلم أجفا ستراكتركس (Agfa Structurix):' : 'Agfa Structurix Film System:')
                : (isAr ? 'الفيلم الأمامي الأول (Front Film 1):' : 'Primary Film (Front Film 1):')}
            </label>
            <select
              data-testid="ge-select-film"
              data-unit-mode={unitSystem}
              value={filmId}
              onChange={(e) => setFilmId(e.target.value as GeFilmId)}
              className={`w-full bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none cursor-pointer`}
            >
              {(Object.keys(GE_STRUCTURIX_FILMS) as GeFilmId[]).map((fKey) => {
                const f = GE_STRUCTURIX_FILMS[fKey];
                return (
                  <option key={fKey} value={fKey}>
                    {f.code} — {f.speedRating} (ASTM {f.astmClass})
                  </option>
                );
              })}
            </select>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-mono">
              {isAr ? selectedFilm.nameAr : selectedFilm.nameEn}
            </span>
          </div>

          {/* Dual Composite Note & Fine-Tuning Time-Correction Factor Slider (ASME Section V T-282.1) */}
          {filmLoadingMode === 'dual_composite' && (
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono space-y-2.5">
              <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>ASME Sec V T-282.1 Superimposed Viewing</span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
                {isAr
                  ? `يتم تحميل فيلمين متطابقين في نفس الكاسيت وقراءتهما متطابقين؛ تجمع الكثافات الضوئية مما يضبط وقت التعريض عبر معامل تصحيح الزمن (${compositeTimeCorrectionFactor.toFixed(2)}×).`
                  : `Two identical films exposed together and viewed superimposed. Densities sum (D = D1 + D2), scaling exposure duration via the Time-Correction Factor (${compositeTimeCorrectionFactor.toFixed(2)}x).`}
              </p>

              {/* Time-Correction Factor Fine-Tuning Slider */}
              <div className="pt-1 space-y-1.5 border-t border-amber-500/20">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ge-composite-time-correction-slider"
                    className="text-[11px] font-bold text-slate-700 dark:text-slate-200"
                  >
                    {isAr ? 'معامل تصحيح الزمن (Time-Correction Factor):' : 'Time-Correction Factor:'}
                  </label>
                  <div className="flex items-center gap-1.5 tabular-nums">
                    <span
                      data-testid="ge-composite-time-correction-value"
                      className="font-black text-amber-600 dark:text-amber-400"
                    >
                      ×{compositeTimeCorrectionFactor.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                      ({Math.round((compositeTimeCorrectionFactor - 1) * 100)}%)
                    </span>
                    {Math.abs(compositeTimeCorrectionFactor - 0.55) > 0.005 && (
                      <button
                        type="button"
                        data-testid="ge-composite-time-correction-reset"
                        onClick={() => setCompositeTimeCorrectionFactor(0.55)}
                        className="px-1.5 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-[10px] text-amber-700 dark:text-amber-300 font-bold cursor-pointer"
                      >
                        0.55×
                      </button>
                    )}
                  </div>
                </div>
                <input
                  id="ge-composite-time-correction-slider"
                  type="range"
                  data-testid="ge-composite-time-correction-slider"
                  aria-label={isAr ? 'معامل تصحيح الزمن للأفلام المتراكبة' : 'Time-Correction Factor'}
                  min={0.40}
                  max={0.85}
                  step={0.01}
                  value={compositeTimeCorrectionFactor}
                  onChange={(e) => setCompositeTimeCorrectionFactor(Number(e.target.value))}
                  className={`w-full h-1.5 bg-slate-300 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer ${unitRangeAccentClass}`}
                />
                <div className="flex justify-between text-[10px] text-slate-500 tabular-nums">
                  <span>0.40× (-60%)</span>
                  <span>0.55× (ASME Std)</span>
                  <span>0.85× (-15%)</span>
                </div>
              </div>

              <div className="text-[10px] text-amber-600 dark:text-amber-500 font-bold pt-0.5 tabular-nums">
                D₁ ({calcResult.film1PredictedDensity.toFixed(2)}) + D₂ ({calcResult.film2PredictedDensity?.toFixed(2)}) = {calcResult.compositeSuperimposedDensity?.toFixed(2)} H&D
              </div>
            </div>
          )}

          {/* Dual Different (Wide-Latitude) Controls */}
          {filmLoadingMode === 'dual_different' && (
            <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-xs space-y-3 font-mono">
              {/* Secondary Film (Back Film 2) Select */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block">
                  {isAr ? 'الفيلم الخلفي الثاني (Back Film 2):' : 'Secondary Film (Back Film 2):'}
                </label>
                <select
                  data-testid="ge-select-secondary-film"
                  data-unit-mode={unitSystem}
                  value={secondaryFilmId}
                  onChange={(e) => setSecondaryFilmId(e.target.value as GeFilmId)}
                  className={`w-full bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none cursor-pointer`}
                >
                  {(Object.keys(GE_STRUCTURIX_FILMS) as GeFilmId[]).map((fKey) => {
                    const f = GE_STRUCTURIX_FILMS[fKey];
                    return (
                      <option key={fKey} value={fKey}>
                        {f.code} — {f.speedRating} (ASTM {f.astmClass})
                      </option>
                    );
                  })}
                </select>
                <div className="text-[10px] text-sky-600 dark:text-sky-400">
                  {calcResult.speedRatioDescription}
                </div>
              </div>

              {/* Interleaf Screen Toggle */}
              <label className={`flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-900 border ${unitInputBorderClass} cursor-pointer`}>
                <span className="text-slate-700 dark:text-slate-300 text-[11px] font-medium">
                  {isAr ? 'شاشة رصاص وسيطة (0.025mm Pb Interleaf)' : 'Interleaf Lead Foil Screen (0.025mm Pb)'}
                </span>
                <input
                  type="checkbox"
                  data-testid="ge-interleaf-screen-toggle"
                  data-unit-mode={unitSystem}
                  checked={hasInterleafScreen}
                  onChange={(e) => setHasInterleafScreen(e.target.checked)}
                  className={`w-4 h-4 ${unitRangeAccentClass} rounded cursor-pointer`}
                />
              </label>

              {/* Governing Strategy Select */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block">
                  {isAr ? 'معيار توجيه زمن التعريض:' : 'Governing Exposure Strategy:'}
                </label>
                <select
                  data-testid="ge-select-wide-latitude-gov"
                  data-unit-mode={unitSystem}
                  value={wideLatitudeGov}
                  onChange={(e) => setWideLatitudeGov(e.target.value as GeWideLatitudeGoverning)}
                  className={`w-full bg-white dark:bg-slate-900 border ${unitInputBorderClass} rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none cursor-pointer`}
                >
                  <option value="primary_film">{isAr ? 'الفيلم الأمامي هو الحاكم (Primary)' : 'Primary Film Governs (Front Film)'}</option>
                  <option value="secondary_film">{isAr ? 'الفيلم الخلفي هو الحاكم (Secondary)' : 'Secondary Film Governs (Back Film)'}</option>
                  <option value="balanced_latitude">{isAr ? 'توازن المدى التبايني (Balanced Mean)' : 'Balanced Wide-Latitude Strategy'}</option>
                </select>
              </div>

              {/* Density comparison preview */}
              <div className="text-[10px] text-slate-500 pt-1 border-t border-sky-500/20 flex justify-between">
                <span>Front F1 D: ~{calcResult.film1PredictedDensity.toFixed(2)}</span>
                <span>Back F2 D: ~{calcResult.film2PredictedDensity?.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Film Properties Card */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1.5 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500">{isAr ? 'تصنيف ISO / ASTM:' : 'ISO / ASTM Class:'}</span>
              <strong className="text-slate-800 dark:text-slate-200">{selectedFilm.isoClass} / {selectedFilm.astmClass}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{isAr ? 'معامل التعريض النسبي:' : 'Relative Exposure Factor:'}</span>
              <strong className="text-amber-500">×{selectedFilm.relativeExposureFactor}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{isAr ? 'البدائل التجارية المماثلة:' : 'Equivalent Brands:'}</span>
              <span className="text-[10px] text-slate-400 truncate max-w-[150px]">{selectedFilm.commercialEquivalents}</span>
            </div>
          </div>

          {/* Target Optical Density Slider */}
          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">{isAr ? 'الكثافة البصرية المستهدفة (H&D):' : 'Target Optical Density (H&D):'}</span>
              <strong className="font-mono text-emerald-600 dark:text-emerald-400">{targetOpticalDensity.toFixed(1)} H&D</strong>
            </div>
            <input
              type="range"
              data-testid="ge-density-slider"
              data-unit-mode={unitSystem}
              min={1.8}
              max={3.8}
              step={0.1}
              value={targetOpticalDensity}
              onChange={(e) => setTargetOpticalDensity(Number(e.target.value))}
              className={`w-full ${unitRangeAccentClass} cursor-pointer`}
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>2.0 Min (ASME)</span>
              <span>2.5 Standard</span>
              <span>4.0 Max</span>
            </div>
          </div>

          {/* Quality Accessories Toggles */}
          <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
            <label className={`flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-900 border ${unitInputBorderClass} cursor-pointer`}>
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {isAr ? 'شاشات الرصاص (0.125F / 0.25B Pb)' : 'Lead Intensifying Screens (Pb)'}
              </span>
              <input
                type="checkbox"
                data-testid="ge-lead-screens-toggle"
                data-unit-mode={unitSystem}
                checked={hasLeadScreens}
                onChange={(e) => setHasLeadScreens(e.target.checked)}
                className={`w-4 h-4 ${unitRangeAccentClass} rounded cursor-pointer`}
              />
            </label>

            <label className={`flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-900 border ${unitInputBorderClass} cursor-pointer`}>
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {isAr ? 'حاجب الكوليماتور تنجستن (Collimator)' : 'Tungsten Collimator Shield'}
              </span>
              <input
                type="checkbox"
                data-testid="ge-collimator-toggle"
                data-unit-mode={unitSystem}
                checked={hasCollimator}
                onChange={(e) => setHasCollimator(e.target.checked)}
                className={`w-4 h-4 ${unitRangeAccentClass} rounded cursor-pointer`}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Exposure charts follow the editable inputs so the primary unit switch
          remains directly adjacent to its input grid and the plotted state. */}
      <RealTimeThicknessExposureD3Chart
        exposureInput={exposureInput}
        unitSystem={unitSystem}
        isAr={isAr}
        onSelectThicknessMm={(nextMm) => setMaterialThicknessMm(Number(nextMm.toFixed(1)))}
      />
      <UnitConversionDistributionD3Chart
        entries={fullConversionLog}
        unitSystem={unitSystem}
        isAr={isAr}
      />

      {/* -------------------------------------------------------------------
          MULTI-FILM LOADING VISUALIZER (SINGLE / DUAL-COMPOSITE / WIDE-LATITUDE)
      ------------------------------------------------------------------- */}
      <MultiFilmLoadingVisualizer
        language={language}
        filmLoadingMode={filmLoadingMode}
        onSelectFilmLoadingMode={handleSelectFilmLoadingMode}
        primaryFilmId={filmId}
        onChangePrimaryFilmId={setFilmId}
        secondaryFilmId={secondaryFilmId}
        onChangeSecondaryFilmId={setSecondaryFilmId}
        hasLeadScreens={hasLeadScreens}
        hasInterleafScreen={hasInterleafScreen}
        onToggleInterleafScreen={setHasInterleafScreen}
        wideLatitudeGov={wideLatitudeGov}
        onChangeWideLatitudeGov={setWideLatitudeGov}
        compositeTimeCorrectionFactor={compositeTimeCorrectionFactor}
        onChangeCompositeTimeCorrectionFactor={setCompositeTimeCorrectionFactor}
        targetOpticalDensity={targetOpticalDensity}
        calcResult={calcResult}
        singleBaselineResult={singleBaselineResult}
        sourceChemicalSymbol={selectedIsotope.chemicalSymbol}
      />

      {/* -------------------------------------------------------------------
          LIVE EXPOSURE PATH & BEAM INTENSITY DECAY OVERLAY
      ------------------------------------------------------------------- */}
      {showBeamOverlay && (() => {
        const pathLeft = 196;
        const pathWidth = 396;
        const plotTop = 46;
        const plotBottom = 226;
        const plotHeight = plotBottom - plotTop;
        const clampedSfdCm = Math.max(25, Math.min(200, sfdCm));
        const sourceCenterX =
          clampedSfdCm <= 70
            ? Number((62 - ((clampedSfdCm - 25) / 45) * 16).toFixed(1))
            : Number((46 - Math.min(1, (clampedSfdCm - 70) / 80) * 22).toFixed(1));
        const collimatorX = Number((sourceCenterX + 22).toFixed(1));
        const sourceCenterY = 136;
        const filmPlaneX = pathLeft + pathWidth + 14;

        // Inverse-square distance scaling relative to standard 70 cm SFD (exact 1.0 at 70 cm)
        const sfdDistanceFactor = Number(Math.pow(70 / Math.max(20, clampedSfdCm), 2).toFixed(4));
        const yAxisMaxPct = Math.max(100, Number((100 * sfdDistanceFactor).toFixed(2)));
        const curveTransitionClass =
          is4dViewActive && is4dPlaying ? 'rt-beam-curve-transition-playback' : 'rt-beam-curve-transition';

        const normToX = (normX: number) => pathLeft + normX * pathWidth;
        const intensityToY = (pct: number) =>
          plotBottom - (Math.max(0, Math.min(yAxisMaxPct, pct)) / yAxisMaxPct) * plotHeight;

        const uniformBaselinePoints = sampleUniformCurvePoints(beamDecayProfile.points, 96);
        const baselineCurveD = uniformBaselinePoints
          .map(
            (pt, idx) =>
              `${idx === 0 ? 'M' : 'L'} ${normToX(pt.normX).toFixed(1)} ${intensityToY(pt.intensityPct * sfdDistanceFactor).toFixed(1)}`
          )
          .join(' ');
        const activeCurvePoints = is4dViewActive ? shift4d.shiftedBeamPoints : beamDecayProfile.points;
        const uniformActivePoints = sampleUniformCurvePoints(activeCurvePoints, 96);
        const targetCurveCoords: SvgCurveCoord[] = uniformActivePoints.map((pt) => ({
          x: Number(normToX(pt.normX).toFixed(1)),
          y: Number(intensityToY(pt.intensityPct * sfdDistanceFactor).toFixed(1))
        }));

        const activeDecayScale = is4dViewActive ? shift4d.decayFraction : 1;
        const rawExitPct = is4dViewActive ? shift4d.shiftedExitIntensityPct : beamDecayProfile.exitIntensityPct;
        const displayedExitPct = Number((rawExitPct * sfdDistanceFactor).toFixed(2));
        const baseProbePoint = beamDecayProbePoint ?? beamDecayProfile.points[beamDecayProfile.points.length - 1];
        const activePoint: BeamDecayPoint = {
          ...baseProbePoint,
          intensityPct: Number((baseProbePoint.intensityPct * activeDecayScale * sfdDistanceFactor).toFixed(2))
        };
        const probeSvgX = beamDecayProbePoint ? normToX(beamDecayProbePoint.normX) : null;
        const probeSvgY = beamDecayProbePoint
          ? showBeerLambertCurve
            ? intensityToY(activePoint.intensityPct)
            : sourceCenterY
          : null;

        const handlePointerInspect = (e: React.MouseEvent<SVGRectElement>) => {
          const rect = e.currentTarget.getBoundingClientRect();
          if (rect.width > 0) {
            const relX = (e.clientX - rect.left) / rect.width;
            setBeamHoverNormX(Math.max(0, Math.min(1, relX)));
          } else {
            // Deterministic fallback in headless/JSDOM layouts without layout geometry
            const fallbackNorm = e.clientX > 0 ? Math.max(0, Math.min(1, (e.clientX - pathLeft) / pathWidth)) : 0.5;
            setBeamHoverNormX(fallbackNorm);
          }
        };

        const matBaseFill =
          materialId === 'copper_brass'
            ? 'rgba(217, 119, 6, 0.22)'
            : materialId === 'aluminum'
              ? 'rgba(148, 163, 184, 0.22)'
              : materialId === 'titanium'
                ? 'rgba(167, 139, 250, 0.20)'
                : 'rgba(56, 189, 248, 0.16)';

        const formatLen = (mmVal: number) =>
          unitSystem === 'imperial' ? `${(mmVal / 25.4).toFixed(3)}"` : `${mmVal.toFixed(1)} mm`;

        // Synchronize photon travel speed & stream cadence with active isotope / SFD distance / 4D decayed intensity
        const baseEffectiveRhm = is4dViewActive
          ? shift4d.doseRate1mRhm
          : selectedIsotope.category === 'gamma'
            ? Math.max(0.2, calcResult.currentLiveActivityCi * selectedIsotope.gammaConstantRhmPerCi)
            : Math.max(0.5, tubeMa * Math.pow(Math.max(60, tubeKv) / 180, 2) * 3.8);
        const effectiveIntensityRhm = Number((baseEffectiveRhm * sfdDistanceFactor).toFixed(2));
        const intensityNorm = Math.max(
          0,
          Math.min(1, Math.log10(Math.max(1, effectiveIntensityRhm)) / Math.log10(120))
        );
        const photonDurationSec = is4dViewActive && sfdCm === 70
          ? shift4d.photonDurationSec
          : Number((3.1 - intensityNorm * 2.45).toFixed(2));
        const streamCycleSec = is4dViewActive && sfdCm === 70
          ? shift4d.streamCycleSec
          : Number((photonDurationSec * 0.62).toFixed(2));
        const photonParticleCount = is4dViewActive
          ? shift4d.photonParticleCount
          : Math.max(4, Math.min(9, Math.round(4 + intensityNorm * 5)));
        const photonExitOpacity = Number(
          Math.max(0.2, Math.min(0.92, 0.2 + (Math.min(100, displayedExitPct) / 100) * 0.72)).toFixed(2)
        );
        const photonAccentColor = selectedIsotope.category === 'xray' ? '#38bdf8' : '#fbbf24';
        const photonCoreColor = selectedIsotope.category === 'xray' ? '#e0f2fe' : '#fef3c7';
        const photonTravelDx = filmPlaneX - (sourceCenterX + 6);
        const photonLanePattern = [0, -0.52, 0.52, -0.24, 0.24, -0.68, 0.68, -0.1, 0.1];
        const sourceConeOpacityMultiplier =
          (is4dViewActive ? Math.max(0.28, activeDecayScale) : 1) * Math.max(0.35, Math.min(1.2, sfdDistanceFactor));

        return (
          <div
            data-testid="ge-beam-intensity-decay-overlay"
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 sm:p-6 space-y-4"
          >
            {/* Header & Quantitative Telemetry Strip */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                  <Activity className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>
                    {isAr
                      ? 'المحاكاة الحية لمسار الإشعاع وتوهين شدة الحزمة عبر سُمك المعدن'
                      : 'Live Exposure Path & Beam Intensity Decay Overlay'}
                  </span>
                  {isTimerRunning && (
                    <span className="px-2 py-0.5 rounded bg-red-500/15 border border-red-500/40 text-red-500 dark:text-red-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                      {isAr ? 'بث حي' : 'Beam Active'}
                    </span>
                  )}
                  <button
                    type="button"
                    data-testid="ge-beam-toggle-longitudinal-waves"
                    aria-pressed={showLongitudinalWaveSim}
                    onClick={() => setShowLongitudinalWaveSim((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                      showLongitudinalWaveSim
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-cyan-500/40 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/10'
                    }`}
                  >
                    <Waves className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'الموجات الطولية (UT)' : 'Longitudinal Waves'}</span>
                  </button>
                  <button
                    type="button"
                    data-testid="ge-4d-view-toggle"
                    aria-pressed={is4dViewActive}
                    onClick={handleToggle4dView}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-colors ${
                      is4dViewActive
                        ? 'bg-cyan-500/15 border-cyan-500 text-cyan-700 dark:text-cyan-300'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-500/60'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 shrink-0" />
                    <span>{isAr ? 'عرض 4D الزمني للاضمحلال' : '4D Decay View'}</span>
                    <span className="px-1 py-0.5 rounded bg-slate-900/10 dark:bg-white/10 text-[9px] uppercase">
                      {is4dViewActive ? (isAr ? 'مفعّل' : 'ON') : isAr ? 'إيقاف' : 'OFF'}
                    </span>
                  </button>
                  <label
                    data-testid="ge-beer-lambert-curve-toggle-label"
                    data-layer-active={showBeerLambertCurve ? 'true' : 'false'}
                    title={
                      isAr
                        ? 'إظهار أو إخفاء التمثيل البياني لمنحنى توهين الشدة الأسي (بير-لامبرت) I(x) = I₀·e^(-μx) مباشرة فوق مقطع المعدن'
                        : 'Toggle the graphical Beer-Lambert intensity attenuation curve I(x) = I₀·e^(-μx) directly over the material cross-section'
                    }
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all duration-200 cursor-pointer select-none ${
                      showBeerLambertCurve
                        ? 'bg-amber-500/15 border-amber-500/60 text-amber-700 dark:text-amber-300 shadow-sm hover:bg-amber-500/25'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      data-testid="ge-beer-lambert-curve-checkbox"
                      checked={showBeerLambertCurve}
                      onChange={(e) => {
                        setHasInteractedWithBeerLambertCurve(true);
                        setShowBeerLambertCurve(e.target.checked);
                      }}
                      className="w-3.5 h-3.5 rounded accent-amber-500 cursor-pointer"
                    />
                    <span>{isAr ? 'منحنى بير-لامبرت' : 'Beer-Lambert Curve'}</span>
                    <span className="px-1 py-0.5 rounded bg-slate-900/10 dark:bg-white/10 text-[9px] font-mono">
                      I₀e⁻ᵘˣ
                    </span>
                  </label>
                  <label
                    data-testid="ge-beer-lambert-colorblind-toggle-label"
                    data-colorblind-active={isColorBlindMode ? 'true' : 'false'}
                    title={
                      isAr
                        ? 'تفعيل وضع عمى الألوان باستخدام تعبئة بنمط خطوط مائلة وحدود عالية التباين لمنحنى بير-لامبرت'
                        : 'Enable Color-Blind Mode using diagonal hatch pattern fills and high-contrast strokes on the Beer-Lambert curve'
                    }
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all duration-200 cursor-pointer select-none ${
                      isColorBlindMode
                        ? 'bg-sky-500/20 border-sky-400 text-sky-900 dark:text-sky-100 shadow-sm hover:bg-sky-500/30'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      data-testid="ge-beer-lambert-colorblind-checkbox"
                      checked={isColorBlindMode}
                      onChange={(e) => {
                        const next = e.target.checked;
                        setIsColorBlindMode(next);
                        if (next && !showBeerLambertCurve) {
                          setHasInteractedWithBeerLambertCurve(true);
                          setShowBeerLambertCurve(true);
                        }
                      }}
                      className="w-3.5 h-3.5 rounded accent-sky-500 cursor-pointer"
                    />
                    <span>{isAr ? 'وضع عمى الألوان' : 'Color-Blind Mode'}</span>
                    <span className="px-1 py-0.5 rounded bg-slate-900/10 dark:bg-white/10 text-[9px] font-mono">
                      HC////
                    </span>
                  </label>
                  <button
                    type="button"
                    data-testid="ge-beam-toggle-lead-screen-overlay"
                    data-layer-active={showLeadScreenOverlay ? 'true' : 'false'}
                    aria-pressed={showLeadScreenOverlay}
                    onClick={() => setShowLeadScreenOverlay((prev) => !prev)}
                    title={
                      isAr
                        ? 'إظهار أو إخفاء طبقة شدة شاشات الرصاص (Pb) لتقليل التزاحم البصري في مسار الحزمة'
                        : 'Toggle Lead Screen (Pb) intensity overlay visibility to declutter the beam visualization'
                    }
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                      showLeadScreenOverlay
                        ? 'bg-emerald-500/15 border-emerald-500/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {showLeadScreenOverlay ? (
                      <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{isAr ? 'طبقة شدة Pb' : 'Lead Screen (Pb) Overlay'}</span>
                    <span className="px-1 py-0.5 rounded bg-slate-900/10 dark:bg-white/10 text-[9px] uppercase">
                      {showLeadScreenOverlay ? (isAr ? 'ظاهر' : 'ON') : isAr ? 'مخفي' : 'OFF'}
                    </span>
                  </button>
                  <div className="relative inline-flex items-center gap-1 group/pb-tip">
                    <motion.button
                      id="ge-beam-toggle-pb-photoelectron-paths"
                      type="button"
                      data-testid="ge-beam-toggle-pb-photoelectron-paths"
                      data-layer-active={showPbPhotoelectronPaths ? 'true' : 'false'}
                      data-pb-screens-active={hasLeadScreens ? 'true' : 'false'}
                      aria-pressed={showPbPhotoelectronPaths}
                      aria-describedby="ge-pb-photoelectron-physics-tooltip"
                      whileTap={{ scale: 0.94 }}
                      animate={{ scale: showPbPhotoelectronPaths ? 1 : 0.97 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      onClick={() => {
                        setHasInteractedWithPbPaths(true);
                        setShowPbPhotoelectronPaths((prev) => {
                          const next = !prev;
                          if (next && !showLeadScreenOverlay) {
                            setShowLeadScreenOverlay(true);
                          }
                          return next;
                        });
                      }}
                      title={
                        isAr
                          ? 'إظهار أو إخفاء مسارات الفوتوإلكترونات الثانوية (e⁻) المتجهة من شاشات الرصاص إلى مستوى الفيلم لتوضيح آلية التقوية'
                          : 'Toggle secondary photoelectron (e⁻) intensification vector paths from Pb screens to the film plane'
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all duration-200 cursor-pointer ${
                        showPbPhotoelectronPaths
                          ? 'bg-teal-500/15 border-teal-500/60 text-teal-700 dark:text-teal-300 shadow-sm hover:bg-teal-500/25'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      } ${!showLeadScreenOverlay ? 'opacity-55' : ''}`}
                    >
                      <Zap
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                          showPbPhotoelectronPaths ? 'scale-105 text-teal-500' : 'scale-95 opacity-70'
                        } ${isTimerRunning && showPbPhotoelectronPaths ? 'animate-pulse' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isAr ? 'مسارات e⁻ للرصاص' : 'Pb e⁻ Paths'}</span>
                      <motion.span
                        key={showPbPhotoelectronPaths ? 'on' : 'off'}
                        initial={{ opacity: 0, scale: 0.78 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="px-1 py-0.5 rounded bg-slate-900/10 dark:bg-white/10 text-[9px] uppercase"
                      >
                        {showPbPhotoelectronPaths ? (isAr ? 'ظاهر' : 'ON') : isAr ? 'مخفي' : 'OFF'}
                      </motion.span>
                    </motion.button>

                    <div
                      role="group"
                      data-testid="ge-pb-ghost-trail-length-toggle"
                      data-trail-length={pbGhostTrailLength}
                      data-ghost-trail-visible={showPbGhostTrails ? 'true' : 'false'}
                      aria-label={isAr ? 'إظهار وطول أثر الشبح للإلكترونات' : 'Photoelectron ghost trail visibility and persistence duration'}
                      className={`inline-flex flex-wrap items-center gap-0.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5 transition-opacity ${
                        showPbPhotoelectronPaths && hasLeadScreens ? 'opacity-100' : 'opacity-80'
                      }`}
                    >
                      <button
                        id="ge-pb-ghost-trail-visibility-toggle"
                        type="button"
                        data-testid="ge-pb-ghost-trail-visibility-toggle"
                        data-state={showPbGhostTrails ? 'active' : 'inactive'}
                        aria-pressed={showPbGhostTrails}
                        onClick={() => {
                          setHasInteractedWithGhostTrails(true);
                          setShowPbGhostTrails((prev) => {
                            const next = !prev;
                            if (next) {
                              if (!showLeadScreenOverlay) {
                                setShowLeadScreenOverlay(true);
                              }
                              if (!showPbPhotoelectronPaths) {
                                setShowPbPhotoelectronPaths(true);
                              }
                            }
                            return next;
                          });
                        }}
                        title={
                          isAr
                            ? 'إظهار أو إخفاء الأثر الضوئي المتبقي (Ghost Trail) خلف مسارات الفوتوإلكترونات'
                            : 'Toggle Ghost Trail visibility behind secondary Pb photoelectron vectors'
                        }
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                          showPbGhostTrails
                            ? 'bg-teal-500/15 border-teal-500/50 text-teal-700 dark:text-teal-200'
                            : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {showPbGhostTrails ? (
                          <Eye className="w-3 h-3 shrink-0" aria-hidden="true" />
                        ) : (
                          <EyeOff className="w-3 h-3 shrink-0" aria-hidden="true" />
                        )}
                        <span>{isAr ? 'أثر الشبح' : 'Ghost Trail'}</span>
                        <span className="px-1 rounded bg-slate-900/10 dark:bg-white/10 text-[9px] uppercase">
                          {showPbGhostTrails ? (isAr ? 'ظاهر' : 'ON') : isAr ? 'مخفي' : 'OFF'}
                        </span>
                      </button>
                      {(['short', 'medium', 'long'] as const).map((lenOpt) => {
                        const cfg = GE_PB_GHOST_TRAIL_CONFIGS[lenOpt];
                        const isSelected = pbGhostTrailLength === lenOpt;
                        return (
                          <button
                            key={lenOpt}
                            id={`ge-pb-ghost-trail-length-${lenOpt}`}
                            type="button"
                            data-testid={`ge-pb-ghost-trail-length-${lenOpt}`}
                            data-trail-length-option={lenOpt}
                            data-state={isSelected ? 'active' : 'inactive'}
                            aria-pressed={isSelected}
                            onClick={() => {
                              setPbGhostTrailLength(lenOpt);
                              if (!showPbGhostTrails) {
                                setHasInteractedWithGhostTrails(true);
                                setShowPbGhostTrails(true);
                              }
                              if (!showLeadScreenOverlay) {
                                setShowLeadScreenOverlay(true);
                              }
                              if (!showPbPhotoelectronPaths) {
                                setShowPbPhotoelectronPaths(true);
                              }
                            }}
                            title={
                              isAr
                                ? `مدة بقاء الأثر الضوئي: ${cfg.labelAr} (${cfg.residual.wakeDurationSec}s / ${cfg.residual.reachFactor}×)`
                                : `Ghost trail persistence duration: ${cfg.labelEn} (${cfg.residual.wakeDurationSec}s / ${cfg.residual.reachFactor}× reach)`
                            }
                            className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                              isSelected && showPbGhostTrails
                                ? 'bg-teal-500/20 text-teal-700 dark:text-teal-200 border border-teal-500/50 shadow-xs'
                                : isSelected
                                ? 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-400/50'
                                : 'text-slate-500 dark:text-slate-400 border border-transparent hover:text-slate-900 dark:hover:text-slate-200'
                            } ${!showPbGhostTrails ? 'opacity-65' : ''}`}
                          >
                            {isAr ? cfg.labelAr : cfg.labelEn}
                          </button>
                        );
                      })}
                      <span
                        data-testid="ge-pb-ghost-trail-reach-badge"
                        className="px-1 text-[9px] font-mono font-bold text-teal-600 dark:text-teal-300 tabular-nums"
                      >
                        {showPbGhostTrails
                          ? `${GE_PB_GHOST_TRAIL_CONFIGS[pbGhostTrailLength].residual.reachFactor}×`
                          : isAr
                          ? 'مخفي'
                          : 'OFF'}
                      </span>
                    </div>

                    <button
                      type="button"
                      data-testid="ge-pb-photoelectron-info-btn"
                      aria-label={
                        isAr
                          ? 'شرح فيزياء تقوية الإلكترونات الثانوية وتحسين تباين الفيلم'
                          : 'Explain secondary photoelectron intensification physics and film contrast gain'
                      }
                      aria-expanded={showPbPhysicsTooltip}
                      aria-controls="ge-pb-photoelectron-physics-tooltip"
                      onClick={() => setShowPbPhysicsTooltip((prev) => !prev)}
                      onBlur={() => setShowPbPhysicsTooltip(false)}
                      className={`inline-flex items-center justify-center p-1.5 rounded-lg border transition-colors cursor-help ${
                        showPbPhysicsTooltip
                          ? 'bg-teal-500/20 border-teal-500/60 text-teal-600 dark:text-teal-300'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-300 hover:border-teal-500/50'
                      }`}
                    >
                      <Info className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <div
                      id="ge-pb-photoelectron-physics-tooltip"
                      role="tooltip"
                      data-testid="ge-pb-photoelectron-physics-tooltip"
                      data-open={showPbPhysicsTooltip ? 'true' : 'false'}
                      className={`pointer-events-none absolute top-full mt-2 ${
                        isAr ? 'left-0' : 'right-0'
                      } z-40 w-80 sm:w-96 rounded-xl bg-slate-950 text-slate-100 border border-teal-500/40 p-3.5 text-[11px] leading-relaxed shadow-2xl transition-all duration-150 ${
                        showPbPhysicsTooltip
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible translate-y-1 group-hover/pb-tip:opacity-100 group-hover/pb-tip:visible group-hover/pb-tip:translate-y-0 group-focus-within/pb-tip:opacity-100 group-focus-within/pb-tip:visible group-focus-within/pb-tip:translate-y-0'
                      }`}
                    >
                      <div className="font-bold text-teal-300 mb-1.5 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                        <span>
                          {isAr
                            ? 'فيزياء تقوية الفوتوإلكترونات الثانوية (Pb e⁻) وتباين الفيلم'
                            : 'Secondary Photoelectron (Pb e⁻) Intensification & Contrast'}
                        </span>
                      </div>
                      <p className="text-slate-300 mb-2">
                        {isAr
                          ? 'تمتص رقائق الرصاص (Z = 82) فوتونات الجاما والإكس راي عبر التأثير الكهروضوئي، وتطلق إلكترونات ثانوية (e⁻) عالية الكفاءة داخل مستحلب الفيلم، مما يضاعف سرعة الفيلم (~2× إلى 3× عامل تقوية) ويقلص زمن التعريض.'
                          : 'High-Z Lead foils (Z = 82) absorb X/Gamma photons via the photoelectric effect and emit localized secondary electrons (e⁻) directly into the silver halide emulsion, amplifying photographic response (~2×–3× Intensification Factor) and cutting exposure time.'}
                      </p>
                      <p className="text-slate-300 mb-2.5">
                        {isAr
                          ? 'تعزيز التباين: تفلتر الرقاقة الأمامية الإشعاع المشتت منخفض الطاقة وتسمح للفوتونات الأولية فقط بالمساهمة في تكوين الصورة، بينما تحجب الرقاقة الخلفية التشتت الخلفي (Backscatter)، مما يرفع تباين الفيلم (ΔD) وحساسية سلك IQI.'
                          : 'Contrast Gain: The front Pb screen selectively filters low-energy forward scatter while primary photons drive dense localized e⁻ tracks; the rear Pb foil absorbs backscatter—sharpening film contrast (ΔD) and IQI wire sensitivity.'}
                      </p>
                      <div className="pt-2 border-t border-slate-800 space-y-1 font-mono text-[10px]">
                        <div className="flex items-center gap-2 text-amber-200">
                          <span className="inline-block w-5 h-1 rounded-full bg-gradient-to-r from-yellow-300 via-lime-400 to-teal-400 shrink-0" />
                          <span>
                            {isAr
                              ? 'تدرج الطاقة: أصفر دافئ (Pb) ← فيروزي بارد (تبدّد بالفيلم)'
                              : 'Energy dissipation: Warm Yellow (Pb) → Cool Teal (Film)'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-emerald-300">
                          <span className="inline-block w-3.5 h-0.5 bg-gradient-to-r from-yellow-300 to-teal-400 shrink-0" />
                          <span>
                            {isAr
                              ? 'Front Pb → Film: فوتوإلكترونات أمامية + فلترة التشتت'
                              : 'Front Pb → Film: Forward e⁻ emission + scatter filtration'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-teal-300">
                          <span className="inline-block w-3.5 h-0.5 bg-gradient-to-r from-yellow-300 to-teal-400 shrink-0" />
                          <span>
                            {isAr
                              ? 'Back Pb → Film: إلكترونات مرتدة + حجب التشتت الخلفي'
                              : 'Back Pb → Film: Backscattered e⁻ + backscatter shielding'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-cyan-300">
                          <span className="inline-block w-3.5 h-0.5 bg-gradient-to-r from-yellow-300 to-teal-400 shrink-0" />
                          <span>
                            {isAr
                              ? 'Interleaf Pb (Dual): تقوية ثنائية الاتجاه للفيلم المزدوج'
                              : 'Interleaf Pb (Dual): Bidirectional e⁻ boost for dual films'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-300">
                          <span className="inline-block w-3.5 h-0.5 bg-teal-400/50 blur-[1px] shrink-0" />
                          <span>
                            {isAr
                              ? 'أثر الشبح (Ghost Trail): قصير / متوسط / طويل لتبدّد الطاقة'
                              : 'Ghost Trail Wake: Short / Medium / Long residual persistence'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  I(x,t) = I₀(0)·0.5^(t/T½)·0.5^(x_eq/HVL) · {selectedIsotope.chemicalSymbol} (HVL{' '}
                  {formatLen(beamDecayProfile.effectiveHvlMm)}) · {selectedMaterial.nameEn.split('(')[0].trim()} (R=
                  {beamDecayProfile.rFactor.toFixed(2)}) ·{' '}
                  {beamDecayProfile.wallsPenetrated === 2 ? (isAr ? 'جدار مزدوج' : '2-Wall Path') : isAr ? 'جدار مفرد' : '1-Wall Path'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
                <div className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500">
                    {isAr ? 'معامل التوهين μ' : 'Linear μ (Steel)'}
                  </span>
                  <strong data-testid="ge-beam-decay-mu" className="text-sky-600 dark:text-sky-400 tabular-nums">
                    {beamDecayProfile.muSteelPerMm.toFixed(4)} mm⁻¹
                  </strong>
                </div>
                <div className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500">
                    {isAr ? 'طبقات النصف (HVL)' : 'Penetrated HVLs'}
                  </span>
                  <strong data-testid="ge-beam-decay-hvl-count" className="text-amber-600 dark:text-amber-400 tabular-nums">
                    {beamDecayProfile.totalHvlCount.toFixed(2)} HVL
                  </strong>
                </div>
                <div className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500">
                    {is4dViewActive ? (isAr ? 'الشدة الخارجة I(t)/I₀' : '4D Exit I(t)/I₀') : isAr ? 'الشدة الخارجة للفيلم' : 'Exit Intensity I/I₀'}
                  </span>
                  <strong data-testid="ge-beam-decay-exit-pct" className="text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {displayedExitPct.toFixed(2)}%
                  </strong>
                </div>
                <div
                  data-testid="ge-beam-photon-sync-hud"
                  data-photon-duration={photonDurationSec}
                  data-intensity-rhm={effectiveIntensityRhm.toFixed(2)}
                  className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500">
                    {isAr ? 'تدفق الفوتونات' : 'Photon Flux Sync'}
                  </span>
                  <strong className="text-amber-600 dark:text-amber-400 tabular-nums">
                    {effectiveIntensityRhm.toFixed(1)} R/h · {photonDurationSec.toFixed(2)}s
                  </strong>
                </div>
              </div>
            </div>

            {/* 4D Time-Based Decay Control Bar & Parameter Shift HUD */}
            {is4dViewActive && (
              <div className="space-y-3">
                <div
                  data-testid="ge-4d-controls-bar"
                  className="rounded-2xl border border-cyan-500/35 bg-white dark:bg-slate-900/95 p-3.5 sm:p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        data-testid="ge-4d-play-btn"
                        onClick={() => setIs4dPlaying((p) => !p)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-colors"
                      >
                        {is4dPlaying ? (
                          <Pause className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Play className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>
                          {is4dPlaying
                            ? isAr
                              ? 'إيقاف العرض 4D'
                              : 'Pause 4D Decay'
                            : isAr
                              ? 'تشغيل محاكاة 4D'
                              : 'Play 4D Decay'}
                        </span>
                      </button>

                      <div className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden text-[11px] font-mono">
                        {([0.5, 1, 2] as const).map((spd) => (
                          <button
                            key={spd}
                            type="button"
                            data-testid={`ge-4d-speed-${spd}`}
                            onClick={() => setPlaybackSpeed4d(spd)}
                            className={`px-2 py-1 font-bold transition-colors ${
                              playbackSpeed4d === spd
                                ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300'
                                : 'bg-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            {spd}x
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        data-testid="ge-4d-reset-btn"
                        onClick={() => {
                          setIs4dPlaying(false);
                          setDayOffset4d(0);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                        <span>{isAr ? 'يوم الصفر t₀' : 'Reset t₀'}</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                        {isAr ? 'اليوم:' : 'Timeline:'}{' '}
                        <strong className="text-cyan-600 dark:text-cyan-400">
                          t = +{shift4d.dayOffset}d
                        </strong>{' '}
                        ({shift4d.projectedDateStr})
                        {shift4d.isGammaIsotope && (
                          <span className="text-slate-500 dark:text-slate-400">
                            {' '}
                            · {shift4d.halfLivesElapsed.toFixed(2)} T½
                          </span>
                        )}
                      </span>
                      <button
                        type="button"
                        data-testid="ge-4d-apply-date-btn"
                        onClick={() => setMeasurementDate(shift4d.projectedDateStr)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300 text-[11px] font-mono font-bold hover:bg-amber-500/25 transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{isAr ? 'تطبيق تاريخ 4D على اللقطة' : 'Apply 4D Date to Shot'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Continuous 4D Timeline Scrubber & Half-Life Milestones */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="flex-1 flex items-center gap-2.5">
                      <span className="text-[10px] font-mono text-slate-500 shrink-0 tabular-nums">0d</span>
                      <input
                        type="range"
                        data-testid="ge-4d-day-scrubber"
                        aria-label={isAr ? 'شريط التمرير الزمني 4D بالأيام' : '4D Decay Day Scrubber'}
                        min={0}
                        max={shift4d.maxHorizonDays}
                        step={1}
                        value={shift4d.dayOffset}
                        onChange={(e) => {
                          setIs4dPlaying(false);
                          setDayOffset4d(Number(e.target.value));
                        }}
                        className="w-full accent-cyan-500 cursor-pointer"
                      />
                      <span className="text-[10px] font-mono text-slate-500 shrink-0 tabular-nums">
                        {shift4d.maxHorizonDays}d
                      </span>
                    </div>

                    {shift4d.isGammaIsotope ? (
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                        {[
                          { id: 't0', label: 't₀ (100%)', days: 0 },
                          { id: 'half', label: '½ T½ (71%)', days: Math.round(shift4d.halfLifeDays * 0.5) },
                          { id: '1hl', label: '1 T½ (50%)', days: Math.round(shift4d.halfLifeDays) },
                          { id: '2hl', label: '2 T½ (25%)', days: shift4d.maxHorizonDays }
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            data-testid={`ge-4d-milestone-${m.id}`}
                            onClick={() => {
                              setIs4dPlaying(false);
                              setDayOffset4d(m.days);
                            }}
                            className={`px-2 py-1 rounded-lg border transition-colors tabular-nums ${
                              Math.abs(shift4d.dayOffset - m.days) <= 1
                                ? 'bg-cyan-500/20 border-cyan-500 text-cyan-700 dark:text-cyan-300 font-bold'
                                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-cyan-500/40'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400">
                        {isAr ? 'أنبوب X-Ray بجهد ثابت (لا يضمحل زمنياً)' : 'Constant-Potential X-Ray Tube (0% calendar decay)'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Live 4D Parameter Shift HUD */}
                <div
                  data-testid="ge-4d-shift-hud"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs font-mono"
                >
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <Radio className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{isAr ? 'النشاط الإشعاعي A(t)' : 'Source Activity A(t)'}</span>
                    </span>
                    <div className="flex items-baseline justify-between gap-2 tabular-nums">
                      <strong data-testid="ge-4d-live-activity" className="text-sm text-amber-600 dark:text-amber-400">
                        {shift4d.isGammaIsotope ? `${shift4d.liveActivityCi.toFixed(2)} Ci` : `${tubeKv} kV`}
                      </strong>
                      <span className="text-[11px] text-slate-500">
                        {shift4d.decayPercentRemaining.toFixed(1)}% / {shift4d.initialActivityCi} Ci
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                      <span>{isAr ? 'انزياح زمن التعريض' : 'Compensated Exposure'}</span>
                    </span>
                    <div className="flex items-baseline justify-between gap-2 tabular-nums">
                      <strong data-testid="ge-4d-shifted-exposure" className="text-sm text-cyan-600 dark:text-cyan-400">
                        {shift4d.shiftedResult.formattedDuration}
                      </strong>
                      <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                        {shift4d.exposureTimeMultiplier.toFixed(2)}× t₀
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{isAr ? 'حد الحاجز 2 mR/hr' : '2 mR/hr Boundary'}</span>
                    </span>
                    <div className="flex items-baseline justify-between gap-2 tabular-nums">
                      <strong data-testid="ge-4d-shifted-perimeter" className="text-sm text-emerald-600 dark:text-emerald-400">
                        {shift4d.shiftedResult.controlledAreaPerimeter2mR_Meters.toFixed(1)} m
                      </strong>
                      <span className="text-[11px] text-slate-500">
                        -{Math.max(0, shift4d.perimeterShrinkPct).toFixed(1)}% vs t₀
                      </span>
                    </div>
                  </div>

                  <div
                    className={`rounded-2xl border p-3 space-y-1 ${
                      shift4d.isUncompensatedUnderexposed
                        ? 'border-red-500/45 bg-red-500/10'
                        : 'border-emerald-500/40 bg-emerald-500/10'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1">
                      {shift4d.isUncompensatedUnderexposed ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      )}
                      <span>{isAr ? 'كثافة الفيلم بدون تعويض' : 'Uncompensated OD'}</span>
                    </span>
                    <div className="flex items-baseline justify-between gap-2 tabular-nums">
                      <strong
                        data-testid="ge-4d-uncompensated-od"
                        className={`text-sm ${
                          shift4d.isUncompensatedUnderexposed
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {shift4d.uncompensatedDensityHd.toFixed(2)} H&D
                      </strong>
                      <span
                        className={`text-[10px] font-bold uppercase ${
                          shift4d.isUncompensatedUnderexposed
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {shift4d.isUncompensatedUnderexposed
                          ? isAr
                            ? 'ضعيف < 2.0'
                            : 'UNDER < 2.0'
                          : isAr
                            ? 'مقبول ≥ 2.0'
                            : 'PASS ≥ 2.0'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Interactive SVG Exposure Path + Overlaid Decay Curve */}
            <div className="relative overflow-x-auto rounded-2xl bg-slate-950 border border-slate-800 p-3 sm:p-4">
              {/* Live Scrubbing / Exit Probe HUD + Scroll-to-Zoom Controls */}
              <div
                data-testid="ge-beam-decay-probe-hud"
                className="flex flex-wrap items-center justify-between gap-2 mb-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] font-mono"
              >
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Crosshair className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="text-slate-400">
                    {beamDecayProbePoint
                      ? isAr
                        ? 'فحص العمق المباشر:'
                        : 'Cursor Depth Probe:'
                      : isAr
                        ? 'ملخص الخروج عند الفيلم (مرر المؤشر للفحص أو عجلة الماوس للتكبير):'
                        : 'Exit Plane Readout (hover path to scrub · scroll to zoom):'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 tabular-nums">
                  <span className="text-slate-300">
                    {isAr ? 'العمق:' : 'Depth:'}{' '}
                    <strong className="text-white">{formatLen(activePoint.physicalDepthMm)}</strong>
                  </span>
                  <span className="text-slate-300">
                    {isAr ? 'مكافئ الصلب:' : 'Eq. Steel:'}{' '}
                    <strong className="text-sky-400">{formatLen(activePoint.effectiveSteelDepthMm)}</strong>
                  </span>
                  <span className="text-slate-300">
                    HVL: <strong className="text-amber-400">{activePoint.hvlAtDepth.toFixed(2)}</strong>
                  </span>
                  <span className="text-slate-300">
                    {is4dViewActive ? 'I(x,t)/I₀:' : 'I(x)/I₀:'}{' '}
                    <strong className="text-emerald-400">{activePoint.intensityPct.toFixed(2)}%</strong>
                  </span>
                  {activePoint.inCavity && (
                    <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px]">
                      {isAr ? 'تجويف هوائي (لا توهين)' : 'Pipe Bore (0 attenuation)'}
                    </span>
                  )}
                  <div
                    role="group"
                    aria-label={isAr ? 'أدوات تكبير مقطع المعدن' : 'Material cross-section zoom controls'}
                    className="inline-flex items-center gap-1 pl-2 border-l border-slate-700/80"
                  >
                    <button
                      type="button"
                      data-testid="ge-cross-section-zoom-out-btn"
                      onClick={() => handleStepCrossSectionZoom('out')}
                      disabled={crossSectionViewport.zoom <= GE_CROSS_SECTION_MIN_ZOOM}
                      title={isAr ? 'تصغير المقطع' : 'Zoom out cross-section'}
                      aria-label={isAr ? 'تصغير المقطع' : 'Zoom out cross-section'}
                      className="inline-flex items-center justify-center p-1 rounded-md border border-slate-700 bg-slate-800/80 text-slate-300 hover:text-white hover:border-amber-400/60 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                    <span
                      data-testid="ge-cross-section-zoom-level"
                      className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 text-amber-300 text-[10px] font-bold tabular-nums"
                    >
                      {crossSectionViewport.zoom.toFixed(2)}×
                    </span>
                    <button
                      type="button"
                      data-testid="ge-cross-section-zoom-in-btn"
                      onClick={() => handleStepCrossSectionZoom('in')}
                      disabled={crossSectionViewport.zoom >= GE_CROSS_SECTION_MAX_ZOOM}
                      title={isAr ? 'تكبير المقطع' : 'Zoom in cross-section'}
                      aria-label={isAr ? 'تكبير المقطع' : 'Zoom in cross-section'}
                      className="inline-flex items-center justify-center p-1 rounded-md border border-slate-700 bg-slate-800/80 text-slate-300 hover:text-white hover:border-amber-400/60 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      data-testid="ge-cross-section-zoom-reset-btn"
                      onClick={() => handleStepCrossSectionZoom('reset')}
                      disabled={crossSectionViewport.zoom <= GE_CROSS_SECTION_MIN_ZOOM}
                      title={isAr ? 'إعادة ضبط التكبير 1×' : 'Reset cross-section zoom (1×)'}
                      aria-label={isAr ? 'إعادة ضبط التكبير' : 'Reset cross-section zoom'}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border border-slate-700 bg-slate-800/80 text-slate-300 hover:text-white hover:border-amber-400/60 disabled:opacity-40 disabled:cursor-not-allowed transition text-[10px] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>1×</span>
                    </button>
                  </div>
                </div>
              </div>

              <svg
                ref={beamSvgRef}
                data-testid="ge-beam-decay-svg"
                data-zoom={crossSectionViewport.zoom.toFixed(2)}
                data-pan-x={crossSectionViewport.panX.toFixed(2)}
                data-pan-y={crossSectionViewport.panY.toFixed(2)}
                viewBox={`${crossSectionViewport.panX.toFixed(2)} ${crossSectionViewport.panY.toFixed(2)} ${(GE_CROSS_SECTION_BASE_WIDTH / crossSectionViewport.zoom).toFixed(2)} ${(GE_CROSS_SECTION_BASE_HEIGHT / crossSectionViewport.zoom).toFixed(2)}`}
                onMouseDown={(e) => {
                  if (crossSectionViewport.zoom <= 1) return;
                  panDragRef.current = {
                    active: true,
                    startX: e.clientX,
                    startY: e.clientY,
                    startPanX: crossSectionViewport.panX,
                    startPanY: crossSectionViewport.panY,
                    moved: false
                  };
                }}
                onMouseMove={(e) => {
                  const drag = panDragRef.current;
                  if (!drag?.active || crossSectionViewport.zoom <= 1) return;
                  const dxPx = e.clientX - drag.startX;
                  const dyPx = e.clientY - drag.startY;
                  if (Math.hypot(dxPx, dyPx) > 3) {
                    drag.moved = true;
                  }
                  const svgRect = e.currentTarget.getBoundingClientRect();
                  const viewW = GE_CROSS_SECTION_BASE_WIDTH / crossSectionViewport.zoom;
                  const viewH = GE_CROSS_SECTION_BASE_HEIGHT / crossSectionViewport.zoom;
                  const scaleX = svgRect.width > 0 ? viewW / svgRect.width : viewW / GE_CROSS_SECTION_BASE_WIDTH;
                  const scaleY = svgRect.height > 0 ? viewH / svgRect.height : viewH / GE_CROSS_SECTION_BASE_HEIGHT;
                  const maxPanX = Math.max(0, GE_CROSS_SECTION_BASE_WIDTH - viewW);
                  const maxPanY = Math.max(0, GE_CROSS_SECTION_BASE_HEIGHT - viewH);
                  const nextPanX = Number(Math.max(0, Math.min(maxPanX, drag.startPanX - dxPx * scaleX)).toFixed(2));
                  const nextPanY = Number(Math.max(0, Math.min(maxPanY, drag.startPanY - dyPx * scaleY)).toFixed(2));
                  setCrossSectionViewport((prev) => ({ ...prev, panX: nextPanX, panY: nextPanY }));
                }}
                onMouseUp={() => {
                  panDragRef.current = null;
                }}
                onMouseLeave={() => {
                  panDragRef.current = null;
                }}
                onDoubleClick={() => {
                  if (crossSectionViewport.zoom > 1) {
                    handleStepCrossSectionZoom('reset');
                  }
                }}
                style={{ touchAction: crossSectionViewport.zoom > 1 ? 'none' : 'pan-y' }}
                className={`w-full h-auto min-w-[600px] select-none ${
                  crossSectionViewport.zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                }`}
                role="img"
                aria-label={isAr ? 'مخطط مسار الإشعاع وتوهين شدة الحزمة' : 'Radiographic exposure path and beam intensity decay graph'}
              >
                <defs>
                  {/* Exponential beam brightness attenuation gradient mapped cleanly to curve points */}
                  <linearGradient id="geBeamPathAttenuationGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    {activeCurvePoints
                      .filter((_, i, arr) => i === 0 || i === arr.length - 1 || i % 6 === 0)
                      .map((pt, idx) => (
                        <stop
                          key={`${pt.normX}-${idx}`}
                          offset={`${(pt.normX * 100).toFixed(1)}%`}
                          stopColor={is4dViewActive ? '#22d3ee' : photonAccentColor}
                          stopOpacity={Math.max(0.04, Math.min(0.52, (pt.intensityPct / 100) * 0.52)).toFixed(3)}
                        />
                      ))}
                  </linearGradient>

                  {/* 4D Temporal Decay Wavefront sweeping gradient */}
                  <linearGradient id="ge4dWavefrontGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                    <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.82" />
                  </linearGradient>

                  {/* SFD air-gap beam cone gradient */}
                  <linearGradient id="geSfdConeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop
                      offset="0%"
                      stopColor={photonAccentColor}
                      stopOpacity={((isTimerRunning ? 0.68 : 0.45) * sourceConeOpacityMultiplier).toFixed(2)}
                    />
                    <stop
                      offset="100%"
                      stopColor={photonAccentColor}
                      stopOpacity={((isTimerRunning ? 0.38 : 0.24) * sourceConeOpacityMultiplier).toFixed(2)}
                    />
                  </linearGradient>

                  {/* Under-curve exponential area fill */}
                  <linearGradient id="geDecayAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={is4dViewActive ? '#22d3ee' : photonAccentColor} stopOpacity="0.34" />
                    <stop offset="65%" stopColor="#0ea5e9" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#020617" stopOpacity="0.02" />
                  </linearGradient>

                  {/* Color-Blind Accessible Diagonal Pattern Fills for Beer-Lambert Curve Area */}
                  <pattern
                    id="geBeerLambertColorBlindHatch"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect width="8" height="8" fill="#56b4e9" fillOpacity="0.18" />
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#f8fafc" strokeWidth="2" strokeOpacity="0.72" />
                    <line x1="4" y1="0" x2="4" y2="8" stroke="#56b4e9" strokeWidth="1.2" strokeOpacity="0.65" />
                  </pattern>
                  <pattern
                    id="geBeerLambertColorBlind4dHatch"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-45)"
                  >
                    <rect width="8" height="8" fill="#f0e442" fillOpacity="0.18" />
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#f0e442" strokeWidth="2" strokeOpacity="0.78" />
                    <line x1="4" y1="0" x2="4" y2="8" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.55" />
                  </pattern>

                  {/* Lead-Screen (Pb) Secondary Photoelectron Intensification Gradient */}
                  <linearGradient id="gePbIntensificationGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#34d399" stopOpacity="0.04" />
                    <stop offset="50%" stopColor="#10b981" stopOpacity={hasLeadScreens ? '0.42' : '0.12'} />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.04" />
                  </linearGradient>

                  {/* Directional Pb → Film Photoelectron Energy Dissipation Gradients (Warm Yellow at Pb → Cool Teal at Film) */}
                  {(() => {
                    const gFilm1X = filmPlaneX + (hasLeadScreens ? 8 : 0);
                    const gFilm1TargetX = gFilm1X + 4.5;
                    const gFilm2X = filmPlaneX + (hasLeadScreens ? (hasInterleafScreen ? 24 : 19) : hasInterleafScreen ? 16 : 11);
                    const gRearFilmTargetX = calcResult.isMultiFilm ? gFilm2X + 4 : gFilm1TargetX;
                    const gBackPbInnerX = filmPlaneX + (calcResult.isMultiFilm ? (hasInterleafScreen ? 34 : 29) : 19);
                    const gInterleafX = filmPlaneX + (hasLeadScreens ? 19 : 11);
                    const energyActiveClass = isTimerRunning ? ' rt-pb-energy-active' : '';
                    const stopNodes = (
                      <>
                        <stop offset="0%" stopColor="#fde047" className={`rt-pb-energy-stop-origin${energyActiveClass}`} />
                        <stop offset="48%" stopColor="#a3e635" className={`rt-pb-energy-stop-mid${energyActiveClass}`} />
                        <stop offset="100%" stopColor="#14b8a6" className={`rt-pb-energy-stop-tip${energyActiveClass}`} />
                      </>
                    );
                    return (
                      <>
                        <linearGradient
                          id="gePbElectronDissipationFront"
                          gradientUnits="userSpaceOnUse"
                          x1={filmPlaneX + 6}
                          y1="0"
                          x2={gFilm1TargetX}
                          y2="0"
                        >
                          {stopNodes}
                        </linearGradient>
                        <linearGradient
                          id="gePbElectronDissipationBack"
                          gradientUnits="userSpaceOnUse"
                          x1={gBackPbInnerX}
                          y1="0"
                          x2={gRearFilmTargetX}
                          y2="0"
                        >
                          {stopNodes}
                        </linearGradient>
                        <linearGradient
                          id="gePbElectronDissipationInterleafLeft"
                          gradientUnits="userSpaceOnUse"
                          x1={gInterleafX}
                          y1="0"
                          x2={gFilm1X + 5.5}
                          y2="0"
                        >
                          {stopNodes}
                        </linearGradient>
                        <linearGradient
                          id="gePbElectronDissipationInterleafRight"
                          gradientUnits="userSpaceOnUse"
                          x1={gInterleafX + 3.5}
                          y1="0"
                          x2={gFilm2X + 3.5}
                          y2="0"
                        >
                          {stopNodes}
                        </linearGradient>
                      </>
                    );
                  })()}

                  {/* Arrowhead marker for secondary photoelectron (e⁻) intensification vectors */}
                  <marker
                    id="gePbElectronArrow"
                    viewBox="0 0 8 8"
                    refX="6"
                    refY="4"
                    markerWidth="4.2"
                    markerHeight="4.2"
                    orient="auto"
                  >
                    <path
                      d="M 0 1 L 7 4 L 0 7 z"
                      fill="#14b8a6"
                      className={`rt-pb-energy-arrow-tip${isTimerRunning ? ' rt-pb-energy-active' : ''}`}
                    />
                  </marker>
                </defs>

                {/* Zone Headers */}
                <text x="95" y="18" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                  {sourceType.startsWith('xray') ? 'X-RAY TUBE & SFD' : 'ISOTOPE SOURCE & SFD'}
                </text>
                <text x={pathLeft + pathWidth / 2} y="18" fill="#e2e8f0" fontSize="10.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  {is4dViewActive
                    ? isAr
                      ? `مسار 4D الزمني (t=+${shift4d.dayOffset}d · ${(activeDecayScale * 100).toFixed(0)}%)`
                      : `4D TEMPORAL BEAM DECAY (t=+${shift4d.dayOffset}d · ${(activeDecayScale * 100).toFixed(0)}% A₀)`
                    : showBeerLambertCurve
                      ? isAr
                        ? 'مقطع المعدن + منحنى بير-لامبرت لتوهين الشدة'
                        : 'MATERIAL CROSS-SECTION + BEER-LAMBERT ATTENUATION CURVE'
                      : isAr
                        ? 'مقطع المعدن + مسار الحزمة الإشعاعية'
                        : 'MATERIAL CROSS-SECTION + BEAM TRANSIT'}
                </text>
                <text x="688" y="18" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                  {hasLeadScreens ? 'Pb + FILM' : 'FILM CASSETTE'}
                </text>

                {/* LEFT ZONE: Source Focal Spot, Tungsten Collimator, & SFD Beam Fan */}
                <polygon
                  points={
                    hasCollimator
                      ? `${sourceCenterX},${sourceCenterY} ${pathLeft},${plotTop + 6} ${pathLeft},${plotBottom - 6}`
                      : `${sourceCenterX},${sourceCenterY} ${pathLeft},${plotTop - 10} ${pathLeft},${plotBottom + 10}`
                  }
                  fill="url(#geSfdConeGrad)"
                  className={curveTransitionClass}
                />

                {/* Animated Radiation Photon Stream Lines inside SFD cone */}
                <g data-testid="ge-beam-photon-stream">
                  {[-0.65, 0, 0.65].map((rayOffset, idx) => {
                    const targetY = sourceCenterY + rayOffset * (hasCollimator ? 64 : 84);
                    return (
                      <line
                        key={idx}
                        x1={sourceCenterX + 10}
                        y1={sourceCenterY}
                        x2={pathLeft}
                        y2={targetY}
                        stroke={photonAccentColor}
                        strokeWidth={idx === 1 ? '1.8' : '1.1'}
                        strokeDasharray="6 6"
                        opacity={(isTimerRunning ? 0.95 : 0.65) * Math.max(0.35, activeDecayScale)}
                        className={`rt-photon-beam-flow ${curveTransitionClass}`}
                        style={
                          {
                            '--rt-photon-stream-duration': `${streamCycleSec}s`,
                            '--rt-photon-delay': `${idx === 1 ? 0 : -(streamCycleSec * 0.45).toFixed(2)}s`
                          } as React.CSSProperties
                        }
                      />
                    );
                  })}
                </g>

                {/* Tungsten Collimator Jaws (when enabled) */}
                {hasCollimator && (
                  <g data-testid="ge-beam-collimator-jaws">
                    <rect x={collimatorX} y={plotTop - 4} width="14" height="58" rx="2" fill="#334155" stroke="#64748b" strokeWidth="1" className={curveTransitionClass} />
                    <rect x={collimatorX} y={plotBottom - 54} width="14" height="58" rx="2" fill="#334155" stroke="#64748b" strokeWidth="1" className={curveTransitionClass} />
                    <text x={collimatorX + 7} y={plotTop - 9} fill="#cbd5e1" fontSize="8.5" fontFamily="monospace" textAnchor="middle" className={curveTransitionClass}>
                      W-Coll
                    </text>
                  </g>
                )}

                {/* Focal Spot Emitter Housing */}
                <circle
                  cx={sourceCenterX}
                  cy={sourceCenterY}
                  r={isTimerRunning ? '18' : '14'}
                  fill={photonAccentColor}
                  opacity={(isTimerRunning ? 0.28 : 0.16) * Math.max(0.35, activeDecayScale)}
                  className={isTimerRunning ? `ut-beam-cone-pulse ${curveTransitionClass}` : curveTransitionClass}
                />
                <circle cx={sourceCenterX} cy={sourceCenterY} r="10" fill="#0f172a" stroke={photonAccentColor} strokeWidth="2" className={curveTransitionClass} />
                <circle cx={sourceCenterX} cy={sourceCenterY} r="3.5" fill={photonAccentColor} className={curveTransitionClass} />
                <text x={sourceCenterX} y={sourceCenterY + 26} fill={photonAccentColor} fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle" className={curveTransitionClass}>
                  {selectedIsotope.chemicalSymbol}
                </text>
                <text x={sourceCenterX} y={sourceCenterY + 38} fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle" className={curveTransitionClass}>
                  {sourceType.startsWith('xray')
                    ? `${tubeKv}kV · ${tubeMa}mA`
                    : `${(is4dViewActive ? shift4d.liveActivityCi : calcResult.currentLiveActivityCi)}Ci`}
                </text>

                {/* SFD Dimension Span */}
                <line x1={sourceCenterX} y1="252" x2={filmPlaneX} y2="252" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" className={curveTransitionClass} />
                <line x1={sourceCenterX} y1="246" x2={sourceCenterX} y2="258" stroke="#64748b" strokeWidth="1.5" className={curveTransitionClass} />
                <line x1={filmPlaneX} y1="246" x2={filmPlaneX} y2="258" stroke="#64748b" strokeWidth="1.5" />
                <rect x="275" y="243" width="184" height="16" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                <text x="367" y="254" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
                  SFD: {unitSystem === 'imperial' ? `${sfdInches}"` : `${sfdCm} cm`} · t_eq: {formatLen(beamDecayProfile.effectiveSteelThicknessMm)}
                </text>

                {/* CENTER ZONE: Material Cross-Section Segments + Pipe Bore + Weld Cap */}
                {beamDecayProfile.wallSegments.map((seg) => {
                  const segX = normToX(seg.startNorm);
                  const segW = (seg.endNorm - seg.startNorm) * pathWidth;
                  const isCavity = seg.id === 'cavity';
                  const isWeld = seg.id === 'weld_cap';
                  return (
                    <g key={seg.id} data-testid={`ge-beam-segment-${seg.id}`}>
                      <rect
                        x={segX}
                        y={plotTop}
                        width={segW}
                        height={plotHeight}
                        fill={isCavity ? 'rgba(15, 23, 42, 0.72)' : isWeld ? 'rgba(245, 158, 11, 0.16)' : matBaseFill}
                        stroke={isCavity ? '#334155' : isWeld ? '#d97706' : '#475569'}
                        strokeWidth="1"
                        strokeDasharray={isCavity ? '4 3' : undefined}
                        className={curveTransitionClass}
                      />
                      {/* Weld-Reinforcement Profile Visualizer Overlay */}
                      {isWeld && showWeldProfileOverlay && (
                        <g
                          data-testid="ge-weld-reinforcement-profile-overlay"
                          data-weld-mm={weldReinforcementMm.toFixed(1)}
                          pointerEvents="none"
                        >
                          <path
                            d={`M ${segX} ${plotTop + 14} Q ${segX + segW + Math.min(18, Math.max(6, weldReinforcementMm * 2.4))} ${sourceCenterY} ${segX} ${plotBottom - 14}`}
                            fill="rgba(245, 158, 11, 0.24)"
                            stroke="#fbbf24"
                            strokeWidth="1.6"
                            opacity="0.88"
                          />
                          <line
                            x1={segX}
                            y1={plotTop + 14}
                            x2={segX}
                            y2={plotBottom - 14}
                            stroke="#f59e0b"
                            strokeWidth="1"
                            strokeDasharray="3 2"
                            opacity="0.7"
                          />
                          <rect
                            x={Math.max(pathLeft + 2, segX - 24)}
                            y={plotTop + 18}
                            width="46"
                            height="14"
                            rx="3"
                            fill="#0f172a"
                            fillOpacity="0.88"
                            stroke="#f59e0b"
                            strokeWidth="0.8"
                          />
                          <text
                            x={Math.max(pathLeft + 25, segX - 1)}
                            y={plotTop + 28}
                            fill="#fbbf24"
                            fontSize="7.5"
                            fontWeight="bold"
                            fontFamily="monospace"
                            textAnchor="middle"
                          >
                            +{formatLen(weldReinforcementMm)}
                          </text>
                        </g>
                      )}
                      {segW >= 36 && (
                        <text
                          x={segX + segW / 2}
                          y={plotTop - 7}
                          fill={isCavity ? '#38bdf8' : isWeld ? '#fbbf24' : '#cbd5e1'}
                          fontSize="8.5"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {isAr ? seg.labelAr : seg.labelEn}
                        </text>
                      )}
                      {segW >= 42 && (
                        <text
                          x={segX + segW / 2}
                          y={plotBottom + 13}
                          fill="#94a3b8"
                          fontSize="8"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {isCavity ? 'Air Gap' : formatLen(seg.physicalThicknessMm)}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Overlaid Beam Attenuation Gradient Beam inside Material */}
                <rect
                  data-testid="ge-beam-attenuation-cone"
                  x={pathLeft}
                  y={plotTop + 10}
                  width={pathWidth}
                  height={plotHeight - 20}
                  fill="url(#geBeamPathAttenuationGrad)"
                  pointerEvents="none"
                />

                {/* 4D CSS-Animated Temporal Decay Wavefront Pulse Traveling Exposure Path */}
                {is4dViewActive && (
                  <g data-testid="ge-4d-decayed-beam-overlay" pointerEvents="none">
                    <g
                      data-testid="ge-4d-decay-wavefront"
                      className="rt-4d-decay-wavefront"
                      style={
                        {
                          '--rt-4d-wavefront-span': `${pathWidth}px`,
                          '--rt-4d-wave-duration': `${shift4d.wavefrontDurationSec}s`
                        } as React.CSSProperties
                      }
                    >
                      <rect
                        x={pathLeft - 26}
                        y={plotTop + 8}
                        width="26"
                        height={plotHeight - 16}
                        fill="url(#ge4dWavefrontGrad)"
                      />
                      <line
                        x1={pathLeft}
                        y1={plotTop + 6}
                        x2={pathLeft}
                        y2={plotBottom - 6}
                        stroke="#67e8f9"
                        strokeWidth="2"
                      />
                    </g>
                  </g>
                )}

                {/* Animated Traveling Photon Stream Across Material */}
                <line
                  data-testid="ge-beam-specimen-photon-stream"
                  x1={pathLeft}
                  y1={sourceCenterY}
                  x2={filmPlaneX}
                  y2={sourceCenterY}
                  stroke={photonAccentColor}
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                  opacity={Math.max(0.24, Math.min(0.85, displayedExitPct / 100 + 0.22))}
                  className="rt-photon-beam-flow"
                  style={
                    {
                      '--rt-photon-stream-duration': `${streamCycleSec}s`,
                      '--rt-photon-delay': '0s'
                    } as React.CSSProperties
                  }
                  pointerEvents="none"
                />

                {/* Animated Discrete Radiation Photons Traveling Source -> Material -> Detector */}
                <g data-testid="ge-beam-photon-particles" aria-hidden="true" pointerEvents="none">
                  {Array.from({ length: photonParticleCount }).map((_, idx) => {
                    const laneFactor = photonLanePattern[idx % photonLanePattern.length];
                    const targetSpreadY = hasCollimator ? 52 : 70;
                    const dy = Number((laneFactor * targetSpreadY).toFixed(1));
                    const delaySec = Number((-(idx / photonParticleCount) * photonDurationSec).toFixed(2));
                    return (
                      <g
                        key={idx}
                        data-testid={`ge-beam-photon-particle-${idx}`}
                        className="rt-photon-particle"
                        style={
                          {
                            '--rt-dx': `${photonTravelDx}px`,
                            '--rt-dy': `${dy}px`,
                            '--rt-photon-duration': `${photonDurationSec}s`,
                            '--rt-photon-delay': `${delaySec}s`,
                            '--rt-photon-exit-opacity': `${photonExitOpacity}`
                          } as React.CSSProperties
                        }
                      >
                        <circle
                          cx={sourceCenterX + 6}
                          cy={sourceCenterY}
                          r="5.5"
                          fill={photonAccentColor}
                          fillOpacity={(0.28 * Math.max(0.35, activeDecayScale)).toFixed(2)}
                        />
                        <circle
                          cx={sourceCenterX + 6}
                          cy={sourceCenterY}
                          r="2.2"
                          fill={photonCoreColor}
                          fillOpacity={(0.35 + 0.65 * activeDecayScale).toFixed(2)}
                        />
                      </g>
                    );
                  })}
                </g>

                {/* Beer-Lambert Intensity Attenuation Curve Graphical Overlay across Material Cross-Section */}
                <AnimatePresence initial={hasInteractedWithBeerLambertCurve} mode="sync">
                  {showBeerLambertCurve && (
                    <motion.g
                      key="ge-beer-lambert-curve-overlay"
                      data-testid="ge-beer-lambert-curve-overlay"
                      data-animated-transition="morph-in-place"
                      data-morph-active={hasInteractedWithBeerLambertCurve ? 'true' : 'false'}
                      data-colorblind-mode={isColorBlindMode ? 'true' : 'false'}
                      pointerEvents="none"
                      style={{ transformOrigin: `${pathLeft}px ${sourceCenterY}px` }}
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: 1,
                        transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                      }}
                      exit={{
                        opacity: 0,
                        transition: { duration: 0.22, ease: 'easeIn' }
                      }}
                    >
                      {/* Intensity Horizontal Reference Grid (100%, 50%, 25%, 10%, 0%) */}
                      {[
                        { pct: 100, label: '100%' },
                        { pct: 50, label: '50% (1 HVL)' },
                        { pct: 25, label: '25%' },
                        { pct: 10, label: '10% (TVL)' },
                        { pct: 0, label: '0%' }
                      ].map((tick) => {
                        const yPos = intensityToY(tick.pct);
                        const tickStroke = isColorBlindMode
                          ? tick.pct === 50
                            ? '#f8fafc'
                            : '#64748b'
                          : tick.pct === 50
                            ? '#38bdf8'
                            : '#334155';
                        const tickTextFill = isColorBlindMode
                          ? tick.pct === 50
                            ? '#ffffff'
                            : '#cbd5e1'
                          : tick.pct === 50
                            ? '#38bdf8'
                            : '#94a3b8';
                        return (
                          <g key={tick.pct}>
                            <line
                              x1={pathLeft}
                              y1={yPos}
                              x2={pathLeft + pathWidth}
                              y2={yPos}
                              stroke={tickStroke}
                              strokeWidth={tick.pct === 50 ? (isColorBlindMode ? '1.3' : '1') : '0.8'}
                              strokeDasharray={tick.pct === 0 || tick.pct === 100 ? undefined : isColorBlindMode && tick.pct === 50 ? '6 3' : '3 3'}
                              opacity={tick.pct === 50 ? (isColorBlindMode ? 0.8 : 0.55) : isColorBlindMode ? 0.6 : 0.45}
                              className={curveTransitionClass}
                            />
                            <text
                              x={pathLeft - 5}
                              y={yPos + 3}
                              fill={tickTextFill}
                              fontSize="8.5"
                              fontWeight={isColorBlindMode && tick.pct === 50 ? 'bold' : undefined}
                              fontFamily="monospace"
                              textAnchor="end"
                              className={curveTransitionClass}
                            >
                              {tick.label}
                            </text>
                          </g>
                        );
                      })}

                      {/* HVL Milestone Vertical Markers */}
                      {beamDecayProfile.hvlMarkers.map((marker, idx) => {
                        const mx = normToX(marker.normX);
                        const my = intensityToY(marker.intensityPct * activeDecayScale * sfdDistanceFactor);
                        const markerStroke = isColorBlindMode ? '#f8fafc' : '#38bdf8';
                        return (
                          <motion.g
                            key={marker.hvlIndex}
                            data-testid={`ge-beam-hvl-marker-${marker.hvlIndex}`}
                            style={{ transformOrigin: `${mx}px ${my}px` }}
                            initial={{ opacity: 0, scale: 0.72 }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                              transition: {
                                duration: 0.28,
                                delay: 0.1 + idx * 0.04,
                                ease: [0.16, 1, 0.3, 1]
                              }
                            }}
                            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.16 } }}
                          >
                            <line
                              x1={mx}
                              y1={plotTop}
                              x2={mx}
                              y2={plotBottom}
                              stroke={markerStroke}
                              strokeWidth={isColorBlindMode ? '1.35' : '1'}
                              strokeDasharray={isColorBlindMode ? '6 2 2 2' : '3 3'}
                              opacity={isColorBlindMode ? '0.85' : '0.6'}
                              className={curveTransitionClass}
                            />
                            <circle
                              cx={mx}
                              cy={my}
                              r={isColorBlindMode ? '4' : '3'}
                              fill={isColorBlindMode ? '#020617' : '#38bdf8'}
                              stroke={isColorBlindMode ? '#ffffff' : '#020617'}
                              strokeWidth={isColorBlindMode ? '1.8' : '1.2'}
                              className={curveTransitionClass}
                            />
                            <text
                              x={mx}
                              y={plotBottom - 5}
                              fill={markerStroke}
                              fontSize="8"
                              fontWeight="bold"
                              fontFamily="monospace"
                              textAnchor="middle"
                              className={curveTransitionClass}
                            >
                              {marker.hvlIndex}HVL
                            </text>
                          </motion.g>
                        );
                      })}

                      {/* Day-0 Baseline Ghost Curve (rendered when 4D Decay View is active) */}
                      {is4dViewActive && (
                        <g data-testid="ge-4d-baseline-group" pointerEvents="none">
                          <path
                            data-testid="ge-4d-baseline-curve"
                            d={baselineCurveD}
                            fill="none"
                            stroke={isColorBlindMode ? '#e2e8f0' : '#94a3b8'}
                            strokeWidth={isColorBlindMode ? '2' : '1.6'}
                            strokeDasharray={isColorBlindMode ? '2 4' : '5 4'}
                            opacity={isColorBlindMode ? '0.88' : '0.72'}
                            className={curveTransitionClass}
                          />
                          <circle cx={normToX(0)} cy={intensityToY(100 * sfdDistanceFactor)} r="3.2" fill={isColorBlindMode ? '#e2e8f0' : '#94a3b8'} opacity="0.8" className={curveTransitionClass} />
                          <rect
                            x={pathLeft + 8}
                            y={plotTop + 6}
                            width="192"
                            height="20"
                            rx="4"
                            fill="#020617"
                            fillOpacity="0.82"
                            stroke={isColorBlindMode ? '#f0e442' : '#22d3ee'}
                            strokeWidth="0.9"
                          />
                          <text
                            x={pathLeft + 14}
                            y={plotTop + 19}
                            fill={isColorBlindMode ? '#f0e442' : '#67e8f9'}
                            fontSize="8.5"
                            fontWeight="bold"
                            fontFamily="monospace"
                          >
                            t₀ 100% → t+{shift4d.dayOffset}d {(activeDecayScale * 100).toFixed(0)}% · Exp ×{shift4d.exposureTimeMultiplier.toFixed(2)}
                          </text>
                        </g>
                      )}

                      {/* Beer-Lambert Formula & Attenuation Legend Badge over Material Cross-Section */}
                      <motion.g
                        data-testid="ge-beer-lambert-curve-equation"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.26, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
                        }}
                        exit={{ opacity: 0, y: -3, transition: { duration: 0.14 } }}
                      >
                        <rect
                          x={pathLeft + pathWidth - (isColorBlindMode ? 204 : 178)}
                          y={plotTop + 6}
                          width={isColorBlindMode ? '198' : '172'}
                          height="18"
                          rx="4"
                          fill="#020617"
                          fillOpacity="0.9"
                          stroke={isColorBlindMode ? '#ffffff' : is4dViewActive ? '#22d3ee' : photonAccentColor}
                          strokeOpacity={isColorBlindMode ? '0.9' : '0.65'}
                          strokeWidth={isColorBlindMode ? '1.1' : '0.9'}
                        />
                        <text
                          x={pathLeft + pathWidth - (isColorBlindMode ? 105 : 92)}
                          y={plotTop + 18}
                          fill={isColorBlindMode ? '#ffffff' : is4dViewActive ? '#67e8f9' : photonCoreColor}
                          fontSize="8.2"
                          fontWeight="bold"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {isColorBlindMode ? 'HC · ' : ''}I(x)=I₀·e^(-μx) · μ={beamDecayProfile.muSteelPerMm.toFixed(3)}mm⁻¹
                        </text>
                      </motion.g>

                      {/* Overlaid Exponential Beam Intensity Decay Curve + Synchronized Photon Flux Flow (380ms Enter Morph / 300ms Parameter Interpolation) */}
                      <AnimatedBeamDecayCurveGroup
                        targetPoints={targetCurveCoords}
                        plotBottom={plotBottom}
                        entryDotPos={{
                          cx: normToX(0),
                          cy: intensityToY(100 * activeDecayScale * sfdDistanceFactor)
                        }}
                        exitDotPos={{
                          cx: normToX(1),
                          cy: intensityToY(displayedExitPct)
                        }}
                        is4dViewActive={is4dViewActive}
                        is4dPlaying={is4dPlaying}
                        photonAccentColor={photonAccentColor}
                        photonCoreColor={photonCoreColor}
                        photonDurationSec={photonDurationSec}
                        morphOnEnter={hasInteractedWithBeerLambertCurve}
                        isColorBlindMode={isColorBlindMode}
                        attenuationIntensityPct={displayedExitPct}
                        exposureUpdateKey={`${calcResult.calculatedTotalSeconds}|${beamDecayProfile.attenuationFactor}|${displayedExitPct.toFixed(2)}`}
                      />
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Interactive Crosshair Probe when Hovering/Scrubbing */}
                {probeSvgX !== null && probeSvgY !== null && beamDecayProbePoint && (
                  <g pointerEvents="none">
                    <line
                      data-testid="ge-beam-decay-hover-line"
                      x1={probeSvgX}
                      y1={plotTop}
                      x2={probeSvgX}
                      y2={plotBottom}
                      stroke="#e2e8f0"
                      strokeWidth="1.2"
                      strokeDasharray="4 2"
                    />
                    <circle cx={probeSvgX} cy={probeSvgY} r="5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.8" />
                    <rect
                      x={Math.min(pathLeft + pathWidth - 110, Math.max(pathLeft + 4, probeSvgX + 8))}
                      y={Math.max(plotTop + 4, probeSvgY - 26)}
                      width="106"
                      height="22"
                      rx="4"
                      fill="#0f172a"
                      stroke="#fbbf24"
                      strokeWidth="1"
                    />
                    <text
                      x={Math.min(pathLeft + pathWidth - 110, Math.max(pathLeft + 4, probeSvgX + 8)) + 53}
                      y={Math.max(plotTop + 4, probeSvgY - 26) + 14}
                      fill="#fbbf24"
                      fontSize="9"
                      fontWeight="bold"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {activePoint.intensityPct.toFixed(1)}% · {activePoint.hvlAtDepth.toFixed(2)} HVL
                    </text>
                  </g>
                )}

                {/* Transparent Scrubbing Interaction Layer */}
                <rect
                  data-testid="ge-beam-decay-interaction-layer"
                  x={pathLeft}
                  y={plotTop}
                  width={pathWidth}
                  height={plotHeight}
                  fill="transparent"
                  className="cursor-crosshair"
                  onMouseMove={handlePointerInspect}
                  onClick={handlePointerInspect}
                  onMouseLeave={() => setBeamHoverNormX(null)}
                />

                {/* RIGHT ZONE: Lead Screens & Film Cassette Stack + Exit Telemetry */}
                <g>
                  {hasLeadScreens && (
                    <rect x={filmPlaneX} y={plotTop + 8} width="6" height={plotHeight - 16} rx="1" fill="#64748b" stroke="#94a3b8" strokeWidth="0.8" />
                  )}
                  <rect
                    x={filmPlaneX + (hasLeadScreens ? 8 : 0)}
                    y={plotTop + 8}
                    width="9"
                    height={plotHeight - 16}
                    rx="1.5"
                    fill="#10b981"
                    fillOpacity="0.32"
                    stroke="#10b981"
                    strokeWidth="1.2"
                  />
                  {calcResult.isMultiFilm && (
                    <>
                      {hasInterleafScreen && (
                        <rect
                          x={filmPlaneX + (hasLeadScreens ? 19 : 11)}
                          y={plotTop + 8}
                          width="3.5"
                          height={plotHeight - 16}
                          fill="#94a3b8"
                        />
                      )}
                      <rect
                        x={filmPlaneX + (hasLeadScreens ? (hasInterleafScreen ? 24 : 19) : hasInterleafScreen ? 16 : 11)}
                        y={plotTop + 8}
                        width="8"
                        height={plotHeight - 16}
                        rx="1.5"
                        fill="#38bdf8"
                        fillOpacity="0.32"
                        stroke="#38bdf8"
                        strokeWidth="1.2"
                      />
                    </>
                  )}
                  {hasLeadScreens && (
                    <rect
                      x={filmPlaneX + (calcResult.isMultiFilm ? (hasInterleafScreen ? 34 : 29) : 19)}
                      y={plotTop + 8}
                      width="6"
                      height={plotHeight - 16}
                      rx="1"
                      fill="#64748b"
                      stroke="#94a3b8"
                      strokeWidth="0.8"
                    />
                  )}

                  {/* Lead-Screen (Pb) Intensity & Photoelectron Intensification Overlay */}
                  {showLeadScreenOverlay && (
                    <g
                      data-testid="ge-lead-screen-intensity-overlay"
                      data-lead-screens-enabled={hasLeadScreens ? 'true' : 'false'}
                      pointerEvents="none"
                    >
                      <rect
                        x={filmPlaneX - 6}
                        y={plotTop + 2}
                        width={calcResult.isMultiFilm ? (hasInterleafScreen ? 52 : 47) : 37}
                        height={plotHeight - 4}
                        rx="5"
                        fill="url(#gePbIntensificationGrad)"
                        stroke={hasLeadScreens ? '#10b981' : '#64748b'}
                        strokeWidth="1"
                        strokeDasharray={hasLeadScreens ? undefined : '3 2'}
                        opacity={hasLeadScreens ? 0.92 : 0.55}
                      />
                      <AnimatePresence initial={hasInteractedWithPbPaths} mode="sync">
                        {showPbPhotoelectronPaths && (hasLeadScreens || (calcResult.isMultiFilm && hasInterleafScreen)) && (() => {
                          const film1X = filmPlaneX + (hasLeadScreens ? 8 : 0);
                          const film1TargetX = film1X + 4.5;
                          const film2X = filmPlaneX + (hasLeadScreens ? (hasInterleafScreen ? 24 : 19) : hasInterleafScreen ? 16 : 11);
                          const rearFilmTargetX = calcResult.isMultiFilm ? film2X + 4 : film1TargetX;
                          const backPbInnerX = filmPlaneX + (calcResult.isMultiFilm ? (hasInterleafScreen ? 34 : 29) : 19);
                          const interleafX = filmPlaneX + (hasLeadScreens ? 19 : 11);
                          const overlayWidth = calcResult.isMultiFilm ? (hasInterleafScreen ? 52 : 47) : 37;

                          return (
                            <motion.g
                              key="ge-pb-photoelectron-paths"
                              data-testid="ge-pb-photoelectron-paths"
                              data-animated-transition="stagger-collapse"
                              data-entrance-effect="fade-outward-scale"
                              data-ghost-trail-enabled={showPbGhostTrails ? 'true' : 'false'}
                              data-ghost-trail-length={pbGhostTrailLength}
                              data-front-pb={hasLeadScreens ? 'true' : 'false'}
                              data-back-pb={hasLeadScreens ? 'true' : 'false'}
                              data-interleaf-pb={calcResult.isMultiFilm && hasInterleafScreen ? 'true' : 'false'}
                              data-timer-active={isTimerRunning ? 'true' : 'false'}
                              data-pulse-active={isTimerRunning ? 'true' : 'false'}
                              className={isTimerRunning ? 'rt-pb-paths-active-pulse' : undefined}
                              pointerEvents="none"
                              style={{ transformOrigin: `${filmPlaneX + 16}px ${sourceCenterY}px` }}
                              initial={{ opacity: 0, scale: 0.92 }}
                              animate={{
                                opacity: [0, 1],
                                scale: [0.92, 1.03, 1],
                                transition: {
                                  opacity: { duration: 0.2, ease: 'easeOut' },
                                  scale: { duration: 0.3, ease: [0.16, 1, 0.3, 1], times: [0, 0.6, 1] },
                                },
                              }}
                              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14, ease: 'easeIn' } }}
                            >
                              {hasLeadScreens && (
                                <>
                                  {/* Forward-scattered secondary photoelectron vectors from Front Pb to Film 1 plane */}
                                  {[-50, -25, 0, 25, 50].map((dyOff, idx) => {
                                    const originX = filmPlaneX + 6;
                                    const originY = sourceCenterY + dyOff;
                                    const targetY = sourceCenterY + dyOff - (dyOff === 0 ? 0 : Math.sign(dyOff) * 3);
                                    const enterDelay = idx * 0.035;
                                    return (
                                      <g key={`front-pb-vec-${idx}`}>
                                        <motion.circle
                                          data-origin-dot="front_pb"
                                          cx={filmPlaneX + 5.5}
                                          cy={originY}
                                          r="1.4"
                                          fill="#fde047"
                                          className="rt-pb-energy-origin-spark"
                                          style={{ transformOrigin: `${filmPlaneX + 5.5}px ${originY}px` }}
                                          initial={{ scale: 0, opacity: 0 }}
                                          animate={{
                                            scale: [0, 1.55, 1],
                                            opacity: [0, 1, 0.95],
                                            transition: {
                                              duration: 0.26,
                                              delay: enterDelay,
                                              ease: [0.16, 1, 0.3, 1],
                                              times: [0, 0.52, 1],
                                            },
                                          }}
                                          exit={{
                                            scale: 0,
                                            opacity: 0,
                                            transition: { duration: 0.12, ease: 'easeIn' },
                                          }}
                                        />
                                        {/* Blurred residual energy ghost trails lagging behind Front Pb photoelectron */}
                                        <AnimatePresence initial={hasInteractedWithPbPaths || hasInteractedWithGhostTrails}>
                                          {showPbGhostTrails && (
                                            <PbGhostTrailLines
                                              key={`front-pb-ghost-${idx}`}
                                              origin="front_pb"
                                              originX={originX}
                                              originY={originY}
                                              targetX={film1TargetX}
                                              targetY={targetY}
                                              enterDelay={enterDelay}
                                              gradientId="gePbElectronDissipationFront"
                                              baseResidualWidth={2.9}
                                              basePrimaryWidth={2.15}
                                              originAnchorX={0}
                                              opacityScale={1}
                                              config={pbGhostTrailConfig}
                                            />
                                          )}
                                        </AnimatePresence>
                                        <motion.line
                                          data-vector-origin="front_pb"
                                          data-entrance-effect="fade-outward-scale"
                                          data-color-pulse="yellow-to-teal"
                                          data-stagger-delay={enterDelay.toFixed(3)}
                                          data-origin-x={originX}
                                          data-origin-y={originY}
                                          x1={originX}
                                          y1={originY}
                                          stroke="url(#gePbElectronDissipationFront)"
                                          strokeWidth="1.45"
                                          strokeDasharray="2.5 1.5"
                                          markerEnd="url(#gePbElectronArrow)"
                                          className="rt-pb-electron-vector"
                                          style={{ originX: 0, originY: 0.5 }}
                                          initial={{ x2: originX, y2: originY, scale: 0.08, opacity: 0 }}
                                          animate={{
                                            x2: film1TargetX,
                                            y2: targetY,
                                            scale: [0.08, 1.14, 1],
                                            opacity: [0, 1, 0.95],
                                            transition: {
                                              x2: { duration: 0.22, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                                              y2: { duration: 0.22, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                                              scale: { duration: 0.28, delay: enterDelay, ease: [0.16, 1, 0.3, 1], times: [0, 0.62, 1] },
                                              opacity: { duration: 0.26, delay: enterDelay, ease: 'easeOut', times: [0, 0.55, 1] },
                                            },
                                          }}
                                          exit={{
                                            x2: originX,
                                            y2: originY,
                                            scale: 0.05,
                                            opacity: 0,
                                            transition: { duration: 0.12, ease: 'easeIn' },
                                          }}
                                        />
                                      </g>
                                    );
                                  })}
                                  {/* Backscattered secondary photoelectron vectors from Back Pb to rear Film plane */}
                                  {[-50, -25, 0, 25, 50].map((dyOff, idx) => {
                                    const originX = backPbInnerX;
                                    const originY = sourceCenterY + dyOff;
                                    const targetY = sourceCenterY + dyOff - (dyOff === 0 ? 0 : Math.sign(dyOff) * 3);
                                    const enterDelay = 0.06 + idx * 0.035;
                                    return (
                                      <g key={`back-pb-vec-${idx}`}>
                                        <motion.circle
                                          data-origin-dot="back_pb"
                                          cx={backPbInnerX + 0.5}
                                          cy={originY}
                                          r="1.4"
                                          fill="#fde047"
                                          className="rt-pb-energy-origin-spark"
                                          style={{ transformOrigin: `${backPbInnerX + 0.5}px ${originY}px` }}
                                          initial={{ scale: 0, opacity: 0 }}
                                          animate={{
                                            scale: [0, 1.55, 1],
                                            opacity: [0, 1, 0.92],
                                            transition: {
                                              duration: 0.26,
                                              delay: enterDelay,
                                              ease: [0.16, 1, 0.3, 1],
                                              times: [0, 0.52, 1],
                                            },
                                          }}
                                          exit={{
                                            scale: 0,
                                            opacity: 0,
                                            transition: { duration: 0.12, ease: 'easeIn' },
                                          }}
                                        />
                                        {/* Blurred residual energy ghost trails lagging behind Back Pb photoelectron */}
                                        <AnimatePresence initial={hasInteractedWithPbPaths || hasInteractedWithGhostTrails}>
                                          {showPbGhostTrails && (
                                            <PbGhostTrailLines
                                              key={`back-pb-ghost-${idx}`}
                                              origin="back_pb"
                                              originX={originX}
                                              originY={originY}
                                              targetX={rearFilmTargetX}
                                              targetY={targetY}
                                              enterDelay={enterDelay}
                                              gradientId="gePbElectronDissipationBack"
                                              baseResidualWidth={2.9}
                                              basePrimaryWidth={2.15}
                                              originAnchorX={1}
                                              opacityScale={0.94}
                                              config={pbGhostTrailConfig}
                                            />
                                          )}
                                        </AnimatePresence>
                                        <motion.line
                                          data-vector-origin="back_pb"
                                          data-entrance-effect="fade-outward-scale"
                                          data-color-pulse="yellow-to-teal"
                                          data-stagger-delay={enterDelay.toFixed(3)}
                                          data-origin-x={originX}
                                          data-origin-y={originY}
                                          x1={originX}
                                          y1={originY}
                                          stroke="url(#gePbElectronDissipationBack)"
                                          strokeWidth="1.45"
                                          strokeDasharray="2.5 1.5"
                                          markerEnd="url(#gePbElectronArrow)"
                                          className="rt-pb-electron-vector"
                                          style={{ originX: 1, originY: 0.5 }}
                                          initial={{ x2: originX, y2: originY, scale: 0.08, opacity: 0 }}
                                          animate={{
                                            x2: rearFilmTargetX,
                                            y2: targetY,
                                            scale: [0.08, 1.14, 1],
                                            opacity: [0, 1, 0.92],
                                            transition: {
                                              x2: { duration: 0.22, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                                              y2: { duration: 0.22, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                                              scale: { duration: 0.28, delay: enterDelay, ease: [0.16, 1, 0.3, 1], times: [0, 0.62, 1] },
                                              opacity: { duration: 0.26, delay: enterDelay, ease: 'easeOut', times: [0, 0.55, 1] },
                                            },
                                          }}
                                          exit={{
                                            x2: originX,
                                            y2: originY,
                                            scale: 0.05,
                                            opacity: 0,
                                            transition: { duration: 0.12, ease: 'easeIn' },
                                          }}
                                        />
                                      </g>
                                    );
                                  })}
                                </>
                              )}
                              {calcResult.isMultiFilm && hasInterleafScreen && (
                                <>
                                  {/* Bidirectional secondary photoelectron vectors from Interleaf 0.025mm Pb foil into Film 1 & Film 2 */}
                                  {[-34, 0, 34].map((dyOff, idx) => {
                                    const originY = sourceCenterY + dyOff;
                                    const enterDelay = 0.04 + idx * 0.04;
                                    return (
                                      <g key={`interleaf-pb-vec-${idx}`}>
                                        <motion.circle
                                          data-origin-dot="interleaf_pb"
                                          cx={interleafX + 1.75}
                                          cy={originY}
                                          r="1.25"
                                          fill="#fde047"
                                          className="rt-pb-energy-origin-spark"
                                          style={{ transformOrigin: `${interleafX + 1.75}px ${originY}px` }}
                                          initial={{ scale: 0, opacity: 0 }}
                                          animate={{
                                            scale: [0, 1.5, 1],
                                            opacity: [0, 1, 0.9],
                                            transition: {
                                              duration: 0.25,
                                              delay: enterDelay,
                                              ease: [0.16, 1, 0.3, 1],
                                              times: [0, 0.52, 1],
                                            },
                                          }}
                                          exit={{
                                            scale: 0,
                                            opacity: 0,
                                            transition: { duration: 0.11, ease: 'easeIn' },
                                          }}
                                        />
                                        {/* Blurred residual energy ghost trails lagging behind bidirectional Interleaf Pb vectors */}
                                        <AnimatePresence initial={hasInteractedWithPbPaths || hasInteractedWithGhostTrails}>
                                          {showPbGhostTrails && (
                                            <PbGhostTrailLines
                                              key={`interleaf-left-ghost-${idx}`}
                                              origin="interleaf_pb"
                                              originX={interleafX}
                                              originY={originY}
                                              targetX={film1X + 5.5}
                                              targetY={originY}
                                              enterDelay={enterDelay}
                                              gradientId="gePbElectronDissipationInterleafLeft"
                                              baseResidualWidth={2.5}
                                              basePrimaryWidth={1.9}
                                              originAnchorX={1}
                                              opacityScale={0.9}
                                              config={pbGhostTrailConfig}
                                            />
                                          )}
                                        </AnimatePresence>
                                        <AnimatePresence initial={hasInteractedWithPbPaths || hasInteractedWithGhostTrails}>
                                          {showPbGhostTrails && (
                                            <PbGhostTrailLines
                                              key={`interleaf-right-ghost-${idx}`}
                                              origin="interleaf_pb"
                                              originX={interleafX + 3.5}
                                              originY={originY}
                                              targetX={film2X + 3.5}
                                              targetY={originY}
                                              enterDelay={enterDelay}
                                              gradientId="gePbElectronDissipationInterleafRight"
                                              baseResidualWidth={2.5}
                                              basePrimaryWidth={1.9}
                                              originAnchorX={0}
                                              opacityScale={0.9}
                                              config={pbGhostTrailConfig}
                                            />
                                          )}
                                        </AnimatePresence>
                                        <motion.line
                                          data-vector-origin="interleaf_pb"
                                          data-entrance-effect="fade-outward-scale"
                                          data-color-pulse="yellow-to-teal"
                                          data-stagger-delay={enterDelay.toFixed(3)}
                                          data-origin-x={interleafX}
                                          data-origin-y={originY}
                                          x1={interleafX}
                                          y1={originY}
                                          stroke="url(#gePbElectronDissipationInterleafLeft)"
                                          strokeWidth="1.3"
                                          strokeDasharray="2 1.5"
                                          markerEnd="url(#gePbElectronArrow)"
                                          className="rt-pb-electron-vector"
                                          style={{ originX: 1, originY: 0.5 }}
                                          initial={{ x2: interleafX, y2: originY, scale: 0.08, opacity: 0 }}
                                          animate={{
                                            x2: film1X + 5.5,
                                            y2: originY,
                                            scale: [0.08, 1.14, 1],
                                            opacity: [0, 1, 0.9],
                                            transition: {
                                              x2: { duration: 0.2, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                                              y2: { duration: 0.2, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                                              scale: { duration: 0.26, delay: enterDelay, ease: [0.16, 1, 0.3, 1], times: [0, 0.62, 1] },
                                              opacity: { duration: 0.24, delay: enterDelay, ease: 'easeOut', times: [0, 0.55, 1] },
                                            },
                                          }}
                                          exit={{
                                            x2: interleafX,
                                            y2: originY,
                                            scale: 0.05,
                                            opacity: 0,
                                            transition: { duration: 0.11, ease: 'easeIn' },
                                          }}
                                        />
                                        <motion.line
                                          data-vector-origin="interleaf_pb"
                                          data-entrance-effect="fade-outward-scale"
                                          data-color-pulse="yellow-to-teal"
                                          data-stagger-delay={enterDelay.toFixed(3)}
                                          data-origin-x={interleafX + 3.5}
                                          data-origin-y={originY}
                                          x1={interleafX + 3.5}
                                          y1={originY}
                                          stroke="url(#gePbElectronDissipationInterleafRight)"
                                          strokeWidth="1.3"
                                          strokeDasharray="2 1.5"
                                          markerEnd="url(#gePbElectronArrow)"
                                          className="rt-pb-electron-vector"
                                          style={{ originX: 0, originY: 0.5 }}
                                          initial={{ x2: interleafX + 3.5, y2: originY, scale: 0.08, opacity: 0 }}
                                          animate={{
                                            x2: film2X + 3.5,
                                            y2: originY,
                                            scale: [0.08, 1.14, 1],
                                            opacity: [0, 1, 0.9],
                                            transition: {
                                              x2: { duration: 0.2, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                                              y2: { duration: 0.2, delay: enterDelay, ease: [0.16, 1, 0.3, 1] },
                                              scale: { duration: 0.26, delay: enterDelay, ease: [0.16, 1, 0.3, 1], times: [0, 0.62, 1] },
                                              opacity: { duration: 0.24, delay: enterDelay, ease: 'easeOut', times: [0, 0.55, 1] },
                                            },
                                          }}
                                          exit={{
                                            x2: interleafX + 3.5,
                                            y2: originY,
                                            scale: 0.05,
                                            opacity: 0,
                                            transition: { duration: 0.11, ease: 'easeIn' },
                                          }}
                                        />
                                      </g>
                                    );
                                  })}
                                </>
                              )}
                              {/* Educational Photoelectron Direction & Gain Callout Pill */}
                              <motion.g
                                data-testid="ge-pb-photoelectron-legend"
                                style={{ transformOrigin: `${filmPlaneX + 16}px ${plotBottom + 9}px` }}
                                initial={{ opacity: 0, scale: 0.85 }}
                                animate={{
                                  opacity: [0, 1],
                                  scale: [0.85, 1.05, 1],
                                  transition: {
                                    opacity: { duration: 0.2, delay: 0.1, ease: 'easeOut' },
                                    scale: { duration: 0.26, delay: 0.1, ease: [0.16, 1, 0.3, 1], times: [0, 0.6, 1] },
                                  },
                                }}
                                exit={{
                                  opacity: 0,
                                  scale: 0.88,
                                  transition: { duration: 0.11, ease: 'easeIn' },
                                }}
                              >
                                <rect
                                  x={filmPlaneX - 10}
                                  y={plotBottom + 2}
                                  width={Math.max(58, overlayWidth + 10)}
                                  height="14"
                                  rx="3"
                                  fill="#042f2e"
                                  stroke={isTimerRunning ? '#2dd4bf' : '#14b8a6'}
                                  strokeWidth={isTimerRunning ? '1.05' : '0.8'}
                                />
                                <text
                                  x={filmPlaneX - 10 + Math.max(58, overlayWidth + 10) / 2}
                                  y={plotBottom + 11.5}
                                  fill="#5eead4"
                                  fontSize="6.8"
                                  fontWeight="bold"
                                  fontFamily="monospace"
                                  textAnchor="middle"
                                >
                                  {calcResult.isMultiFilm && hasInterleafScreen
                                    ? 'Pb →e⁻← Film (Dual)'
                                    : 'Pb +e⁻ → Film'}
                                </text>
                              </motion.g>
                            </motion.g>
                          );
                        })()}
                        {showPbPhotoelectronPaths && !hasLeadScreens && !(calcResult.isMultiFilm && hasInterleafScreen) && (
                          <motion.text
                            key="ge-pb-photoelectron-disabled-note"
                            data-testid="ge-pb-photoelectron-disabled-note"
                            x={filmPlaneX + 12}
                            y={plotBottom + 11}
                            fill="#94a3b8"
                            fontSize="6.5"
                            fontFamily="monospace"
                            textAnchor="middle"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            style={{ transformOrigin: `${filmPlaneX + 12}px ${plotBottom + 11}px` }}
                          >
                            {isAr ? 'فعّل Pb لإطلاق e⁻' : 'Pb Off (No e⁻)'}
                          </motion.text>
                        )}
                      </AnimatePresence>
                      <rect
                        x={filmPlaneX - 8}
                        y={plotTop - 13}
                        width="56"
                        height="13"
                        rx="3"
                        fill="#0f172a"
                        stroke={hasLeadScreens ? '#10b981' : '#475569'}
                        strokeWidth="0.8"
                      />
                      <text
                        x={filmPlaneX + 20}
                        y={plotTop - 4}
                        fill={hasLeadScreens ? '#34d399' : '#94a3b8'}
                        fontSize="7.5"
                        fontWeight="bold"
                        fontFamily="monospace"
                        textAnchor="middle"
                      >
                        {hasLeadScreens ? 'Pb +e⁻ Gain' : 'No Pb (1×)'}
                      </text>
                    </g>
                  )}

                  {/* Exit Readout Box */}
                  <rect x="656" y="72" width="112" height="128" rx="8" fill="#0f172a" stroke={is4dViewActive ? '#22d3ee' : '#1e293b'} strokeWidth="1.2" />
                  <text x="712" y="92" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    {is4dViewActive ? (isAr ? 'الشدة 4D للفيلم' : '4D TRANSMITTED') : isAr ? 'الشدة الواصلة للفيلم' : 'TRANSMITTED'}
                  </text>
                  <text x="712" y="114" fill={is4dViewActive ? '#22d3ee' : '#10b981'} fontSize="16" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    {displayedExitPct.toFixed(1)}%
                  </text>
                  <line x1="668" y1="124" x2="756" y2="124" stroke="#1e293b" strokeWidth="1" />
                  <text x="712" y="140" fill="#cbd5e1" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    {is4dViewActive
                      ? `Exp ${shift4d.shiftedResult.formattedDuration} (${shift4d.exposureTimeMultiplier.toFixed(2)}×)`
                      : `1 / ${calcResult.attenuationFactor}× Beam`}
                  </text>
                  <text x="712" y="156" fill="#38bdf8" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    {selectedFilm.code.replace('Structurix ', '')}
                    {calcResult.isMultiFilm && calcResult.secondaryFilmSpec
                      ? ` + ${calcResult.secondaryFilmSpec.code.replace('Structurix ', '')}`
                      : ''}
                  </text>
                  <text x="712" y="172" fill="#fbbf24" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
                    Target {targetOpticalDensity.toFixed(1)} H&D
                  </text>
                  <text x="712" y="188" fill={calcResult.passesAsmeUg ? '#34d399' : '#f87171'} fontSize="8.5" fontFamily="monospace" textAnchor="middle">
                    Ug {calcResult.calculatedUgMm}mm {calcResult.passesAsmeUg ? 'PASS' : 'FAIL'}
                  </text>
                </g>
              </svg>
            </div>
          </div>
        );
      })()}

      {/* -------------------------------------------------------------------
          INTERACTIVE D3 ISOTOPE DECAY CURVE & SHOT DATE MARKER
      ------------------------------------------------------------------- */}
      <IsotopeDecayCurveChart
        isotope={selectedIsotope}
        initialActivityCi={initialActivityCi}
        initialCalibrationDate={initialCalibrationDate}
        measurementDate={measurementDate}
        onChangeMeasurementDate={(nextDate) => {
          setIsRealtime4dPlaying(false);
          setMeasurementDate(nextDate);
        }}
        language={language}
        horizonHalfLives={realtime4dHorizonHalfLives}
        onChangeHorizonHalfLives={setRealtime4dHorizonHalfLives}
        isPlaybackActive={isRealtime4dPlaying}
        onTogglePlayback={() => setIsRealtime4dPlaying((prev) => !prev)}
        playbackSpeed={realtime4dSpeed}
        onChangePlaybackSpeed={setRealtime4dSpeed}
        onSelectSourceType={selectAndTrackSource}
      />

      {/* -------------------------------------------------------------------
          INTERACTIVE D3 EXPOSURE vs. THICKNESS CHARACTERISTIC CURVES
      ------------------------------------------------------------------- */}
      <GeCharacteristicCurvesD3Chart
        exposureInput={exposureInput}
        calcResult={calcResult}
        unitSystem={unitSystem}
        isAr={isAr}
        onSelectFilmId={(nextFilmId) => setFilmId(nextFilmId)}
      />

      {/* -------------------------------------------------------------------
          PERSISTENT UNIT CONVERSION FORMULA LEGEND (BOTTOM FOOTER)
      ------------------------------------------------------------------- */}
      <aside
        data-testid="ge-unit-conversion-legend"
        aria-label={isAr ? 'دليل معادلات تحويل الوحدات' : 'Unit conversion formula legend'}
        className={`rounded-2xl border px-4 py-3 text-[11px] font-mono transition-colors duration-300 ${
          unitSystem === 'imperial'
            ? 'border-amber-500/40 bg-amber-500/5 text-slate-700 dark:text-slate-300'
            : 'border-sky-500/35 bg-sky-500/5 text-slate-700 dark:text-slate-300'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-2 font-bold">
            <ArrowLeftRight
              className={`w-3.5 h-3.5 shrink-0 ${
                unitSystem === 'imperial' ? 'text-amber-500' : 'text-sky-500'
              }`}
              aria-hidden="true"
            />
            <span className="text-slate-900 dark:text-white">
              {isAr ? 'معادلات التحويل النشطة (متري ⇄ إمبراطوري):' : 'Active Unit Conversion Formulas (Metric ⇄ Imperial):'}
            </span>
            <span
              data-testid="ge-unit-conversion-legend-mode"
              className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                unitSystem === 'imperial'
                  ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                  : 'bg-sky-500/20 text-sky-700 dark:text-sky-300'
              }`}
            >
              {unitSystem === 'imperial'
                ? (isAr ? 'إمبراطوري ← متري (in/ft → mm/cm)' : 'Imperial → Metric (in/ft → mm/cm)')
                : (isAr ? 'متري ← إمبراطوري (mm/cm → in/ft)' : 'Metric → Imperial (mm/cm → in/ft)')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
            <span data-testid="ge-unit-conversion-legend-thickness">
              <strong className="text-slate-900 dark:text-white">
                {isAr ? 'السُمك/القطر:' : 'Thickness/OD:'}
              </strong>{' '}
              1 in = 25.4 mm ·{' '}
              {unitSystem === 'imperial'
                ? `${thicknessInches} in × 25.4 = ${materialThicknessMm.toFixed(1)} mm`
                : `${materialThicknessMm.toFixed(1)} mm ÷ 25.4 = ${thicknessInches} in`}
            </span>
            <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">|</span>
            <span data-testid="ge-unit-conversion-legend-sfd">
              <strong className="text-slate-900 dark:text-white">
                {isAr ? 'المسافة SFD:' : 'SFD Distance:'}
              </strong>{' '}
              1 in = 2.54 cm · 1 ft = 30.48 cm ·{' '}
              {unitSystem === 'imperial'
                ? `${sfdInches} in × 2.54 = ${sfdCm} cm (${sfdFeet} ft)`
                : `${sfdCm} cm ÷ 2.54 = ${sfdInches} in (${sfdFeet} ft)`}
            </span>
          </div>
        </div>
      </aside>

      {/* -------------------------------------------------------------------
          PRINTABLE TECHNIQUE SHEET MODAL (ASME SECTION V ARTICLE 2)
      ------------------------------------------------------------------- */}
      {showTechniqueSheetModal && (
        <div
          id="ge-technique-card-modal"
          data-testid="ge-technique-card-modal"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 print:static print:block print:bg-white print:p-0"
        >
          <div className="ge-technique-card-sheet rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl overflow-y-auto max-h-[90vh] print:max-w-none print:max-h-none print:overflow-visible print:rounded-lg print:border-slate-700 print:bg-white print:text-slate-900 print:shadow-none">
            <div className="ge-technique-card-header flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-500 print:text-slate-800" />
                <h3 className="text-lg font-black text-slate-900 dark:text-white print:text-slate-900">
                  {isAr ? 'كارت تقنية التصوير الإشعاعي (ASME Sec V Technique Card)' : 'ASME Sec V Article 2 Radiographic Technique Card'}
                </h3>
              </div>
              <button
                type="button"
                aria-label={isAr ? 'إغلاق كارت التقنية' : 'Close Technique Card'}
                onClick={() => setShowTechniqueSheetModal(false)}
                className="ge-technique-card-no-print p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer print:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Technique Card Body */}
            <div className="ge-technique-card-body rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3 font-mono text-xs print:bg-slate-50 print:text-slate-900 print:border-slate-300">
              <div className="flex justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
                <span>GOVERNING STANDARD:</span>
                <span className="font-bold text-amber-500 print:text-slate-900">ASME Section V Article 2 / Section VIII Div 1</span>
              </div>
              <div className="ge-technique-card-grid grid grid-cols-2 gap-2">
                <div>SOURCE: {selectedIsotope.nameEn}</div>
                <div>ACTIVITY: {calcResult.currentLiveActivityCi} Ci (Decayed)</div>
                <div>MATERIAL: {selectedMaterial.nameEn}</div>
                <div>
                  THICKNESS: {materialThicknessMm} mm ({thicknessInches} in) (+{weldReinforcementMm}mm / {reinforcementInches}" reinf.)
                </div>
                <div>TECHNIQUE: {selectedTechnique.nameEn}</div>
                <div>
                  SFD: {sfdCm} cm ({sfdInches} in / {sfdFeet} ft)
                </div>
                <div>
                  FILM LOADING:{' '}
                  {calcResult.isMultiFilm
                    ? (calcResult.filmLoadingMode === 'dual_composite' ? 'Dual Composite (ASME T-282.1)' : 'Dual Wide-Latitude')
                    : 'Single Film'}
                </div>
                <div>
                  PRIMARY FILM: {calcResult.primaryFilmSpec.code} ({calcResult.primaryFilmSpec.astmClass})
                </div>
                {calcResult.isMultiFilm && (
                  <div>
                    SECONDARY FILM: {calcResult.secondaryFilmSpec?.code} ({calcResult.secondaryFilmSpec?.astmClass})
                  </div>
                )}
                {calcResult.isMultiFilm && (
                  <div>INTERLEAF SCREEN: {calcResult.hasInterleafLeadScreen ? '0.025mm Pb Foil' : 'None'}</div>
                )}
                <div>
                  TARGET DENSITY: {targetOpticalDensity.toFixed(1)} H&D
                  {calcResult.isMultiFilm ? ` (Comp: ${calcResult.compositeSuperimposedDensity?.toFixed(2)})` : ''}
                </div>
                <div>LEAD SCREENS: Front 0.125mm / Back 0.25mm Pb</div>
                <div>IQI WIRE: {calcResult.essentialWireIdentity} (Ø {calcResult.essentialWireDiameterMm}mm)</div>
                <div>
                  CALCULATED Ug: {calcResult.calculatedUgMm} mm ({(calcResult.calculatedUgMm / 25.4).toFixed(4)} in) ({calcResult.passesAsmeUg ? 'PASS' : 'FAIL'})
                </div>
                <div className="font-bold text-emerald-500 print:text-slate-900">EXPOSURE: {calcResult.formattedDuration}</div>
              </div>

              {/* Live ASME Sec V Compliance Check Strip */}
              <div
                data-testid="ge-technique-compliance-strip"
                className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/70 text-[11px]"
              >
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold ${
                    calcResult.passesAsmeUg
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/40'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/40'
                  }`}
                >
                  {calcResult.passesAsmeUg ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  <span>Ug: {calcResult.passesAsmeUg ? 'PASS' : 'REVIEW'}</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold ${
                    targetOpticalDensity >= 2.0 && targetOpticalDensity <= 4.0
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/40'
                      : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/40'
                  }`}
                >
                  {targetOpticalDensity >= 2.0 && targetOpticalDensity <= 4.0 ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <AlertTriangle className="w-3 h-3" />
                  )}
                  <span>
                    H&amp;D {targetOpticalDensity.toFixed(1)}:{' '}
                    {targetOpticalDensity >= 2.0 && targetOpticalDensity <= 4.0 ? 'PASS (2.0–4.0)' : 'REVIEW'}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/40">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>IQI: {calcResult.essentialWireIdentity}</span>
                </span>
              </div>
            </div>

            <div className="ge-technique-card-print-meta hidden print:flex">
              <span>INSCO Radiographic Technique Summary</span>
              <span>Ug Limit Status: {calcResult.passesAsmeUg ? 'PASS' : 'REVIEW'}</span>
            </div>

            <div className="ge-technique-card-no-print flex flex-wrap items-center justify-end gap-3 pt-2 print:hidden">
              <button
                type="button"
                data-testid="ge-modal-copy-summary-btn"
                onClick={() => {
                  const summary = [
                    'ASME Section V Article 2 Radiographic Technique Card',
                    `Source: ${selectedIsotope.nameEn} (${calcResult.currentLiveActivityCi} Ci)`,
                    `Material: ${selectedMaterial.nameEn} | Thickness: ${materialThicknessMm} mm (+${weldReinforcementMm} mm reinf.)`,
                    `Technique: ${selectedTechnique.nameEn} | SFD: ${sfdCm} cm`,
                    `Film: ${calcResult.primaryFilmSpec.code} (${calcResult.primaryFilmSpec.astmClass})`,
                    `Density: ${targetOpticalDensity.toFixed(1)} H&D (${targetOpticalDensity >= 2.0 && targetOpticalDensity <= 4.0 ? 'PASS' : 'REVIEW'})`,
                    `IQI Wire: ${calcResult.essentialWireIdentity} (Ø ${calcResult.essentialWireDiameterMm}mm)`,
                    `Calculated Ug: ${calcResult.calculatedUgMm} mm (${calcResult.passesAsmeUg ? 'PASS' : 'REVIEW'})`,
                    `Exposure: ${calcResult.formattedDuration}`,
                  ].join('\n');
                  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
                    navigator.clipboard.writeText(summary).catch(() => {});
                  }
                  setCopiedTechniqueSummary(true);
                  window.setTimeout(() => setCopiedTechniqueSummary(false), 1800);
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-1.5 cursor-pointer"
              >
                {copiedTechniqueSummary ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>
                  {copiedTechniqueSummary
                    ? isAr
                      ? 'تم النسخ!'
                      : 'Copied!'
                    : isAr
                    ? 'نسخ الملخص'
                    : 'Copy Summary'}
                </span>
              </button>

              <button
                type="button"
                data-testid="ge-modal-export-pdf-btn"
                onClick={handleExportPdfReport}
                disabled={isExportingPdf}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition flex items-center gap-1.5 cursor-pointer shadow disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>{isExportingPdf ? (isAr ? 'جاري التصدير...' : 'Exporting...') : (isAr ? 'تصدير تقرير PDF' : 'Export PDF Report')}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{isAr ? 'طباعة الكارت' : 'Print Card'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowTechniqueSheetModal(false)}
                className="px-5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs transition cursor-pointer"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* -------------------------------------------------------------------
          CUSTOM USER PRESET DELETE CONFIRMATION DIALOG
      ------------------------------------------------------------------- */}
      {pendingDeleteCustomPreset && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="ge-custom-preset-delete-title"
          aria-describedby="ge-custom-preset-delete-desc"
          data-testid="ge-custom-preset-delete-dialog"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setPendingDeleteCustomPreset(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-default"
          />
          <div className="relative z-10 rounded-3xl border border-rose-500/30 bg-white dark:bg-slate-900 p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-2xl bg-rose-500/15 text-rose-500 shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1 flex-1">
                <h3
                  id="ge-custom-preset-delete-title"
                  className="text-base font-black text-slate-900 dark:text-white"
                >
                  {isAr ? 'تأكيد حذف النموذج المخصص' : 'Delete Custom Preset?'}
                </h3>
                <p
                  id="ge-custom-preset-delete-desc"
                  className="text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {isAr
                    ? `هل أنت متأكد من حذف النموذج "${pendingDeleteCustomPreset.name}"؟ سيتم إزالته نهائياً من التخزين المحلي ولا يمكن التراجع عن هذا الإجراء.`
                    : `Are you sure you want to delete "${pendingDeleteCustomPreset.name}"? This removes it from local storage and cannot be undone.`}
                </p>
              </div>
              <button
                type="button"
                aria-label={isAr ? 'إغلاق نافذة التأكيد' : 'Close confirmation dialog'}
                onClick={() => setPendingDeleteCustomPreset(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-[11px] font-mono text-slate-600 dark:text-slate-300">
              {pendingDeleteCustomPreset.name} ·{' '}
              {GE_ISOTOPES[pendingDeleteCustomPreset.inputs.sourceType].chemicalSymbol} ·{' '}
              {pendingDeleteCustomPreset.inputs.materialThicknessMm.toFixed(1)}mm ·{' '}
              {GE_STRUCTURIX_FILMS[pendingDeleteCustomPreset.inputs.filmId].code}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button
                type="button"
                data-testid="ge-custom-preset-delete-cancel-btn"
                onClick={() => setPendingDeleteCustomPreset(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs transition cursor-pointer"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="button"
                data-testid="ge-custom-preset-delete-confirm-btn"
                onClick={() => handleDeleteCustomPreset(pendingDeleteCustomPreset.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition cursor-pointer shadow-sm"
              >
                <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'تأكيد الحذف' : 'Delete Preset'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
