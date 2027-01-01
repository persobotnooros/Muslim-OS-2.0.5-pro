import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARBAEEN_CATEGORIES,
  ARBAEEN_COMMENTARIES,
  ARBAEEN_HADITHS,
  filterArbaeenHadiths,
} from './arbaeenData';

test('Arbaeen dataset contains all 42 Nawawi hadiths numbered 1..42 with sources, verses, and explanations', () => {
  assert.equal(ARBAEEN_HADITHS.length, 42);
  assert.equal(ARBAEEN_CATEGORIES.length, 6);
  assert.ok(ARBAEEN_COMMENTARIES.length >= 5);

  const validCats = new Set(ARBAEEN_CATEGORIES.map((c) => c.id));
  ARBAEEN_HADITHS.forEach((h, idx) => {
    assert.equal(h.number, idx + 1);
    assert.ok(validCats.has(h.categoryId));
    assert.ok(h.textAr.length > 10);
    assert.ok(h.narratorAr.length > 0);
    assert.ok(h.sourceAr.length > 0);
    assert.ok(h.quranRefAr.length > 0);
    assert.ok(h.explanationAr.length > 10);
    assert.ok(h.memorizationHintAr.length > 5);
  });
});

test('filterArbaeenHadiths filters by category and search query', () => {
  assert.ok(filterArbaeenHadiths(ARBAEEN_HADITHS, 'aqidah_iman', '').length >= 6);
  assert.equal(filterArbaeenHadiths(ARBAEEN_HADITHS, 'all', 'لا ضرر').length, 1);
  assert.equal(filterArbaeenHadiths(ARBAEEN_HADITHS, 'all', '1').length >= 1, true);
});
