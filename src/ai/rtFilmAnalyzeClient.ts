import { gatewayBase } from './client';
import { Language } from '../types';

export type CommonWeldDefectKey =
  | 'crack'
  | 'incomplete_penetration'
  | 'lack_of_fusion'
  | 'slag_inclusion'
  | 'porosity'
  | 'tungsten_inclusion'
  | 'undercut'
  | 'root_concavity'
  | 'burn_through'
  | 'sound';

export interface RtFilmAnnotationItem {
  id: string;
  xMm: number;
  yOffsetMm: number;
  defectType: CommonWeldDefectKey;
  label: string;
  localDensityHd: number;
  source: 'user' | 'ai';
}

export interface RtFilmAnalyzeRequestPayload {
  language: Language;
  filmImageBase64?: string;
  techniqueCode?: string;
  wallThicknessMm?: number;
  baseDensityHd?: number;
  probeXMm?: number;
  probeYMm?: number;
  probeDensityHd?: number;
  existingAnnotations?: Array<{
    xMm: number;
    yOffsetMm: number;
    defectType: string;
    label: string;
  }>;
}

export interface RtFilmAnalyzeSuggestion {
  suggestedDefectId: CommonWeldDefectKey;
  confidencePct: number;
  visualEvidence: string;
  suggestedCoordinates: {
    xMm: number;
    yOffsetMm: number;
    estimatedLengthMm: number;
  };
  alternativeCandidates: Array<{
    defectId: string;
    reason: string;
  }>;
  model: string;
}

export class RtFilmAnalyzeError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status: number, code = 'analyze_error') {
    super(message);
    this.name = 'RtFilmAnalyzeError';
    this.status = status;
    this.code = code;
  }
}

export const COMMON_WELD_DEFECT_LABELS: Record<
  CommonWeldDefectKey,
  { code: string; ar: string; en: string; colorClass: string }
> = {
  crack: {
    code: 'CR',
    ar: 'شرخ لحام (Crack)',
    en: 'Weld Crack',
    colorClass: 'text-rose-400 border-rose-500/50 bg-rose-500/15',
  },
  incomplete_penetration: {
    code: 'IP / LOP',
    ar: 'عدم تغلغل الجذر (IP / LOP)',
    en: 'Incomplete Penetration (IP)',
    colorClass: 'text-amber-400 border-amber-500/50 bg-amber-500/15',
  },
  lack_of_fusion: {
    code: 'LOF / IF',
    ar: 'عدم انصهار جانبي (LOF)',
    en: 'Lack of Fusion (LOF)',
    colorClass: 'text-orange-400 border-orange-500/50 bg-orange-500/15',
  },
  slag_inclusion: {
    code: 'ESI / ISI',
    ar: 'شوائب خبث (Slag Inclusion)',
    en: 'Slag Inclusion',
    colorClass: 'text-yellow-400 border-yellow-500/50 bg-yellow-500/15',
  },
  porosity: {
    code: 'SP / CP',
    ar: 'مسامية غازية (Porosity)',
    en: 'Gas Porosity',
    colorClass: 'text-cyan-400 border-cyan-500/50 bg-cyan-500/15',
  },
  tungsten_inclusion: {
    code: 'TI',
    ar: 'شوائب تنجستن ساطعة (Tungsten)',
    en: 'Tungsten Inclusion (White)',
    colorClass: 'text-sky-300 border-sky-400/60 bg-sky-500/15',
  },
  undercut: {
    code: 'UC',
    ar: 'نهش الحافة / الجذر (Undercut)',
    en: 'Undercut',
    colorClass: 'text-purple-400 border-purple-500/50 bg-purple-500/15',
  },
  root_concavity: {
    code: 'RC',
    ar: 'تقعر الجذر (Root Concavity)',
    en: 'Root Concavity (Suck-Back)',
    colorClass: 'text-teal-400 border-teal-500/50 bg-teal-500/15',
  },
  burn_through: {
    code: 'BT',
    ar: 'احتراق الجذر (Burn-Through)',
    en: 'Burn-Through',
    colorClass: 'text-red-400 border-red-500/50 bg-red-500/15',
  },
  sound: {
    code: 'OK',
    ar: 'لحام سليم (Sound Weld)',
    en: 'Sound Weld (No Flaw)',
    colorClass: 'text-emerald-400 border-emerald-500/50 bg-emerald-500/15',
  },
};

export async function analyzeRtFilmOverlay(
  payload: RtFilmAnalyzeRequestPayload,
  signal?: AbortSignal
): Promise<RtFilmAnalyzeSuggestion> {
  const endpoint = `${gatewayBase()}/api/ai/rt-film-analyze`;

  let res: Response;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (err) {
    if ((err as { name?: string })?.name === 'AbortError') throw err;
    throw new RtFilmAnalyzeError(
      payload.language === 'ar'
        ? 'تعذر الاتصال بخدمة تحليل الفيلم بالذكاء الاصطناعي.'
        : 'Could not reach the AI radiographic film analysis service.',
      0,
      'network_unreachable'
    );
  }

  const data = (await res.json().catch(() => ({}))) as {
    error?: { code?: string; message?: string };
  } & Partial<RtFilmAnalyzeSuggestion>;

  if (!res.ok) {
    const code = data?.error?.code || 'analyze_error';
    const message =
      data?.error?.message ||
      (res.status === 503
        ? payload.language === 'ar'
          ? 'مفتاح GEMINI_API_KEY غير مهيأ على الخادم لتشغيل تصنيف الفيلم بالذكاء الاصطناعي.'
          : 'GEMINI_API_KEY is not configured on the server for AI film classification.'
        : `AI film analysis failed (HTTP ${res.status}).`);
    throw new RtFilmAnalyzeError(message, res.status, code);
  }

  return data as RtFilmAnalyzeSuggestion;
}
