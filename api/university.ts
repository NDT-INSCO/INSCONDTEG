/**
 * Vercel function for the Robotic University gateway: `/api/university/*`.
 *
 * Same discipline as `api/ai.ts`: one implementation, one behaviour. The static
 * GitHub Pages build calls this function cross-origin (the hosted gateway is
 * one fetch away); without this route every university call from Pages would
 * answer 404 with a message blaming the key — exactly the failure that shipped
 * once for `/api/ai/*`.
 *
 * Persistence note: the serverless filesystem is ephemeral, so the runtime
 * archive reports `persisted: false` there and keeps working in memory. The
 * reviewed seed ships in the bundle and needs no disk at all.
 */
import express from 'express';
import { createUniversityRouter, type UniversityGatewayOptions } from '../server/university/gateway.js';
import { resolveAiProvider } from '../src/ai/brain/index.js';

/**
 * The rewrite may hand a Vercel function either the original `/api/university/...`
 * path or the suffix-only path, depending on the invocation route. Mount both forms
 * so the gateway behaves identically to the standalone server in either case.
 */
export function createUniversityFunctionApp(options: UniversityGatewayOptions) {
  const app = express();
  app.disable('x-powered-by');

  // Never let a stalled upstream turn into a silent hang.
  app.use((_req, res, next) => {
    res.setTimeout(55_000, () => {
      if (res.headersSent) return;
      res.status(504).json({ error: { code: 'timeout', message: 'The university gateway did not answer in time.' } });
    });
    next();
  });

  // Vercel's rewrite can route `/api/university/<suffix>` to the function as
  // `/api/university?path=<suffix>`. Normalize that form too, while preserving
  // the original full-path and suffix-only forms used by local Express.
  app.use((req, _res, next) => {
    const rewrittenPath = typeof req.query.path === 'string' ? req.query.path : '';
    if (rewrittenPath && (req.path === '/api/university' || req.path === '/')) {
      const segments = rewrittenPath.split('/').filter(Boolean);
      const safePath = segments.length > 0 && segments.every(segment => /^[a-z0-9_-]+$/i.test(segment));
      if (safePath) {
        const query = new URLSearchParams(req.url.split('?')[1] ?? '');
        query.delete('path');
        req.url = `/${segments.join('/')}${query.size ? `?${query.toString()}` : ''}`;
      }
    }
    next();
  });

  const router = createUniversityRouter(options);
  app.use('/api/university', router);
  app.use(router);

  app.use((_req, res) => {
    res.status(404).json({ error: { code: 'not_found', message: 'Unknown university route.' } });
  });
  return app;
}

const universityExternalEnabled = resolveAiProvider(process.env) !== 'local';
const app = createUniversityFunctionApp({
  apiKey: universityExternalEnabled ? (process.env.GEMINI_API_KEY || process.env.API_KEY || '') : '',
  model: (process.env.UNIVERSITY_MODEL || '').trim() || undefined,
  ratePerMinute: Math.max(1, parseInt(process.env.UNIVERSITY_RATE_PER_MINUTE || '10', 10)),
});

export default app;
