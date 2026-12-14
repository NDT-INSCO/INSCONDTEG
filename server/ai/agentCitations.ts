import { normaliseSafeExternalUrl, type AgentCitation, type AgentLanguage } from '../../src/ai/agentsContract.js';
import type { SearchHit } from '../../src/ai/search.js';
import type { UniversityKnowledgeHit } from '../university/agentsKnowledge.js';

export function citeLibraryHits(
  hits: SearchHit[],
  language: AgentLanguage,
  source: 'reviewed' | 'academy',
): AgentCitation[] {
  return hits.slice(0, 5).map(({ document }) => {
    const url = normaliseSafeExternalUrl(document.sourceUrl);
    return {
      id: document.id,
      title: document.title[language] || document.title[language === 'ar' ? 'en' : 'ar'] || document.bookId,
      ...(document.section[language] ? { section: document.section[language] } : {}),
      ...(document.pageNumber ? { page: document.pageNumber } : {}),
      sourceType: source === 'reviewed' ? 'site-library' : 'academy-library',
      ...(url ? { url } : {}),
    };
  });
}

export function citeUniversityHits(hits: UniversityKnowledgeHit[], language: AgentLanguage): AgentCitation[] {
  return hits.slice(0, 4).map(({ document, sourceType }) => {
    const url = normaliseSafeExternalUrl(document.sourceUrl);
    return {
      id: document.id,
      title: document.title[language] || document.title[language === 'ar' ? 'en' : 'ar'] || document.bookId,
      ...(document.section[language] ? { section: document.section[language] } : {}),
      ...(document.pageNumber ? { page: document.pageNumber } : {}),
      sourceType,
      ...(url ? { url } : {}),
    };
  });
}

export function citationsMentionedInText(citations: AgentCitation[], text: string): AgentCitation[] {
  return citations.filter(citation => text.includes(`[${citation.id}]`));
}

export function mergeAgentCitations(...groups: Array<AgentCitation[] | undefined>): AgentCitation[] {
  const seen = new Set<string>();
  const merged: AgentCitation[] = [];
  for (const citation of groups.flatMap(group => group ?? [])) {
    const key = citation.url || `${citation.sourceType ?? 'source'}:${citation.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(citation);
    if (merged.length >= 8) break;
  }
  return merged;
}
