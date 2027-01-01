import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SARF_CHAPTERS,
  SARF_CLASSICAL_BOOKS,
  SARF_GROUPS,
  SARF_HADITHS,
  SARF_QUIZ_QUESTIONS,
  SARF_VERBAL_PATTERNS_TABLE,
  SARF_VERSES,
  filterSarfChapters,
} from './sarfData';

test('Sarf dataset includes all 5 groups, 7 chapters, 16 verbal patterns, verses with tafsirs, hadiths, books, and quizzes', () => {
  assert.equal(SARF_GROUPS.length, 5);
  assert.equal(SARF_CHAPTERS.length, 7);
  assert.ok(SARF_VERBAL_PATTERNS_TABLE.length >= 16);
  assert.ok(SARF_VERSES.length >= 6);
  assert.ok(SARF_HADITHS.length >= 4);
  assert.ok(SARF_CLASSICAL_BOOKS.length >= 7);
  assert.ok(SARF_QUIZ_QUESTIONS.length >= 6);

  const validGroups = new Set(SARF_GROUPS.map((g) => g.id));
  for (const ch of SARF_CHAPTERS) {
    assert.ok(validGroups.has(ch.groupId));
    assert.ok(ch.primaryBooksAr.length >= 2);
    assert.ok(ch.sections.length >= 1);
  }
  for (const v of SARF_VERSES) {
    assert.ok(v.tafsirs.length >= 1);
    assert.ok(v.surahRefAr.length > 0);
  }
  for (const q of SARF_QUIZ_QUESTIONS) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.optionsAr.length);
  }
});

test('filterSarfChapters filters by group and Arabic/English query', () => {
  assert.equal(filterSarfChapters(SARF_CHAPTERS, 'verbs', '').length, 2);
  assert.equal(filterSarfChapters(SARF_CHAPTERS, 'all', 'الإعلال').length >= 1, true);
  assert.equal(filterSarfChapters(SARF_CHAPTERS, 'nouns', 'التصغير').length, 1);
});
