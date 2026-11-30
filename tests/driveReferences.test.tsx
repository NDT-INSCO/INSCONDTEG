import React from 'react';
import assert from 'node:assert/strict';
import { after, afterEach, mock, test } from 'node:test';
import { JSDOM } from 'jsdom';
import { buildDriveReferenceCatalog, DRIVE_PDF_PREVIEW_LIMIT, filterDriveReferences } from '../src/utils/driveReferenceCatalog.ts';
import { DEFAULT_INSCO_DRIVE_FOLDER_ID, type DriveRawItem } from '../src/utils/driveOrganizer.ts';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/#academy/learn/encyclopedia' });
Object.assign(globalThis, {
  window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement, CustomEvent: dom.window.CustomEvent, Event: dom.window.Event,
  IS_REACT_ACT_ENVIRONMENT: true,
});
dom.window.HTMLElement.prototype.scrollIntoView = () => {};

const service = await import('../src/client/driveReferenceService.ts');
let connectCalls = 0;
let endAccountSession: (() => void) | undefined;
await mock.module('../src/client/driveReferenceService.ts', {
  namedExports: {
    ...service,
    connectDriveReferenceReader: async () => { connectCalls += 1; return 'fixture-drive-token'; },
    onReferenceAccountChange: (close: () => void) => { endAccountSession = close; return () => { endAccountSession = undefined; }; },
  },
});
const { NdeEncyclopediaView } = await import('../src/components/academy/NdeEncyclopediaView.tsx');
const { default: DriveReferenceLibrary } = await import('../src/components/academy/DriveReferenceLibrary.tsx');
const { act, cleanup, fireEvent, render, within } = await import('@testing-library/react');

afterEach(() => { cleanup(); localStorage.clear(); connectCalls = 0; });
after(() => dom.window.close());

const coreFiles: DriveRawItem[] = [
  { id: 'fixture-code-2023', name: 'ASME Sec V 2023.pdf', mimeType: 'application/pdf', md5Checksum: '0'.repeat(32), canDownload: true },
  { id: 'fixture-code-2025', name: 'ASME Sec V 2025.pdf', mimeType: 'application/pdf', md5Checksum: '1'.repeat(32), canDownload: true },
  { id: 'fixture-duplicate', name: 'ASME Sec V 2025 (copy).pdf', mimeType: 'application/pdf', md5Checksum: '1'.repeat(32), canDownload: false },
  { id: 'fixture-welding', name: 'التَّفْتيش على اللّحام ٢٠٢٤.pdf', mimeType: 'application/pdf', canDownload: false },
  { id: 'fixture-piping', name: 'DNV-ST-F101 2021.pdf', mimeType: 'application/pdf', sizeBytes: 200_000, canDownload: true },
  { id: 'fixture-non-pdf', name: 'Virtual lab.html', mimeType: 'text/html' },
];
const folderMime = 'application/vnd.google-apps.folder';
const shortcutMime = 'application/vnd.google-apps.shortcut';

function driveListFixture(input: string | URL | Request, init?: RequestInit) {
  const url = new URL(String(input));
  assert.equal(url.origin, 'https://www.googleapis.com');
  assert.ok(init?.method === undefined || init.method === 'GET');
  assert.equal(new Headers(init?.headers).get('Authorization'), 'Bearer fixture-drive-token');
  assert.equal(init?.cache, 'no-store');
  if (url.pathname.endsWith(`/${DEFAULT_INSCO_DRIVE_FOLDER_ID}`)) {
    return Response.json({ id: DEFAULT_INSCO_DRIVE_FOLDER_ID, name: 'Fixture folder', mimeType: folderMime });
  }
  if (url.pathname.endsWith('/file-inaccessible')) return new Response(null, { status: 404 });
  if (url.pathname.endsWith('/fixture-code-2025')) {
    return Response.json({ ...coreFiles[1], capabilities: { canDownload: true } });
  }
  assert.equal(url.pathname, '/drive/v3/files');
  assert.ok(url.searchParams.get('fields')?.includes('md5Checksum,capabilities(canDownload)'));
  const q = url.searchParams.get('q') ?? '';
  if (q.startsWith(`'${DEFAULT_INSCO_DRIVE_FOLDER_ID}'`)) {
    if (!url.searchParams.has('pageToken')) {
      return Response.json({ nextPageToken: 'fixtures-2', files: [
        ...coreFiles.slice(0, 3).map(file => ({ ...file, capabilities: { canDownload: file.canDownload } })),
        { id: 'fixture-subfolder', name: 'Coatings', mimeType: folderMime },
      ] });
    }
    assert.equal(url.searchParams.get('pageToken'), 'fixtures-2');
    return Response.json({ files: [
      { ...coreFiles[3], capabilities: { canDownload: false } },
      { ...coreFiles[4], size: '200000', capabilities: { canDownload: true } },
      coreFiles[5],
      { id: 'fixture-shortcut', name: 'Duplicate shortcut', mimeType: shortcutMime, shortcutDetails: { targetId: 'fixture-code-2025', targetMimeType: 'application/pdf' } },
      { id: 'fixture-restricted', name: 'Inaccessible shortcut', mimeType: shortcutMime, shortcutDetails: { targetId: 'file-inaccessible', targetMimeType: 'application/pdf' } },
    ] });
  }
  assert.ok(q.startsWith("'fixture-subfolder'"));
  return Response.json({ files: [{ id: 'fixture-manual', name: 'Inspector handbook.pdf', mimeType: 'application/pdf', capabilities: { canDownload: true } }] });
}

test('catalogue filters PDF only, removes true copies and keeps distinct editions', () => {
  const { books, duplicateCount } = buildDriveReferenceCatalog([...coreFiles, coreFiles[1]]);
  assert.equal(duplicateCount, 2);
  assert.equal(books.length, 4);
  assert.deepEqual(filterDriveReferences(books, 'sec v ٢٠٢٥', 'ndt', '').map(book => book.id), [coreFiles[1].id]);
  assert.deepEqual(filterDriveReferences(books, 'اللحام', 'welding', 'arabic').map(book => book.id), [coreFiles[3].id]);
  assert.deepEqual(filterDriveReferences(books, 'DNV F101', '', 'latin').map(book => book.topic), ['piping']);
  assert.equal(filterDriveReferences(books, 'asme', 'ndt', 'latin').length, 2);
});

test('private listing uses paginated folder reads and verifies shortcut targets', async (t) => {
  t.mock.method(globalThis, 'fetch', async (input: string | URL | Request, init?: RequestInit) => driveListFixture(input, init));
  const result = await service.loadDriveReferenceCatalog('fixture-drive-token', DEFAULT_INSCO_DRIVE_FOLDER_ID, new AbortController().signal);
  assert.equal(result.books.length, 5);
  assert.equal(result.duplicateCount, 2);
  assert.equal(result.books.find(book => book.id === 'fixture-manual')?.topic, 'coatings');
  assert.equal(result.books.find(book => book.id === 'fixture-welding')?.canDownload, false);
  assert.equal(result.books.find(book => book.id === 'fixture-piping')?.sizeBytes, 200_000);
  assert.ok(!result.books.some(book => book.id === 'file-inaccessible'));
});

test('original PDF download is on demand, respects permissions and refuses oversize data', async (t) => {
  const book = buildDriveReferenceCatalog(coreFiles).books.find(book => book.id === 'fixture-code-2023')!;
  const signal = new AbortController().signal;
  const bytes = new TextEncoder().encode('%PDF-1.7\nsynthetic preview');
  let calls = 0;
  let oversized = false;
  let streamCancelled = false;
  t.mock.method(globalThis, 'fetch', async (input: string | URL | Request, init?: RequestInit) => {
    calls += 1;
    assert.equal(String(input), `https://www.googleapis.com/drive/v3/files/${book.id}?alt=media&supportsAllDrives=true`);
    assert.equal(new Headers(init?.headers).get('Authorization'), 'Bearer fixture-drive-token');
    assert.equal(init?.cache, 'no-store');
    assert.equal(init?.credentials, 'omit');
    assert.equal(init?.signal, signal);
    if (!oversized) return new Response(bytes);
    const chunk = new Uint8Array(1024 * 1024);
    return new Response(new ReadableStream({
      pull(controller) { controller.enqueue(chunk); },
      cancel() { streamCancelled = true; },
    }));
  });
  await assert.rejects(service.loadDriveReferencePdf('fixture-drive-token', { ...book, canDownload: false }, signal), { status: 403 });
  await assert.rejects(service.loadDriveReferencePdf('fixture-drive-token', { ...book, sizeBytes: DRIVE_PDF_PREVIEW_LIMIT + 1 }, signal), { status: 413 });
  assert.equal(calls, 0);
  assert.deepEqual(await service.loadDriveReferencePdf('fixture-drive-token', book, signal), bytes);
  oversized = true;
  await assert.rejects(service.loadDriveReferencePdf('fixture-drive-token', book, signal), { status: 413 });
  assert.equal(streamCancelled, true);
});

test('encyclopedia has a private shelf in-place with search, filters, and original-file fallback', async (t) => {
  let requests = 0;
  t.mock.method(globalThis, 'fetch', async (input: string | URL | Request, init?: RequestInit) => {
    requests += 1;
    assert.ok(!String(input).includes('alt=media'));
    return driveListFixture(input, init);
  });
  const ui = render(<NdeEncyclopediaView language="en" />);
  assert.ok(ui.getByRole('button', { name: /Textbooks & 3D Reader/ }));
  fireEvent.click(ui.getByRole('button', { name: 'Drive reference library' }));
  const shelf = within(await ui.findByRole('region', { name: 'Engineering reference library' }));
  assert.equal(requests, 0);
  assert.equal(connectCalls, 0);
  assert.equal(shelf.queryAllByRole('article').length, 0);
  fireEvent.click(shelf.getByRole('button', { name: 'Connect & show books' }));
  await shelf.findByText('References: 5 of 5');
  assert.equal(connectCalls, 1);
  assert.ok(shelf.getByText('Identical copies hidden: 2'));
  fireEvent.change(shelf.getByRole('combobox', { name: 'Discipline' }), { target: { value: 'ndt' } });
  assert.equal(shelf.getAllByRole('article').length, 2);
  fireEvent.change(shelf.getByRole('textbox', { name: 'Search references' }), { target: { value: '2025' } });
  assert.equal(shelf.getAllByRole('article').length, 1);
  fireEvent.click(shelf.getByRole('button', { name: 'Clear filters' }));
  fireEvent.change(shelf.getByRole('combobox', { name: 'Title script' }), { target: { value: 'arabic' } });
  const details = shelf.getByRole('button', { name: 'Reference details' });
  fireEvent.click(details);
  assert.equal(shelf.getByRole('link', { name: 'Open original in Drive' }).getAttribute('href'), 'https://drive.google.com/file/d/fixture-welding/view');
  assert.ok(shelf.getByText(/does not allow downloading a preview copy/));
  fireEvent.click(shelf.getByRole('button', { name: 'Back to catalogue' }));
  assert.equal(document.activeElement, details);
  for (const key of Object.keys(localStorage)) assert.doesNotMatch(localStorage.getItem(key) ?? '', /fixture-drive-token|fixture-welding/);
  await act(async () => endAccountSession?.());
  assert.equal(shelf.queryAllByRole('article').length, 0);
  assert.ok(shelf.getByRole('button', { name: 'Connect & show books' }));
  fireEvent.click(ui.getByRole('button', { name: /Textbooks & 3D Reader/ }));
  assert.equal(ui.queryByRole('region', { name: 'Engineering reference library' }), null);
});

test('expired Drive consent clears the session and retries in Arabic', async (t) => {
  let expired = true;
  t.mock.method(globalThis, 'fetch', async (input: string | URL | Request, init?: RequestInit) => expired
    ? new Response(null, { status: 401 }) : driveListFixture(input, init));
  const ui = render(<DriveReferenceLibrary language="ar" />);
  assert.equal(ui.getByRole('region', { name: 'مكتبة المراجع الهندسية' }).getAttribute('dir'), 'rtl');
  const connect = () => fireEvent.click(ui.getByRole('button', { name: 'اتصل واعرض الكتب' }));
  connect();
  assert.match((await ui.findByRole('alert')).textContent ?? '', /انتهت جلسة Drive/);
  assert.equal(ui.queryAllByRole('article').length, 0);
  expired = false;
  connect();
  await ui.findByText('المراجع: 5 من 5');
  assert.equal(connectCalls, 2);
  fireEvent.click(ui.getByRole('button', { name: 'إنهاء الجلسة' }));
  assert.equal(ui.queryAllByRole('article').length, 0);
});
