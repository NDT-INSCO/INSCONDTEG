import { isIP } from 'node:net';
import { lookup as dnsLookup } from 'node:dns/promises';
import https from 'node:https';
import { checkServerIdentity } from 'node:tls';

export interface WebSearchSource {
  title: string;
  url: string;
  snippet: string;
  published?: string;
  provider?: 'brave' | 'searxng' | 'crossref' | 'openalex' | 'google' | 'microsoft';
}

export interface WebSearchResult {
  provider: 'brave' | 'searxng';
  query: string;
  sources: WebSearchSource[];
  elapsedMs: number;
}

export type WebSearchErrorCode =
  | 'not_configured'
  | 'invalid_query'
  | 'provider_error'
  | 'provider_timeout';

export class WebSearchError extends Error {
  constructor(
    readonly code: WebSearchErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'WebSearchError';
  }
}

export interface WebSearchOptions {
  apiKey?: string;
  maxResults?: number;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  now?: () => number;
}

export interface SearxngSearchOptions {
  baseUrl?: string;
  maxResults?: number;
  timeoutMs?: number;
  language?: string;
  fetchImpl?: typeof fetch;
  now?: () => number;
}

/** The instance URL was supplied by the operator; override it for another SearXNG deployment. */
export const DEFAULT_SEARXNG_URL = 'https://shrt.win';

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:nbsp|amp|quot|lt|gt);/gi, entity => ({
      '&nbsp;': ' ',
      '&amp;': '&',
      '&quot;': '"',
      '&lt;': '<',
      '&gt;': '>',
    })[entity.toLowerCase()] ?? ' ')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Search results are untrusted data. Only expose ordinary public HTTPS links;
 * this module never fetches a result URL or follows a result redirect.
 */
export function normalisePublicHttpsUrl(raw: unknown): string | null {
  if (typeof raw !== 'string' || raw.length > 2048) return null;
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (url.port && url.port !== '443') return null;
    if (!host.includes('.') || host === 'localhost' || host.endsWith('.localhost') ||
        host.endsWith('.local') || host.endsWith('.internal') || isIP(host) !== 0) return null;
    url.hash = '';
    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Calls only the fixed Brave Search API endpoint. The user's query is the only
 * user content sent; conversation history, attachments and private site data are
 * deliberately not accepted by this API.
 */
export async function searchPublicWeb(
  rawQuery: string,
  options: WebSearchOptions = {},
): Promise<WebSearchResult> {
  const query = cleanText(rawQuery, 500);
  if (query.length < 3) {
    throw new WebSearchError('invalid_query', 'Search query must contain at least 3 characters.');
  }
  const apiKey = (options.apiKey ?? process.env.BRAVE_SEARCH_API_KEY ?? '').trim();
  if (!apiKey) {
    throw new WebSearchError('not_configured', 'Public web search is not configured.');
  }

  const maxResults = Math.max(1, Math.min(8, Math.trunc(options.maxResults ?? 5)));
  const timeoutMs = Math.max(1000, Math.min(15000, Math.trunc(options.timeoutMs ?? 8000)));
  const fetchImpl = options.fetchImpl ?? fetch;
  const now = options.now ?? Date.now;
  const started = now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const endpoint = new URL('https://api.search.brave.com/res/v1/web/search');
    endpoint.searchParams.set('q', query);
    endpoint.searchParams.set('count', String(maxResults));
    const response = await fetchImpl(endpoint, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Subscription-Token': apiKey,
      },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new WebSearchError('provider_error', `Web search provider returned HTTP ${response.status}.`);
    }

    const payload = await response.json() as {
      web?: { results?: Array<{ title?: unknown; url?: unknown; description?: unknown; page_age?: unknown }> };
    };
    const rows = Array.isArray(payload.web?.results) ? payload.web.results : [];
    const seen = new Set<string>();
    const sources: WebSearchSource[] = [];

    for (const row of rows) {
      const url = normalisePublicHttpsUrl(row.url);
      const title = cleanText(row.title, 240);
      if (!url || !title || seen.has(url)) continue;
      seen.add(url);
      const snippet = cleanText(row.description, 900);
      const published = cleanText(row.page_age, 80);
      sources.push({
        provider: 'brave',
        title,
        url,
        snippet,
        ...(published ? { published } : {}),
      });
      if (sources.length >= maxResults) break;
    }

    return {
      provider: 'brave',
      query,
      sources,
      elapsedMs: Math.max(0, now() - started),
    };
  } catch (error) {
    if (error instanceof WebSearchError) throw error;
    if (controller.signal.aborted || (error instanceof Error && error.name === 'AbortError')) {
      throw new WebSearchError('provider_timeout', 'Web search provider timed out.');
    }
    throw new WebSearchError('provider_error', 'Web search provider request failed.');
  } finally {
    clearTimeout(timer);
  }
}

function searxngSearchEndpoint(rawBaseUrl: string): URL | null {
  try {
    const base = new URL(rawBaseUrl);
    const host = base.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (base.protocol !== 'https:' || base.username || base.password ||
        (base.port && base.port !== '443') || !host.includes('.') || isIP(host) !== 0 ||
        host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal') ||
        base.search || base.hash) return null;
    const path = base.pathname.replace(/\/+$/, '');
    base.pathname = /\/search$/i.test(path) ? path : `${path}/search`;
    return base;
  } catch {
    return null;
  }
}

export function isSearxngConfigured(env: Record<string, string | undefined> = process.env): boolean {
  return Boolean(searxngSearchEndpoint((env.SEARXNG_URL ?? DEFAULT_SEARXNG_URL).trim()));
}

/**
 * Queries a configured SearXNG instance's JSON search API. Only the bounded public
 * search string and language are sent; chat history, attachments and private passages
 * are intentionally not accepted by this adapter. Results remain untrusted citations.
 */
export async function searchSearxngWeb(
  rawQuery: string,
  options: SearxngSearchOptions = {},
): Promise<WebSearchResult> {
  const query = cleanText(rawQuery, 500);
  if (query.length < 3) throw new WebSearchError('invalid_query', 'Search query must contain at least 3 characters.');
  const baseUrl = (options.baseUrl ?? process.env.SEARXNG_URL ?? DEFAULT_SEARXNG_URL).trim();
  const endpoint = searxngSearchEndpoint(baseUrl);
  if (!endpoint) throw new WebSearchError('not_configured', 'SearXNG URL must be a public HTTPS instance URL.');

  const maxResults = Math.max(1, Math.min(8, Math.trunc(options.maxResults ?? 5)));
  const timeoutMs = Math.max(1000, Math.min(15000, Math.trunc(options.timeoutMs ?? 8000)));
  const fetchImpl = options.fetchImpl ?? fetch;
  const now = options.now ?? Date.now;
  const started = now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  endpoint.searchParams.set('q', query);
  endpoint.searchParams.set('format', 'json');
  endpoint.searchParams.set('language', options.language === 'ar' ? 'ar' : options.language === 'en' ? 'en' : 'all');
  endpoint.searchParams.set('categories', 'general');

  try {
    const response = await fetchImpl(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      redirect: 'error',
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new WebSearchError('provider_error', `SearXNG returned HTTP ${response.status}.`);
    }
    const payload = await response.json() as {
      results?: Array<{ title?: unknown; url?: unknown; content?: unknown; publishedDate?: unknown }>;
    };
    const rows = Array.isArray(payload.results) ? payload.results : [];
    const seen = new Set<string>();
    const sources: WebSearchSource[] = [];
    for (const row of rows) {
      const url = normalisePublicHttpsUrl(row.url);
      const title = cleanText(row.title, 240);
      if (!url || !title || seen.has(url)) continue;
      seen.add(url);
      const snippet = cleanText(row.content, 900);
      const published = cleanText(row.publishedDate, 80);
      sources.push({
        provider: 'searxng', title, url, snippet,
        ...(published ? { published } : {}),
      });
      if (sources.length >= maxResults) break;
    }
    return { provider: 'searxng', query, sources, elapsedMs: Math.max(0, now() - started) };
  } catch (error) {
    if (error instanceof WebSearchError) throw error;
    if (controller.signal.aborted || (error instanceof Error && error.name === 'AbortError')) {
      throw new WebSearchError('provider_timeout', 'SearXNG search timed out.');
    }
    throw new WebSearchError('provider_error', 'SearXNG search request failed.');
  } finally {
    clearTimeout(timer);
  }
}

export interface PublicPageSection {
  heading: string;
  text: string;
}

export interface PublicPageContent {
  title: string;
  url: string;
  description: string;
  headings: string[];
  sections: PublicPageSection[];
  text: string;
  contentType: string;
}

type ResolvedPublicAddress = { address: string; family: 4 | 6 };

export type PublicPageFetchErrorCode =
  | 'invalid_url'
  | 'dns_failed'
  | 'private_address'
  | 'request_failed'
  | 'http_error'
  | 'not_html'
  | 'too_large'
  | 'empty_page';

export class PublicPageFetchError extends Error {
  constructor(readonly code: PublicPageFetchErrorCode, message: string) {
    super(message);
    this.name = 'PublicPageFetchError';
  }
}

export interface PublicPageFetchOptions {
  timeoutMs?: number;
  maxBytes?: number;
  resolveHost?: (hostname: string) => Promise<ResolvedPublicAddress[]>;
  requestPage?: (
    url: URL,
    address: ResolvedPublicAddress,
    timeoutMs: number,
    maxBytes: number
  ) => Promise<{ status: number; contentType: string; body: string }>;
}

function ipv4Number(address: string): number {
  const parts = address.split('.').map(Number);
  if (parts.length !== 4 || parts.some(part => !Number.isInteger(part) || part < 0 || part > 255)) return 0;
  return (((parts[0]! << 24) >>> 0) + (parts[1]! << 16) + (parts[2]! << 8) + parts[3]!) >>> 0;
}

function inIpv4Range(address: number, network: string, prefix: number): boolean {
  const base = ipv4Number(network);
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  return (address & mask) === (base & mask);
}

/** Only globally routable unicast addresses may be used for a direct page fetch. */
export function isPublicIpAddress(address: string): boolean {
  const family = isIP(address);
  if (family === 4) {
    const value = ipv4Number(address);
    const blocked: Array<[string, number]> = [
      ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
      ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24],
      ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16],
      ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24],
      ['224.0.0.0', 4], ['240.0.0.0', 4],
    ];
    return !blocked.some(([network, prefix]) => inIpv4Range(value, network, prefix));
  }
  if (family === 6) {
    const parts = address.toLowerCase().split(':');
    const first = Number.parseInt(parts[0] || '0', 16);
    const second = Number.parseInt(parts[1] || '0', 16);
    // Global unicast only (2000::/3); reject documentation, transition and special-use ranges.
    const reserved2001 = first === 0x2001 && second <= 0x01ff;
    return (first & 0xe000) === 0x2000 &&
      !reserved2001 &&
      !/^2001:db8:/i.test(address) &&
      !/^2002:/i.test(address) &&
      !/^3fff:/i.test(address);
  }
  return false;
}

function decodeHtmlEntities(value: string): string {
  const named: Record<string, string> = {
    amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ',
    rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—',
    hellip: '…', copy: '©', reg: '®', trade: '™',
  };
  return value
    .replace(/&#(\d+);/g, (_match, raw: string) => {
      const point = Number(raw);
      return Number.isFinite(point) && point > 0 && point <= 0x10ffff
        ? String.fromCodePoint(point)
        : ' ';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_match, raw: string) => {
      const point = Number.parseInt(raw, 16);
      return Number.isFinite(point) && point > 0 && point <= 0x10ffff
        ? String.fromCodePoint(point)
        : ' ';
    })
    .replace(/&([a-z]+);/gi, (match, key: string) => named[key.toLowerCase()] ?? match);
}

function cleanHtmlText(fragment: string): string {
  return decodeHtmlEntities(fragment
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|svg|nav|footer|header|aside|form|iframe|noscript|template|button)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<(br|\/p|\/li|\/h[1-6]|\/section|\/article|\/div|\/tr)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[ \t\f\v]+/g, ' ')
    .replace(/\n\s+/g, '\n')
    .replace(/\n{3,}/g, '\n\n'))
    .replace(/\s+/g, ' ')
    .trim();
}

function readMetaContent(html: string, key: string, attribute: 'name' | 'property' = 'name'): string {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const tag = tags.find(candidate => {
    const match = candidate.match(new RegExp("\\b" + attribute + "\\s*=\\s*['\"]([^'\"]+)['\"]", 'i'));
    return match?.[1]?.toLowerCase() === key.toLowerCase();
  });
  if (!tag) return '';
  const match = tag.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  return decodeHtmlEntities(match?.[1] ?? match?.[2] ?? match?.[3] ?? '').trim();
}

/** Extract the readable article area, keeping headings attached to their paragraphs. */
export function extractReadablePublicPage(rawUrl: string, html: string, contentType = 'text/html'): PublicPageContent {
  const safeUrl = normalisePublicHttpsUrl(rawUrl);
  if (!safeUrl) throw new PublicPageFetchError('invalid_url', 'Only public HTTPS pages can be opened.');
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = cleanHtmlText(titleMatch?.[1] ?? '') || cleanHtmlText(
    html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? ''
  ) || new URL(safeUrl).hostname;
  const description = readMetaContent(html, 'description') ||
    readMetaContent(html, 'og:description', 'property');

  const primary = html.match(/<(main|article)\b[^>]*>([\s\S]*?)<\/\1\s*>/i)?.[2] ??
    html.match(/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i)?.[1] ?? html;
  const readable = primary
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|svg|nav|footer|header|aside|form|iframe|noscript|template|button)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ');
  const sections: PublicPageSection[] = [];
  let activeHeading = title;
  const blocks = /<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1\s*>|<(p|li)\b[^>]*>([\s\S]*?)<\/\3\s*>/gi;
  for (const match of readable.matchAll(blocks)) {
    if (match[1]) {
      const heading = cleanHtmlText(match[2] ?? '');
      if (heading) activeHeading = heading;
      continue;
    }
    const paragraph = cleanHtmlText(match[4] ?? '');
    if (!paragraph || paragraph.length < 24) continue;
    const previous = sections[sections.length - 1];
    if (previous && previous.heading === activeHeading && previous.text.length < 1200) {
      previous.text = (previous.text + ' ' + paragraph).slice(0, 1400);
    } else if (sections.length < 16) {
      sections.push({ heading: activeHeading, text: paragraph.slice(0, 1400) });
    }
  }

  const headings = [...new Set([...readable.matchAll(/<h[1-4]\b[^>]*>([\s\S]*?)<\/h[1-4]\s*>/gi)]
    .map(match => cleanHtmlText(match[1] ?? ''))
    .filter(Boolean))].slice(0, 20);
  let text = sections.map(section => section.heading + '\n' + section.text).join('\n\n');
  if (!text) text = cleanHtmlText(readable);
  text = text.slice(0, 10_000);
  if (text.length < 80) throw new PublicPageFetchError('empty_page', 'The page did not contain enough readable text.');
  return {
    title: title.slice(0, 240),
    url: safeUrl,
    description: description.slice(0, 900),
    headings,
    sections,
    text,
    contentType,
  };
}

async function requestPinnedHttpsPage(
  url: URL,
  address: ResolvedPublicAddress,
  timeoutMs: number,
  maxBytes: number
): Promise<{ status: number; contentType: string; body: string }> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finishError = (error: Error) => {
      if (settled) return;
      settled = true;
      reject(error);
    };
    const request = https.request({
      hostname: address.address,
      port: 443,
      path: url.pathname + url.search,
      method: 'GET',
      servername: url.hostname,
      headers: {
        Host: url.host,
        Accept: 'text/html,application/xhtml+xml,text/plain;q=0.8',
        'Accept-Encoding': 'identity',
        'User-Agent': 'INSCO-VirtualEngineer/1.0 (+https://ndt-insco.github.io/INSCONDTEG/)',
      },
      checkServerIdentity: (_hostname, certificate) => checkServerIdentity(url.hostname, certificate),
    }, response => {
      const status = response.statusCode ?? 0;
      const contentType = String(response.headers['content-type'] ?? '').split(';')[0]!.trim().toLowerCase();
      if (status >= 300 && status < 400) {
        response.destroy();
        finishError(new PublicPageFetchError('request_failed', 'Redirects are not followed for safety.'));
        return;
      }
      if (status !== 200) {
        response.destroy();
        finishError(new PublicPageFetchError('http_error', 'The source returned HTTP ' + status + '.'));
        return;
      }
      if (!['text/html', 'application/xhtml+xml', 'text/plain'].includes(contentType)) {
        response.destroy();
        finishError(new PublicPageFetchError('not_html', 'The source is not an HTML/text webpage.'));
        return;
      }
      let body = '';
      response.setEncoding('utf8');
      response.on('data', (chunk: string) => {
        body += chunk;
        if (Buffer.byteLength(body, 'utf8') > maxBytes) {
          response.destroy();
          request.destroy(new PublicPageFetchError('too_large', 'The source page is larger than the safe reading limit.'));
        }
      });
      response.on('end', () => {
        if (settled) return;
        settled = true;
        resolve({ status, contentType, body });
      });
      response.on('error', error => finishError(error instanceof Error ? error : new Error('Page response failed.')));
    });
    request.setTimeout(timeoutMs, () => request.destroy(new PublicPageFetchError('request_failed', 'The source page timed out.')));
    request.on('error', error => finishError(error instanceof Error ? error : new Error('Page request failed.')));
    request.end();
  });
}

/**
 * Opens one learner-supplied public HTTPS page without cookies, credentials, redirects,
 * private-network access or unbounded downloads. DNS is resolved once and the connection
 * is pinned to a validated public address to prevent rebinding between validation/fetch.
 */
export async function fetchPublicPage(rawUrl: string, options: PublicPageFetchOptions = {}): Promise<PublicPageContent> {
  const safeUrl = normalisePublicHttpsUrl(rawUrl);
  if (!safeUrl) throw new PublicPageFetchError('invalid_url', 'Only public HTTPS pages on the standard port can be opened.');
  const url = new URL(safeUrl);
  const timeoutMs = Math.max(1000, Math.min(12_000, Math.trunc(options.timeoutMs ?? 8000)));
  const maxBytes = Math.max(32_000, Math.min(1_500_000, Math.trunc(options.maxBytes ?? 1_200_000)));
  const resolveHost = options.resolveHost ?? (async (hostname: string) =>
    (await dnsLookup(hostname, { all: true, verbatim: true })).map(item => ({
      address: item.address,
      family: item.family as 4 | 6,
    })));
  let addresses: ResolvedPublicAddress[];
  try {
    addresses = await resolveHost(url.hostname);
  } catch {
    throw new PublicPageFetchError('dns_failed', 'The source hostname could not be resolved.');
  }
  if (!addresses.length || addresses.some(item => !isPublicIpAddress(item.address))) {
    throw new PublicPageFetchError('private_address', 'The source resolves to a non-public network address.');
  }
  const requestPage = options.requestPage ?? requestPinnedHttpsPage;
  let response: { status: number; contentType: string; body: string };
  try {
    response = await requestPage(url, addresses[0]!, timeoutMs, maxBytes);
  } catch (error) {
    if (error instanceof PublicPageFetchError) throw error;
    throw new PublicPageFetchError('request_failed', 'The source page could not be fetched safely.');
  }
  if (Buffer.byteLength(response.body, 'utf8') > maxBytes) {
    throw new PublicPageFetchError('too_large', 'The source page is larger than the safe reading limit.');
  }
  return extractReadablePublicPage(safeUrl, response.body, response.contentType);
}
