import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { tokenize } from '../../src/ai/search.js';

export type LearnedProvider = 'gemini' | 'manus' | 'tutor' | 'web_research';

export interface LearnedCitation {
  title: string;
  url?: string;
  snippet?: string;
}

export interface LearnedEntry {
  id: string;
  query: string;
  normalizedQuery: string;
  tokens: string[];
  answer: string;
  provider: LearnedProvider;
  role: 'user_copilot' | 'site_manager' | 'community_assist' | 'tutor';
  citations: LearnedCitation[];
  hitCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface LearnedLookupResult {
  entry: LearnedEntry;
  score: number;
}

const MAX_ENTRIES = 500;
const MIN_ANSWER_LENGTH = 40;
const DEFAULT_MATCH_THRESHOLD = 0.55;

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip Arabic diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function jaccardAndOverlap(aTokens: string[], bTokens: string[]): number {
  if (aTokens.length === 0 || bTokens.length === 0) return 0;
  const setA = new Set(aTokens);
  const setB = new Set(bTokens);
  let intersection = 0;
  for (const t of setA) {
    if (setB.has(t)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  const jaccard = union > 0 ? intersection / union : 0;
  const containment = intersection / Math.min(setA.size, setB.size);
  return 0.6 * jaccard + 0.4 * containment;
}

export class LearnedMemoryStore {
  private entries: LearnedEntry[] = [];
  private filePath: string | null;
  private loaded = false;

  constructor(storagePath?: string | null) {
    this.filePath = storagePath === undefined
      ? path.join(process.cwd(), 'data', 'ai-learned-memory.json')
      : storagePath;
  }

  private ensureLoaded(): void {
    if (this.loaded) return;
    this.loaded = true;
    if (!this.filePath) return;
    try {
      if (existsSync(this.filePath)) {
        const raw = readFileSync(this.filePath, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          this.entries = parsed.slice(0, MAX_ENTRIES);
        }
      }
    } catch {
      // Serverless read-only FS or corrupt file: stay in-memory safely.
    }
  }

  private persist(): void {
    if (!this.filePath) return;
    try {
      const dir = path.dirname(this.filePath);
      if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      writeFileSync(this.filePath, JSON.stringify(this.entries, null, 2), 'utf8');
    } catch {
      // Read-only filesystem (e.g., Vercel /var/task): keep in-memory cache silently.
    }
  }

  record(input: {
    query: string;
    answer: string;
    provider: LearnedProvider;
    role: LearnedEntry['role'];
    citations?: LearnedCitation[];
  }): LearnedEntry | null {
    this.ensureLoaded();
    const query = input.query.trim();
    const answer = input.answer.trim();
    if (query.length < 3 || answer.length < MIN_ANSWER_LENGTH) return null;

    const normalizedQuery = normalizeText(query);
    const tokens = tokenize(normalizedQuery);
    if (tokens.length === 0) return null;

    const now = new Date().toISOString();
    const existingIdx = this.entries.findIndex(
      (e) => e.role === input.role && e.normalizedQuery === normalizedQuery
    );

    if (existingIdx >= 0) {
      const existing = this.entries[existingIdx];
      existing.answer = answer;
      existing.provider = input.provider;
      existing.citations = input.citations ?? existing.citations;
      existing.updatedAt = now;
      this.persist();
      return existing;
    }

    const entry: LearnedEntry = {
      id: `lrn_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      query,
      normalizedQuery,
      tokens,
      answer,
      provider: input.provider,
      role: input.role,
      citations: input.citations ?? [],
      hitCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    this.entries.unshift(entry);
    if (this.entries.length > MAX_ENTRIES) {
      this.entries.length = MAX_ENTRIES;
    }
    this.persist();
    return entry;
  }

  lookup(
    query: string,
    role?: LearnedEntry['role'],
    threshold = DEFAULT_MATCH_THRESHOLD
  ): LearnedLookupResult | null {
    this.ensureLoaded();
    const normalized = normalizeText(query);
    if (!normalized) return null;
    const qTokens = tokenize(normalized);
    if (qTokens.length === 0) return null;

    let best: LearnedLookupResult | null = null;
    for (const entry of this.entries) {
      if (role && entry.role !== role) continue;
      if (entry.normalizedQuery === normalized) {
        entry.hitCount += 1;
        this.persist();
        return { entry, score: 1 };
      }
      const score = jaccardAndOverlap(qTokens, entry.tokens);
      if (score >= threshold && (!best || score > best.score)) {
        best = { entry, score };
      }
    }

    if (best) {
      best.entry.hitCount += 1;
      this.persist();
    }
    return best;
  }

  stats(): { total: number; byProvider: Record<string, number>; totalHits: number } {
    this.ensureLoaded();
    const byProvider: Record<string, number> = {};
    let totalHits = 0;
    for (const e of this.entries) {
      byProvider[e.provider] = (byProvider[e.provider] || 0) + 1;
      totalHits += e.hitCount;
    }
    return { total: this.entries.length, byProvider, totalHits };
  }
}

export const learnedMemory = new LearnedMemoryStore();
