import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROPHET_GROUPS,
  PROPHET_STORIES,
  filterProphetStories,
} from './prophetsData';

test('Prophet stories cover 5 groups and 17 detailed authentic entries with lessons and citations', () => {
  assert.equal(PROPHET_GROUPS.length, 5);
  assert.equal(PROPHET_STORIES.length, 17);

  const validGroups = new Set(PROPHET_GROUPS.map((g) => g.id));
  for (const p of PROPHET_STORIES) {
    assert.ok(validGroups.has(p.groupId));
    assert.ok(p.storySummaryAr.length > 20);
    assert.ok(p.quranVerseAr.length > 5);
    assert.ok(p.lessonsAr.length >= 2);
    assert.ok(p.sourcesAr.length >= 2);
  }
});

test('filterProphetStories filters by group and keyword', () => {
  assert.equal(filterProphetStories(PROPHET_STORIES, 'beginnings', '').length, 3);
  assert.ok(filterProphetStories(PROPHET_STORIES, 'all', 'يوسف').length === 1);
});
