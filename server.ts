/** Serves the INSCO site, AI/RFQ gateways, and the private admin API. */
import express from 'express';
import type { Request, Response } from 'express';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel, Type, type FunctionDeclaration } from '@google/genai';
import {
  AGENT_ENDPOINTS,
  AGENT_MODELS,
  normaliseChatGptStreamRequest,
  normaliseCommunityAssistRequest,
  normaliseSafeExternalUrl,
  normaliseSiteManagerRequest,
  normaliseUserCopilotRequest,
  type ChatGptGroundingSource,
  type ChatGptReasoningArchitecture,
  type ChatGptStreamEvent,
  type CommunityAssistResponse,
  type SiteManagerResponse,
  type UserCopilotResponse,
} from './src/ai/agentsContract.js';
import {
  encodeSse,
  failureMessage,
  latestQuestion,
  normaliseTutorRequest,
  TUTOR_ENDPOINTS,
  TUTOR_LIMITS,
  TUTOR_MODELS,
  TutorCitation,
  TutorErrorCode,
  TutorFailure,
  TutorMeta,
  TutorMode,
  TutorStatus,
} from './src/ai/contract.js';

import { answerCopilot, answerSiteManager, answerCommunity, copilotSearchQuery } from './src/ai/agentBrain.js';
import { searchPrivateKnowledge } from './server/ai/privateKnowledge.js';
import { universityKnowledgeHits, formatUniversityHits } from './server/university/agentsKnowledge.js';
import { buildIndex, searchLibrary, type SearchHit } from './src/ai/search.js';
import { getCorpus } from './src/ai/corpus.js';
import { LocalLearningStore } from './server/ai/localLearning.js';
import { BRAIN_MODEL, resolveAiProvider } from './src/ai/brain/index.js';
import { composeSelfAnswer } from './src/ai/selfAnswer.js';
import { composeTutorAnswer } from './src/ai/brain/compose.js';
import { isModelMissing, streamTutorText, TutorAiClient, TutorTransportMode } from './src/ai/transport.js';
import { buildTutorLibrary, type TutorLibrary } from './server/tutor/library.js';
import { createOperations } from './server/admin/operations.js';
import { createUniversityRouter } from './server/university/gateway.js';
import { createChatGptStreamRouter } from './server/ai/chatgptStream.js';
import { createRtFilmAnalyzeRouter } from './server/ai/rtFilmAnalyzeRouter.js';
import { createAiCorsMiddleware } from './server/ai/cors.js';
import {
  buildArchitectureBlueprint,
  buildResponseLogicContract,
  buildTrainedKnowledgeContext,
  selectAdaptiveArchitecture,
} from './server/ai/cognitiveArchitecture.js';

dotenv.config();

/**
 * The same library selection the serverless gateway uses: the reviewed corpus if it has
 * anything, the academy corpus if it does not, nothing if both are empty — and the answer
 * says which one it used.
 *
 * This file kept a reviewed-only loader after the gateway moved on, so the standalone
 * server reported `documents: 0` (and stayed silent) where production answered from the
 * academy corpus, and the tutor-review tests caught the difference.
 */
type AiLibraryModule = TutorLibrary & { reviewedDocuments: number };
let aiLibraryPromise: Promise<AiLibraryModule> | null = null;

function loadAiLibrary(): Promise<AiLibraryModule> {
  aiLibraryPromise ??= Promise.resolve().then(() => {
    const built = buildTutorLibrary(
      file => readFileSync(path.join(siteRoot, 'edb', file), 'utf8'),
      { allowAcademyFallback: process.env.TUTOR_ALLOW_ACADEMY_FALLBACK !== 'false' }
    );
    if (built.failure) console.error('[ai] reviewed library unavailable:', built.failure);
    return { ...built.library, reviewedDocuments: built.reviewedDocuments };
  });
  return aiLibraryPromise;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const isProduction = process.env.NODE_ENV === 'production';
const siteRoot = path.join(__dirname, !isProduction ? 'public' : existsSync(path.join(__dirname, 'dist')) ? 'dist' : 'docs');
const trustedProxies = process.env.TRUST_PROXY?.trim();
if (trustedProxies) app.set('trust proxy', trustedProxies);

/* ------------------------------------------------------------------ */
/* configuration                                                       */
/* ------------------------------------------------------------------ */

const AI_PROVIDER = resolveAiProvider(process.env);
const EXTERNAL_AI_ENABLED = AI_PROVIDER !== 'local';
const LOCAL_ONLY = AI_PROVIDER === 'local';
const API_KEY = EXTERNAL_AI_ENABLED
  ? (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim()
  : '';
const LIVE_SEARCH_OPT_IN = String(process.env.AI_LIVE_SEARCH_ENABLED ?? '').trim().toLowerCase() === 'true';
const CHATGPT_API_KEY = API_KEY || (LIVE_SEARCH_OPT_IN
  ? (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim()
  : '');
const localLearning = new LocalLearningStore();
const localFeedbackDocumentIds = new Set(getCorpus().map(document => document.id));
const MODEL_CHAIN: string[] = [
  (process.env.TUTOR_MODEL || '').trim() || TUTOR_MODELS.primary,
  ...TUTOR_MODELS.fallbacks,
];
const DAILY_BUDGET = Math.max(1, parseInt(process.env.TUTOR_DAILY_LIMIT || '300', 10));
const PER_MINUTE = Math.max(1, parseInt(process.env.TUTOR_RATE_PER_MINUTE || '10', 10));
const PER_DAY = Math.max(1, parseInt(process.env.TUTOR_RATE_PER_DAY || '200', 10));
// Local retrieval spends no provider quota; retain only an abuse ceiling.
const LOCAL_PER_MINUTE = Math.max(PER_MINUTE, parseInt(process.env.LOCAL_RATE_PER_MINUTE || '45', 10));
const LOCAL_PER_DAY = Math.max(PER_DAY, parseInt(process.env.LOCAL_RATE_PER_DAY || '5000', 10));
const REQUEST_TIMEOUT_MS = Math.max(5000, parseInt(process.env.TUTOR_TIMEOUT_MS || '45000', 10));
// `interactions` is Google's current primary interface (2026). `legacy` keeps the
// old models.generateContentStream path for an old key/project. `auto` tries the
// Interactions API first and falls back once if the endpoint is unavailable.
const API_MODE = (process.env.TUTOR_API_MODE || 'auto').trim().toLowerCase();

let clientInitError = '';
const ai: GoogleGenAI | null = API_KEY
  ? (() => {
      try {
        return new GoogleGenAI({
          apiKey: API_KEY,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });
      } catch (error) {
        clientInitError = 'client_init_failed';
        console.error('[ai] Tutor client initialization failed.');
        return null;
      }
    })()
  : null;
// Dedicated ChatGPT client for the narrow live-search opt-in. The tutor and other
// gateways continue to use `ai` and remain local unless AI_EXTERNAL_ENABLED is true.
const chatAi: GoogleGenAI | null = CHATGPT_API_KEY
  ? ai ?? (() => {
      try {
        return new GoogleGenAI({
          apiKey: CHATGPT_API_KEY,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });
      } catch {
        return null;
      }
    })()
  : null;

/* ------------------------------------------------------------------ */
/* rate limiting + budget                                              */
/* ------------------------------------------------------------------ */

interface Bucket {
  minuteStart: number;
  minuteCount: number;
  dayStart: number;
  dayCount: number;
}

const buckets = new Map<string, Bucket>();
let globalDayStart = new Date().toISOString().slice(0, 10);
let globalCount = 0;

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

type LimitResult = { allowed: true } | { allowed: false; failure: TutorFailure };

function takeToken(ip: string, externalCall = !LOCAL_ONLY): LimitResult {
  const now = Date.now();
  const dayKey = todayKey();
  if (dayKey !== globalDayStart) {
    globalDayStart = dayKey;
    globalCount = 0;
    buckets.clear();
  }
  if (externalCall && globalCount >= DAILY_BUDGET) {
    return { allowed: false, failure: { code: 'budget_exhausted', message: 'Daily tutor budget reached' } };
  }
  const bucket = buckets.get(ip) ?? { minuteStart: now, minuteCount: 0, dayStart: now, dayCount: 0 };
  if (now - bucket.minuteStart >= 60_000) {
    bucket.minuteStart = now;
    bucket.minuteCount = 0;
  }
  if (now - bucket.dayStart >= 86_400_000) {
    bucket.dayStart = now;
    bucket.dayCount = 0;
  }
  const perMinute = externalCall ? PER_MINUTE : LOCAL_PER_MINUTE;
  const perDay = externalCall ? PER_DAY : LOCAL_PER_DAY;
  if (bucket.minuteCount >= perMinute) {
    buckets.set(ip, bucket);
    return { allowed: false, failure: { code: 'rate_limited', message: 'Too many requests this minute', retryAfterSeconds: 60 } };
  }
  if (bucket.dayCount >= perDay) {
    buckets.set(ip, bucket);
    return { allowed: false, failure: { code: 'rate_limited', message: 'Daily limit for this client', retryAfterSeconds: 3600 } };
  }
  bucket.minuteCount += 1;
  bucket.dayCount += 1;
  buckets.set(ip, bucket);
  if (externalCall) globalCount += 1;
  return { allowed: true };
}

/**
 * Must cover every `TutorErrorCode`, or the type-check fails — which is how this map came
 * to light: `key_rejected` and `model_busy` were added to the contract, and this second
 * copy of the gateway kept the old six.
 */
const STATUS_CODE: Record<TutorErrorCode, number> = {
  not_configured: 503,
  invalid_request: 400,
  rate_limited: 429,
  budget_exhausted: 429,
  timeout: 504,
  key_rejected: 502,
  model_busy: 503,
  upstream_error: 502,
};

/* ------------------------------------------------------------------ */
/* prompt assembly                                                     */
/* ------------------------------------------------------------------ */

const SYSTEM: Record<'ar' | 'en', string> = {
  ar: [
    'أنت مدرّس في أكاديمية إنسكو للفحص غير الإتلافي (NDT) والمعالجة الحرارية.',
    'قواعد ملزمة:',
    '1) أجب فقط من المقاطع المرفقة التي اجتازت المراجعة. إن لم يكفِ السياق فقل بصراحة: «لا أجد هذا في مكتبة إنسكو» واقترح ما يمكن البحث عنه.',
    '2) لا تخترع نص بند كود ولا رقم بند ولا نسبة قبول. عند ذكر كود، اذكر رقم البند فقط إن ورد في المقاطع.',
    '3) بعد كل فكرة استشهد بمعرّف المقطع بين قوسين مربعين مثل [edb-course-nde-ut#p3].',
    '4) هذه مادة دراسة ذاتية، وليست شهادة ولا تأهيلاً. لا تدّعِ اعتماداً من ASNT أو ISO.',
    '5) للتعلّم فقط. لا تصدر قرار قبول أو رفض أو صلاحية تشغيل، ولا تعطِ إعدادات ميدانية. أحِل ذلك للإجراء المكتوب والمهندس المختص.',
    '6) اكتب عربياً هندسياً واضحاً، بفقرات قصيرة، وبنقاط عند التعداد. لا تكرر السؤال.',
  ].join('\n'),
  en: [
    'You are a tutor at the INSCO academy for non-destructive testing and heat treatment.',
    'Binding rules:',
    '1) Answer only from the provided reviewed passages. If the context is insufficient, say plainly "I cannot find this in the INSCO library" and suggest what to search for.',
    '2) Never invent code clause text, clause numbers or acceptance percentages. Cite a clause number only when it appears in the passages.',
    '3) After each claim, cite the passage id in square brackets, e.g. [edb-course-nde-ut#p3].',
    '4) This is self-study material, not a certificate or a qualification. Never claim ASNT or ISO accreditation.',
    '5) Do not decide acceptance, operational readiness or field settings. Refer those decisions to the applicable written procedure and qualified engineer.',
    '6) Write clear technical English in short paragraphs, using bullets for lists. Do not restate the question.',
  ].join('\n'),
};

const MODE_HINT: Record<string, { ar: string; en: string }> = {
  explain: { ar: 'اشرح المفهوم من الأساس مع مثال عددي إن أمكن.', en: 'Explain from first principles, with a worked number if possible.' },
  compare: { ar: 'قارن بين الطريقتين/الحالتين في جدول أو نقاط، واذكر متى تُستخدم كل واحدة.', en: 'Compare the two methods/cases in a table or bullets, and say when each applies.' },
  code: { ar: 'اذكر مرجع التعلّم وحدود المقطع. لا تحدد بند قبول لمشروع فعلي.', en: 'Identify the study reference and its limits; do not specify a code acceptance criterion for a real job.' },
  practice: { ar: 'اطرح سؤالاً تدريبياً واحداً ثم حلّه خطوة بخطوة.', en: 'Pose one practice question, then solve it step by step.' },
};

/**
 * `reviewed` is not decoration: the reader is told which corpus a passage came from, and an
 * academy passage must never be presented as a reviewed one.
 */
function toCitation(hit: SearchHit, reviewed: boolean): TutorCitation {
  const document = hit.document;
  return {
    id: document.id,
    kind: document.kind,
    title: document.title,
    bookId: document.bookId,
    pageNumber: document.pageNumber,
    courseId: document.courseId,
    score: Math.round(hit.score * 100) / 100,
    reviewed,
    ...(document.sourceUrl ? { url: document.sourceUrl } : {}),
    ...(document.id.startsWith('drive:') ? { sourceType: 'private-drive' as const }
      : document.id.startsWith('kb-') ? { sourceType: document.id.includes('-live-') ? 'university-live' as const : 'university-seed' as const }
      : { sourceType: 'site-library' as const }),
  };
}

function buildContext(hits: SearchHit[], language: 'ar' | 'en'): string {
  const blocks: string[] = [];
  let budget = TUTOR_LIMITS.contextChars;
  for (const hit of hits) {
    const document = hit.document;
    const heading = `[${document.id}] ${document.title[language] || document.title.ar} — ${
      document.pageNumber ? `${document.bookId} p${document.pageNumber}` : document.kind
    }`;
    const body = (document.text[language] || document.text.ar || '').replace(/\s+/g, ' ').trim();
    const slice = body.slice(0, Math.max(400, Math.floor(budget / Math.max(1, hits.length))));
    if (slice.length < 40) continue;
    blocks.push(`${heading}\n${slice}`);
    budget -= slice.length + heading.length;
    if (budget <= 0) break;
  }
  return blocks.join('\n\n---\n\n');
}

/* ------------------------------------------------------------------ */
/* model calls                                                         */
/* ------------------------------------------------------------------ */

function streamFromModel(
  prompt: string,
  system: string,
  signal: AbortSignal
): AsyncGenerator<string, void, unknown> {
  if (!ai) throw new Error('AI client is not configured');
  return streamTutorText(ai as unknown as TutorAiClient, {
    prompt,
    system,
    signal,
    models: MODEL_CHAIN,
    mode: (API_MODE as TutorTransportMode) || 'auto',
    maxOutputTokens: TUTOR_LIMITS.outputTokens,
    log: message => console.warn(message),
  });
}

/* ------------------------------------------------------------------ */
/* routes                                                              */
/* ------------------------------------------------------------------ */

app.disable('x-powered-by');
app.use('/api/ai', createAiCorsMiddleware());

// Mount the operations API before the general parser, AI, and static routes.
const operations = await createOperations(process.env, { production: isProduction, baseDir: __dirname, tutorConfigured: Boolean(ai) });
app.use(operations.router);
app.use(express.json({ limit: '6mb' }));

/* ------------------------------- جامعة إنسكو الروبوتية ----------------------
 * The Robotic University for industrial construction: twelve specialisations,
 * internet collectors per specialisation, neural cells, the Organising robot
 * and «المعمل» — the AI-agent teaching unit. Read-through is honest about
 * public scholarly catalog metadata vs reviewed-archive sources; no AI provider is used.
 * ------------------------------------------------------------------------ */
const UNIVERSITY_RATE = Math.max(1, parseInt(process.env.UNIVERSITY_RATE_PER_MINUTE || '10', 10));
app.use('/api/university', createUniversityRouter({
  ratePerMinute: UNIVERSITY_RATE,
}));

app.post(TUTOR_ENDPOINTS.feedback, (req: Request, res: Response) => {
  const body = req.body && typeof req.body === 'object' ? req.body as Record<string, unknown> : {};
  const rating = body.rating;
  const citationIds = Array.isArray(body.citationIds)
    ? body.citationIds.filter((id): id is string => typeof id === 'string')
    : [];
  const feedbackId = typeof body.feedbackId === 'string' ? body.feedbackId : '';
  if (rating !== 'helpful' && rating !== 'not_helpful') {
    res.status(400).json({ error: { code: 'invalid_feedback', message: 'Choose helpful or not_helpful.' } });
    return;
  }
  const limit = takeToken(req.ip || req.socket.remoteAddress || 'unknown');
  if (!limit.allowed) {
    if (limit.failure.code === 'rate_limited' && limit.failure.retryAfterSeconds) {
      res.setHeader('Retry-After', String(limit.failure.retryAfterSeconds));
    }
    res.status(429).json({ error: { code: limit.failure.code, message: failureMessage(limit.failure.code, 'en') } });
    return;
  }
  const result = localLearning.record({
    rating,
    citationIds,
    feedbackId,
    allowedDocumentIds: localFeedbackDocumentIds,
  });
  res.setHeader('Cache-Control', 'no-store');
  if (!result.accepted) {
    res.status(400).json({ error: { code: 'invalid_feedback', message: 'Feedback must reference known public INSCO library citations.' } });
    return;
  }
  res.status(202).json({ accepted: true, duplicate: result.duplicate, appliedTo: result.appliedTo, persistence: result.persistence });
});

app.get(TUTOR_ENDPOINTS.status, async (_req: Request, res: Response) => {
  const library = await loadAiLibrary();
  const localReady = LOCAL_ONLY && library.documents > 0;
  const configured = localReady || Boolean(ai);
  const status: TutorStatus = {
    configured,
    reason: configured ? 'ok' : clientInitError ? 'client_init_failed' : 'no_corpus',
    provider: AI_PROVIDER,
    external: !LOCAL_ONLY,
    localFirst: LOCAL_ONLY,
    fallbackAvailable: EXTERNAL_AI_ENABLED && Boolean(ai),
    brain: { model: BRAIN_MODEL, documents: library.documents },
    model: LOCAL_ONLY ? BRAIN_MODEL : MODEL_CHAIN[0],
    deepModel: LOCAL_ONLY ? BRAIN_MODEL : TUTOR_MODELS.deep,
    limits: TUTOR_LIMITS,
    retrieval: {
      documents: library.documents,
      ready: library.documents > 0,
      source: library.source,
      ...(library.reviewedDocuments > 0 ? { reviewed: library.reviewedDocuments } : {}),
    },
    transport: LOCAL_ONLY ? 'local' : API_MODE,
    learning: localLearning.stats(),
  };
  res.setHeader('Cache-Control', 'no-store');
  res.json(status);
});

interface TutorPayload {
  question: string;
  language: 'ar' | 'en';
  mode: TutorMode;
  citations: TutorCitation[];
  confident: boolean;
  /** Which corpus answered: the reviewed one, the academy one, or neither. */
  source: TutorLibrary['source'] | 'private-drive' | 'mixed' | 'university';
  hits: SearchHit[];
  documents: number;
  prompt: string;
  system: string;
}

async function privateKnowledgeHits(question: string, token?: string): Promise<SearchHit[]> {
  const documents = await searchPrivateKnowledge(question, token);
  if (!documents.length) return [];
  const index = buildIndex(documents);
  const result = searchLibrary(question, {
    index,
    limit: TUTOR_LIMITS.passages,
    minScore: TUTOR_LIMITS.minScore,
  });
  return result.confident ? result.hits : [];
}

async function prepare(body: unknown, res: Response, idToken?: string): Promise<TutorPayload | null> {
  const parsed = normaliseTutorRequest(body);
  if (!parsed.ok || !parsed.value) {
    res.status(STATUS_CODE.invalid_request).json({
      error: { code: 'invalid_request', message: parsed.errors.join('; ') },
    });
    return null;
  }
  const library = await loadAiLibrary();
  const request = parsed.value;
  const question = latestQuestion(request);
  const publicHits = library.retrieve(question);
  const privateHits = await privateKnowledgeHits(question, idToken);
  // The Robotic University archive is the third retrieval source: reviewed seed
  // records plus clearly-labelled live ones — never blended into "site-library".
  const universityHits = await universityKnowledgeHits(question, { role: 'tutor', limit: 3 });
  const universityById = new Map(universityHits.map(hit => [hit.document.id, hit]));
  const learnedPublicHits = localLearning.rankHits([...publicHits, ...universityHits]);
  const hits = [...learnedPublicHits, ...privateHits].sort((a, b) => b.score - a.score).slice(0, TUTOR_LIMITS.passages);
  const inContextUniversity = hits.filter(hit => universityById.has(hit.document.id)).length;
  const citations = hits.map(hit => {
    const university = universityById.get(hit.document.id);
    if (university) {
      return { ...toCitation(hit, university.reviewed), sourceType: university.sourceType };
    }
    return toCitation(hit, library.source === 'reviewed' && library.reviewedDocuments > 0 && !hit.document.id.startsWith('drive:'));
  });
  const source: TutorPayload['source'] = privateHits.length
    ? ((publicHits.length + inContextUniversity) > 0 ? 'mixed' : 'private-drive')
    : inContextUniversity
      ? (publicHits.length ? 'mixed' : 'university')
      : library.source;
  const context = buildContext(hits, request.language);
  const confident = Boolean(context);
  const hint = MODE_HINT[request.mode]?.[request.language] ?? '';
  const uniNote = inContextUniversity
    ? request.language === 'ar'
      ? ' ويتضمن السياق أيضًا مقاطع من أرشيف الجامعة الروبوتية — السجلات الحية «قيد المراجعة» غير معتمدة ولا تُقدَّم كمرجع نهائي.'
      : ' The context also includes INSCO Robotic University passages — live "pending review" items are unverified and must not be presented as an approved reference.'
    : '';
  const header =
    (request.language === 'ar'
      ? 'مقاطع من مكتبة إنسكو (استخدم معرّفاتها في الاستشهاد):'
      : 'Passages from the INSCO library (cite these ids):') + uniNote;
  const prompt = confident
    ? `${header}\n\n${context}\n\n---\n\n${hint}\n\n${
        request.language === 'ar' ? 'السؤال' : 'Question'
      }: ${question}`
    : `${hint}\n\n${request.language === 'ar' ? 'السؤال' : 'Question'}: ${question}`;

  const history = request.messages
    .slice(0, -1)
    .map(message => `${message.role === 'assistant' ? 'Tutor' : 'Student'}: ${message.content}`)
    .join('\n');

  return {
    question,
    language: request.language,
    mode: request.mode,
    citations,
    confident,
    source,
    hits,
    documents: library.documents + privateHits.length,
    prompt: history ? `${history}\n\n${prompt}` : prompt,
    system: `${SYSTEM[request.language]}\n\n${hint}`,
  };
}

async function handleTutor(req: Request, res: Response, streaming: boolean): Promise<void> {
  // Validate first: a malformed body must be a 400 and must not spend quota.
  const payload = await prepare(req.body, res, bearerToken(req));
  if (!payload) return;

  const limit = takeToken(req.ip || req.socket.remoteAddress || 'unknown');
  if (!limit.allowed) {
    const failure = limit.failure;
    if (failure.code === 'rate_limited' && failure.retryAfterSeconds) {
      res.setHeader('Retry-After', String(failure.retryAfterSeconds));
    }
    res.status(STATUS_CODE[failure.code]).json({
      error: { ...failure, message: failureMessage(failure.code, payload.language) },
    });
    return;
  }

  if (!ai || payload.source === 'private-drive' || payload.source === 'mixed') {
    // Private Drive material is never sent to an external model provider. Without a key,
    // the public library path is likewise composed from retrieved passages only.
    const privatePassages = payload.hits.filter(hit => hit.document.id.startsWith('drive:')).length;
    const localAnswer = privatePassages > 0
      ? composeSelfAnswer({
          question: payload.question,
          language: payload.language,
          hits: payload.hits,
          corpusSize: payload.documents,
          privatePassages,
        })
      : composeTutorAnswer({
          question: payload.question,
          hits: payload.hits,
          language: payload.language,
          mode: payload.mode,
        });
    if (!localAnswer) {
      const emptyLibrary = payload.source === 'none';
      const message = payload.language === 'ar'
        ? emptyLibrary
          ? 'لا توجد مادة مطابقة في مكتبة الموقع. راجع مراجع الأكاديمية أو اطرح السؤال على مختص مؤهل.'
          : 'لا توجد مقاطع مطابقة لسؤالك في مادة الأكاديمية. أعد صياغته بمصطلح أدق أو راجع مراجع الأكاديمية.'
        : emptyLibrary
          ? 'The site library has no matching material. Consult the academy references or a qualified specialist.'
          : 'No passage in the academy material matches this question. Rephrase it with a more specific term.';
      const meta: TutorMeta = {
        model: BRAIN_MODEL, citations: [], retrieved: 0, confident: false, elapsedMs: 0,
        source: payload.source, provider: 'local',
      };
      res.setHeader('Cache-Control', 'no-store');
      if (!streaming) { res.json({ text: message, content: message, meta }); return; }
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.end(encodeSse({ type: 'meta', meta }) + encodeSse({ type: 'delta', text: message }) + encodeSse({ type: 'done' }));
      return;
    }
    const meta: TutorMeta = {
      model: BRAIN_MODEL,
      citations: payload.citations,
      retrieved: payload.citations.length,
      confident: payload.confident,
      elapsedMs: 0,
      source: payload.source,
      provider: 'local',
      kind: 'library',
      steps: 'steps' in localAnswer
        ? localAnswer.steps
        : payload.language === 'ar'
          ? [`استرجعت ${payload.hits.length} مقاطع ذات صلة من مكتبة الموقع.`, `صغت الإجابة من ${localAnswer.sentences} جمل موثقة وأرفقت معرّف مصدر كل جملة.`]
          : [`Retrieved ${payload.hits.length} relevant passages from the site library.`, `Composed the answer from ${localAnswer.sentences} sourced sentences and attached each passage id.`],
    };
    res.setHeader('Cache-Control', 'no-store');
    if (!streaming) { res.json({ text: localAnswer.text, content: localAnswer.text, meta }); return; }
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.end(encodeSse({ type: 'meta', meta }) + encodeSse({ type: 'delta', text: localAnswer.text }) + encodeSse({ type: 'done' }));
    return;
  }


  // Fail closed in both protocols, including the legacy JSON endpoint.
  if (!payload.confident) {
    // The same two sentences the serverless gateway uses: an empty library and a library
    // with no matching passage are different facts and must not share one message.
    const emptyLibrary = payload.source === 'none';
    const message = payload.language === 'ar'
      ? emptyLibrary
        ? 'لا توجد مادة مطابقة في مكتبة الموقع. راجع مراجع الأكاديمية أو اطرح السؤال على مختص مؤهل.'
        : 'لا توجد مقاطع مطابقة لسؤالك في مادة الأكاديمية. أعد صياغته بمصطلح أدق أو راجع مراجع الأكاديمية.'
      : emptyLibrary
        ? 'The site library has no matching material. Consult the academy references or a qualified specialist.'
        : 'No passage in the academy material matches this question. Rephrase it with a more specific term.';
    const meta = { model: MODEL_CHAIN[0], citations: [], retrieved: 0, confident: false, elapsedMs: 0, source: payload.source };
    res.setHeader('Cache-Control', 'no-store');
    if (!streaming) { res.json({ text: message, content: message, meta }); return; }
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.end(encodeSse({ type: 'meta', meta }) + encodeSse({ type: 'delta', text: message }) + encodeSse({ type: 'done' }));
    return;
  }

  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  // `req` emits 'close' as soon as its body is consumed, which would abort every
  // call. The response closing before it finished is the real client disconnect.
  res.on('close', () => {
    if (!res.writableEnded) controller.abort();
  });

  const meta = {
    model: MODEL_CHAIN[0],
    citations: payload.citations,
    retrieved: payload.citations.length,
    confident: payload.confident,
    elapsedMs: 0,
    source: payload.source,
  };

  if (!streaming) {
    try {
      let text = '';
      for await (const delta of streamFromModel(payload.prompt, payload.system, controller.signal)) {
        text += delta;
      }
      res.json({ text, content: text, meta: { ...meta, elapsedMs: Date.now() - started } });
    } catch (error) {
      const timedOut = controller.signal.aborted;
      const code: TutorErrorCode = timedOut ? 'timeout' : 'upstream_error';
      console.error('[ai] Tutor request failed:', code);
      res.status(STATUS_CODE[code]).json({ error: { code, message: failureMessage(code, payload.language) } });
    } finally {
      clearTimeout(timer);
    }
    return;
  }

  res.status(200);
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  res.write(encodeSse({ type: 'meta', meta }));

  try {
    for await (const delta of streamFromModel(payload.prompt, payload.system, controller.signal)) {
      res.write(encodeSse({ type: 'delta', text: delta }));
    }
    res.write(encodeSse({ type: 'done' }));
  } catch (error) {
    const timedOut = controller.signal.aborted;
    const code: TutorErrorCode = timedOut ? 'timeout' : 'upstream_error';
    console.error('[ai] Tutor stream failed:', code);
    res.write(encodeSse({ type: 'error', error: { code, message: failureMessage(code, payload.language) } }));
    res.write(encodeSse({ type: 'done' }));
  } finally {
    clearTimeout(timer);
    res.end();
  }
}

app.post(TUTOR_ENDPOINTS.tutor, (req, res) => {
  void handleTutor(req, res, true);
});

// Legacy path: JSON only, and it answers with both `text` and `content` so a
// cached bundle built before the contract fix keeps working.
app.post(TUTOR_ENDPOINTS.legacyTutor, (req, res) => {
  void handleTutor(req, res, false);
});

/* ------------------------------------------------------------------ */
/* Dual AI Agents & INSCO Community Copilot                            */
/* ------------------------------------------------------------------ */

async function generateStructuredAgentJson<T>(params: {
  prompt: string;
  systemInstruction: string;
  responseSchema: Record<string, unknown>;
  signal: AbortSignal;
}): Promise<{ data: T; model: string }> {
  if (!ai) throw new Error('AI client is not configured');
  const candidates = [AGENT_MODELS.primary, AGENT_MODELS.fallback];
  let lastError: unknown = null;

  for (const model of candidates) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: params.prompt,
        config: {
          systemInstruction: params.systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: params.responseSchema as never,
          abortSignal: params.signal,
        },
      });
      const rawText = (response.text || '').trim();
      if (!rawText) {
        throw new Error('Model returned empty structured payload');
      }
      const parsed = JSON.parse(rawText) as T;
      return { data: parsed, model };
    } catch (err) {
      lastError = err;
      if (params.signal.aborted) throw err;
      if (isModelMissing(err)) {
        console.warn(`[ai] agent model ${model} unavailable, trying fallback`);
        continue;
      }
      throw err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('All agent models failed');
}

function guardAgentPreconditions(req: Request, res: Response, lang: 'ar' | 'en'): boolean {
  const limit = takeToken(req.ip || req.socket.remoteAddress || 'unknown');
  if (!limit.allowed) {
    const failure = limit.failure;
    if (failure.code === 'rate_limited' && failure.retryAfterSeconds) {
      res.setHeader('Retry-After', String(failure.retryAfterSeconds));
    }
    res.status(STATUS_CODE[failure.code]).json({
      error: { ...failure, message: failureMessage(failure.code, lang) },
    });
    return false;
  }

  // The shared stream router supplies the deterministic local copilot when no
  // external model is available. Do not turn a missing key into an early 503 here.
  return true;
}

function guardChatGptRateLimit(req: Request, res: Response, lang: 'ar' | 'en'): boolean {
  const body = req.body && typeof req.body === 'object' ? req.body as Record<string, unknown> : {};
  const mode = typeof body.mode === 'string' ? body.mode : '';
  const liveSearchRequest = body.webSearchEnabled === true || mode === 'web_search' || mode === 'deep_research';
  const externalCall = !LOCAL_ONLY || (LIVE_SEARCH_OPT_IN && liveSearchRequest);
  const limit = takeToken(req.ip || req.socket.remoteAddress || 'unknown', externalCall);
  if (limit.allowed) return true;
  const failure = limit.failure;
  if (failure.code === 'rate_limited' && failure.retryAfterSeconds) {
    res.setHeader('Retry-After', String(failure.retryAfterSeconds));
  }
  res.status(STATUS_CODE[failure.code]).json({
    error: { ...failure, message: failureMessage(failure.code, lang) },
  });
  return false;
}

function bearerToken(req: Request): string | undefined {
  const authorization = req.header('authorization') || '';
  const match = /^Bearer\s+([A-Za-z0-9._-]{20,})$/i.exec(authorization);
  return match?.[1];
}

function guardAgentRateLimit(req: Request, res: Response, lang: 'ar' | 'en'): boolean {
  const limit = takeToken(req.ip || req.socket.remoteAddress || 'unknown');
  if (limit.allowed) return true;
  const failure = limit.failure;
  if (failure.code === 'rate_limited' && failure.retryAfterSeconds) {
    res.setHeader('Retry-After', String(failure.retryAfterSeconds));
  }
  res.status(STATUS_CODE[failure.code]).json({
    error: { ...failure, message: failureMessage(failure.code, lang) },
  });
  return false;
}

// Operational agents remain deterministic and keyless. Hosted model-backed ChatGPT is
// available separately below and is never a prerequisite for these routes.
app.post(AGENT_ENDPOINTS.userCopilot, async (req: Request, res: Response) => {
  const parsed = normaliseUserCopilotRequest(req.body);
  if (!parsed.ok) {
    res.status(400).json({ error: { code: 'invalid_request', message: parsed.error } });
    return;
  }
  const input = parsed.value;
  if (!guardAgentRateLimit(req, res, input.language)) return;
  const privateDocuments = await searchPrivateKnowledge(copilotSearchQuery(input), bearerToken(req));
  res.setHeader('Cache-Control', 'no-store');
  res.json(answerCopilot(input, privateDocuments));
});

app.post(AGENT_ENDPOINTS.siteManager, (req: Request, res: Response) => {
  const parsed = normaliseSiteManagerRequest(req.body);
  if (!parsed.ok) {
    res.status(400).json({ error: { code: 'invalid_request', message: parsed.error } });
    return;
  }
  if (!guardAgentRateLimit(req, res, parsed.value.language)) return;
  res.setHeader('Cache-Control', 'no-store');
  res.json(answerSiteManager(parsed.value));
});

app.use(
  createRtFilmAnalyzeRouter({
    ai,
    requestTimeoutMs: REQUEST_TIMEOUT_MS,
  })
);

app.post(AGENT_ENDPOINTS.communityAssist, async (req: Request, res: Response) => {
  const parsed = normaliseCommunityAssistRequest(req.body);
  if (!parsed.ok) {
    res.status(400).json({ error: { code: 'invalid_request', message: parsed.error } });
    return;
  }
  const input = parsed.value;
  if (!guardAgentRateLimit(req, res, input.language)) return;
  const privateDocuments = input.action === 'code_check'
    ? await searchPrivateKnowledge(`${input.ndtMethod} ${input.title || ''} ${input.body}`, bearerToken(req))
    : [];
  res.setHeader('Cache-Control', 'no-store');
  res.json(answerCommunity(input, privateDocuments));
});

const CHATGPT_TOOL_DECLARATIONS: FunctionDeclaration[] = [
  {
    name: 'open_canvas_document',
    description:
      'Open or update an interactive side-by-side Canvas artifact (markdown report, NDT procedure, code module, table, HTML/SVG schematic, or RFQ scope) when the user asks to write, draft, edit, or build a deliverable.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: 'Clear concise title for the Canvas document.' },
        kind: {
          type: Type.STRING,
          enum: ['markdown', 'code', 'table', 'html', 'svg', 'report'],
          description: 'Artifact content format.',
        },
        language: { type: Type.STRING, description: 'Optional code language (e.g. typescript, python, sql).' },
        content: { type: Type.STRING, description: 'Complete artifact body content.' },
      },
      required: ['title', 'kind', 'content'],
    },
  },
  {
    name: 'draft_community_post',
    description:
      'Create a structured engineering post draft ready to publish inside INSCO Community (technical case, tender/job, discussion, or equipment review).',
    parameters: {
      type: Type.OBJECT,
      properties: {
        postType: {
          type: Type.STRING,
          enum: ['technical_case', 'job_tender', 'discussion', 'equipment_review'],
        },
        ndtMethod: { type: Type.STRING, description: 'NDT/PWHT method such as RT, UT, PAUT, MT, PT, VT, PWHT, ET.' },
        title: { type: Type.STRING },
        body: { type: Type.STRING },
        tags: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['postType', 'ndtMethod', 'title', 'body', 'tags'],
    },
  },
  {
    name: 'open_platform_destination',
    description:
      'Provide a direct action button navigating the user to a specific INSCO platform page (community, rfq, ar_lab, workshops, timeclock, or academy).',
    parameters: {
      type: Type.OBJECT,
      properties: {
        label: { type: Type.STRING, description: 'Button label in the user language.' },
        actionType: {
          type: Type.STRING,
          enum: ['navigate', 'open_rfq', 'open_ar_lab', 'open_community', 'open_workshop'],
        },
        target: { type: Type.STRING, description: 'Optional sub-route target.' },
      },
      required: ['label', 'actionType'],
    },
  },
  {
    name: 'save_user_memory',
    description:
      'Save a concise helpful user preference or background fact (e.g. certifications, preferred codes, company role) into persistent memory when the user expresses an ongoing preference.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        memory: { type: Type.STRING, description: 'One concise sentence summarizing the preference or fact.' },
      },
      required: ['memory'],
    },
  },
];

function sendChatGptSse(res: Response, event: ChatGptStreamEvent): void {
  if (res.writableEnded) return;
  res.write(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
}

// Share the same local fallback and opt-in live-search behavior as the Vercel gateway.
app.use(createChatGptStreamRouter({
  ai: chatAi,
  guardAgentPreconditions: guardChatGptRateLimit,
  loadAiLibrary: async () => loadAiLibrary(),
  requestTimeoutMs: REQUEST_TIMEOUT_MS,
}));

app.post(AGENT_ENDPOINTS.chatgptStream, async (req: Request, res: Response) => {
  const parsed = normaliseChatGptStreamRequest(req.body);
  if (!parsed.ok) {
    res.status(400).json({ error: { code: 'invalid_request', message: parsed.error } });
    return;
  }
  const input = parsed.value;
  if (!guardAgentPreconditions(req, res, input.language)) return;
  if (!ai) return;

  const started = Date.now();
  const controller = new AbortController();
  const streamTimeoutMs = Math.max(REQUEST_TIMEOUT_MS, 90_000);
  const timer = setTimeout(() => controller.abort(), streamTimeoutMs);
  res.on('close', () => {
    if (!res.writableEnded) controller.abort();
  });

  res.status(200);
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const isAr = input.language === 'ar';
  const activeArch = selectAdaptiveArchitecture(
    input.message,
    input.reasoningArchitecture,
    input.mode,
    Boolean(input.verifyTargetTurn)
  );
  const effectivePacks =
    input.trainingPacks && input.trainingPacks.length > 0
      ? input.trainingPacks
      : input.memoryProfile?.activeTrainingPacks ?? [
          'ndt_codes',
          'film_diagnostics',
          'pwht_thermal',
          'software_architecture',
        ];

  let libraryHits: SearchHit[] = [];
  try {
    const lib = await loadAiLibrary();
    libraryHits = lib.retrieve(input.verifyTargetTurn?.question || input.message);
  } catch {
    libraryHits = [];
  }

  let universityContext = '';
  try {
    const universityHits = await universityKnowledgeHits(
      input.verifyTargetTurn?.question || input.message,
      { role: 'chatgpt_agent', limit: 3 },
    );
    universityContext = formatUniversityHits(universityHits, input.language);
  } catch {
    universityContext = '';
  }

  const architectureBlueprint = buildArchitectureBlueprint(
    activeArch,
    input.language,
    input.selfVerifyPass ?? true
  );
  const logicContract = buildResponseLogicContract(
    input.language,
    input.memoryProfile?.responseStyle
  );
  const trainedKnowledge = buildTrainedKnowledgeContext({
    packs: effectivePacks,
    customFewShots: input.memoryProfile?.fewShotExamples,
    libraryHits,
    lang: input.language,
  });

  const memoryBlock = [
    input.memoryProfile?.customInstructions
      ? `User Custom Instructions:\n${input.memoryProfile.customInstructions}`
      : '',
    input.memoryProfile?.savedMemories?.length
      ? `Saved User Memories:\n- ${input.memoryProfile.savedMemories.join('\n- ')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const modeDirectiveMap: Record<string, string> = {
    auto: isAr
      ? 'تكيّف تلقائياً مع نوع المهمة (محادثة، كود، بحث، تحليل صور/ملفات، هندسة NDT/PWHT، أو كتابة تقارير).'
      : 'Adapt fluidly to the task (reasoning, coding, web research, multimodal analysis, NDT/PWHT engineering, or report writing).',
    thinking: isAr
      ? 'استخدم تفكيراً تحليلياً معمقاً خطوة بخطوة قبل الحسم في المعادلات والأكواد والقرارات الهندسية.'
      : 'Apply deep first-principles step-by-step reasoning before concluding.',
    web_search: isAr
      ? 'ابحث في الويب عند الحاجة لأحدث المعلومات والمعايير والمواصفات واذكر المصادر بوضوح.'
      : 'Ground answers in live web search results and cite sources clearly.',
    deep_research: isAr
      ? 'أعد تقريراً بحثياً متكاملاً بأقسام واضحة ومقارنات وجداول وتوصيات تنفيذية مع فتحه في لوحة Canvas عند مناسبته.'
      : 'Produce a structured multi-section deep research report with tables, citations, and Canvas deliverable.',
    canvas: isAr
      ? 'أنشئ المخرج في صورة وثيقة منظمة أو كود قابل للتشغيل واستدعِ أداة open_canvas_document لفتحه في Canvas بجانب المحادثة.'
      : 'Author a polished deliverable or code module and invoke open_canvas_document to display it inside Canvas.',
    code_analyst: isAr
      ? 'حلّل الأكواد والبيانات والجداول (CSV/JSON) بدقة واكتب أكواداً نظيفة مع أمثلة ونتائج مجدولة.'
      : 'Act as senior software & data analyst: write clean production code, inspect CSV/JSON data, and compute verified tables.',
    vision_ndt: isAr
      ? 'حلل الصور والملفات المرفقة (أفلام أشعة RT، شاشات UT/PAUT، مخططات هندسية، أو مستندات) مع ملاحظات مهنية دقيقة.'
      : 'Analyze attached radiographs, UT/PAUT traces, weld photos, schematics, or documents systematically.',
  };

  const systemInstruction = [
    isAr
      ? 'أنت "INSCO AI Agent" — وكيل ذكاء اصطناعي متكامل بمستوى ChatGPT للمهام العامة والهندسية، مدمج مع منصة INSCO العالمية (NDT، المعالجة الحرارية PWHT، تقييم الأكواد ASME/API/AWS/ISO، مجتمع INSCO، عروض الأسعار RFQ، ومعامل المحاكاة AR/4D).'
      : 'You are "INSCO AI Agent" — a ChatGPT-class autonomous general and engineering AI agent natively integrated into the INSCO platform (NDT, PWHT, ASME/API/AWS/ISO compliance, INSCO Community, RFQ operations, and Interactive AR/4D Labs).',
    architectureBlueprint,
    logicContract,
    trainedKnowledge,
    universityContext,
    `Active Mode Guidance: ${modeDirectiveMap[input.mode] || modeDirectiveMap.auto}`,
    isAr
      ? 'استخدم تنسيق Markdown الغني (عناوين، قوائم، جداول، وكتل كود محددة اللغة). إذا طلب المستخدم إنشاء تقرير/إجراء/كود/مستند طويل أو تعديل وثيقة Canvas الحالية، استدعِ أداة open_canvas_document بجانب ردك الموجز في الدردشة.'
      : 'Use clean Markdown (headings, bullet lists, tables, language-tagged code blocks). When producing reports, procedures, code deliverables, or refining the active Canvas document, invoke open_canvas_document alongside a concise chat summary.',
    memoryBlock,
    input.context
      ? `Active INSCO Platform Context: portal=${input.context.portal ?? 'company'}, section=${input.context.section ?? 'home'}`
      : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const userParts: Array<
    { text: string } | { inlineData: { mimeType: string; data: string } }
  > = [];

  for (const att of input.attachments) {
    if (att.kind === 'text' && att.textContent) {
      userParts.push({
        text: `[Attached File: ${att.name} (${att.mimeType})]\n\`\`\`\n${att.textContent}\n\`\`\``,
      });
    } else if ((att.kind === 'image' || att.kind === 'pdf') && att.dataBase64) {
      userParts.push({
        inlineData: {
          mimeType: att.mimeType,
          data: att.dataBase64,
        },
      });
    }
  }

  const canvasContextSuffix = input.canvasDocument
    ? `\n\n[Active Canvas Document "${input.canvasDocument.title}" (${input.canvasDocument.kind})]:\n\`\`\`\n${input.canvasDocument.content}\n\`\`\``
    : '';

  const userPromptText = input.verifyTargetTurn
    ? isAr
      ? `نفّذ تدقيق التحقق المتسلسل (Chain-of-Verification Audit) على الإجابة التالية:\n\n[السؤال الأصلي]:\n${input.verifyTargetTurn.question}\n\n[الرد المطلوب تدقيقه]:\n${input.verifyTargetTurn.draftAnswer}\n\nقدّم تقريراً منطقياً يشمل: 1) نقاط القوة المؤكدة، 2) أي فجوات حسابية أو فرضيات ناقصة أو بنود تستوجب مراجعة الكود، 3) النسخة المصححة والموثقة النهائية.`
      : `Execute a Chain-of-Verification (CoVe) Logic & Technical Audit on this response:\n\n[Original Question]:\n${input.verifyTargetTurn.question}\n\n[Draft Response to Audit]:\n${input.verifyTargetTurn.draftAnswer}\n\nProvide: 1) Verified Claims, 2) Flagged Gaps / Edge Cases / Assumption Risks, 3) Corrected & Verified Final Answer.`
    : `${input.message}${canvasContextSuffix}`;

  userParts.push({ text: userPromptText });

  const contents = [
    ...input.history.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
    {
      role: 'user',
      parts: userParts,
    },
  ];

  const thinkingEnum =
    input.thinkingEffort === 'high' || input.verifyTargetTurn
      ? ThinkingLevel.HIGH
      : input.thinkingEffort === 'medium'
      ? ThinkingLevel.MEDIUM
      : ThinkingLevel.LOW;

  const hasUrlInPrompt = /https?:\/\/\S+/i.test(input.message);
  const tools: Array<Record<string, unknown>> = [
    { functionDeclarations: CHATGPT_TOOL_DECLARATIONS },
  ];
  if (input.webSearchEnabled) {
    tools.unshift({ googleSearch: {} });
  }
  if (hasUrlInPrompt) {
    tools.unshift({ urlContext: {} });
  }

  const archLabels: Record<Exclude<ChatGptReasoningArchitecture, 'auto'>, { ar: string; en: string }> = {
    first_principles: { ar: 'المبادئ الأولى', en: 'First-Principles' },
    chain_of_verification: { ar: 'التحقق المتسلسل CoVe', en: 'Chain-of-Verification' },
    tree_of_thoughts: { ar: 'شجرة الأفكار ToT', en: 'Tree-of-Thoughts' },
    react_planner: { ar: 'تخطيط ReAct', en: 'ReAct Planner' },
    socratic_tutor: { ar: 'المعلم التشخيصي', en: 'Socratic Tutor' },
  };
  const archTag = archLabels[activeArch]?.[isAr ? 'ar' : 'en'] ?? activeArch;

  sendChatGptSse(res, {
    type: 'status',
    phase: input.webSearchEnabled ? 'searching' : 'reasoning',
    label: isAr
      ? `تفعيل هيكل [${archTag}] · ${libraryHits.length} مراجع INSCO${input.webSearchEnabled ? ' · بحث الويب' : ''}...`
      : `Applying [${archTag}] · ${libraryHits.length} INSCO refs${input.webSearchEnabled ? ' · Web Grounding' : ''}...`,
  });

  try {
    const candidates = [AGENT_MODELS.primary, AGENT_MODELS.fallback];
    let usedModel = candidates[0];
    let lastError: unknown = null;
    let streamedSuccessfully = false;

    for (const model of candidates) {
      usedModel = model;
      try {
        const stream = await ai.models.generateContentStream({
          model,
          contents: contents as never,
          config: {
            systemInstruction,
            thinkingConfig: {
              thinkingLevel: thinkingEnum,
              includeThoughts: input.thinkingEffort !== 'low' || Boolean(input.verifyTargetTurn),
            },
            tools: tools as never,
            toolConfig: {
              includeServerSideToolInvocations: true,
            } as never,
            abortSignal: controller.signal,
          },
        });

        const seenSources = new Map<string, ChatGptGroundingSource>();
        let artifactSeq = 1;

        for await (const chunk of stream) {
          if (controller.signal.aborted) break;

          const parts = chunk.candidates?.[0]?.content?.parts ?? [];
          for (const part of parts) {
            const p = part as { thought?: boolean; text?: string };
            if (typeof p.text === 'string' && p.text.length > 0) {
              if (p.thought) {
                sendChatGptSse(res, { type: 'thought', delta: p.text });
              } else {
                sendChatGptSse(res, { type: 'token', delta: p.text });
              }
            }
          }

          // Collect live grounding citations cleanly
          const gChunks = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
          if (Array.isArray(gChunks) && gChunks.length > 0) {
            let addedNew = false;
            for (const gc of gChunks) {
              const web = (gc as { web?: { uri?: string; title?: string } }).web;
              const safeUri = normaliseSafeExternalUrl(web?.uri);
              if (safeUri && !seenSources.has(safeUri)) {
                seenSources.set(safeUri, {
                  uri: safeUri,
                  title: (web?.title || safeUri).slice(0, 120),
                });
                addedNew = true;
              }
            }
            if (addedNew) {
              sendChatGptSse(res, {
                type: 'sources',
                sources: Array.from(seenSources.values()).slice(0, 8),
              });
            }
          }

          // Handle INSCO tool / canvas / memory calls cleanly
          const fnCalls = chunk.functionCalls ?? [];
          for (const fc of fnCalls) {
            const args = (fc.args && typeof fc.args === 'object' ? fc.args : {}) as Record<string, unknown>;
            if (fc.name === 'open_canvas_document' && typeof args.content === 'string') {
              const kind =
                args.kind === 'code' ||
                args.kind === 'table' ||
                args.kind === 'html' ||
                args.kind === 'svg' ||
                args.kind === 'report'
                  ? args.kind
                  : 'markdown';
              sendChatGptSse(res, {
                type: 'artifact',
                artifact: {
                  id: `canvas-${Date.now()}-${artifactSeq++}`,
                  title: typeof args.title === 'string' && args.title.trim() ? args.title.trim() : 'Canvas',
                  kind,
                  language: typeof args.language === 'string' ? args.language : undefined,
                  content: args.content,
                },
              });
            } else if (fc.name === 'draft_community_post' && typeof args.title === 'string' && typeof args.body === 'string') {
              sendChatGptSse(res, {
                type: 'tool_action',
                action: {
                  label: isAr ? 'إدراج المسودة في مجتمع INSCO' : 'Insert Draft into INSCO Community',
                  actionType: 'apply_post_draft',
                  draftPost: {
                    postType:
                      args.postType === 'job_tender' ||
                      args.postType === 'discussion' ||
                      args.postType === 'equipment_review'
                        ? args.postType
                        : 'technical_case',
                    ndtMethod: typeof args.ndtMethod === 'string' ? args.ndtMethod : 'GENERAL',
                    title: args.title,
                    body: args.body,
                    tags: Array.isArray(args.tags) ? args.tags.map(String).slice(0, 6) : ['INSCO'],
                  },
                },
              });
            } else if (fc.name === 'open_platform_destination' && typeof args.label === 'string') {
              const allowedAction =
                args.actionType === 'open_rfq' ||
                args.actionType === 'open_ar_lab' ||
                args.actionType === 'open_community' ||
                args.actionType === 'open_workshop'
                  ? args.actionType
                  : 'navigate';
              sendChatGptSse(res, {
                type: 'tool_action',
                action: {
                  label: args.label,
                  actionType: allowedAction,
                  target: typeof args.target === 'string' ? args.target : undefined,
                },
              });
            } else if (fc.name === 'save_user_memory' && typeof args.memory === 'string' && args.memory.trim()) {
              sendChatGptSse(res, {
                type: 'memory_saved',
                memory: args.memory.trim().slice(0, 240),
              });
            }
          }
        }

        streamedSuccessfully = true;
        break;
      } catch (err) {
        lastError = err;
        if (controller.signal.aborted) throw err;
        if (isModelMissing(err)) {
          console.warn(`[ai] chatgpt-stream model ${model} unavailable, trying fallback`);
          continue;
        }
        throw err;
      }
    }

    if (!streamedSuccessfully) {
      throw lastError instanceof Error ? lastError : new Error('All models failed');
    }

    sendChatGptSse(res, {
      type: 'done',
      model: usedModel,
      elapsedMs: Date.now() - started,
      architectureUsed: activeArch,
      libraryHitsCount: libraryHits.length,
    });
    res.end();
  } catch (error) {
    const timedOut = controller.signal.aborted;
    const code: TutorErrorCode = timedOut ? 'timeout' : 'upstream_error';
    console.error('[ai] chatgpt-stream failed:', error instanceof Error ? error.message : error);
    sendChatGptSse(res, {
      type: 'error',
      code,
      message: failureMessage(code, input.language),
    });
    res.end();
  } finally {
    clearTimeout(timer);
  }
});

/* ------------------------------------------------------------------ */
/* static hosting                                                      */
/* ------------------------------------------------------------------ */

async function startServer(): Promise<void> {
  const server = createServer(app);

  if (!isProduction) {
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vitePromise = import('vite').then(({ createServer: createViteServer }) =>
      createViteServer({
        // Dev is served at the preview root, so it must not inherit the GitHub
        // Pages `/-Project-/` base. Production builds still use the file config.
        base: '/',
        optimizeDeps: {
          entries: ['index.html'],
        },
        server: {
          middlewareMode: true,
          allowedHosts: true,
          hmr: hmrDisabled ? false : { server },
          watch: {
            ignored: ['**/docs/**', '**/.aistudio/**', '**/tests/**'],
          },
        },
        appType: 'spa',
      })
    );

    app.use((req, res, next) => {
      vitePromise
        .then(vite => vite.middlewares(req, res, next))
        .catch(next);
    });
  } else {
    app.use(express.static(siteRoot));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(siteRoot, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : PORT;
    console.log(`Server listening on http://0.0.0.0:${port} (${isProduction ? 'production' : 'development'})`);
    console.log(`[ai] tutor: ${ai ? `enabled, model ${MODEL_CHAIN[0]}` : 'disabled (no GEMINI_API_KEY)'}`);
    console.log(`[ai] transport: ${API_MODE}${ai ? '' : ' (no key, calls will be refused)'}`);
    console.log(`[rfq] delivery: ${operations.rfqEnabled ? 'configured' : 'not configured (POST /api/rfq will answer 503)'}`);
    console.log(`[admin] portal: ${operations.adminEnabled ? 'enabled' : 'disabled (set ADMIN_PASSWORD and, in production, ADMIN_ORIGIN)'}`);
  });
}

void startServer();
