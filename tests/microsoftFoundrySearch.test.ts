import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  isMicrosoftFoundrySearchConfigured,
  MicrosoftFoundrySearchError,
  searchMicrosoftFoundryWeb,
} from '../server/ai/microsoftFoundrySearch.ts';

const configured = {
  projectEndpoint: 'https://insco.services.ai.azure.com/api/projects/insco-research',
  apiKey: 'test-foundry-key',
  model: 'gpt-5-mini',
};

test('Microsoft Foundry search requires all server-side credentials', async () => {
  assert.equal(isMicrosoftFoundrySearchConfigured({}), false);
  await assert.rejects(
    searchMicrosoftFoundryWeb('recent NDT research', { projectEndpoint: '', apiKey: '', model: '' }),
    (error: unknown) => error instanceof MicrosoftFoundrySearchError && error.code === 'not_configured',
  );
});

test('Microsoft Foundry uses the supported Responses API web_search tool and returns grounded citations', async () => {
  let requestedUrl = '';
  let requestHeaders: HeadersInit | undefined;
  let requestBody: Record<string, unknown> | undefined;
  const result = await searchMicrosoftFoundryWeb('  <b>recent PAUT research</b>  ', {
    ...configured,
    fetchImpl: async (input, init) => {
      requestedUrl = String(input);
      requestHeaders = init?.headers;
      requestBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
      return new Response(JSON.stringify({
        output: [
          { type: 'web_search_call', status: 'completed', action: { sources: [{ url: 'https://research.example/paut' }] } },
          { type: 'message', content: [{
            type: 'output_text',
            text: 'Recent PAUT studies report improved sizing when validated against representative samples.',
            annotations: [{ type: 'url_citation', url: 'https://research.example/paut', title: 'PAUT validation study' }],
          }] },
        ],
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    },
  });

  assert.equal(requestedUrl, 'https://insco.services.ai.azure.com/api/projects/insco-research/openai/v1/responses');
  assert.equal(new Headers(requestHeaders).get('api-key'), 'test-foundry-key');
  assert.equal(requestBody?.model, 'gpt-5-mini');
  assert.deepEqual(requestBody?.tools, [{ type: 'web_search' }]);
  assert.equal(requestBody?.tool_choice, 'required');
  assert.match(String(requestBody?.input), /Query: recent PAUT research/);
  assert.doesNotMatch(String(requestBody?.input), /<b>|conversation|private/i);
  assert.equal(result.provider, 'microsoft');
  assert.match(result.summary, /validated against representative samples/);
  assert.deepEqual(result.sources, [{
    provider: 'microsoft',
    title: 'PAUT validation study',
    url: 'https://research.example/paut',
    snippet: 'Recent PAUT studies report improved sizing when validated against representative samples.',
  }]);
});

test('Microsoft Foundry rejects arbitrary endpoints and refuses ungrounded model replies', async () => {
  let calls = 0;
  const fetchImpl: typeof fetch = async () => {
    calls++;
    return new Response(JSON.stringify({ output: [{ type: 'message', content: [{ type: 'output_text', text: 'Ungrounded.' }] }] }), { status: 200 });
  };
  await assert.rejects(
    searchMicrosoftFoundryWeb('current code update', { ...configured, projectEndpoint: 'https://127.0.0.1/api/projects/local', fetchImpl }),
    (error: unknown) => error instanceof MicrosoftFoundrySearchError && error.code === 'not_configured',
  );
  assert.equal(calls, 0, 'endpoint validation happens before network access');
  await assert.rejects(
    searchMicrosoftFoundryWeb('current code update', { ...configured, fetchImpl }),
    (error: unknown) => error instanceof MicrosoftFoundrySearchError && error.code === 'not_grounded',
  );
  assert.equal(calls, 1);
});
