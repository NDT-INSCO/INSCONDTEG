import type { BookPage } from '../data/ndeTextbookTypes';

export interface NdtTextbookSearchMatch {
  page: BookPage;
  index: number;
}

/** Normalise common Arabic spelling/diacritic variants and English case for shelf reading. */
export function normalizeNdtTextbookSearchText(value: string): string {
  return value
    .normalize('NFKD')
    .toLocaleLowerCase('en-US')
    .replace(/\p{M}/gu, '')
    .replace(/[ـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/** Search both Arabic and English page text without loading any additional book modules. */
export function searchNdtTextbookPages(
  pages: readonly BookPage[],
  query: string,
): NdtTextbookSearchMatch[] {
  const normalizedQuery = normalizeNdtTextbookSearchText(query);
  const indexed = pages.map((page, index) => ({ page, index }));
  if (!normalizedQuery) return indexed;

  return indexed.filter(({ page }) => {
    const searchable = normalizeNdtTextbookSearchText([
      page.chapterTitleAr,
      page.chapterTitleEn,
      page.pageTitleAr,
      page.pageTitleEn,
      page.contentAr,
      page.contentEn,
    ].join(' '));
    return searchable.includes(normalizedQuery);
  });
}
