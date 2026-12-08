/**
 * Static GitHub Pages checks: every AI agent is routed to the hosted gateway,
 * and the dock explains that remote live-answer path honestly.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html lang="en" dir="ltr"><body></body></html>', {
  url: 'https://ndt-insco.github.io/INSCONDTEG/',
  pretendToBeVisual: true,
});

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  sessionStorage: dom.window.sessionStorage,
  HTMLElement: dom.window.HTMLElement,
  SVGElement: dom.window.SVGElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  IS_REACT_ACT_ENVIRONMENT: true,
});
dom.window.scrollTo = () => {};

test('static build: every agent calls the hosted gateway instead of returning local canned answers', async () => {
  const { askUserCopilot, runSiteManagerAgent, runCommunityAssist, agentUrl } =
    await import('../src/ai/agentsClient');
  const before = globalThis.fetch;
  const fetchCalls: string[] = [];
  globalThis.fetch = (async (input) => {
    fetchCalls.push(String(input));
    return new Response('{}', { status: 200 });
  }) as typeof fetch;
  try {
    await assert.rejects(
      askUserCopilot({ message: 'ما الفرق بين PAUT و TOFD؟', history: [], language: 'ar', mode: 'assistant' }),
      error => error instanceof Error && 'code' in error && error.code === 'invalid_agent_response'
    );
    await assert.rejects(
      runSiteManagerAgent({
        instruction: 'audit', language: 'ar', mode: 'executive_audit',
        telemetry: {
          totalRequests: 0, newRequests: 0, urgentRequests: 0, totalCompanies: 0,
          activeTestingCompanies: 0, pendingAccounts: 0, geofenceAlertCount: 0,
          recentGeofenceAlerts: [], communityPostsCount: 0, communityMembersCount: 0,
          opportunitiesCount: 0, recentPosts: [],
        },
      }),
      error => error instanceof Error && 'code' in error && error.code === 'invalid_agent_response'
    );
    await assert.rejects(
      runCommunityAssist({ action: 'enhance_post', language: 'ar', ndtMethod: 'RT', body: 'فحص' }),
      error => error instanceof Error && 'code' in error && error.code === 'invalid_agent_response'
    );

    const validResponses = [
      { reply: 'إجابة', suggestedActions: [] },
      { summary: 'ملخص', healthStatus: 'OPTIMAL', priorityActions: [], flaggedPostIds: [] },
      { reply: 'تم تحسين المنشور' },
    ];
    globalThis.fetch = (async input => {
      fetchCalls.push(String(input));
      return new Response(JSON.stringify(validResponses.shift()), { status: 200 });
    }) as typeof fetch;
    assert.equal((await askUserCopilot({ message: 'سؤال فني', history: [], language: 'ar', mode: 'assistant' })).reply, 'إجابة');
    assert.equal((await runSiteManagerAgent({
      instruction: 'audit', language: 'ar', mode: 'executive_audit',
      telemetry: {
        totalRequests: 0, newRequests: 0, urgentRequests: 0, totalCompanies: 0,
        activeTestingCompanies: 0, pendingAccounts: 0, geofenceAlertCount: 0,
        recentGeofenceAlerts: [], communityPostsCount: 0, communityMembersCount: 0,
        opportunitiesCount: 0, recentPosts: [],
      },
    })).summary, 'ملخص');
    assert.equal((await runCommunityAssist({ action: 'enhance_post', language: 'ar', ndtMethod: 'RT', body: 'فحص' })).reply, 'تم تحسين المنشور');
  } finally {
    globalThis.fetch = before;
  }
  assert.equal(fetchCalls.length, 6, 'all agents must reject malformed payloads and accept valid responses');
  assert.ok(fetchCalls.every(url => url.startsWith('https://inscondteg.vercel.app/api/')));
  assert.equal(agentUrl('/api/ai/agent/user-copilot'), 'https://inscondteg.vercel.app/api/ai/agent/user-copilot');
});

test('static build: academy AI status and archive queries use the same hosted gateway', async () => {
  const { fetchUniversityStatus, fetchUniversityArchive, universityUrl } = await import('../src/ai/universityClient');
  const before = globalThis.fetch;
  const calls: string[] = [];
  globalThis.fetch = (async input => {
    const url = String(input);
    calls.push(url);
    return url.endsWith('/status')
      ? new Response(JSON.stringify({ configured: true, mode: 'live', model: 'test', runtimeRecords: 0, version: 'test' }), { status: 200 })
      : new Response(JSON.stringify({ ok: true, records: [], persisted: false }), { status: 200 });
  }) as typeof fetch;
  try {
    assert.equal((await fetchUniversityStatus()).configured, true);
    assert.deepEqual(await fetchUniversityArchive(), { ok: true, records: [], persisted: false });
  } finally {
    globalThis.fetch = before;
  }
  assert.equal(calls.length, 2);
  assert.ok(calls.every(url => url.startsWith('https://inscondteg.vercel.app/api/university/')));
  assert.equal(universityUrl('/api/university/status'), 'https://inscondteg.vercel.app/api/university/status');
});

test('static build: the dock explains its hosted live AI gateway', async () => {
  const { render, fireEvent, cleanup } = await import('@testing-library/react');
  const React = await import('react');
  const { InscoDualAiDock } = await import('../src/components/ai/InscoDualAiDock');
  const jsx = React.createElement;
  const ui = render(
    jsx(InscoDualAiDock, {
      language: 'en',
      portal: 'company',
      onOpenCompany: () => {},
      onOpenClient: () => {},
      onOpenAcademy: () => {},
    })
  );
  fireEvent.click(ui.getByTestId('insco-dual-ai-launcher'));
  assert.ok(ui.getByTestId('ai-hosted-gateway'));
  assert.match(ui.getByTestId('ai-hosted-gateway').textContent, /hosted INSCO gateway/i);
  cleanup();
});
