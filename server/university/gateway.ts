/**
 * بوابة الجامعة الروبوتية — the /api/university/* gateway. Express router:
 * the Rector's desk. Every route is honest about where its answer came from
 * (`scholarly` = public Crossref/OpenAlex metadata, `seed` = reviewed offline
 * archive) and everything collected lands as `pending-review`. No AI provider is called.
 */
import express, { Router, type Request, type Response } from 'express';
import { searchScholarlyResearch, type ScholarlyResearchResult } from '../ai/scholarlyResearch.js';
import { HOSTED_GATEWAY_URL, PAGES_SITE_ORIGIN } from '../../src/ai/pagesGateway.js';
import {
  UNIVERSITY_LIMITS,
  normaliseCollectRequest,
  normaliseOrganizeRequest,
  normaliseSynthesizeRequest,
  normaliseTeachRequest,
  type UniversityCollectedRecordPayload,
} from '../../src/ai/universityContract.js';
import {
  departmentById,
  UNIVERSITY_COLLECTORS,
  UNIVERSITY_NEURAL_CELLS,
  type PlatformAgentTargetId,
} from '../../src/data/university.js';
import {
  SEED_KNOWLEDGE,
  buildLabTeachingPack,
  mergeKnowledgeRecords,
  normaliseKnowledgeRecord,
  organizeKnowledgeRecords,
  type KnowledgeRecord,
} from '../../src/data/universityKnowledge.js';
import {
  appendRuntimeRecords,
  asRuntimeId,
  loadRuntimeArchive,
  replaceRuntimeRecords,
  storeBackend,
  storeIsWritable,
} from './store.js';
import { retrievalLog } from './retrievalLog.js';

export interface UniversityGatewayOptions {
  /** Public scholarly catalog lookup; injectable for deterministic tests. */
  scholarlySearch?: (query: string) => Promise<ScholarlyResearchResult>;
  ratePerMinute?: number;
}


/* ------------------ CORS (same posture as the AI gateway) ------------------ */
const ALLOWED_ORIGINS = [PAGES_SITE_ORIGIN, HOSTED_GATEWAY_URL];

function allowedOrigin(origin: string | undefined): string | null {
  if (!origin) return null;
  const extra = (process.env.AI_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);
  if (ALLOWED_ORIGINS.includes(origin) || extra.includes(origin)) return origin;
  if (/^https:\/\/inscondteg-[a-z0-9-]+-ndt-insco\.vercel\.app$/i.test(origin)) return origin;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return origin;
  return null;
}

/* ------------------------- tiny per-IP rate limiter ------------------------ */

interface RateBucket {
  windowStart: number;
  count: number;
}

function makeRateLimiter(limit: number) {
  const buckets = new Map<string, RateBucket>();
  return (key: string): boolean => {
    const now = Date.now();
    const bucket = buckets.get(key);
    if (!bucket || now - bucket.windowStart > 60_000) {
      buckets.set(key, { windowStart: now, count: 1 });
      return true;
    }
    if (bucket.count >= limit) return false;
    bucket.count += 1;
    return true;
  };
}

const clientKey = (req: Request): string =>
  (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);

const sendError = (res: Response, status: number, code: string, message: string) =>
  res.status(status).json({ error: { code, message } });

const asPayload = (record: KnowledgeRecord): UniversityCollectedRecordPayload => ({ ...record });

/* -------------------------------- router ---------------------------------- */

export function createUniversityRouter(options: UniversityGatewayOptions): Router {
  const router = Router();

  // The static Pages build calls this router cross-origin (to the hosted
  // gateway). Answer the preflight and grant exactly the project's own origins.
  router.use((req, res, next) => {
    res.setHeader('Vary', 'Origin');
    const origin = allowedOrigin(req.headers.origin);
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
      res.setHeader('Access-Control-Max-Age', '600');
    }
    if (req.method === 'OPTIONS') {
      res.status(origin ? 204 : 403).end();
      return;
    }
    next();
  });
  router.use(express.json({ limit: '64kb' }));
  const rateLimit = makeRateLimiter(Math.max(1, options.ratePerMinute ?? 10));
  const scholarlySearch = options.scholarlySearch ?? ((query: string) => searchScholarlyResearch(query));

  /** Seed + runtime, with runtime records rewritten to archive ids where needed. */
  const combinedPool = async (): Promise<KnowledgeRecord[]> => [
    ...SEED_KNOWLEDGE,
    ...(await loadRuntimeArchive()).map(asRuntimeId),
  ];

  /* ------------------------------- status -------------------------------- */
  router.get('/status', async (_req, res) => {
    res.json({
      configured: false,
      mode: 'not_configured',
      model: null,
      runtimeRecords: (await loadRuntimeArchive()).length,
      store: await storeBackend(),
      version: 'university-1',
    });
  });

  /* ------------------------------ archive -------------------------------- */
  router.get('/archive', async (_req, res) => {
    res.json({
      ok: true,
      records: (await loadRuntimeArchive()).map(asPayload),
      persisted: await storeIsWritable(),
      store: await storeBackend(),
    });
  });

  /* ------------------------------ collect -------------------------------- */
  router.post('/collect', async (req: Request, res: Response) => {
    if (!rateLimit(clientKey(req))) {
      return sendError(res, 429, 'rate_limited', 'Rate limit reached — wait a minute and try again.');
    }
    const bodyBytes = JSON.stringify(req.body ?? {}).length;
    if (bodyBytes > UNIVERSITY_LIMITS.maxRequestBytes) {
      return sendError(res, 413, 'payload_too_large', 'Request body is too large.');
    }
    const request = normaliseCollectRequest(req.body);
    if (!request) {
      return sendError(res, 400, 'bad_request', 'departmentId must be one of the 12 university specialisations.');
    }
    const department = departmentById(request.departmentId)!;
    const collector =
      UNIVERSITY_COLLECTORS.find(agent => agent.id === request.collectorId && agent.departmentId === department.id)
      ?? UNIVERSITY_COLLECTORS.find(agent => agent.departmentId === department.id)!;
    const isAr = request.language === 'ar';

    // Research retrieval uses only fixed public Crossref/OpenAlex metadata APIs.
    // No AI provider is called and no conversation history is transmitted.
    const focus = request.query?.trim() || (isAr ? department.ar : department.en);
    try {
      const research = await scholarlySearch(focus);
      const nowIso = new Date().toISOString();
      const collected: KnowledgeRecord[] = research.sources.map((source, index) => {
        const citation = `${source.title.replace(/^\[(?:Crossref|OpenAlex)\]\s*/, '')}${source.published ? ` (${source.published})` : ''}`;
        const detailEn = `Bibliographic metadata only. ${source.snippet || 'Verify the paper and its findings before educational use.'} Paper text and findings have not been reviewed.`;
        const detailAr = source.published
          ? `بيانات ببليوغرافية فقط؛ سنة النشر ${source.published}. يجب مراجعة البحث ونتائجه قبل استخدامه تعليميًا.`
          : 'بيانات ببليوغرافية فقط؛ يجب مراجعة البحث ونتائجه قبل استخدامه تعليميًا.';
        const record = normaliseKnowledgeRecord({
          titleAr: citation,
          titleEn: citation,
          summaryAr: detailAr,
          summaryEn: detailEn,
          keyPointsAr: [
            `قاعدة البيانات: ${source.provider === 'crossref' ? 'Crossref' : 'OpenAlex'}`,
            'لم يُسترجع نص البحث أو ملخصه؛ يلزم تحقق بشري من النتائج.',
          ],
          keyPointsEn: [
            `Metadata catalog: ${source.provider === 'crossref' ? 'Crossref' : 'OpenAlex'}`,
            'The paper text and abstract were not retrieved; a human must verify its findings.',
          ],
          sources: [{ title: citation, publisher: source.provider === 'crossref' ? 'Crossref' : 'OpenAlex', url: source.url }],
        }, {
          departmentId: department.id,
          collectedBy: collector.id,
          nowIso,
          sequence: index,
        });
        return record;
      }).filter((record): record is KnowledgeRecord => record !== null);

      if (collected.length === 0) {
        return sendError(res, 502, 'no_scholarly_results', isAr
          ? 'لم تُرجع فهارس Crossref وOpenAlex مراجع صالحة لهذا البحث. جرّب كلمات أدق.'
          : 'Crossref and OpenAlex returned no valid references for this search. Try more specific terms.');
      }

      // The archive is the shared knowledge pool: do not append the same DOI
      // again when a collector repeats a mission. New citations stay pending.
      const runtimeArchive = await loadRuntimeArchive();
      const knownUrls = new Set([
        ...SEED_KNOWLEDGE.flatMap(record => record.sources.map(source => source.url.toLowerCase())),
        ...runtimeArchive.flatMap(record => record.sources.map(source => source.url.toLowerCase())),
      ]);
      const freshCollected = collected.filter(record => {
        const citationUrl = record.sources[0]?.url.toLowerCase();
        if (!citationUrl || knownUrls.has(citationUrl)) return false;
        knownUrls.add(citationUrl);
        return true;
      });
      if (freshCollected.length === 0) {
        return res.json({
          ok: true,
          mode: 'scholarly',
          departmentId: department.id,
          collectorId: collector.id,
          persisted: await storeIsWritable(),
          message: {
            ar: 'كل المراجع التي عُثر عليها موجودة أصلًا في الأرشيف؛ لم تُضف نسخ مكررة.',
            en: 'All matching references are already in the archive; no duplicate copies were added.',
          },
          records: [],
        });
      }
      // Give new records archive codes and merge with shared knowledge.
      // Changes remain pending review and are never auto-approved.
      const { records: organised } = organizeKnowledgeRecords([
        ...SEED_KNOWLEDGE,
        ...runtimeArchive.map(asRuntimeId),
        ...freshCollected,
      ]);
      const collectedCoded = organised.filter(candidate => freshCollected.some(entry => entry.id === candidate.id));
      const saveResult = await appendRuntimeRecords(collectedCoded.map(asRuntimeId));
      return res.json({
        ok: true,
        mode: 'scholarly',
        departmentId: department.id,
        collectorId: collector.id,
        persisted: saveResult.persisted,
        message: {
          ar: `جُمعت ${collectedCoded.length} إحالات ببليوغرافية من Crossref وOpenAlex. لم يُجلب نص البحث أو تُستخلص نتائجه؛ كل سجل قيد المراجعة البشرية.`,
          en: `Collected ${collectedCoded.length} bibliographic references from Crossref and OpenAlex. Paper text and findings were not retrieved; every record requires human review.`,
        },
        records: collectedCoded.map(asPayload),
      });
    } catch (error) {
      console.warn('[university] scholarly catalog search failed:', error);
      return sendError(res, 502, 'scholarly_search_failed', isAr
        ? 'تعذر الاتصال بفهرسي الأبحاث الآن. لم تُرسل بيانات المحادثة إلى مزود ذكاء اصطناعي.'
        : 'The scholarly catalogs are unavailable right now. No conversation data was sent to an AI provider.');
    }
  });

  /* ---------------------------- synthesize ------------------------------- */
  router.post('/synthesize', async (req: Request, res: Response) => {
    if (!rateLimit(clientKey(req))) {
      return sendError(res, 429, 'rate_limited', 'Rate limit reached — wait a minute and try again.');
    }
    const request = normaliseSynthesizeRequest(req.body);
    if (!request) {
      return sendError(res, 400, 'bad_request', 'departmentId must be one of the 12 university specialisations.');
    }
    const department = departmentById(request.departmentId)!;
    const cell = UNIVERSITY_NEURAL_CELLS.find(candidate => candidate.departmentId === department.id)!;
    const isAr = request.language === 'ar';

    const pool = (await combinedPool()).filter(record => record.departmentId === department.id);
    const merged = mergeKnowledgeRecords(pool, cell.id);

    // Persist only what this department owns at runtime (rewritten to live ids).
    const runtimeOut = merged.records
      .filter(record => record.id.includes('-live-') || record.evolvedBy.includes(cell.id))
      .map(asRuntimeId);
    const saveResult = runtimeOut.length
      ? await replaceRuntimeRecords(department.id, runtimeOut)
      : { records: [], persisted: false, evicted: 0, kept: (await loadRuntimeArchive()).length };

    res.json({
      ok: true,
      mode: 'local',
      departmentId: department.id,
      cellId: cell.id,
      mergedCount: merged.mergedCount,
      persisted: saveResult.persisted,
      store: await storeBackend(),
      message: {
        ar: merged.mergedCount > 0
          ? `الخلية «${cell.ar}» دمجت ${merged.mergedCount} فرق مكررة ورفعت الإصدارات — والنتائج «قيد المراجعة».`
          : `الخلية «${cell.ar}» راجعت ${merged.records.length} سجلات — ولا مكرر يحتاج دمجًا.`,
        en: merged.mergedCount > 0
          ? `Cell «${cell.en}» merged ${merged.mergedCount} duplicate groups and bumped versions — results are «pending review».`
          : `Cell «${cell.en}» digested ${merged.records.length} records — no duplicates required merging.`,
      },
      records: merged.records.map(asPayload),
      changes: merged.changes,
    });
  });

  /* ------------------------------ organize ------------------------------- */
  router.post('/organize', async (req: Request, res: Response) => {
    if (!rateLimit(clientKey(req))) {
      return sendError(res, 429, 'rate_limited', 'Rate limit reached — wait a minute and try again.');
    }
    const request = normaliseOrganizeRequest(req.body);
    const organised = organizeKnowledgeRecords(await combinedPool());
    // Persist the runtime slice with the codes/statuses the audit produced.
    const runtimeOut = organised.records
      .filter(record => record.id.includes('-live-'))
      .map(asRuntimeId);
    if (runtimeOut.length) {
      const departments = [...new Set(runtimeOut.map(record => record.departmentId))];
      for (const departmentId of departments) {
        await replaceRuntimeRecords(
          departmentId,
          runtimeOut.filter(record => record.departmentId === departmentId)
        );
      }
    }

    res.json({
      ok: true,
      message: {
        ar: organised.codesAssigned > 0
          ? `«المُنظِّم» راجع ${organised.records.length} سجلًا، أسند ${organised.codesAssigned} كودًا جديدًا وأبقى ${organised.codesKept} كما هو.`
          : `«المُنظِّم» راجع ${organised.records.length} سجلًا — كل الأكواد مستقرة وصالحة.`,
        en: organised.codesAssigned > 0
          ? `The Organising robot audited ${organised.records.length} records, assigned ${organised.codesAssigned} new codes and kept ${organised.codesKept} stable.`
          : `The Organising robot audited ${organised.records.length} records — all codes stable and valid.`,
      },
      stats: organised.stats,
      actions: organised.actions,
      codesAssigned: organised.codesAssigned,
      codesKept: organised.codesKept,
    });
  });

  /* -------------------------------- teach -------------------------------- */
  router.post('/lab/teach', async (req: Request, res: Response) => {
    if (!rateLimit(clientKey(req))) {
      return sendError(res, 429, 'rate_limited', 'Rate limit reached — wait a minute and try again.');
    }
    const request = normaliseTeachRequest(req.body);
    if (!request) {
      return sendError(res, 400, 'bad_request', 'departmentId and targetId must be valid university specialisations and platform agents.');
    }
    const isAr = request.language !== 'en';
    const pool = (await combinedPool()).filter(record => record.departmentId === request.departmentId);
    const runtimeUsed = pool.filter(record => record.id.includes('-live-')).length;
    const pack = buildLabTeachingPack(request.departmentId, request.targetId as PlatformAgentTargetId, pool);
    if (!pack) {
      return sendError(res, 422, 'no_materials', isAr ? 'لا توجد مادة كافية لتوليد حزمة التعليم.' : 'Not enough material to build a teaching pack.');
    }
    // Honest provenance: `seed` means the Lab ran offline (it always does) —
    // `materials` says whether live pending-review records fed the pack too.
    res.json({
      ok: true,
      mode: 'seed',
      materials: runtimeUsed > 0 ? 'seed_and_runtime' : 'seed',
      runtimeMaterials: runtimeUsed,
      pack,
    });
  });

  // 404 for unknown /api/university/* paths: say it plainly.
  /* ------------------- retrieval audit (what fed the agents) ------------------- */
  // Aggregates + the last entries only — never the question text an engineer typed.
  router.get('/retrieval/status', (_req, res) => {
    res.json({ ok: true, version: 'retrieval-1', ...retrievalLog.stats() });
  });

  router.use((_req, res) => sendError(res, 404, 'not_found', 'Unknown university endpoint.'));

  return router;
}

