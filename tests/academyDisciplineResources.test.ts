import test from 'node:test';
import assert from 'node:assert/strict';
import { ENGINEERING_DISCIPLINES } from '../src/data/academyCurriculum';
import { NDT_TEXTBOOKS } from '../src/data/ndeTextbooksData';
import { DISCIPLINE_LAB_LINKS, DISCIPLINE_BOOK_IDS, validateDisciplineResourceMap } from '../src/data/academyDisciplineResources';
import { ACADEMY_TABS } from '../src/academyTabs';

test('every professional discipline has curated book and lab entry points', () => {
  assert.deepEqual(validateDisciplineResourceMap(), []);
  for (const discipline of ENGINEERING_DISCIPLINES) {
    assert.ok(DISCIPLINE_BOOK_IDS[discipline.id].length > 0, discipline.id);
    assert.ok(DISCIPLINE_LAB_LINKS[discipline.id].length > 0, discipline.id);
    for (const lab of DISCIPLINE_LAB_LINKS[discipline.id]) assert.ok((ACADEMY_TABS as readonly string[]).includes(lab.tab), `${discipline.id}: invalid tab ${lab.tab}`);
  }
});

test('shared textbooks are linked once per discipline and never copied into duplicate records', () => {
  const knownBooks = new Set(NDT_TEXTBOOKS.map(book => book.id));
  for (const [disciplineId, ids] of Object.entries(DISCIPLINE_BOOK_IDS)) {
    assert.equal(new Set(ids).size, ids.length, `${disciplineId} contains duplicate book links`);
    for (const id of ids) assert.ok(knownBooks.has(id), `${disciplineId} points to missing book ${id}`);
  }
});
