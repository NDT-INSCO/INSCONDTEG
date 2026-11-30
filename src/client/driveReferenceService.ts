import { deleteApp, initializeApp } from 'firebase/app';
import {
  browserPopupRedirectResolver,
  GoogleAuthProvider,
  initializeAuth,
  inMemoryPersistence,
  onAuthStateChanged,
  signInWithPopup,
} from 'firebase/auth';
import { auth, firebaseConfig, isFirebaseConfigured } from '../firebase/config';
import {
  buildDriveReferenceCatalog,
  canPreviewDriveReference,
  DRIVE_PDF_PREVIEW_LIMIT,
  type DriveReference,
} from '../utils/driveReferenceCatalog';
import { listDriveFolderTree } from './googleDriveService';

let connectionNumber = 0;

/** The reference shelf does not use the organizer's write scope or change the site login. */
export async function connectDriveReferenceReader(): Promise<string> {
  if (!isFirebaseConfigured) throw new Error('Google sign-in is not configured.');
  const readerApp = initializeApp(firebaseConfig, `insco-reference-reader-${++connectionNumber}`);
  try {
    const readerAuth = initializeAuth(readerApp, {
      persistence: inMemoryPersistence,
      popupRedirectResolver: browserPopupRedirectResolver,
    });
    const provider = new GoogleAuthProvider();
    provider.addScope('https://www.googleapis.com/auth/drive.readonly');
    provider.setCustomParameters({ prompt: 'select_account consent' });
    const result = await signInWithPopup(readerAuth, provider);
    const token = GoogleAuthProvider.credentialFromResult(result)?.accessToken;
    if (!token) throw new Error('Google did not return a Drive token.');
    return token;
  } finally {
    await deleteApp(readerApp).catch(() => {});
  }
}

export function onReferenceAccountChange(close: () => void): () => void {
  if (!auth) return () => {};
  let previousUid: string | null | undefined;
  return onAuthStateChanged(auth, user => {
    const uid = user?.uid ?? null;
    if (previousUid !== undefined && previousUid !== uid) close();
    previousUid = uid;
  });
}

export async function loadDriveReferenceCatalog(token: string, folderId: string, signal: AbortSignal) {
  const tree = await listDriveFolderTree(token, folderId, { pdfCatalog: true, signal });
  return { folderName: tree.folderName, truncated: tree.truncated, ...buildDriveReferenceCatalog(tree.files) };
}

export type DriveReferenceCatalog = Awaited<ReturnType<typeof loadDriveReferenceCatalog>>;

export async function loadDriveReferencePdf(token: string, book: DriveReference, signal: AbortSignal): Promise<Uint8Array<ArrayBuffer>> {
  if (!canPreviewDriveReference(book)) throw Object.assign(new Error('Preview not available'), { status: book.canDownload ? 413 : 403 });
  const response = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(book.id)}?alt=media&supportsAllDrives=true`, {
    headers: { Authorization: `Bearer ${token}` },
    credentials: 'omit',
    cache: 'no-store',
    signal,
  });
  const reader = response.body?.getReader();
  let complete = false;
  try {
    if (!response.ok) throw Object.assign(new Error('Drive could not read the PDF'), { status: response.status });
    if (!reader) throw new Error('The browser did not receive the file.');
    const exceedsLimit = () => Object.assign(new Error('The PDF exceeds the preview limit'), { status: 413 });
    if (Number(response.headers.get('Content-Length')) > DRIVE_PDF_PREVIEW_LIMIT) throw exceedsLimit();

    const chunks: Uint8Array[] = [];
    let size = 0;
    // Enforce the limit on the stream, even when Drive omits Content-Length or the file has changed.
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > DRIVE_PDF_PREVIEW_LIMIT) throw exceedsLimit();
      chunks.push(value);
    }
    complete = true;
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return bytes;
  } finally {
    if (!complete) await reader?.cancel().catch(() => {});
    reader?.releaseLock();
  }
}
