import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ISLAMIC_SECTS,
  SECT_CATEGORIES,
  SECTS_REFERENCE_BOOKS,
  filterIslamicSects,
} from './islamicSectsData';

test('Islamic Sects encyclopedia covers all 7 categories, active and extinct groups, and verified sources', () => {
  assert.equal(SECT_CATEGORIES.length, 7);
  assert.ok(ISLAMIC_SECTS.length >= 16);
  assert.ok(SECTS_REFERENCE_BOOKS.length >= 5);

  const activeCount = ISLAMIC_SECTS.filter((s) => s.status === 'active').length;
  const extinctCount = ISLAMIC_SECTS.filter((s) => s.status === 'extinct').length;
  assert.ok(activeCount >= 8);
  assert.ok(extinctCount >= 6);

  const validCats = new Set(SECT_CATEGORIES.map((c) => c.id));
  for (const s of ISLAMIC_SECTS) {
    assert.ok(validCats.has(s.categoryId), `Invalid category on ${s.id}`);
    assert.ok(s.coreIdeasAr.length >= 1);
    assert.ok(s.characteristicsAr.length >= 1);
    assert.ok(s.prominentFiguresAr.length >= 1);
    assert.ok(s.keyBooksAr.length >= 1);
    assert.ok(s.sourcesAr.length >= 1);
  }
});

test('filterIslamicSects filters by category, status, and keyword query', () => {
  assert.equal(filterIslamicSects(ISLAMIC_SECTS, 'mutazilah', 'extinct', '').length, 2);
  assert.equal(filterIslamicSects(ISLAMIC_SECTS, 'khawarij', 'active', '').length, 1);
  assert.ok(filterIslamicSects(ISLAMIC_SECTS, 'all', 'all', 'الشاذلية').length >= 1);
  assert.ok(filterIslamicSects(ISLAMIC_SECTS, 'fiqh_madhhabs', 'extinct', 'الأوزاعي').length === 1);
});
