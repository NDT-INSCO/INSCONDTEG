import { useEffect, useState } from 'react';
import { academyActivityStorage } from '../account/academyAccountProgress';
import type { ImportedDriveSimulator, ImportedVocationalBookEntry } from './driveAcademyImporter';

export const DRIVE_VOCATIONAL_BOOKS_KEY = 'insco_drive_vocational_books_v1';
export const DRIVE_SIMULATORS_KEY = 'insco_drive_simulators_v1';
export const DRIVE_ACADEMY_UPDATED_EVENT = 'insco-drive-academy-updated';

const IDB_NAME = 'insco_drive_academy_db_v1';
const IDB_STORE = 'library';
const IDB_RECORD_KEY = 'state';

export interface DriveAcademyLibraryState {
  books: ImportedVocationalBookEntry[];
  simulators: ImportedDriveSimulator[];
  lastSyncedAt: string | null;
}

let memorySnapshot: DriveAcademyLibraryState | null = null;
let idbHydrationStarted = false;

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = academyActivityStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function normalizeState(
  booksInput: unknown,
  simulatorsInput: unknown
): DriveAcademyLibraryState {
  const books = Array.isArray(booksInput)
    ? booksInput.filter((b): b is ImportedVocationalBookEntry => b?.book?.format === 'EDB' && Boolean(b?.indexEntry?.id))
    : [];
  const simulators = Array.isArray(simulatorsInput)
    ? simulatorsInput.filter((s): s is ImportedDriveSimulator => typeof s?.id === 'string' && typeof s?.titleEn === 'string')
    : [];
  const timestamps = [...books.map(b => b.importedAt), ...simulators.map(s => s.importedAt)].filter(Boolean).sort();
  return {
    books,
    simulators,
    lastSyncedAt: timestamps.length ? timestamps[timestamps.length - 1] : null,
  };
}

function openLibraryDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise(resolve => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeStateToIndexedDb(state: DriveAcademyLibraryState): Promise<void> {
  const db = await openLibraryDb();
  if (!db) return;
  await new Promise<void>(resolve => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(state, IDB_RECORD_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function hydrateFromIndexedDb(): Promise<void> {
  if (idbHydrationStarted || typeof indexedDB === 'undefined') return;
  idbHydrationStarted = true;
  const db = await openLibraryDb();
  if (!db) return;
  try {
    const record = await new Promise<unknown>(resolve => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_RECORD_KEY);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    if (record && typeof record === 'object') {
      const candidate = record as { books?: unknown; simulators?: unknown };
      const normalized = normalizeState(candidate.books, candidate.simulators);
      const current = memorySnapshot ?? readLocalMirror();
      if (normalized.books.length >= current.books.length || normalized.simulators.length >= current.simulators.length) {
        if (normalized.books.length > 0 || normalized.simulators.length > 0) {
          memorySnapshot = normalized;
          notifyDriveAcademyUpdate();
        }
      }
    }
  } finally {
    db.close();
  }
}

function readLocalMirror(): DriveAcademyLibraryState {
  const books = safeReadJson<ImportedVocationalBookEntry[]>(DRIVE_VOCATIONAL_BOOKS_KEY, []);
  const simulators = safeReadJson<ImportedDriveSimulator[]>(DRIVE_SIMULATORS_KEY, []);
  return normalizeState(books, simulators);
}

function writeLocalMirror(state: DriveAcademyLibraryState): void {
  try {
    academyActivityStorage.setItem(DRIVE_VOCATIONAL_BOOKS_KEY, JSON.stringify(state.books));
    academyActivityStorage.setItem(DRIVE_SIMULATORS_KEY, JSON.stringify(state.simulators));
  } catch {
    // Storage quota exceeded — trim HTML payloads & cap pages per book in localStorage mirror while IndexedDB retains full content.
    const compactBooks = state.books.map(entry => ({
      ...entry,
      book: {
        ...entry.book,
        pages: entry.book.pages.slice(0, 6),
        chapters: entry.book.chapters.map(ch => ({
          ...ch,
          pageIds: ch.pageIds.filter(pid =>
            entry.book.pages.slice(0, 6).some(p => p.id === pid)
          ),
        })).filter(ch => ch.pageIds.length > 0),
      },
    }));
    const compactSims = state.simulators.map(s => ({ ...s, htmlContent: undefined }));
    try {
      academyActivityStorage.setItem(DRIVE_VOCATIONAL_BOOKS_KEY, JSON.stringify(compactBooks));
      academyActivityStorage.setItem(DRIVE_SIMULATORS_KEY, JSON.stringify(compactSims));
    } catch {
      // IndexedDB remains primary store in browser; memorySnapshot keeps active session working.
    }
  }
}

export function readDriveAcademyLibrary(): DriveAcademyLibraryState {
  if (typeof indexedDB === 'undefined') {
    const local = readLocalMirror();
    if (
      memorySnapshot &&
      (memorySnapshot.books.length > 0 || memorySnapshot.simulators.length > 0) &&
      local.books.length === 0 &&
      local.simulators.length === 0
    ) {
      memorySnapshot = local;
    }
    if (memorySnapshot) return memorySnapshot;
    memorySnapshot = local;
    return local;
  }
  if (memorySnapshot) return memorySnapshot;
  const local = readLocalMirror();
  memorySnapshot = local;
  return local;
}

function notifyDriveAcademyUpdate(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(DRIVE_ACADEMY_UPDATED_EVENT));
  }
}

function commitState(nextState: DriveAcademyLibraryState): DriveAcademyLibraryState {
  memorySnapshot = nextState;
  writeLocalMirror(nextState);
  void writeStateToIndexedDb(nextState);
  notifyDriveAcademyUpdate();
  return nextState;
}

export function upsertDriveAcademyImport(
  incomingBooks: ImportedVocationalBookEntry[],
  incomingSims: ImportedDriveSimulator[]
): DriveAcademyLibraryState {
  const current = readDriveAcademyLibrary();

  const bookMap = new Map<string, ImportedVocationalBookEntry>();
  for (const b of current.books) bookMap.set(b.sourceFileId || b.indexEntry.id, b);
  for (const b of incomingBooks) bookMap.set(b.sourceFileId || b.indexEntry.id, b);

  const simMap = new Map<string, ImportedDriveSimulator>();
  for (const s of current.simulators) simMap.set(s.sourceFileId || s.id, s);
  for (const s of incomingSims) simMap.set(s.sourceFileId || s.id, s);

  return commitState(normalizeState(Array.from(bookMap.values()), Array.from(simMap.values())));
}

export function removeImportedVocationalBook(bookId: string): void {
  const current = readDriveAcademyLibrary();
  const nextBooks = current.books.filter(b => b.indexEntry.id !== bookId);
  commitState(normalizeState(nextBooks, current.simulators));
}

export function removeImportedDriveSimulator(simId: string): void {
  const current = readDriveAcademyLibrary();
  const nextSims = current.simulators.filter(s => s.id !== simId);
  commitState(normalizeState(current.books, nextSims));
}

export function clearDriveAcademyLibrary(): void {
  memorySnapshot = { books: [], simulators: [], lastSyncedAt: null };
  try {
    academyActivityStorage.removeItem(DRIVE_VOCATIONAL_BOOKS_KEY);
    academyActivityStorage.removeItem(DRIVE_SIMULATORS_KEY);
  } catch {
    // ignore
  }
  void writeStateToIndexedDb(memorySnapshot);
  notifyDriveAcademyUpdate();
}

export interface DriveCurriculumTrack {
  trackPath: string;
  labelAr: string;
  labelEn: string;
  books: ImportedVocationalBookEntry[];
}

export function getDriveCurriculumTracks(books: ImportedVocationalBookEntry[]): DriveCurriculumTrack[] {
  const grouped = new Map<string, ImportedVocationalBookEntry[]>();
  for (const entry of books) {
    const rawPath = (entry.folderPath || '/').trim() || '/';
    const existing = grouped.get(rawPath) ?? [];
    existing.push(entry);
    grouped.set(rawPath, existing);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => {
      if (a === '/') return -1;
      if (b === '/') return 1;
      return a.localeCompare(b);
    })
    .map(([trackPath, trackBooks]) => ({
      trackPath,
      labelAr: trackPath === '/' ? 'المجلد الرئيسي (عام)' : trackPath,
      labelEn: trackPath === '/' ? 'Root Curriculum Folder' : trackPath,
      books: trackBooks,
    }));
}

export function useDriveAcademyLibrary(): DriveAcademyLibraryState {
  const [state, setState] = useState<DriveAcademyLibraryState>(() => readDriveAcademyLibrary());

  useEffect(() => {
    void hydrateFromIndexedDb();
    const sync = () => setState(readDriveAcademyLibrary());
    sync();
    window.addEventListener(DRIVE_ACADEMY_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(DRIVE_ACADEMY_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return state;
}
