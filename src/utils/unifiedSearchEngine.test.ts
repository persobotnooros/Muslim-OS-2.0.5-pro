import test from 'node:test';
import assert from 'node:assert/strict';
import {
  expandSemanticTerms,
  getUnifiedCorpusCount,
  normalizeArabicText,
  searchUnifiedCorpus,
} from './unifiedSearchEngine.ts';

test('normalizeArabicText removes diacritics and normalizes hamza/alif/ta-marbutah', () => {
  assert.equal(normalizeArabicText('أَسْبَابُ النُّزُولِ'), 'اسباب النزول');
  assert.equal(normalizeArabicText('الزَّكَاةُ وَالصَّلَاةُ'), 'الزكاه والصلاه');
});

test('expandSemanticTerms expands related jurisprudential and Quranic synonyms', () => {
  const { expandedTerms } = expandSemanticTerms('الزواج');
  assert.ok(expandedTerms.includes('زواج'));
  assert.ok(expandedTerms.includes('نكاح'));
});

test('searchUnifiedCorpus indexes all modules and locates exact sources across domains', () => {
  assert.ok(getUnifiedCorpusCount() > 100);

  const naskhResults = searchUnifiedCorpus('الناسخ والمنسوخ', 'quran_sciences');
  assert.ok(naskhResults.length >= 1);
  assert.ok(naskhResults.some((r) => r.targetTab === 'quran-encyclopedia'));

  const familyResults = searchUnifiedCorpus('الحضانة والنفقة', 'fiqh_family');
  assert.ok(familyResults.length >= 1);
  assert.ok(familyResults.some((r) => r.targetTab === 'family'));

  const tunisiaResults = searchUnifiedCorpus('القيروان والزيتونة', 'scholars_atlas');
  assert.ok(tunisiaResults.length >= 2);
});
