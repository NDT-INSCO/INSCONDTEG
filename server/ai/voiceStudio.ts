/**
 * The `/api/ai/voice/*` routes: status and synthesis for the INSCO Voice Studio.
 *
 * `createVoiceRouter` is mounted by the AI gateway, so the studio is reachable
 * on both hosts that already serve `/api/ai/*` — `server.ts` for local dev and a
 * dedicated host, and `api/ai.ts` on Vercel. One implementation, one behaviour;
 * the browser never needs to know which one answered.
 */
import express from 'express';
import type { Request, Response } from 'express';
import {
  buildVoiceStatus,
  normaliseSpeakRequest,
  VOICE_ENDPOINTS,
  VOICE_LIMITS,
  type VoiceSpeakResponse,
  type VoiceStatus,
} from '../../src/ai/voiceContract.js';
import {
  readVoiceEngineConfig,
  resolveVoiceEngine,
  synthesise,
  VoiceError,
  azureVoiceName,
} from './voiceEngine.js';
import { findVoice, INSCO_VOICES } from '../../src/ai/voiceContract.js';

const STATUS_CODE: Record<string, number> = {
  not_configured: 503,
  invalid_request: 400,
  rate_limited: 429,
  timeout: 504,
  key_rejected: 502,
  provider_error: 502,
};

/** Per-instance, per-client call counter: synthesis costs money, so it is capped. */
interface VoiceBucket {
  windowStart: number;
  count: number;
}

export interface VoiceRouterDeps {
  /**
   * Takes a rate-limit token from the gateway's own buckets, so the studio
   * shares the tutor's protection instead of inventing a second one.
   */
  takeToken: (ip: string, externalCall?: boolean) => { allowed: boolean };
}

export function createVoiceRouter(deps: VoiceRouterDeps): express.Router {
  const router = express.Router();
  const buckets = new Map<string, VoiceBucket>();
  const config = readVoiceEngineConfig(process.env);

  const engine = resolveVoiceEngine(config);
  const neuralVoices =
    engine === 'azure'
      ? INSCO_VOICES.filter(voice => azureVoiceName(voice, config)).map(voice => voice.id)
      : engine === 'gemini'
        ? INSCO_VOICES.map(voice => voice.id)
    : [];

  const status: VoiceStatus = {
    ...buildVoiceStatus({
      engine,
      ...(engine === 'gemini' ? { model: config.geminiModel } : {}),
      ...(engine === 'azure' ? { model: 'azure-neural' } : {}),
    }),
    neuralVoices,
  };

  router.get(VOICE_ENDPOINTS.status, (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(status);
  });

  router.post(VOICE_ENDPOINTS.speak, async (req: Request, res: Response) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';

    // A deployment with no neural engine must say so immediately: making the
    // browser wait for a failed upstream is slower than the browser voice.
    if (engine === 'browser') {
      res.status(503).json({
        error: {
          code: 'not_configured',
          message: 'No neural speech engine is configured. Speak with the browser voice instead.',
        },
        status,
      });
      return;
    }

    if (!deps.takeToken(ip, true).allowed) {
      res.status(429).json({ error: { code: 'rate_limited', message: 'Too many speech requests this minute.' } });
      return;
    }

    const now = Date.now();
    const bucket = buckets.get(ip) ?? { windowStart: now, count: 0 };
    if (now - bucket.windowStart >= 60_000) {
      bucket.windowStart = now;
      bucket.count = 0;
    }
    if (bucket.count >= VOICE_LIMITS.perMinute) {
      buckets.set(ip, bucket);
      res.setHeader('Retry-After', '60');
      res.status(429).json({ error: { code: 'rate_limited', message: 'Speech limit for this client reached.' } });
      return;
    }
    bucket.count += 1;
    buckets.set(ip, bucket);

    const parsed = normaliseSpeakRequest(req.body);
    if (!parsed.ok) {
      res.status(400).json({ error: { code: 'invalid_request', message: parsed.error } });
      return;
    }

    const voice = findVoice(parsed.value.voiceId);
    if (engine === 'azure' && voice && !azureVoiceName(voice, config)) {
      res.status(400).json({
        error: {
          code: 'invalid_request',
          message: `The Azure engine has no voice mapped for ${voice.id}.`,
        },
        neuralVoices,
      });
      return;
    }

    res.setHeader('Cache-Control', 'no-store');
    try {
      const result = await synthesise(config, parsed.value.voiceId, parsed.value.text, parsed.value.rate);
      const body: VoiceSpeakResponse = {
        audio: result.audio,
        mime: result.mime,
        engine: result.engine,
        voiceId: result.voiceId,
        chars: result.chars,
        cached: result.cached,
      };
      res.json(body);
    } catch (error) {
      if (error instanceof VoiceError) {
        res.status(STATUS_CODE[error.code] ?? 502).json({
          error: { code: error.code, message: error.message },
          status,
        });
        return;
      }
      console.error('[voice] synthesis failed:', error instanceof Error ? error.message : 'unknown');
      res.status(502).json({
        error: { code: 'provider_error', message: 'Speech synthesis failed.' },
        status,
      });
    }
  });

  return router;
}

/** What `/api/ai/status` reports about the studio, without a second round trip. */
export function voiceStatusSummary(): Pick<VoiceStatus, 'configured' | 'engine' | 'reason'> {
  const config = readVoiceEngineConfig(process.env);
  const engine = resolveVoiceEngine(config);
  const status = buildVoiceStatus({ engine });
  return { configured: status.configured, engine: status.engine, reason: status.reason };
}
