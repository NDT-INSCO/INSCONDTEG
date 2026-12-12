import {
  AGENT_ENDPOINTS,
  ChatGptStreamEvent,
  ChatGptStreamRequest,
  CommunityAssistRequest,
  CommunityAssistResponse,
  SiteManagerRequest,
  SiteManagerResponse,
  UserCopilotRequest,
  UserCopilotResponse,
} from './agentsContract';
import { gatewayBase } from './client';


export function agentUrl(path: string): string {
  return `${gatewayBase()}${path}`;
}

export type AiFeedbackAgent = 'chatgpt_stream' | 'user_copilot' | 'site_manager' | 'community_assist' | 'tutor' | 'virtual_engineer' | 'manus';
export type AiFeedbackRating = 'helpful' | 'not_helpful';
export type AiFeedbackCategory = 'accuracy' | 'clarity' | 'relevance' | 'sources' | 'other';

/** Sends an explicit, content-free rating; never includes the prompt or answer. */
export async function submitAiFeedback(
  agent: AiFeedbackAgent,
  rating: AiFeedbackRating,
  category: AiFeedbackCategory = 'other',
): Promise<boolean> {
  try {
    const response = await fetch(agentUrl(AGENT_ENDPOINTS.learningFeedback), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agent, rating, category, consent: true }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export class AgentApiError extends Error {
  readonly status: number;
  readonly code: string;
  /**
   * Set when the second engine (Manus) picked the request up but is still working: the
   * task keeps running after this response, so the reader gets a link that outlives it.
   */
  readonly manusTaskUrl?: string;

  constructor(message: string, status: number, code = 'agent_error', manusTaskUrl?: string) {
    super(message);
    this.name = 'AgentApiError';
    this.status = status;
    this.code = code;
    this.manusTaskUrl = manusTaskUrl;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function validateAgentPayload(endpoint: string, value: unknown): value is Record<string, unknown> {
  if (!isRecord(value)) return false;
  const nonEmpty = (key: string) => typeof value[key] === 'string' && (value[key] as string).trim().length > 0;
  if (endpoint === AGENT_ENDPOINTS.userCopilot) {
    return nonEmpty('reply') && Array.isArray(value.suggestedActions);
  }
  if (endpoint === AGENT_ENDPOINTS.siteManager) {
    return nonEmpty('summary') &&
      ['OPTIMAL', 'ATTENTION_NEEDED', 'ACTION_REQUIRED'].includes(String(value.healthStatus)) &&
      Array.isArray(value.priorityActions) && Array.isArray(value.flaggedPostIds);
  }
  if (endpoint === AGENT_ENDPOINTS.communityAssist) return nonEmpty('reply');
  return false;
}

async function postAgentJson<TReq, TRes>(
  endpoint: string,
  payload: TReq,
  signal?: AbortSignal
): Promise<TRes> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  try {
    const { auth } = await import('../firebase/config');
    const idToken = await auth?.currentUser?.getIdToken();
    if (idToken) headers.Authorization = `Bearer ${idToken}`;
  } catch {
    // Public corpus/rules remain usable when Firebase Auth is absent.
  }

  const res = await fetch(agentUrl(endpoint), {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    signal,
  });

  const parsed: unknown = await res.json().catch(() => null);
  const data = (isRecord(parsed) ? parsed : {}) as {
    error?: { code?: string; message?: string; manus?: { taskId?: string; taskUrl?: string } };
  } & TRes;

  if (!res.ok) {
    // Say what actually happened. A 404 means the route is not deployed (the site once
    // blamed the API key for exactly this), and only `not_configured` is a key problem.
    const code = data?.error?.code || 'agent_error';
    const msg =
      data?.error?.message ||
      (res.status === 404
        ? 'The AI route is not deployed on this domain (HTTP 404).'
        : code === 'not_configured'
          ? 'No GEMINI_API_KEY on the server that hosts /api/ai/*.'
          : `AI service unavailable (HTTP ${res.status}).`);
    throw new AgentApiError(msg, res.status, code, data?.error?.manus?.taskUrl);
  }

  if (!validateAgentPayload(endpoint, parsed)) {
    throw new AgentApiError(
      'The AI service returned an empty or invalid response. Please retry; no answer was accepted.',
      502,
      'invalid_agent_response'
    );
  }

  return parsed as TRes;
}

export function askUserCopilot(
  request: UserCopilotRequest,
  signal?: AbortSignal
): Promise<UserCopilotResponse> {
  return postAgentJson<UserCopilotRequest, UserCopilotResponse>(
    AGENT_ENDPOINTS.userCopilot,
    request,
    signal
  );
}

export function runSiteManagerAgent(
  request: SiteManagerRequest,
  signal?: AbortSignal
): Promise<SiteManagerResponse> {
  return postAgentJson<SiteManagerRequest, SiteManagerResponse>(
    AGENT_ENDPOINTS.siteManager,
    request,
    signal
  );
}

export function runCommunityAssist(
  request: CommunityAssistRequest,
  signal?: AbortSignal
): Promise<CommunityAssistResponse> {
  return postAgentJson<CommunityAssistRequest, CommunityAssistResponse>(
    AGENT_ENDPOINTS.communityAssist,
    request,
    signal
  );
}

export interface ChatGptStreamHandlers {
  onEvent: (event: ChatGptStreamEvent) => void;
}

export async function streamChatGptAgent(
  request: ChatGptStreamRequest,
  handlers: ChatGptStreamHandlers,
  signal?: AbortSignal
): Promise<void> {
  let res: Response;
  try {
    res = await fetch(`${gatewayBase()}${AGENT_ENDPOINTS.chatgptStream}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal,
    });
  } catch (error) {
    if ((error as { name?: string })?.name === 'AbortError') throw error;
    const message = request.language === 'ar'
      ? 'تعذّر الاتصال بخدمة INSCO AI. تحقق من اتصالك ثم أعد المحاولة؛ لم يتم التحقق من أي معلومات مباشرة.'
      : 'Could not reach the INSCO AI service. Check your connection and retry; no live information was verified.';
    throw new AgentApiError(message, 0, 'network_unreachable');
  }

  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as {
      error?: { code?: string; message?: string };
    };
    const msg =
      errBody?.error?.message ||
      `AI service unavailable (HTTP ${res.status}). Ensure GEMINI_API_KEY is configured on the server.`;
    throw new AgentApiError(msg, res.status, errBody?.error?.code || 'agent_error');
  }

  if (!res.body) {
    throw new AgentApiError('Empty response stream from server.', 502, 'empty_stream');
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  const dispatchFrame = (frame: string) => {
    const lines = frame.split(/\r?\n/);
    const dataLines: string[] = [];
    for (const line of lines) {
      if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (dataLines.length === 0) return;
    const rawJson = dataLines.join('\n');
    try {
      const parsed = JSON.parse(rawJson) as ChatGptStreamEvent;
      handlers.onEvent(parsed);
    } catch {
      // Ignore malformed trailing heartbeat chunk
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let boundary = buffer.indexOf('\n\n');
    while (boundary !== -1) {
      const frame = buffer.slice(0, boundary);
      buffer = buffer.slice(boundary + 2);
      dispatchFrame(frame);
      boundary = buffer.indexOf('\n\n');
    }
  }

  if (buffer.trim()) {
    dispatchFrame(buffer);
  }
}
