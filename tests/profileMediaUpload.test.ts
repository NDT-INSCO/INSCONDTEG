import assert from 'node:assert/strict';
import { mock, test } from 'node:test';

let mode: 'success' | 'hang' | 'denied' = 'success';
let canceled = false;
let inlineCalls = 0;
mock.module('../src/firebase/config.ts', { namedExports: { app: {}, firebaseConfig: { projectId: 'test', storageBucket: 'test' }, isFirebaseConfigured: true } });
mock.module('firebase/storage', { namedExports: {
  getStorage: () => ({}), ref: () => ({}),
  uploadBytesResumable: () => {
    let rejectTask: (reason: unknown) => void = () => {};
    const promise = new Promise<void>((resolve, reject) => {
      rejectTask = reject;
      if (mode === 'success') resolve();
      if (mode === 'denied') reject({ code: 'storage/unauthorized' });
    });
    return Object.assign(promise, { cancel: () => { canceled = true; rejectTask({ code: 'storage/canceled' }); return true; } });
  },
  getDownloadURL: async () => 'https://example.test/banner.jpg',
} });
mock.module('../src/client/profileMediaInline.ts', { namedExports: {
  compressToInlineDataUrl: async () => { inlineCalls++; return { dataUrl: 'data:image/jpeg;base64,AA==' }; },
} });
const { uploadProfileImage } = await import('../src/client/profileMediaService');
const user = { uid: 'member' } as never;
const file = { type: 'image/jpeg', size: 100 } as File;

test('a successful upload returns the image URL', async () => {
  mode = 'success';
  assert.equal(await uploadProfileImage(user, 'banner', file), 'https://example.test/banner.jpg');
});

test('storage denial keeps the existing inline fallback', async () => {
  mode = 'denied';
  assert.equal(await uploadProfileImage(user, 'banner', file), 'data:image/jpeg;base64,AA==');
  assert.equal(inlineCalls, 1);
});

test('a stalled upload is cancelled and reports a network failure', async () => {
  mode = 'hang';
  canceled = false;
  mock.timers.enable({ apis: ['setTimeout'] });
  try {
    const promise = uploadProfileImage(user, 'banner', file);
    const rejected = assert.rejects(promise, (error: any) => error.code === 'network');
    mock.timers.tick(20000);
    await rejected;
    assert.equal(canceled, true);
    assert.equal(inlineCalls, 1, 'a network error is not disguised as a successful inline save');
  } finally { mock.timers.reset(); }
});
