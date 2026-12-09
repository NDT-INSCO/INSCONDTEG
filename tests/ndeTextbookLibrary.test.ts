import assert from 'node:assert/strict';
import test from 'node:test';

import { NDT_TEXTBOOK_MANIFEST } from '../src/data/ndeTextbookManifest';
import { loadNdtTextbook } from '../src/data/ndeTextbookLibrary';

test('the textbook shelf manifest is lightweight and has unique book identities', () => {
  assert.equal(NDT_TEXTBOOK_MANIFEST.length, 13);
  assert.equal(new Set(NDT_TEXTBOOK_MANIFEST.map(book => book.id)).size, NDT_TEXTBOOK_MANIFEST.length);
  for (const book of NDT_TEXTBOOK_MANIFEST) {
    assert.ok(book.totalPages > 0, `${book.id} must declare a positive page count`);
    assert.equal('pages' in book, false, `${book.id} manifest must not embed page bodies`);
    assert.ok(book.titleAr.trim() && book.titleEn.trim());
    assert.ok(book.applicableStandards.length > 0);
  }
});

test('loading one volume validates sequential page indices and caches the book instance', async () => {
  const first = await loadNdtTextbook('book-ut');
  assert.equal(first.pages.length, first.totalPages);
  assert.equal(first.pages[0].pageNumber, 1);
  assert.equal(first.pages[first.pages.length - 1].pageNumber, first.totalPages);
  const second = await loadNdtTextbook('book-ut');
  assert.strictEqual(second, first);
});

test('every manifest entry resolves to a complete ordered book module', async () => {
  const books = await Promise.all(NDT_TEXTBOOK_MANIFEST.map(entry => loadNdtTextbook(entry.id)));
  assert.equal(books.length, NDT_TEXTBOOK_MANIFEST.length);
  for (const entry of NDT_TEXTBOOK_MANIFEST) {
    const book = books.find(candidate => candidate.id === entry.id);
    assert.ok(book, `missing lazy module for ${entry.id}`);
    assert.equal(book.pages.length, entry.totalPages, `${entry.id} page total`);
    assert.ok(book.pages.every((page, index) => page.pageNumber === index + 1), `${entry.id} page order`);
  }
});

test('textbook search normalises Arabic diacritics and hamza and matches English case-insensitively', async () => {
  const { normalizeNdtTextbookSearchText, searchNdtTextbookPages } = await import('../src/utils/ndtTextbookSearch');
  assert.equal(normalizeNdtTextbookSearchText('إِشْعَاعٌ ـ صِنَاعِيّ'), 'اشعاع صناعي');
  const page = {
    pageNumber: 1,
    chapterTitleAr: 'الفصل: التصوير الإشعاعي',
    chapterTitleEn: 'Radiographic Testing',
    pageTitleAr: 'جودة الصورة',
    pageTitleEn: 'Image Quality',
    contentAr: 'قياس الكثافة الضوئية ومؤشر جودة الصورة.',
    contentEn: 'Industrial FILM density and image quality indicators.',
  };
  assert.equal(searchNdtTextbookPages([page], 'الاشعاع').length, 1);
  assert.equal(searchNdtTextbookPages([page], 'radiographic').length, 1);
  assert.equal(searchNdtTextbookPages([page], 'FILM DENSITY').length, 1);
  assert.equal(searchNdtTextbookPages([page], 'no-match-term').length, 0);
});

test('unknown textbook ids fail instead of silently opening another volume', async () => {
  await assert.rejects(() => loadNdtTextbook('book-not-found'), /Unknown INSCO textbook/);
});
