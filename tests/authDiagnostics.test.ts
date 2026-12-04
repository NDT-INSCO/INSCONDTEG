/**
 * The sign-in diagnostic, tested without touching Google.
 *
 * Its whole value is the mapping from what the provider answers to what the owner must
 * change, so every verdict gets a case here — including the one that must not exist:
 * claiming the project is misconfigured when the page simply could not reach it.
 */
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { test } from 'node:test';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://inscondteg.vercel.app/' });
Object.assign(globalThis, { window: dom.window, document: dom.window.document });

const { authSetupMessage, probeAuthSetup } = await import('../src/client/authDiagnostics');
const firebaseConfig = (await import('../firebase-applet-config.json')).default as { projectId: string };

const answer = (code: string) => async () =>
  new Response(JSON.stringify({ error: { message: code } }), {
    status: 400,
    headers: { 'Content-Type': 'application/json' },
  });

test('a disabled provider is named as the cause, not blamed on the reader', async () => {
  const probe = await probeAuthSetup({ fetchImpl: answer('OPERATION_NOT_ALLOWED') as typeof fetch });
  assert.equal(probe.verdict, 'provider_disabled');
  assert.equal(probe.code, 'OPERATION_NOT_ALLOWED');
  assert.equal(probe.project, firebaseConfig.projectId);
  assert.equal(probe.host, 'inscondteg.vercel.app');
  assert.match(authSetupMessage(probe, 'ar'), /Sign-in method → Email\/Password/);
  assert.match(authSetupMessage(probe, 'en'), /Authentication → Sign-in method/);
});

test('a restricted browser key is named as the cause', async () => {
  const probe = await probeAuthSetup({ fetchImpl: answer('API_KEY_HTTP_REFERRER_BLOCKED') as typeof fetch });
  assert.equal(probe.verdict, 'api_key_blocked');
  assert.match(authSetupMessage(probe, 'ar'), /HTTP referrers/);
});

test('a key from another project is named as the cause', async () => {
  const probe = await probeAuthSetup({ fetchImpl: answer('CONFIGURATION_NOT_FOUND') as typeof fetch });
  assert.equal(probe.verdict, 'project_unknown');
});

test('a working provider that rejects the probe is reported as healthy, not as a fault', async () => {
  for (const code of ['EMAIL_NOT_FOUND', 'INVALID_LOGIN_CREDENTIALS', 'INVALID_PASSWORD']) {
    const probe = await probeAuthSetup({ fetchImpl: answer(code) as typeof fetch });
    assert.equal(probe.verdict, 'ok', `${code} means the provider answered normally`);
    assert.match(authSetupMessage(probe, 'ar'), /نسيت كلمة المرور/);
  }
});

test('a network failure is never reported as a misconfiguration', async () => {
  const probe = await probeAuthSetup({
    fetchImpl: (async () => { throw new Error('offline'); }) as typeof fetch,
  });
  assert.equal(probe.verdict, 'unreachable');
  assert.equal(probe.code, undefined);
  assert.match(authSetupMessage(probe, 'en'), /could not be reached/);
});

test('an unrecognised answer stays unrecognised instead of being guessed', async () => {
  const probe = await probeAuthSetup({ fetchImpl: answer('SOMETHING_NEW_HAPPENED') as typeof fetch });
  assert.equal(probe.verdict, 'unexpected');
  assert.equal(probe.code, 'SOMETHING_NEW_HAPPENED');
});

test('the probe sends a placeholder address and the public key, never reader data', async () => {
  let called = '';
  const fetchImpl = (async (url: string | URL | Request, init?: RequestInit) => {
    called = String(url);
    const body = JSON.parse(String(init?.body)) as { email: string; password: string };
    assert.equal(body.email, 'sign-in-check@insco.invalid');
    assert.equal(body.password, 'not-a-password');
    assert.equal(init?.method, 'POST');
    return new Response(JSON.stringify({ error: { message: 'EMAIL_NOT_FOUND' } }), { status: 400 });
  }) as unknown as typeof fetch;
  const probe = await probeAuthSetup({ fetchImpl });
  assert.equal(probe.verdict, 'ok');
  assert.match(called, /accounts:signInWithPassword\?key=/);
});
