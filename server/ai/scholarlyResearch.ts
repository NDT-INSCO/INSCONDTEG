import { normalisePublicHttpsUrl, type WebSearchSource } from './webResearch.js';

export interface ScholarlyResearchSource extends WebSearchSource {
  provider: 'crossref' | 'openalex';
}

export interface ScholarlyResearchResult {
  sources: ScholarlyResearchSource[];
  providers: Array<'crossref' | 'openalex'>;
  elapsedMs: number;
}

export interface ScholarlyResearchOptions {
  maxResults?: number;
  timeoutMs?: number;
  openAlexApiKey?: string;
  fetchImpl?: typeof fetch;
  now?: () => number;
}

function clean(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/<[^>]*>/g, ' ').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

function dateParts(value: unknown): string {
  if (!value || typeof value !== 'object') return '';
  const parts = (value as { 'date-parts'?: unknown })['date-parts'];
  if (!Array.isArray(parts) || !Array.isArray(parts[0])) return '';
  const [year, month, day] = parts[0] as unknown[];
  if (typeof year !== 'number') return '';
  if (typeof month === 'number' && typeof day === 'number') return [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');
  if (typeof month === 'number') return String(year) + '-' + String(month).padStart(2, '0');
  return String(year);
}

function authorNames(value: unknown): string {
  if (!Array.isArray(value)) return '';
  return value.slice(0, 3).map(row => {
    if (!row || typeof row !== 'object') return '';
    const author = row as { family?: unknown; given?: unknown; author?: { display_name?: unknown } };
    return clean(author.family, 80) || clean(author.author?.display_name, 80) || clean(author.given, 80);
  }).filter(Boolean).join(', ');
}

function doiUrl(value: unknown): string | null {
  const doi = clean(value, 300).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '');
  if (!/^10\.\d{4,9}\/[-._;()/:A-Z0-9]+$/i.test(doi)) return null;
  return normalisePublicHttpsUrl('https://doi.org/' + doi);
}

function crossrefRows(payload: unknown, limit: number): ScholarlyResearchSource[] {
  if (!payload || typeof payload !== 'object') return [];
  const message = (payload as { message?: { items?: unknown } }).message;
  if (!Array.isArray(message?.items)) return [];
  const result: ScholarlyResearchSource[] = [];
  for (const value of message.items) {
    if (!value || typeof value !== 'object') continue;
    const item = value as Record<string, unknown>;
    const title = clean(Array.isArray(item.title) ? item.title[0] : item.title, 240);
    const url = doiUrl(item.DOI) ?? normalisePublicHttpsUrl(item.URL);
    if (!title || !url) continue;
    const venue = clean(Array.isArray(item['container-title']) ? item['container-title'][0] : item['container-title'], 160);
    const authors = authorNames(item.author);
    const date = dateParts(item['published-print']) || dateParts(item['published-online']) || dateParts(item.published) || dateParts(item.created);
    const details = [authors ? 'Authors: ' + authors : '', venue ? 'Publication: ' + venue : '', date ? 'Published: ' + date : ''].filter(Boolean);
    result.push({
      provider: 'crossref',
      title: '[Crossref] ' + title,
      url,
      snippet: details.join(' · ') || 'Scholarly metadata record',
      ...(date ? { published: date } : {}),
    });
    if (result.length >= limit) break;
  }
  return result;
}

function openAlexRows(payload: unknown, limit: number): ScholarlyResearchSource[] {
  if (!payload || typeof payload !== 'object') return [];
  const rows = (payload as { results?: unknown }).results;
  if (!Array.isArray(rows)) return [];
  const result: ScholarlyResearchSource[] = [];
  for (const value of rows) {
    if (!value || typeof value !== 'object') continue;
    const item = value as Record<string, unknown>;
    const title = clean(item.title, 240);
    const location = item.primary_location && typeof item.primary_location === 'object' ? item.primary_location as Record<string, unknown> : {};
    const url = doiUrl(item.doi) ?? normalisePublicHttpsUrl(location.landing_page_url);
    if (!title || !url) continue;
    const venue = location.source && typeof location.source === 'object' ? clean((location.source as Record<string, unknown>).display_name, 160) : '';
    const authorships = Array.isArray(item.authorships) ? item.authorships : [];
    const authors = authorships.slice(0, 3).map(entry => {
      if (!entry || typeof entry !== 'object') return '';
      const author = (entry as Record<string, unknown>).author;
      return author && typeof author === 'object' ? clean((author as Record<string, unknown>).display_name, 80) : '';
    }).filter(Boolean).join(', ');
    const date = clean(item.publication_date, 40) || (typeof item.publication_year === 'number' ? String(item.publication_year) : '');
    const details = [authors ? 'Authors: ' + authors : '', venue ? 'Publication: ' + venue : '', date ? 'Published: ' + date : ''].filter(Boolean);
    result.push({
      provider: 'openalex',
      title: '[OpenAlex] ' + title,
      url,
      snippet: details.join(' · ') || 'Scholarly work metadata',
      ...(date ? { published: date } : {}),
    });
    if (result.length >= limit) break;
  }
  return result;
}

async function requestJson(endpoint: URL, provider: 'crossref' | 'openalex', fetchImpl: typeof fetch, timeoutMs: number): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(endpoint, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'INSCO-VirtualEngineer/1.0 (https://ndt-insco.github.io/INSCONDTEG/)',
      },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(provider + ' returned HTTP ' + response.status);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Retrieves scholarly metadata only from the fixed Crossref and OpenAlex endpoints.
 * It does not download papers, follow publisher URLs or send conversation history.
 */
export async function searchScholarlyResearch(rawQuery: string, options: ScholarlyResearchOptions = {}): Promise<ScholarlyResearchResult> {
  const query = clean(rawQuery, 500);
  if (query.length < 3) return { sources: [], providers: [], elapsedMs: 0 };
  const maxResults = Math.max(1, Math.min(4, Math.trunc(options.maxResults ?? 3)));
  const timeoutMs = Math.max(1000, Math.min(6500, Math.trunc(options.timeoutMs ?? 4500)));
  const fetchImpl = options.fetchImpl ?? fetch;
  const now = options.now ?? Date.now;
  const started = now();

  const crossrefUrl = new URL('https://api.crossref.org/works');
  crossrefUrl.searchParams.set('query.bibliographic', query);
  crossrefUrl.searchParams.set('rows', String(maxResults));
  crossrefUrl.searchParams.set('select', 'DOI,title,author,published,published-print,published-online,created,container-title,URL,type');

  const openAlexUrl = new URL('https://api.openalex.org/works');
  openAlexUrl.searchParams.set('search', query);
  openAlexUrl.searchParams.set('per_page', String(maxResults));
  openAlexUrl.searchParams.set('sort', 'publication_date:desc');
  openAlexUrl.searchParams.set('select', 'doi,title,publication_year,publication_date,authorships,primary_location');
  const apiKey = (options.openAlexApiKey ?? process.env.OPENALEX_API_KEY ?? '').trim();
  if (apiKey) openAlexUrl.searchParams.set('api_key', apiKey);

  const [crossref, openalex] = await Promise.all([
    requestJson(crossrefUrl, 'crossref', fetchImpl, timeoutMs).then(value => crossrefRows(value, maxResults)).catch(() => [] as ScholarlyResearchSource[]),
    requestJson(openAlexUrl, 'openalex', fetchImpl, timeoutMs).then(value => openAlexRows(value, maxResults)).catch(() => [] as ScholarlyResearchSource[]),
  ]);

  const seen = new Set<string>();
  const sources = [...crossref, ...openalex].filter(source => {
    const key = source.url.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, maxResults * 2);

  return {
    sources,
    providers: [
      ...(crossref.length ? ['crossref' as const] : []),
      ...(openalex.length ? ['openalex' as const] : []),
    ],
    elapsedMs: Math.max(0, now() - started),
  };
}
