/**
 * قناة تغذية الوكلاء — the shared retrieval bus between the Robotic University
 * archive and the platform AI agents. Verifies, offline:
 *
 *   • reviewed seed records are retrievable and labelled `university-seed` + reviewed
 *   • live archive records are retrievable and labelled `university-live`, never silently
 *     promoted to reviewed
 *   • the prompt block carries the unverified-material warning for live records
 *   • the audit ring records who fetched, never the question text, and stays bounded
 */
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test, before, beforeEach } from 'node:test';

const scratch = mkdtempSync(path.join(tmpdir(), 'insco-university-retriever-'));
process.env.UNIVERSITY_ARCHIVE_PATH = path.join(scratch, 'archive.json');
process.env.UNIVERSITY_STORE = 'memory';
delete process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
delete process.env.FIREBASE_SERVICE_ACCOUNT;
delete process.env.GOOGLE_APPLICATION_CREDENTIALS;
delete process.env.FIREBASE_FIRESTORE_DATABASE_ID;

const agentsKnowledge = await import('../server/university/agentsKnowledge');
const store = await import('../server/university/store');
const { retrievalLog, resetRetrievalLog } = await import('../server/university/retrievalLog');

before(() => () => rmSync(scratch, { recursive: true, force: true }));
beforeEach(() => {
  agentsKnowledge.resetUniversityRetrieverCache();
  resetRetrievalLog();
});

const LIVE_RECORD = {
  id: 'kb-nde-live-20261124000000-0',
  departmentId: 'nde',
  code: 'INSCO-IND-NDE-777',
  titleAr: 'معايرة كتل المعايير بالموجات فوق الصوتية NDE-777',
  titleEn: 'Calibration of the NDE-777 reference block by UT',
  summaryAr: 'Block NDE-777 is a fictitious calibration artifact used in unit tests for the university retrieval channel.',
  summaryEn: 'Block NDE-777 is a fictitious calibration artifact used in unit tests for the university retrieval channel.',
  keyPointsAr: ['استخدم الكتلة NDE-777 في الاختبارات الوهمية فقط.', 'لا تُمثل معياراً حقيقياً.'],
  keyPointsEn: ['Use block NDE-777 only in fictitious tests.', 'It represents no real standard.'],
  sources: [{ title: 'Unit-test sentinel source', publisher: 'INSCO tests', url: 'https://example.com/nde-777' }],
  status: 'pending-review' as const,
  version: 1,
  collectedBy: 'unit-test',
  evolvedBy: [],
  updatedAt: '2026-11-24T00:00:00.000Z',
};

test('recordToDocument merges bilingual content and carries the primary source url', () => {
  const document = agentsKnowledge.recordToDocument({ ...LIVE_RECORD, status: 'reviewed' }, 'university-seed');
  assert.equal(document.id, LIVE_RECORD.id);
  assert.equal(document.bookId, LIVE_RECORD.code);
  assert.equal(document.sourceUrl, 'https://example.com/nde-777');
  assert.match(document.text.en, /NDE-777/);
  assert.match(document.text.ar, /NDE-777/);
});

test('reviewed seed records are retrievable and labelled as seed + reviewed', async () => {
  const hits = await agentsKnowledge.universityKnowledgeHits('corrosion cathodic protection ISO 15589', {
    role: 'tutor',
    limit: 3,
    minScore: 1,
  });
  assert.ok(hits.length >= 1, 'expected at least one seed hit');
  for (const hit of hits) {
    assert.equal(hit.sourceType, 'university-seed');
    assert.equal(hit.reviewed, true);
    assert.ok(hit.document.bookId.startsWith('INSCO-IND-'));
  }
  // The audit ring recorded who fetched — without storing the question text.
  const stats = retrievalLog.stats();
  assert.equal(stats.total, 1);
  assert.equal(stats.byRole.tutor, 1);
  assert.ok(stats.reviewedHits >= 1);
  const [entry] = stats.recent;
  assert.ok(!('question' in entry), 'question text must never reach the audit log');
});

test('live archive records are found but never promoted to reviewed', async () => {
  await store.appendRuntimeRecords([LIVE_RECORD]);
  agentsKnowledge.resetUniversityRetrieverCache();

  const hits = await agentsKnowledge.universityKnowledgeHits('NDE-777 reference block calibration', {
    role: 'user_copilot',
    limit: 3,
    minScore: 1,
  });
  const live = hits.find(hit => hit.document.bookId === 'INSCO-IND-NDE-777');
  assert.ok(live, 'expected the live record to be retrievable');
  assert.equal(live!.sourceType, 'university-live');
  assert.equal(live!.reviewed, false);

  const stats = retrievalLog.stats();
  assert.equal(stats.bySourceType['university-live'], 1);
  assert.equal(stats.pendingReviewHits, 1);
});

test('formatUniversityHits marks pending-review records and warns in the header', () => {
  const seedHit = {
    document: agentsKnowledge.recordToDocument({ ...LIVE_RECORD, id: 'kb-sci-001-x', code: 'INSCO-IND-SCI-001' }, 'university-seed'),
    score: 9.2,
    sourceType: 'university-seed' as const,
    reviewed: true,
  };
  const liveHit = {
    document: agentsKnowledge.recordToDocument(LIVE_RECORD, 'university-live'),
    score: 5.1,
    sourceType: 'university-live' as const,
    reviewed: false,
  };
  const block = agentsKnowledge.formatUniversityHits([seedHit, liveHit], 'en');
  assert.match(block, /Robotic University archive/);
  assert.match(block, /reviewed seed/);
  assert.match(block, /PENDING REVIEW/);
  assert.match(block, /never present them as an approved reference/i);
  assert.equal(agentsKnowledge.formatUniversityHits([], 'ar'), '');
});

test('retrieval log stays bounded and never echoes question text', () => {
  for (let i = 0; i < 60; i += 1) {
    retrievalLog.record('community_assist', [{
      id: `kb-x-${i}`,
      code: `INSCO-IND-UT-${i}`,
      sourceType: 'university-live',
      reviewed: false,
      score: 3.21,
    }]);
  }
  const stats = retrievalLog.stats();
  assert.equal(stats.total, 50);
  assert.equal(stats.recent.length, 10);
  assert.equal(stats.byRole.community_assist, 50);
  for (const entry of stats.recent) {
    assert.ok(!('question' in entry));
    assert.ok(entry.hits.every(hit => typeof hit.score === 'number'));
  }
});
