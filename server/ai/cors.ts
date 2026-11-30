import type { RequestHandler } from 'express';
import { PAGES_SITE_ORIGIN, HOSTED_GATEWAY_URL } from '../../src/ai/pagesGateway.js';
import { MANUS_TASK_RECEIPT_HEADER } from '../../src/ai/manusContract.js';

const ALLOWED_ORIGINS = [PAGES_SITE_ORIGIN, HOSTED_GATEWAY_URL];

function allowedOrigin(origin: string | undefined): string | null {
  if (!origin) return null;
  const extra = (process.env.AI_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);
  if (ALLOWED_ORIGINS.includes(origin) || extra.includes(origin)) return origin;
  // Preview deployments of this project, and the local dev servers.
  if (/^https:\/\/inscondteg-[a-z0-9-]+-ndt-insco\.vercel\.app$/i.test(origin)) return origin;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return origin;
  return null;
}

/** CORS for the AI API, including preflight requests handled before individual routers. */
export function createAiCorsMiddleware(): RequestHandler {
  return (req, res, next) => {
    // `Vary` matters: without it a CDN may hand a Pages response to a Vercel caller.
    res.setHeader('Vary', 'Origin');
    const origin = allowedOrigin(req.headers.origin);
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader(
        'Access-Control-Allow-Headers',
        `Content-Type, Accept, Authorization, ${MANUS_TASK_RECEIPT_HEADER}`
      );
      res.setHeader('Access-Control-Max-Age', '600');
    }
    if (req.method === 'OPTIONS') {
      res.status(origin ? 204 : 403).end();
      return;
    }
    next();
  };
}
