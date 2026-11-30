import type { DriveRawItem } from './driveOrganizer';

export const REFERENCE_TOPICS = {
  ndt: { ar: 'الفحوصات غير الإتلافية', en: 'Non-destructive testing', accent: '#7dd3fc', code: 'NDT' },
  welding: { ar: 'اللحام والتفتيش', en: 'Welding & inspection', accent: '#fcd34d', code: 'WLD' },
  piping: { ar: 'الأنابيب وأوعية الضغط', en: 'Piping & pressure vessels', accent: '#6ee7b7', code: 'PIP' },
  coatings: { ar: 'الطلاء والحماية', en: 'Coatings & protection', accent: '#c4b5fd', code: 'CIP' },
  standards: { ar: 'الأكواد والمعايير', en: 'Codes & standards', accent: '#fda4af', code: 'STD' },
  general: { ar: 'مراجع هندسية عامة', en: 'General engineering', accent: '#cbd5e1', code: 'REF' },
} as const;

export const REFERENCE_TITLE_SCRIPTS = {
  arabic: { ar: 'عربي', en: 'Arabic script' },
  latin: { ar: 'لاتيني', en: 'Latin script' },
  other: { ar: 'أخرى', en: 'Other' },
} as const;

export type ReferenceTopic = keyof typeof REFERENCE_TOPICS;
type TitleScript = keyof typeof REFERENCE_TITLE_SCRIPTS;
export const DRIVE_PDF_PREVIEW_LIMIT = 64 * 1024 * 1024;

export interface DriveReference {
  id: string;
  title: string;
  sourceName: string;
  description?: string;
  topic: ReferenceTopic;
  titleScript: TitleScript;
  year?: string;
  folderPath?: string;
  sizeBytes?: number;
  canDownload: boolean;
}

const nameOrder = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

function normalize(value: string): string {
  return value.normalize('NFKD').toLowerCase()
    .replace(/[\p{M}\u0640]/gu, '')
    .replace(/ى/g, 'ي')
    .replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) & 15))
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function detectTopic(name: string): ReferenceTopic {
  const text = normalize(name);
  if (/\b(?:cip\d*|coat(?:ing|ings)|ampp|nace)\b|الطلاء|التاكل/.test(text)) return 'coatings';
  if (/\b(?:b31|dnv st f101|pip(?:e|es|ing|eline)|pressure vessels?|sec(?:tion)? viii)\b|انابيب|اوعيه الضغط|اوعية الضغط/.test(text)) return 'piping';
  if (/\b(?:aws|cswip|weld\w*|hardfacing|15609|sec(?:tion)? ix)\b|اللحام/.test(text)) return 'welding';
  if (/\b(?:nd[et]|non destructive|nondestructive|sec(?:tion)? v|ut|rt|mt|pt|vt|et|paut|tofd|ultrasonic|radiograph\w*)\b|اتلافي|الموجات فوق/.test(text)) return 'ndt';
  if (/\b(?:asme|iso|dnv|astm|api|codes?|standards?)\b|معايير|مواصفات/.test(text)) return 'standards';
  return 'general';
}

export function driveReferenceOriginal(id: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}

export function canPreviewDriveReference(book: DriveReference): boolean {
  return book.canDownload && !(book.sizeBytes && book.sizeBytes > DRIVE_PDF_PREVIEW_LIMIT);
}

export function buildDriveReferenceCatalog(files: DriveRawItem[]): { books: DriveReference[]; duplicateCount: number } {
  const pdfs = files.filter(file => file.mimeType === 'application/pdf' && /^[\w-]+$/.test(file.id) && file.name.trim())
    // If two copies are identical, prefer one the current account can preview.
    .sort((a, b) => Number(b.canDownload === true) - Number(a.canDownload === true)
      || nameOrder.compare(a.name, b.name) || a.id.localeCompare(b.id));
  const ids = new Set<string>();
  const checksums = new Set<string>();
  const books: DriveReference[] = [];
  for (const file of pdfs) {
    const hash = /^[a-f\d]{32}$/i.test(file.md5Checksum ?? '') ? file.md5Checksum!.toLowerCase() : undefined;
    if (ids.has(file.id) || (hash && checksums.has(hash))) continue;
    ids.add(file.id);
    if (hash) checksums.add(hash);

    const title = file.name.replace(/[\u202a-\u202e\u2066-\u2069]/g, '').replace(/\.pdf$/i, '')
      .replace(/_/g, ' ').replace(/\s+/g, ' ').trim() || file.name;
    const topic = detectTopic(title);
    books.push({
      id: file.id,
      title,
      sourceName: file.name,
      description: file.description?.trim(),
      topic: topic === 'general' ? detectTopic(file.folderPath ?? '') : topic,
      titleScript: /\p{Script=Arabic}/u.test(title) ? 'arabic' : /\p{Script=Latin}/u.test(title) ? 'latin' : 'other',
      year: normalize(title).match(/\b(?:19|20)\d{2}\b/)?.[0],
      folderPath: file.folderPath,
      sizeBytes: typeof file.sizeBytes === 'number' && file.sizeBytes > 0 && Number.isFinite(file.sizeBytes) ? file.sizeBytes : undefined,
      canDownload: file.canDownload === true,
    });
  }
  return { books: books.sort((a, b) => nameOrder.compare(a.title, b.title)), duplicateCount: pdfs.length - books.length };
}

export function filterDriveReferences(
  books: DriveReference[],
  query: string,
  topic: ReferenceTopic | '',
  titleScript: TitleScript | '',
): DriveReference[] {
  const terms = normalize(query).split(' ').filter(Boolean);
  return books.filter(book => {
    if (topic && topic !== book.topic) return false;
    if (titleScript && titleScript !== book.titleScript) return false;
    if (!terms.length) return true;
    const labels = REFERENCE_TOPICS[book.topic];
    const haystack = normalize(`${book.title} ${book.description ?? ''} ${book.folderPath ?? ''} ${labels.ar} ${labels.en} ${labels.code}`);
    return terms.every(term => haystack.includes(term));
  });
}
