/**
 * Bounded, privacy-preserving feedback loop for the AI surfaces.
 * It stores aggregate ratings only: no prompts, answers, account ids, IPs, or documents.
 * Feedback can change presentation guidance, never technical facts, model weights, code,
 * source trust, or engineering acceptance rules.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export const AI_LEARNING_AGENTS = ['chatgpt_stream', 'user_copilot', 'site_manager', 'community_assist', 'tutor', 'virtual_engineer', 'manus'] as const;
export type AiLearningAgent = typeof AI_LEARNING_AGENTS[number];
export type AiFeedbackRating = 'helpful' | 'not_helpful';
export type AiFeedbackCategory = 'accuracy' | 'clarity' | 'relevance' | 'sources' | 'other';

export interface AiLearningStats {
  helpful: number;
  notHelpful: number;
  categories: Record<AiFeedbackCategory, number>;
  notHelpfulCategories: Record<AiFeedbackCategory, number>;
}

export interface AiLearningSnapshot {
  mode: 'aggregate-feedback-only';
  storage: 'persistent-configured' | 'process-memory';
  totalRatings: number;
  byAgent: Record<AiLearningAgent, AiLearningStats>;
  safeguards: string[];
}

const CATEGORIES: readonly AiFeedbackCategory[] = ['accuracy', 'clarity', 'relevance', 'sources', 'other'];
const MIN_AGENT_SAMPLE = 10;
const MIN_CATEGORY_SAMPLE = 5;
const DEFAULT_PATH = (process.env.AI_LEARNING_STORE_PATH || '').trim();

const CATEGORY_GUIDANCE: Record<AiFeedbackCategory, { en: string; ar: string }> = {
  accuracy: {
    en: 'stay within cited evidence, distinguish facts from inference, and state uncertainty rather than guessing',
    ar: 'التزم بالدليل المستشهد به، وافصل الحقيقة عن الاستنتاج، وصرّح بعدم اليقين بدل التخمين',
  },
  clarity: {
    en: 'use a clearer structure, define specialist terms, and keep each step concise',
    ar: 'استخدم تنظيمًا أوضح، وعرّف المصطلحات التخصصية، واجعل كل خطوة موجزة',
  },
  relevance: {
    en: 'answer the precise request first and ask a focused clarification when the intent is ambiguous',
    ar: 'أجب عن المطلوب المحدد أولًا، واطلب توضيحًا مركزًا عند غموض المقصود',
  },
  sources: {
    en: 'make source support explicit, prefer reviewed material, and disclose when no suitable citation is available',
    ar: 'أظهر إسناد المعلومات إلى المصادر، وقدّم المواد المراجَعة، وصرّح عند غياب مرجع مناسب',
  },
  other: {
    en: 'check whether the response is useful for the requested task before adding detail',
    ar: 'تحقق من فائدة الإجابة للمهمة المطلوبة قبل إضافة التفاصيل',
  },
};

function emptyStats(): AiLearningStats {
  return {
    helpful: 0,
    notHelpful: 0,
    categories: { accuracy: 0, clarity: 0, relevance: 0, sources: 0, other: 0 },
    notHelpfulCategories: { accuracy: 0, clarity: 0, relevance: 0, sources: 0, other: 0 },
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
          fresh[agent].notHelpfulCategories[category] = Math.max(0, Math.min(
            fresh[agent].categories[category],
            Math.trunc(Number(raw.notHelpfulCategories?.[category]) || 0),
          ));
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
    if (rating === 'not_helpful') stats.notHelpfulCategories[category] += 1;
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
    if (total < MIN_AGENT_SAMPLE) return '';
    const weakCategories = CATEGORIES.filter(category => {
      const categoryTotal = stats.categories[category];
      const categoryNotHelpful = stats.notHelpfulCategories[category];
      return categoryTotal >= MIN_CATEGORY_SAMPLE && categoryNotHelpful > categoryTotal - categoryNotHelpful;
    });
    if (stats.notHelpful <= stats.helpful && weakCategories.length === 0) return '';

    const base = language === 'ar'
      ? `إشارة تحسين مجمعة خاصة بأداة ${agent} (${total} تقييمًا، بلا نصوص محادثة): حسّن الوضوح، وافصل الدليل عن الاستنتاج، وصرّح بعدم اليقين أو اطلب توضيحًا عند الحاجة.`
      : `Aggregate improvement signal for ${agent} (${total} ratings; no conversation text stored): improve clarity, separate evidence from inference, and state uncertainty or ask a clarifying question when needed.`;
    const categoryNotes = weakCategories.map(category => CATEGORY_GUIDANCE[category][language]);
    const categoryNote = categoryNotes.length
      ? language === 'ar' ? ` راجع الجوانب التي تكررت فيها التقييمات السلبية: ${categoryNotes.join('؛ ')}.`
        : ` Review aspects with repeated negative ratings: ${categoryNotes.join('; ')}.`
      : '';
    const safety = language === 'ar'
      ? ' هذه المؤشرات ليست حقائق ولا تغيّر معايير الكود أو القرار الهندسي.'
      : ' These signals are not facts and must not change code criteria or engineering disposition.';
    return base + categoryNote + safety;
  }
}

export const aiLearningLoop = new AiLearningLoop();
