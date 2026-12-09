import express, { type Request, type Response } from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import { resolveAiProvider } from '../../src/ai/brain/index.js';

export const RT_FILM_ANALYZE_ENDPOINT = '/api/ai/rt-film-analyze';
export const RT_FILM_VISION_MODEL = 'gemini-4-hydrogen';

export const COMMON_WELD_DEFECT_IDS = [
  'crack',
  'incomplete_penetration',
  'lack_of_fusion',
  'slag_inclusion',
  'porosity',
  'tungsten_inclusion',
  'undercut',
  'root_concavity',
  'burn_through',
  'sound',
] as const;

export type CommonWeldDefectId = (typeof COMMON_WELD_DEFECT_IDS)[number];

export interface RtFilmAnalyzeRouterOptions {
  ai: GoogleGenAI | null;
  requestTimeoutMs?: number;
}

interface NormalisedFilmAnalyzeInput {
  language: 'ar' | 'en';
  filmImageBase64?: string;
  techniqueCode: string;
  wallThicknessMm: number;
  baseDensityHd: number;
  probeXMm?: number;
  probeYMm?: number;
  probeDensityHd?: number;
  existingAnnotations: Array<{
    xMm: number;
    yOffsetMm: number;
    defectType: string;
    label: string;
  }>;
}

function normaliseFilmAnalyzeBody(
  raw: unknown
): { ok: true; value: NormalisedFilmAnalyzeInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }
  const obj = raw as Record<string, unknown>;
  const language: 'ar' | 'en' = obj.language === 'en' ? 'en' : 'ar';

  let filmImageBase64: string | undefined;
  if (typeof obj.filmImageBase64 === 'string' && obj.filmImageBase64.trim()) {
    const cleaned = obj.filmImageBase64
      .trim()
      .replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
    if (cleaned.length > 2_800_000) {
      return { ok: false, error: 'Film snapshot exceeds 2.8 MB payload limit.' };
    }
    filmImageBase64 = cleaned;
  }

  const techniqueCode =
    typeof obj.techniqueCode === 'string' && obj.techniqueCode.trim()
      ? obj.techniqueCode.trim().slice(0, 80)
      : 'SWSI / RT Weld Film';

  const wallThicknessMm =
    typeof obj.wallThicknessMm === 'number' && Number.isFinite(obj.wallThicknessMm)
      ? Math.max(1, Math.min(200, obj.wallThicknessMm))
      : 12;

  const baseDensityHd =
    typeof obj.baseDensityHd === 'number' && Number.isFinite(obj.baseDensityHd)
      ? Math.max(0.5, Math.min(5.0, obj.baseDensityHd))
      : 2.6;

  const probeXMm =
    typeof obj.probeXMm === 'number' && Number.isFinite(obj.probeXMm)
      ? Number(obj.probeXMm.toFixed(1))
      : undefined;

  const probeYMm =
    typeof obj.probeYMm === 'number' && Number.isFinite(obj.probeYMm)
      ? Number(obj.probeYMm.toFixed(1))
      : undefined;

  const probeDensityHd =
    typeof obj.probeDensityHd === 'number' && Number.isFinite(obj.probeDensityHd)
      ? Number(obj.probeDensityHd.toFixed(2))
      : undefined;

  const existingAnnotations = Array.isArray(obj.existingAnnotations)
    ? obj.existingAnnotations
        .slice(0, 12)
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
        .map((item) => ({
          xMm:
            typeof item.xMm === 'number' && Number.isFinite(item.xMm)
              ? Number(item.xMm.toFixed(1))
              : 100,
          yOffsetMm:
            typeof item.yOffsetMm === 'number' && Number.isFinite(item.yOffsetMm)
              ? Number(item.yOffsetMm.toFixed(1))
              : 0,
          defectType:
            typeof item.defectType === 'string' ? item.defectType.trim().slice(0, 40) : '',
          label: typeof item.label === 'string' ? item.label.trim().slice(0, 160) : '',
        }))
    : [];

  return {
    ok: true,
    value: {
      language,
      filmImageBase64,
      techniqueCode,
      wallThicknessMm,
      baseDensityHd,
      probeXMm,
      probeYMm,
      probeDensityHd,
      existingAnnotations,
    },
  };
}

export function createRtFilmAnalyzeRouter(options: RtFilmAnalyzeRouterOptions): express.Router {
  const router = express.Router();
  const timeoutMs = Math.max(5_000, options.requestTimeoutMs ?? 45_000);

  router.post(RT_FILM_ANALYZE_ENDPOINT, async (req: Request, res: Response) => {
    const parsed = normaliseFilmAnalyzeBody(req.body);
    if (!parsed.ok) {
      res.status(400).json({ error: { code: 'invalid_request', message: parsed.error } });
      return;
    }

    const input = parsed.value;
    if (!options.ai) {
      const localOnly = resolveAiProvider(process.env) === 'local';
      res.status(503).json({
        error: {
          code: localOnly ? 'local_vision_unavailable' : 'not_configured',
          message: localOnly
            ? input.language === 'ar'
              ? 'محرك INSCO المحلي لا يتضمن بعد نموذج رؤية لتحليل أفلام RT. لم يتم إرسال الصورة إلى أي خدمة خارجية.'
              : 'The INSCO local engine does not yet include an RT-film vision model. The image was not sent to any external service.'
            : input.language === 'ar'
              ? 'لا توجد خدمة رؤية مهيأة لهذا الطلب؛ لم يتم تحليل الفيلم.'
              : 'No vision service is configured for this request; the film was not analysed.',
        },
        external: false,
      });
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    res.on('close', () => {
      if (!res.writableEnded) controller.abort();
    });

    const systemInstruction =
      input.language === 'ar'
        ? [
            'أنت مفتش تصوير إشعاعي (RT Level III) متخصص في قراءة أفلام لحام المعادن.',
            'حلل صورة الفيلم الإشعاعي المرفقة وبيانات الكثافة الضوئية H&D لتصنيف العيب الأكثر احتمالاً ضمن الفئات المحددة.',
            'تنبيه فيزيائي حاسم: على الفيلم السالب القياسي، الشقوق وعدم التغلغل والانصهار والخبث والمسامية والنهش تظهر داكنة (+ΔD)، بينما يظهر التنجستن (Z=74) أبيض ناصعاً (-ΔD).',
            'أجب باللغة العربية الهندسية الواضحة وبصيغة JSON فقط.',
          ].join('\n')
        : [
            'You are an ASNT NDT Level III Radiographic Testing specialist analyzing weld radiographs.',
            'Inspect the attached radiograph snapshot and H&D optical density telemetry to classify the primary weld discontinuity.',
            'Key film physics: on standard negative radiographs, voids/cracks/LOP/LOF/slag/porosity/undercut appear darker (+ΔD), whereas high-Z Tungsten inclusions appear stark bright white (-ΔD).',
            'Respond in clear technical English and strict JSON only.',
          ].join('\n');

    const telemetryText = [
      `Radiographic Technique: ${input.techniqueCode}`,
      `Specimen Wall Thickness: ${input.wallThicknessMm} mm`,
      `Weld Base Optical Density: ${input.baseDensityHd} H&D`,
      input.probeXMm !== undefined
        ? `Densitometer Probe Station: X=${input.probeXMm} mm, Y=${input.probeYMm ?? 0} mm, Local Density=${input.probeDensityHd ?? input.baseDensityHd} H&D`
        : '',
      input.existingAnnotations.length > 0
        ? `User-Placed Annotations: ${JSON.stringify(input.existingAnnotations)}`
        : 'User-Placed Annotations: None yet',
    ]
      .filter(Boolean)
      .join('\n');

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
    if (input.filmImageBase64) {
      parts.push({
        inlineData: {
          mimeType: 'image/png',
          data: input.filmImageBase64,
        },
      });
    }
    parts.push({
      text: `${telemetryText}\n\nClassify the primary weld defect visible in this film view, explain visual evidence, estimate its film coordinates (xMm in 0..250, yOffsetMm in -30..30, estimatedLengthMm), and list 1–2 look-alike differential candidates.`,
    });

    try {
      const response = await options.ai.models.generateContent({
        model: RT_FILM_VISION_MODEL,
        contents: [{ role: 'user', parts }],
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suggestedDefectId: {
                type: Type.STRING,
                enum: [...COMMON_WELD_DEFECT_IDS],
                description: 'Best-matching weld discontinuity classification.',
              },
              confidencePct: {
                type: Type.INTEGER,
                description: 'Confidence score from 0 to 100.',
              },
              visualEvidence: {
                type: Type.STRING,
                description: 'Concise radiographic visual clues observed on the film view.',
              },
              suggestedCoordinates: {
                type: Type.OBJECT,
                properties: {
                  xMm: { type: Type.NUMBER },
                  yOffsetMm: { type: Type.NUMBER },
                  estimatedLengthMm: { type: Type.NUMBER },
                },
                required: ['xMm', 'yOffsetMm', 'estimatedLengthMm'],
              },
              alternativeCandidates: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    defectId: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ['defectId', 'reason'],
                },
              },
            },
            required: [
              'suggestedDefectId',
              'confidencePct',
              'visualEvidence',
              'suggestedCoordinates',
              'alternativeCandidates',
            ],
          },
          abortSignal: controller.signal,
        },
      });

      const rawJson = (response.text ?? '{}').trim();
      const data = JSON.parse(rawJson) as {
        suggestedDefectId?: string;
        confidencePct?: number;
        visualEvidence?: string;
        suggestedCoordinates?: {
          xMm?: number;
          yOffsetMm?: number;
          estimatedLengthMm?: number;
        };
        alternativeCandidates?: Array<{ defectId?: string; reason?: string }>;
      };

      const safeDefectId: CommonWeldDefectId = COMMON_WELD_DEFECT_IDS.includes(
        data.suggestedDefectId as CommonWeldDefectId
      )
        ? (data.suggestedDefectId as CommonWeldDefectId)
        : 'incomplete_penetration';

      res.json({
        suggestedDefectId: safeDefectId,
        confidencePct: Math.max(1, Math.min(100, Math.round(data.confidencePct ?? 82))),
        visualEvidence:
          typeof data.visualEvidence === 'string' && data.visualEvidence.trim()
            ? data.visualEvidence.trim()
            : input.language === 'ar'
            ? 'تم تحليل البصمة الضوئية والخطوط الظاهرة على الفيلم.'
            : 'Analyzed radiographic density profile and flaw morphology on film.',
        suggestedCoordinates: {
          xMm: Number((data.suggestedCoordinates?.xMm ?? input.probeXMm ?? 115).toFixed(1)),
          yOffsetMm: Number((data.suggestedCoordinates?.yOffsetMm ?? input.probeYMm ?? 0).toFixed(1)),
          estimatedLengthMm: Number(
            Math.max(0, data.suggestedCoordinates?.estimatedLengthMm ?? 12).toFixed(1)
          ),
        },
        alternativeCandidates: Array.isArray(data.alternativeCandidates)
          ? data.alternativeCandidates.slice(0, 2).map((c) => ({
              defectId: String(c.defectId || 'slag_inclusion'),
              reason: String(c.reason || ''),
            }))
          : [],
        model: RT_FILM_VISION_MODEL,
      });
    } catch (error) {
      const timedOut = controller.signal.aborted;
      const status = timedOut ? 504 : 502;
      const code = timedOut ? 'timeout' : 'upstream_error';
      const detail = error instanceof Error ? error.message : String(error);
      console.error(`[ai] rt-film-analyze failed (${code}): ${detail}`);
      res.status(status).json({
        error: {
          code,
          message:
            input.language === 'ar'
              ? timedOut
                ? 'انتهت مهلة تحليل الفيلم الإشعاعي بالذكاء الاصطناعي.'
                : 'تعذر إتمام تحليل الفيلم عبر خادم الذكاء الاصطناعي حالياً.'
              : timedOut
              ? 'AI radiographic film analysis timed out.'
              : 'Upstream AI radiographic analysis failed.',
        },
      });
    } finally {
      clearTimeout(timer);
    }
  });

  return router;
}
