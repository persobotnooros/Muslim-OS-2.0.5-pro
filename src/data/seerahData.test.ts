import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SEERAH_BATTLES,
  SEERAH_BOOKS,
  SEERAH_CHAPTERS,
  SEERAH_ERAS,
  SEERAH_QUIZ,
  SEERAH_TIMELINE,
  filterSeerahChapters,
} from './seerahData';

test('Seerah dataset includes 6 eras, 8 chapters, timeline, battles table, books, and quiz', () => {
  assert.equal(SEERAH_ERAS.length, 6);
  assert.equal(SEERAH_CHAPTERS.length, 8);
  assert.ok(SEERAH_TIMELINE.length >= 14);
  assert.ok(SEERAH_BATTLES.length >= 8);
  assert.ok(SEERAH_BOOKS.length >= 8);
  assert.ok(SEERAH_QUIZ.length >= 4);

  const validEras = new Set(SEERAH_ERAS.map((e) => e.id));
  for (const ch of SEERAH_CHAPTERS) {
    assert.ok(validEras.has(ch.eraId));
    assert.ok(ch.detailsAr.length >= 2);
    assert.ok(ch.lessonsAr.length >= 1);
    assert.ok(ch.sourcesAr.length >= 2);
  }
});

test('filterSeerahChapters filters accurately by era and keyword', () => {
  assert.equal(filterSeerahChapters(SEERAH_CHAPTERS, 'makkan', '').length, 2);
  assert.ok(filterSeerahChapters(SEERAH_CHAPTERS, 'all', 'الحديبية').length >= 1);
});
