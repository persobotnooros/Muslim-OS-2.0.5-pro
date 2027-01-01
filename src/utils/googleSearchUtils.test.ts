import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GOOGLE_SEARCH_SCOPES,
  SUGGESTED_TOPICS,
  addSearchHistoryItem,
  buildGoogleQuery,
  buildGoogleScholarUrl,
  buildGoogleSearchUrl,
} from './googleSearchUtils.ts';

test('GOOGLE_SEARCH_SCOPES contains general Google search and trusted Islamic sources', () => {
  assert.ok(GOOGLE_SEARCH_SCOPES.length >= 7);
  assert.equal(GOOGLE_SEARCH_SCOPES[0].id, 'all');
  assert.equal(GOOGLE_SEARCH_SCOPES[0].domainFilter, '');
  assert.ok(GOOGLE_SEARCH_SCOPES.some((s) => s.domainFilter.includes('shamela.ws')));
  assert.ok(GOOGLE_SEARCH_SCOPES.some((s) => s.domainFilter.includes('dorar.net')));
  assert.ok(SUGGESTED_TOPICS.length >= 5);
});

test('buildGoogleSearchUrl encodes Arabic query and applies domain scope filter', () => {
  const url = buildGoogleSearchUrl('تفسير سورة الفاتحة', 'shamela', 'ar');
  assert.ok(url.startsWith('https://www.google.com/search?'));
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('hl'), 'ar');
  assert.equal(parsed.searchParams.get('q'), 'تفسير سورة الفاتحة (site:shamela.ws)');
});

test('buildGoogleSearchUrl handles empty query and general scope safely', () => {
  assert.equal(buildGoogleSearchUrl('   ', 'all'), 'https://www.google.com/');
  assert.equal(buildGoogleQuery('  أركان   الصلاة ', 'all'), 'أركان الصلاة');
  const scholarUrl = buildGoogleScholarUrl('فقه النوازل', 'ar');
  assert.ok(scholarUrl.startsWith('https://scholar.google.com/scholar?'));
});

test('addSearchHistoryItem deduplicates case-insensitively and caps list length', () => {
  let list = ['أحكام الصيام', 'Zakat rules', 'السيرة النبوية'];
  list = addSearchHistoryItem(list, 'zakat rules', 3);
  assert.deepEqual(list, ['zakat rules', 'أحكام الصيام', 'السيرة النبوية']);
  list = addSearchHistoryItem(list, 'علم الصرف', 3);
  assert.equal(list.length, 3);
  assert.equal(list[0], 'علم الصرف');
});
