import assert from 'node:assert/strict';
import test from 'node:test';

import { DEFAULT_TOC_WINDOW_SIZE, getPageWindow } from '../src/utils/bookPagination';
import { NDT_TEXTBOOKS } from '../src/data/ndeTextbooksData';

test('large books keep the table of contents bounded around the current page', () => {
  assert.equal(DEFAULT_TOC_WINDOW_SIZE, 60);
  assert.deepEqual(getPageWindow(1_250, 1_000), {
    start: 970,
    end: 1_030,
    total: 1_250,
  });
  assert.deepEqual(getPageWindow(5_000, 4_999), {
    start: 4_940,
    end: 5_000,
    total: 5_000,
  });
});

test('page windows clamp invalid indexes and handle empty or small books', () => {
  assert.deepEqual(getPageWindow(0, 0), { start: 0, end: 0, total: 0 });
  assert.deepEqual(getPageWindow(12, -50), { start: 0, end: 12, total: 12 });
  assert.deepEqual(getPageWindow(12, 500), { start: 0, end: 12, total: 12 });
  assert.deepEqual(getPageWindow(200, 100, 20), { start: 90, end: 110, total: 200 });
  assert.deepEqual(getPageWindow(200, 100, 0), { start: 100, end: 101, total: 200 });
});


test('every published textbook page index is sequential and matches its declared count', () => {
  for (const book of NDT_TEXTBOOKS) {
    assert.equal(book.pages.length, book.totalPages, `${book.id} declared page count must match its page records`);
    book.pages.forEach((page, index) => {
      assert.equal(page.pageNumber, index + 1, `${book.id} page numbering must be continuous`);
    });
  }
});
