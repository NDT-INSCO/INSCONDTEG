/**
 * Bounded, privacy-preserving feedback loop for the AI surfaces.
 * It stores aggregate ratings only: no prompts, answers, account ids, IPs, or documents.
 * Feedback can change presentation guidance, never technical facts, model weights, code,
 * source trust, or engineering acceptance rules.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export const AI_LEARNING_AGENTS = ['chatgpt_stream', 'user_copilot', 'site_manager', 'community_assist', 'tutor', 'manus'] as const;
export type AiLearningAgent = typeof AI_LEARNING_AGENTS[number];
export type AiFeedbackRating = 'helpful' | 'not_helpful';
export type AiFeedbackCategory = 'accuracy' | 'clarity' | 'relevance' | 'sources' | 'other';

export interface AiLearningStats {
  helpful: number;
  notHelpful: number;
  categories: Record<AiFeedbackCategory, number>;
}

export interface AiLearningSnapshot {
  mode: 'aggregate-feedback-only';
  storage: 'persistent-configured' | 'process-memory';
  totalRatings: number;
  byAgent: Record<AiLearningAgent, AiLearningStats>;
  safeguards: string[];
}

const CATEGORIES: readonly AiFeedbackCategory[] = ['accuracy', 'clarity', 'relevance', 'sources', 'other'];
const DEFAULT_PATH = (process.env.AI_LEARNING_STORE_PATH || '').trim();

function emptyStats(): AiLearningStats {
  return {
    helpful: 0,
    notHelpful: 0,
    categories: { accuracy: 0, clarity: 0, relevance: 0, sources: 0, other: 0 },
  };
}

function freshStats(): Record<AiLearningAgent, AiLearningStats> {
  return Object.fromEntries(AI_LEARNING_AGENTS.map(agent => [agent, emptyStats()])) as Record<AiLearningAgent, AiLearningStats>;
}

export function isAiLearningAgent(value: unknown): value is AiLearningAgent {
  return typeof value === 'string' && (AI_LEARNING_AGENTS as readonly string[]).includes(value);
}

export function isAiFeedbackCategory(value: unknown): value is AiFeedbackCategory {
  return typeof value === 'string' && CATEGORIES.includes(value as AiFeedbackCategory);
}

export class AiLearningLoop {
  private byAgent = freshStats();
  private totalRatings = 0;
  private loaded = false;
  private readonly filePath: string | null;
  private persistenceWorked = false;

  constructor(filePath: string | null = DEFAULT_PATH || null) {
    this.filePath = filePath;
  }

  private load(): void {
    if (this.loaded) return;
    this.loaded = true;
    if (!this.filePath) return;
    try {
      if (!existsSync(this.filePath)) return;
      const parsed = JSON.parse(readFileSync(this.filePath, 'utf8')) as Partial<AiLearningSnapshot>;
      if (!parsed.byAgent || typeof parsed.byAgent !== 'object') return;
      const fresh = freshStats();
      for (const agent of AI_LEARNING_AGENTS) {
        const raw = parsed.byAgent[agent] as Partial<AiLearningStats> | undefined;
        if (!raw) continue;
        fresh[agent].helpful = Math.max(0, Math.min(1_000_000, Math.trunc(Number(raw.helpful) || 0)));
        fresh[agent].notHelpful = Math.max(0, Math.min(1_000_000, Math.trunc(Number(raw.notHelpful) || 0)));
        for (const category of CATEGORIES) {
          fresh[agent].categories[category] = Math.max(0, Math.min(1_000_000, Math.trunc(Number(raw.categories?.[category]) || 0)));
        }
      }
      this.byAgent = fresh;
      this.totalRatings = AI_LEARNING_AGENTS.reduce((sum, agent) => sum + fresh[agent].helpful + fresh[agent].notHelpful, 0);
      this.persistenceWorked = true;
    } catch {
      // Malformed or unavailable persistence must not disable AI responses.
    }
  }

  private persist(): void {
    if (!this.filePath) return;
    try {
      const dir = path.dirname(this.filePath);
      if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      writeFileSync(this.filePath, JSON.stringify({ byAgent: this.byAgent }), 'utf8');
      this.persistenceWorked = true;
    } catch {
      this.persistenceWorked = false;
    }
  }

  record(agent: AiLearningAgent, rating: AiFeedbackRating, category: AiFeedbackCategory = 'other'): void {
    if (!isAiLearningAgent(agent) || (rating !== 'helpful' && rating !== 'not_helpful') || !isAiFeedbackCategory(category)) return;
    this.load();
    const stats = this.byAgent[agent];
    if (this.totalRatings >= 1_000_000) return;
    stats[rating === 'helpful' ? 'helpful' : 'notHelpful'] += 1;
    stats.categories[category] += 1;
    this.totalRatings += 1;
    this.persist();
  }

  snapshot(): AiLearningSnapshot {
    this.load();
    return {
      mode: 'aggregate-feedback-only',
      storage: this.filePath && this.persistenceWorked ? 'persistent-configured' : 'process-memory',
      totalRatings: this.totalRatings,
      byAgent: structuredClone(this.byAgent),
      safeguards: [
        'No prompts, answers, user identifiers, or private documents are retained.',
        'Feedback adjusts response clarity and uncertainty guidance only; it does not alter facts or code.',
        'No automatic model fine-tuning, self-modifying code, or engineering disposition.',
        'Ratings are signals, not verified truth; technical knowledge still needs source review.',
      ],
    };
  }

  guidance(agent: AiLearningAgent, language: 'ar' | 'en'): string {
    const stats = this.snapshot().byAgent[agent];
    const total = stats.helpful + stats.notHelpful;
    if (total < 10 || stats.notHelpful <= stats.helpful) return '';
    return language === 'ar'
      ? `إشارة تحسين من التقييمات المجمعة (${total} تقييمًا، دون حفظ نصوص): زِد وضوح الإجابة، افصل الدليل عن الاستنتاج، وصرّح بعدم اليقين أو اطلب توضيحًا عند الحاجة. التقييمات ليست حقائق ولا تغيّر معايير الكود أو القرار الهندسي.`
      : `Aggregate improvement signal (${total} ratings; no conversation text stored): prioritize clearer wording, separate evidence from inference, and state uncertainty or ask a clarifying question when needed. Ratings are not facts and must not change code criteria or engineering disposition.`;
  }
}

export const aiLearningLoop = new AiLearningLoop();
