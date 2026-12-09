import assert from 'node:assert/strict';
import test from 'node:test';

import { mergeBilingualBlocks, parseLanguageBlocks } from '../src/edb/paragraphs';
import { courseToEdb, textbookToEdb } from '../src/edb/convert';
import { parseEdb, stableStringify, validateEdb } from '../src/edb/validate';
import { EDB_MAX_BYTES } from '../src/edb/types';
import { loadEdbDocument, localEdbIndex } from '../src/utils/edbLibrary';
import { NDE_ED_COURSES, NDE_ED_SOURCE_MAP } from '../src/data/ndeEd';
import { NDT_TEXTBOOKS } from '../src/data/ndeTextbooksData';

const RTL = /[\u0600-\u06FF]/;

test('parseLanguageBlocks keeps one paragraph block per non-empty line', () => {
  const blocks = parseLanguageBlocks('الفحص البصري هو أول طريقة.\nVisual testing is the first method.');
  assert.equal(blocks.length, 2);
  for (const block of blocks) assert.equal(block.type, 'paragraph');
});

test('parseLanguageBlocks detects bullet and Arabic-Indic numbered lists', () => {
  const blocks = parseLanguageBlocks('- أول بند\n- ثاني بند\n٣. البند الثالث\n٤. البند الرابع');
  assert.equal(blocks.length, 2);
  assert.equal(blocks[0].type, 'list');
  assert.equal(blocks[0].type === 'list' && blocks[0].ordered, false);
  assert.equal(blocks[0].type === 'list' && blocks[0].items.length, 2);
  assert.equal(blocks[1].type === 'list' && blocks[1].ordered, true);
  assert.equal(blocks[1].type === 'list' && blocks[1].items.length, 2);
});

test('parseLanguageBlocks drops blank lines and keeps Arabic text intact', () => {
  const blocks = parseLanguageBlocks('\n\nطريقة واحدة فقط بالعربية.\n\nثم فقرة ثانية.\n');
  assert.equal(blocks.length, 2);
  for (const block of blocks) {
    assert.equal(block.type, 'paragraph');
    if (block.type === 'paragraph') assert.match(block.text, RTL);
  }
});

test('mergeBilingualBlocks pairs same-type blocks line by line', () => {
  const merged = mergeBilingualBlocks(
    'الفحص بالموجات فوق الصوتية.\nالفحص بالجسيمات المغناطيسية.',
    'Ultrasonic testing.\nMagnetic particle testing.'
  );
  assert.equal(merged.length, 2);
  assert.equal(merged[0].text.ar, 'الفحص بالموجات فوق الصوتية.');
  assert.equal(merged[0].text.en, 'Ultrasonic testing.');
  assert.equal(merged[1].text.en, 'Magnetic particle testing.');
});

test('mergeBilingualBlocks keeps an orphan rather than dropping content', () => {
  const merged = mergeBilingualBlocks(
    'الفحص بالموجات فوق الصوتية.\nفقرة إضافية غير مترجمة.',
    'Ultrasonic testing.'
  );
  assert.equal(merged.length, 2);
  assert.equal(merged[1].text.ar, 'فقرة إضافية غير مترجمة.');
  assert.equal(merged[1].text.en, '');
});

test('mergeBilingualBlocks collapses a paragraph/list mismatch into one bilingual paragraph', () => {
  const merged = mergeBilingualBlocks('عنوان عربي', '- نقطة أولى\n- نقطة ثانية');
  assert.equal(merged.length, 1);
  assert.equal(merged[0].type, 'paragraph');
  assert.equal(merged[0].text.ar, 'عنوان عربي');
  assert.equal(merged[0].text.en, 'نقطة أولى نقطة ثانية');
});

test('mergeBilingualBlocks never emits a block whose two fields are both empty', () => {
  const merged = mergeBilingualBlocks('   \n\n', '\n  \n');
  assert.deepEqual(merged, []);
});

test('every textbook converts to a valid EDB with non-empty bilingual pages', () => {
  assert.ok(NDT_TEXTBOOKS.length > 0);
  for (const textbook of NDT_TEXTBOOKS) {
    const edb = textbookToEdb(textbook);
    const result = validateEdb(edb);
    assert.deepEqual(result.errors, [], `${textbook.id}: ${result.errors.join(' | ')}`);
    assert.equal(parseEdb(JSON.stringify(edb)).document?.format, 'EDB');
    for (const page of edb.pages) {
      const blocks = page.blocks.filter(block => block.type === 'paragraph' || block.type === 'list');
      assert.ok(blocks.length > 0, `${textbook.id} page ${page.number} has no text blocks`);
      for (const block of blocks) {
        if (block.type === 'paragraph') {
          assert.ok(block.text.ar.trim() || block.text.en.trim(), `${textbook.id} page ${page.number} empty block`);
        }
      }
    }
  }
});

test('every NDE-Ed course converts to a valid EDB with one page per lesson', () => {
  assert.ok(NDE_ED_COURSES.length >= 6);
  for (const course of NDE_ED_COURSES) {
    const edb = courseToEdb(course, NDE_ED_SOURCE_MAP);
    const result = validateEdb(edb);
    assert.deepEqual(result.errors, [], `${course.id}: ${result.errors.join(' | ')}`);
    assert.ok(edb.pages.length >= course.lessons.length + 2, `${course.id} needs cover + about + lessons`);
    assert.equal(edb.pages[0].kind, 'cover');
    const bodyPages = edb.pages.filter(page => page.kind === 'content');
    assert.ok(bodyPages.length >= course.lessons.length, `${course.id} content page count`);
  }
});

test('conversion is deterministic and stableStringify is key-order independent', () => {
  const stamp = { createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' };
  const first = stableStringify(textbookToEdb(NDT_TEXTBOOKS[0], stamp));
  const second = stableStringify(textbookToEdb(NDT_TEXTBOOKS[0], stamp));
  assert.equal(first, second);
  assert.equal(
    stableStringify(courseToEdb(NDE_ED_COURSES[0], NDE_ED_SOURCE_MAP, stamp)),
    stableStringify(courseToEdb(NDE_ED_COURSES[0], NDE_ED_SOURCE_MAP, stamp))
  );

  const document = JSON.parse(first);
  const scrambled = Object.fromEntries(Object.entries(document).reverse());
  assert.equal(stableStringify(scrambled), first);
});

test('course EDB carries the nde-ed.org attribution and the non-certifying notice', () => {
  const edb = courseToEdb(NDE_ED_COURSES[0], NDE_ED_SOURCE_MAP);
  const text = JSON.stringify(edb);
  assert.match(text, /nde-ed\.org/);
  assert.match(text, /not a formal|certif/i);
});


test('stableStringify follows JSON semantics for undefined values', () => {
  const serialized = stableStringify({
    omitted: undefined,
    nested: { omitted: undefined, keep: 'value' },
    list: [undefined, { omitted: undefined, keep: true }],
  });

  assert.equal(serialized, '{"list":[null,{"keep":true}],"nested":{"keep":"value"}}');
  assert.deepEqual(JSON.parse(serialized), {
    list: [null, { keep: true }],
    nested: { keep: 'value' },
  });
});


test('EDB validation supports 1,001-page books and rejects documents above the 5,000-page safety ceiling', () => {
  const base = textbookToEdb(NDT_TEXTBOOKS[0]);
  const makeLargeDocument = (count: number) => {
    const pageIds = Array.from({ length: count }, (_, index) => `large-book-p${index + 1}`);
    return {
      ...base,
      id: 'large-book-test',
      chapters: [{
        id: 'large-book-chapter-1',
        title: { ar: 'فصل اختبار الحجم', en: 'Large-book validation chapter' },
        pageIds,
      }],
      pages: pageIds.map((id, index) => ({
        id,
        number: index + 1,
        chapterId: 'large-book-chapter-1',
        kind: 'content' as const,
        title: { ar: `صفحة اختبار ${index + 1}`, en: `Test page ${index + 1}` },
        blocks: [{ type: 'paragraph' as const, text: { ar: 'محتوى تعليمي تجريبي.', en: 'Sample educational content.' } }],
      })),
    };
  };

  const thousandPlus = validateEdb(makeLargeDocument(1_001));
  assert.equal(thousandPlus.valid, true, thousandPlus.errors.join(' | '));
  const atCeiling = validateEdb(makeLargeDocument(5_000));
  assert.equal(atCeiling.valid, true, atCeiling.errors.join(' | '));
  const beyondCeiling = validateEdb(makeLargeDocument(5_001));
  assert.equal(beyondCeiling.valid, false);
  assert.ok(beyondCeiling.errors.some(error => error.includes('pages exceeds 5000')));
});

test('EDB payload byte limit measures UTF-8 bytes, not JavaScript character count', () => {
  const multibytePayload = 'ع'.repeat(Math.ceil(EDB_MAX_BYTES / 2) + 1);
  const result = parseEdb(multibytePayload);
  assert.ok(result.result.errors.some(error => error.includes('EDB payload exceeds')));
});


test('EDB book loading deduplicates concurrent requests and caches the validated book', async () => {
  const entry = localEdbIndex().books.find(item => item.id === 'edb-book-book-ut');
  assert.ok(entry, 'UT textbook must be present in the local EDB manifest');
  const document = textbookToEdb(NDT_TEXTBOOKS.find(book => book.id === 'book-ut')!);
  const originalFetch = globalThis.fetch;
  let fetchCount = 0;
  globalThis.fetch = (async () => {
    fetchCount += 1;
    return new Response(JSON.stringify(document), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    const [first, concurrent] = await Promise.all([
      loadEdbDocument(entry),
      loadEdbDocument(entry),
    ]);
    assert.equal(first.source, 'file');
    assert.equal(first.document?.id, document.id);
    assert.strictEqual(first.document, concurrent.document);
    const cached = await loadEdbDocument(entry);
    assert.strictEqual(cached.document, first.document);
    assert.equal(fetchCount, 1, 'one validated book download should serve all callers');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
