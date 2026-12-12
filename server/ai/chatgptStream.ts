/**
 * Search-and-retrieval streaming agent. This route deliberately has no LLM client:
 * known INSCO questions use the local copilot brain; other and explicitly current
 * questions use SearXNG and return cited search snippets directly.
 */
import express, { type Request, type Response } from 'express';
import {
  AGENT_ENDPOINTS,
  normaliseChatGptStreamRequest,
  normaliseUserCopilotRequest,
  normaliseSafeExternalUrl,
  type ChatGptGroundingSource,
  type ChatGptStreamEvent,
} from '../../src/ai/agentsContract.js';
import { answerCopilot } from '../../src/ai/agentBrain.js';
import { BRAIN_MODEL } from '../../src/ai/brain/index.js';
import {
  isSearxngConfigured,
  searchSearxngWeb,
  type SearxngSearchOptions,
  type WebSearchResult,
} from './webResearch.js';

export interface ChatGptLibrary {
  retrieve(query: string): unknown[];
  source?: 'reviewed' | 'academy' | 'none';
  documents?: number;
}

export interface ChatGptStreamOptions {
  /** Shared per-host rate/key guard. */
  guardAgentPreconditions: (req: Request, res: Response, lang: 'ar' | 'en') => boolean;
  /** Kept for compatibility with the gateway's corpus loader; local brain owns retrieval. */
  loadAiLibrary: () => Promise<ChatGptLibrary>;
  requestTimeoutMs: number;
  /** Injectable public-search adapter for deterministic tests; production uses SearXNG. */
  searchSearxng?: (query: string, options: SearxngSearchOptions) => Promise<WebSearchResult>;
}

function sendChatGptSse(res: Response, event: ChatGptStreamEvent): void {
  if (res.writableEnded) return;
  res.write(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
}

function escapeMarkdownText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/([\\`*_{}\[\]()#+\-.!|])/g, '\\$1');
}

function setSseHeaders(res: Response): void {
  res.status(200);
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();
}

export function createChatGptStreamRouter(options: ChatGptStreamOptions): express.Router {
  const router = express.Router();
  const searchSearxng = options.searchSearxng ?? searchSearxngWeb;
  const searchTimeoutMs = Math.max(1000, Math.min(8000, options.requestTimeoutMs));

  router.post(AGENT_ENDPOINTS.chatgptStream, async (req: Request, res: Response) => {
    const parsed = normaliseChatGptStreamRequest(req.body);
    if (!parsed.ok) {
      res.status(400).json({ error: { code: 'invalid_request', message: parsed.error } });
      return;
    }
    const input = parsed.value;
    if (!options.guardAgentPreconditions(req, res, input.language)) return;

    const isAr = input.language === 'ar';
    if (input.mode === 'vision_ndt' || input.attachments.some(att => att.kind !== 'text')) {
      res.status(503).json({
        error: {
          code: 'local_capability_unavailable',
          message: isAr
            ? 'مسار البحث عبر SearXNG لا يحلل الصور أو ملفات PDF. لم يتم إرسال أي مرفقات إلى مزود خارجي.'
            : 'The SearXNG path cannot analyze images or PDFs. No attachments were sent to an external provider.',
        },
        external: false,
        localOnly: true,
      });
      return;
    }
    if (input.mode === 'canvas') {
      res.status(503).json({
        error: {
          code: 'local_capability_unavailable',
          message: isAr
            ? 'إنشاء مستند Canvas تفاعلي غير متاح في مسار البحث المحلي.'
            : 'Interactive Canvas generation is not available in the local search-only path.',
        },
        external: false,
        localOnly: true,
      });
      return;
    }

    const attachmentText = input.attachments
      .filter(att => att.kind === 'text' && att.textContent)
      .map(att => `[Attached text: ${att.name}]\n${att.textContent}`)
      .join('\n\n');
    const localRequest = normaliseUserCopilotRequest({
      message: [input.message, attachmentText].filter(Boolean).join('\n\n').slice(0, 3500),
      history: input.history,
      language: input.language,
      mode: 'assistant',
      context: input.context,
    });
    if (!localRequest.ok) {
      res.status(400).json({ error: { code: 'invalid_request', message: localRequest.error } });
      return;
    }

    const started = Date.now();
    const localAnswer = answerCopilot(localRequest.value);
    const forceWebSearch = input.webSearchEnabled || input.mode === 'web_search' || input.mode === 'deep_research';
    const useWebSearch = forceWebSearch || localAnswer.kind === 'decline';

    if (useWebSearch) {
      const publicQuery = (input.verifyTargetTurn?.question || input.message).trim();
      setSseHeaders(res);
      sendChatGptSse(res, {
        type: 'status',
        phase: 'searching',
        label: isAr ? 'بحث مباشر عبر SearXNG عن السؤال الحالي…' : 'Searching the current question with SearXNG…',
      });
      try {
        if (!isSearxngConfigured(process.env)) throw new Error('SearXNG is not configured');
        const result = await searchSearxng(publicQuery, {
          maxResults: 5,
          timeoutMs: searchTimeoutMs,
          language: input.language,
        });
        const sources = result.sources.flatMap(source => {
          const uri = normaliseSafeExternalUrl(source.url);
          return uri
            ? [{ uri, title: (source.title || uri).slice(0, 120), snippet: source.snippet }]
            : [];
        }).slice(0, 5);

        if (sources.length) {
          const citations: ChatGptGroundingSource[] = sources.map(({ uri, title }) => ({ uri, title }));
          sendChatGptSse(res, { type: 'sources', sources: citations });
        }
        const reply = sources.length
          ? (isAr
            ? `## نتائج بحث SearXNG\n\nهذه إجابة مبنية على عناوين ومقتطفات المصادر، وليست استدلالًا مولّدًا بنموذج لغوي. تحقّق من المصدر الأصلي قبل الاعتماد على أي معلومة.\n\n${sources.map((source, index) => `### ${index + 1}. ${escapeMarkdownText(source.title)}\n${source.snippet ? escapeMarkdownText(source.snippet) : 'لا يتوفر مقتطف؛ افتح المصدر للاطلاع على التفاصيل.'}\n\n[فتح المصدر](${source.uri})`).join('\n\n')}`
            : `## SearXNG search results\n\nThis response is based on source titles and snippets, not reasoning generated by a language model. Verify claims on original pages before relying on them.\n\n${sources.map((source, index) => `### ${index + 1}. ${escapeMarkdownText(source.title)}\n${source.snippet ? escapeMarkdownText(source.snippet) : 'No snippet is available; open the source for details.'}\n\n[Open source](${source.uri})`).join('\n\n')}`)
          : (isAr
            ? 'لم يُرجع SearXNG نتائج قابلة للاستشهاد لهذا السؤال. جرّب صياغة كلمات البحث بشكل مختلف.'
            : 'SearXNG returned no citable results for this question. Try different search terms.');
        sendChatGptSse(res, { type: 'token', delta: reply });
        sendChatGptSse(res, {
          type: 'done', model: 'searxng-search', elapsedMs: Date.now() - started,
          libraryHitsCount: 0,
        });
      } catch {
        sendChatGptSse(res, {
          type: 'error', code: 'upstream_error',
          message: isAr
            ? 'تعذّر الاتصال ببحث SearXNG الآن. لم يتم استدعاء Gemini.'
            : 'SearXNG could not be reached right now. Gemini was not called.',
        });
      }
      res.end();
      return;
    }

    if (input.mode === 'code_analyst' && localAnswer.kind !== 'library' && localAnswer.kind !== 'editorial') {
      res.status(503).json({
        error: {
          code: 'local_code_generation_unavailable',
          message: isAr
            ? 'يستطيع المحرك المحلي استرجاع مراجع INSCO، لكنه لا يولّد أو يشغّل كودًا عامًا.'
            : 'The local engine can retrieve INSCO references, but it does not generate or run general code.',
        },
        external: false,
        localOnly: true,
      });
      return;
    }

    setSseHeaders(res);
    sendChatGptSse(res, {
      type: 'status', phase: 'retrieving',
      label: isAr ? 'بحث محلي في مكتبة INSCO وتجهيز إجابة موثقة…' : 'Searching the local INSCO library and preparing a cited answer…',
    });
    const localCitations = localAnswer.citations ?? [];
    const sources: ChatGptGroundingSource[] = localCitations
      .filter(citation => Boolean(citation.url))
      .map(citation => ({ uri: citation.url!, title: citation.title.slice(0, 120) }));
    if (sources.length) sendChatGptSse(res, { type: 'sources', sources: sources.slice(0, 8) });
    if (localAnswer.draftPost) {
      sendChatGptSse(res, {
        type: 'tool_action',
        action: {
          label: isAr ? 'إدراج المسودة في مجتمع INSCO' : 'Insert Draft into INSCO Community',
          actionType: 'apply_post_draft',
          draftPost: localAnswer.draftPost,
        },
      });
    }
    for (const action of localAnswer.suggestedActions) {
      sendChatGptSse(res, {
        type: 'tool_action',
        action: { label: action.label, actionType: action.actionType, ...(action.target ? { target: action.target } : {}) },
      });
    }
    sendChatGptSse(res, { type: 'token', delta: localAnswer.reply });
    sendChatGptSse(res, {
      type: 'done', model: BRAIN_MODEL, elapsedMs: Date.now() - started,
      libraryHitsCount: localCitations.length,
    });
    res.end();
  });

  return router;
}
