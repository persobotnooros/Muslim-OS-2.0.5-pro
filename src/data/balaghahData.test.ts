import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BALAGHAH_CHAPTERS,
  BALAGHAH_DOMAIN_META,
  BALAGHAH_HADITHS,
  BALAGHAH_QUIZ_QUESTIONS,
  BALAGHAH_REFERENCES,
  BALAGHAH_VERSES,
  filterBalaghahChapters,
  filterBalaghahHadiths,
  filterBalaghahReferences,
  filterBalaghahVerses,
} from './balaghahData';

test('Balaghah chapters cover Foundations, Maani, Bayan, and Badi in sequential order', () => {
  assert.equal(BALAGHAH_CHAPTERS.length, 14);
  const validDomains = new Set(BALAGHAH_DOMAIN_META.map((d) => d.id));
  for (let i = 0; i < BALAGHAH_CHAPTERS.length; i++) {
    const ch = BALAGHAH_CHAPTERS[i];
    assert.equal(ch.order, i + 1);
    assert.ok(validDomains.has(ch.domain));
    assert.ok(ch.titleAr.trim().length > 5);
    assert.ok(ch.summaryAr.trim().length > 10);
    assert.ok(ch.pointsAr.length >= 3);
    assert.ok(ch.sourceNoteAr.trim().length > 8);
  }
  assert.equal(BALAGHAH_CHAPTERS.filter((c) => c.domain === 'intro').length, 2);
  assert.equal(BALAGHAH_CHAPTERS.filter((c) => c.domain === 'maani').length, 5);
  assert.equal(BALAGHAH_CHAPTERS.filter((c) => c.domain === 'bayan').length, 4);
  assert.equal(BALAGHAH_CHAPTERS.filter((c) => c.domain === 'badi').length, 3);
});

test('Balaghah Quranic verses include verbatim ayah markers and 4 major classical tafsirs each', () => {
  assert.ok(BALAGHAH_VERSES.length >= 10);
  const domains = new Set(BALAGHAH_VERSES.map((v) => v.domain));
  assert.ok(domains.has('maani'));
  assert.ok(domains.has('bayan'));
  assert.ok(domains.has('badi'));

  for (const v of BALAGHAH_VERSES) {
    assert.ok(v.ayahTextAr.startsWith('﴿') && v.ayahTextAr.endsWith('﴾'), `Invalid ayah delimiters in ${v.id}`);
    assert.equal(v.tafsirs.length, 4, `${v.id} must include all 4 classical tafsirs`);
    for (const tf of v.tafsirs) {
      assert.ok(tf.scholarAr.length > 0 && tf.bookAr.length > 0 && tf.summaryAr.length > 10);
    }
  }
});

test('Balaghah hadiths carry narrator, verified source citation, and rhetorical analysis', () => {
  assert.ok(BALAGHAH_HADITHS.length >= 10);
  const uniqueIds = new Set(BALAGHAH_HADITHS.map((h) => h.id));
  assert.equal(uniqueIds.size, BALAGHAH_HADITHS.length);

  for (const h of BALAGHAH_HADITHS) {
    assert.ok(h.hadithTextAr.includes('«') && h.hadithTextAr.includes('»'));
    assert.ok(h.narratorAr.length > 3);
    assert.ok(h.sourceAr.includes('رقم') || h.sourceAr.includes('البخاري') || h.sourceAr.includes('مسلم'));
    assert.ok(h.rhetoricAnalysisAr.length > 20);
  }
});

test('Balaghah references cover classical rhetoric books, tafsirs, hadith works, and mutun', () => {
  const categories = new Set(BALAGHAH_REFERENCES.map((r) => r.category));
  assert.ok(categories.has('balaghah_books'));
  assert.ok(categories.has('tafsir'));
  assert.ok(categories.has('hadith'));
  assert.ok(categories.has('balaghah_mutun'));
  assert.ok(BALAGHAH_REFERENCES.length >= 14);
});

test('Balaghah quiz questions and pure filter helpers work reliably', () => {
  assert.ok(BALAGHAH_QUIZ_QUESTIONS.length >= 8);
  for (const q of BALAGHAH_QUIZ_QUESTIONS) {
    assert.equal(q.optionsAr.length, 4);
    assert.equal(q.optionsEn.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
  }

  assert.equal(filterBalaghahChapters(BALAGHAH_CHAPTERS, 'bayan', '').length, 4);
  assert.ok(filterBalaghahChapters(BALAGHAH_CHAPTERS, 'all', 'الاستعارة').some((c) => c.id === 'bal-bayan-istiarah'));
  assert.ok(filterBalaghahVerses(BALAGHAH_VERSES, 'badi', 'الساعة').some((v) => v.id === 'balv-rum-55'));
  assert.ok(filterBalaghahHadiths(BALAGHAH_HADITHS, 'bayan', 'القوارير').some((h) => h.id === 'balh-qawarir'));
  assert.ok(filterBalaghahReferences(BALAGHAH_REFERENCES, 'الجرجاني').length >= 2);
});
