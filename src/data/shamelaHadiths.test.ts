/**
 * Unit tests for Shamela Hadith library catalog and search utilities.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SHAMELA_BOOKS,
  SHAMELA_HADITHS,
  searchShamelaHadiths,
  getAllShamelaTopics,
} from './shamelaHadiths';

test('Shamela catalog contains Kutub al-Sittah and classical reference works', () => {
  assert.ok(SHAMELA_BOOKS.length >= 8);
  const bookIds = SHAMELA_BOOKS.map((b) => b.id);
  assert.ok(bookIds.includes('bukhari'));
  assert.ok(bookIds.includes('muslim'));
  assert.ok(bookIds.includes('tirmidhi'));
  assert.ok(bookIds.includes('abudawud'));
  assert.ok(bookIds.includes('nasai'));
  assert.ok(bookIds.includes('ibnmajah'));
  assert.ok(bookIds.includes('muwatta'));
  assert.ok(bookIds.includes('riyad'));
  assert.ok(bookIds.includes('nawawi40'));
});

test('Every hadith has complete text, narrator, book reference, and explanation', () => {
  for (const h of SHAMELA_HADITHS) {
    assert.ok(h.id.length > 0);
    assert.ok(h.arabicText.length > 10);
    assert.ok(h.narratorAr.length > 3);
    assert.ok(h.explanationAr.length > 10);
    assert.ok(h.hadithNumber > 0);
    assert.ok(h.topics.length > 0);
  }
});

test('Search by Arabic word returns matching narrations', () => {
  const fastingResults = searchShamelaHadiths('الصيام');
  assert.ok(fastingResults.length >= 1);
  assert.ok(fastingResults.some((h) => h.arabicText.includes('الصِّيَامَ') || h.arabicText.includes('صَوْم')));

  const intentionResults = searchShamelaHadiths('النيات');
  assert.ok(intentionResults.length >= 1);
  assert.equal(intentionResults[0].bookId, 'bukhari');
  assert.equal(intentionResults[0].hadithNumber, 1);
});

test('Filter by bookId isolates book narrations', () => {
  const bukhariOnly = searchShamelaHadiths('', 'bukhari');
  assert.ok(bukhariOnly.length > 0);
  assert.ok(bukhariOnly.every((h) => h.bookId === 'bukhari'));

  const muslimOnly = searchShamelaHadiths('', 'muslim');
  assert.ok(muslimOnly.length > 0);
  assert.ok(muslimOnly.every((h) => h.bookId === 'muslim'));
});

test('Filter by grade works as expected', () => {
  const muttafaq = searchShamelaHadiths('', 'all', 'all', 'muttafaq');
  assert.ok(muttafaq.length > 0);
  assert.ok(muttafaq.every((h) => h.grade === 'Muttafaq Alayh'));
});

test('Extracts unique topics correctly', () => {
  const topics = getAllShamelaTopics();
  assert.ok(topics.length >= 5);
  const enList = topics.map((t) => t.en);
  assert.ok(enList.includes('Fasting') || enList.includes('Prayer') || enList.includes('Intentions'));
});
