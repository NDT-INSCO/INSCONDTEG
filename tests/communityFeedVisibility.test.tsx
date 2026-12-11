import React from 'react';
import { afterEach, mock, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.test', pretendToBeVisual: true });
Object.assign(globalThis, { window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage, sessionStorage: dom.window.sessionStorage, HTMLElement: dom.window.HTMLElement, CustomEvent: dom.window.CustomEvent, Event: dom.window.Event, IS_REACT_ACT_ENVIRONMENT: true });
let failWrite = false;
let written: unknown = null;
let pendingWrite: Promise<unknown> | null = null;
let writeCount = 0;
mock.module('../src/client/firestoreClientService.ts', { namedExports: {
  connectWithCommunityMember: async () => {}, endorseMemberWorkspace: async () => {}, upsertCommunityWorkspace: async () => {},
  createCommunityPost: async (_user: unknown, payload: unknown) => { writeCount++; if (failWrite) throw new Error('permission-denied'); if (pendingWrite) await pendingWrite; written = payload; return { id: 'saved' }; },
} });
mock.module('../src/components/community/InscoCommunityFeedCard.tsx', { namedExports: { InscoCommunityFeedCard: ({ post }: any) => <div>{post.title}</div> } });
mock.module('../src/components/community/InscoCommunityOpportunitiesBoard.tsx', { namedExports: { InscoCommunityOpportunitiesBoard: () => null } });
const { CommunityWorkspacesHub } = await import('../src/components/client/CommunityWorkspacesHub');
const { render, fireEvent, cleanup, waitFor } = await import('@testing-library/react');
afterEach(() => { cleanup(); sessionStorage.clear(); failWrite = false; written = null; pendingWrite = null; writeCount = 0; });
const props = { language: 'en' as const, user: { uid: 'u1', displayName: 'Engineer' } as never, account: null, myProfile: null, directoryProfiles: [], companies: [], onOpenCompanies: () => {}, onOpenTimeClock: () => {} };
const post = { id: 'p1', authorUid: 'u1', authorName: 'Engineer', authorOrg: 'INSCO', title: 'Real post', body: 'A technical post', postType: 'technical_case', ndtMethod: 'RT', tags: [] } as never;

test('loading and read errors do not pretend the feed is empty and retry is offered', () => {
  let retries = 0;
  const ui = render(<CommunityWorkspacesHub {...props} postFeedState="loading" onRetryPostFeed={() => retries++} />);
  assert.ok(ui.getByTestId('community-posts-loading'));
  assert.equal(ui.queryByText('No matching community posts yet'), null);
  ui.rerender(<CommunityWorkspacesHub {...props} postFeedState="error" onRetryPostFeed={() => retries++} />);
  assert.match(ui.getByTestId('community-posts-error').textContent || '', /does not mean they were deleted/);
  fireEvent.click(ui.getByRole('button', { name: 'Retry' }));
  assert.equal(retries, 1);
});

test('successful publication clears filters that would hide the new post', async () => {
  const ui = render(<CommunityWorkspacesHub {...props} posts={[post]} />);
  fireEvent.change(ui.getByPlaceholderText('Search feed...'), { target: { value: 'unrelated query' } });
  assert.equal(ui.queryByText('Real post'), null);
  fireEvent.change(ui.getByPlaceholderText(/Post headline/), { target: { value: 'A new title' } });
  fireEvent.change(ui.getByPlaceholderText(/Describe the inspection scenario/), { target: { value: 'A valid technical explanation' } });
  fireEvent.click(ui.getByRole('button', { name: 'Publish Post' }));
  await waitFor(() => assert.ok(written));
  await waitFor(() => assert.equal((ui.getByPlaceholderText('Search feed...') as HTMLInputElement).value, ''));
  assert.ok(ui.getByText('Real post'));
  assert.match(ui.getByRole('status').textContent || '', /Post saved/);
});

test('a rejected post remains in the composer and no success is displayed', async () => {
  failWrite = true;
  const ui = render(<CommunityWorkspacesHub {...props} />);
  const title = ui.getByPlaceholderText(/Post headline/) as HTMLInputElement;
  fireEvent.change(title, { target: { value: 'A rejected title' } });
  fireEvent.change(ui.getByPlaceholderText(/Describe the inspection scenario/), { target: { value: 'A valid technical explanation' } });
  fireEvent.click(ui.getByRole('button', { name: 'Publish Post' }));
  await waitFor(() => assert.match(ui.getByRole('alert').textContent || '', /permission-denied/));
  assert.equal(title.value, 'A rejected title');
  assert.equal(ui.queryByText(/Post saved/), null);
});


test('pending publication warns against refresh and does not submit twice', async () => {
  let resolveWrite!: () => void;
  pendingWrite = new Promise<void>(resolve => { resolveWrite = resolve; });
  const ui = render(<CommunityWorkspacesHub {...props} />);
  fireEvent.change(ui.getByPlaceholderText(/Post headline/), { target: { value: 'A pending title' } });
  fireEvent.change(ui.getByPlaceholderText(/Describe the inspection scenario/), { target: { value: 'A valid technical explanation' } });
  fireEvent.click(ui.getByRole('button', { name: 'Publish Post' }));
  assert.match(ui.getByRole('status').textContent || '', /Waiting for the server/);
  assert.equal((ui.getByRole('button', { name: 'Publishing...' }) as HTMLButtonElement).disabled, true);
  fireEvent.submit(ui.getByRole('button', { name: 'Publishing...' }).closest('form')!);
  assert.equal(writeCount, 1);
  assert.equal(ui.queryByText(/Post saved/), null);
  resolveWrite();
  await waitFor(() => assert.match(ui.getByRole('status').textContent || '', /Post saved/));
});


test('a pending draft survives a page refresh without claiming the post failed', async () => {
  pendingWrite = new Promise(() => {});
  const ui = render(<CommunityWorkspacesHub {...props} />);
  fireEvent.change(ui.getByPlaceholderText(/Post headline/), { target: { value: 'Draft to restore' } });
  fireEvent.change(ui.getByPlaceholderText(/Describe the inspection scenario/), { target: { value: 'A long technical explanation' } });
  fireEvent.click(ui.getByRole('button', { name: 'Publish Post' }));
  ui.unmount();
  const restored = render(<CommunityWorkspacesHub {...props} />);
  assert.equal((restored.getByPlaceholderText(/Post headline/) as HTMLInputElement).value, 'Draft to restore');
  assert.match(restored.getByRole('status').textContent || '', /earlier post may have completed/);
  assert.equal(restored.queryByText(/Post saved/), null);
});

test('edits made during pending publication are not cleared when it completes', async () => {
  let resolveWrite!: () => void;
  pendingWrite = new Promise<void>(resolve => { resolveWrite = resolve; });
  const ui = render(<CommunityWorkspacesHub {...props} />);
  const title = ui.getByPlaceholderText(/Post headline/) as HTMLInputElement;
  fireEvent.change(title, { target: { value: 'Original title' } });
  fireEvent.change(ui.getByPlaceholderText(/Describe the inspection scenario/), { target: { value: 'A valid technical explanation' } });
  fireEvent.click(ui.getByRole('button', { name: 'Publish Post' }));
  fireEvent.change(title, { target: { value: 'Edited while waiting' } });
  resolveWrite();
  await waitFor(() => assert.match(ui.getByRole('status').textContent || '', /edits made while waiting were kept/));
  assert.equal(title.value, 'Edited while waiting');
  ui.unmount();
  const restored = render(<CommunityWorkspacesHub {...props} />);
  assert.equal((restored.getByPlaceholderText(/Post headline/) as HTMLInputElement).value, 'Edited while waiting');
});

test('a different account cannot see or be affected by the previous pending draft', async () => {
  let resolveWrite!: () => void;
  pendingWrite = new Promise<void>(resolve => { resolveWrite = resolve; });
  const ui = render(<CommunityWorkspacesHub {...props} />);
  fireEvent.change(ui.getByPlaceholderText(/Post headline/), { target: { value: 'Private draft' } });
  fireEvent.change(ui.getByPlaceholderText(/Describe the inspection scenario/), { target: { value: 'A valid technical explanation' } });
  fireEvent.click(ui.getByRole('button', { name: 'Publish Post' }));
  ui.rerender(<CommunityWorkspacesHub {...props} user={{ uid: 'other', displayName: 'Other' } as never} />);
  assert.equal((ui.getByPlaceholderText(/Post headline/) as HTMLInputElement).value, '');
  resolveWrite();
  await waitFor(() => assert.ok(written));
  assert.equal(ui.queryByText(/Post saved/), null);
});
