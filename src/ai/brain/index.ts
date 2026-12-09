/**
 * The local brain: one name for the engine that answers without leaving the building.
 *
 * `AI_PROVIDER` decides which engine serves the four AI surfaces (tutor, copilot, community
 * assist, site manager):
 *
 * - `local` **(default)** — use only the bundled INSCO corpus, rules and site data.
 * - `auto` — local first, with external inference only when the operator explicitly
 *            enables `AI_EXTERNAL_ENABLED=true`.
 * - `gemini` / `manus` — optional remote modes, also gated by that explicit flag.
 *
 * The local brain is a retrieval-and-rules engine, not a fine-tuned neural model. It
 * works without provider keys. External providers are disabled unless an operator
 * deliberately opts in; merely leaving old keys or AI_PROVIDER=auto in the environment
 * cannot turn them on.
 */
export * from './text.js';
export * from './intent.js';
export * from './compose.js';
export * from './agents.js';

/** The name reported in `meta.model`; it is not a prefix for anything, it is this code. */
export const BRAIN_MODEL = 'insco-local-1';

export type AiProvider = 'local' | 'gemini' | 'manus' | 'auto';

/**
 * Local-only is the safe default. A stale AI_PROVIDER=auto value or an old provider
 * key must not silently enable network calls; remote inference requires a separate,
 * deliberate operator opt-in.
 */
export function resolveAiProvider(env: NodeJS.ProcessEnv | Record<string, string | undefined>): AiProvider {
  const settings = env as Record<string, string | undefined>;
  const externalEnabled = String(settings.AI_EXTERNAL_ENABLED ?? '').trim().toLowerCase() === 'true';
  if (!externalEnabled) return 'local';

  const raw = String(settings.AI_PROVIDER ?? '').trim().toLowerCase();
  if (raw === 'gemini' || raw === 'manus' || raw === 'auto' || raw === 'local') return raw;
  return 'auto';
}

export function isLocalProvider(provider: AiProvider): boolean {
  return provider === 'local' || provider === 'auto';
}
