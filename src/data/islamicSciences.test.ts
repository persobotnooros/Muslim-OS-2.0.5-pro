import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TAJWEED_MAKHARIJ_17,
  TAJWEED_CHAPTERS,
  TAJWEED_QUIZ_QUESTIONS,
} from './tajweedData';
import {
  NAHW_GROUPS,
  NAHW_AJURRUMIYYAH_CHAPTERS,
  NAHW_QUIZ_QUESTIONS,
} from './nahwData';
import {
  FIQH_SCHOOLS,
  FIQH_CATEGORIES,
  FIQH_TOPICS,
  filterFiqhTopics,
  type FiqhSchoolId,
} from './fiqhData';

test('Tajweed dataset covers all 17 Makharij across the 5 main articulation areas', () => {
  assert.equal(TAJWEED_MAKHARIJ_17.length, 17);
  const areas = new Set(TAJWEED_MAKHARIJ_17.map((m) => m.areaId));
  assert.deepEqual([...areas].sort(), ['halq', 'jawf', 'khayshum', 'lisan', 'shafatan']);

  const lisanCount = TAJWEED_MAKHARIJ_17.filter((m) => m.areaId === 'lisan').length;
  assert.equal(lisanCount, 10);

  for (const chapter of TAJWEED_CHAPTERS) {
    assert.ok(chapter.titleAr.length > 0 && chapter.titleEn.length > 0);
    assert.ok(chapter.points.length >= 2);
    for (const point of chapter.points) {
      assert.ok(point.examples.length >= 1);
    }
  }
  assert.ok(TAJWEED_QUIZ_QUESTIONS.length >= 4);
  for (const q of TAJWEED_QUIZ_QUESTIONS) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.optionsAr.length);
    assert.equal(q.optionsAr.length, q.optionsEn.length);
  }
});

test('Nahw Al-Ajurrumiyyah dataset includes all 26 chapters, 6 groups, verbatim Matn quotes, I’rab breakdowns, and quizzes', () => {
  assert.equal(NAHW_GROUPS.length, 6);
  const validGroupIds = new Set(NAHW_GROUPS.map((g) => g.id));

  assert.equal(NAHW_AJURRUMIYYAH_CHAPTERS.length, 26);
  NAHW_AJURRUMIYYAH_CHAPTERS.forEach((chapter, idx) => {
    assert.equal(chapter.order, idx + 1);
    assert.ok(validGroupIds.has(chapter.groupId), `Invalid groupId on ${chapter.id}`);
    assert.ok(chapter.sections.length >= 1);
    for (const section of chapter.sections) {
      assert.ok(section.matnQuoteAr.includes('«'), `Missing verbatim quote marker on ${chapter.id}`);
      assert.ok(section.summaryPointsAr.length >= 2);
      assert.ok(section.examples.length >= 1);
      for (const ex of section.examples) {
        assert.ok(ex.sentenceAr.length > 0);
        assert.ok(ex.irabBreakdownAr.length > 0);
      }
    }
  });

  assert.ok(NAHW_QUIZ_QUESTIONS.length >= 8);
  for (const q of NAHW_QUIZ_QUESTIONS) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.optionsAr.length);
    assert.equal(q.optionsAr.length, q.optionsEn.length);
  }
});

test('Fiqh comparative dataset covers all 5 Madhhabs across 18 detailed topics with source books', () => {
  const schoolIds: FiqhSchoolId[] = ['hanafi', 'maliki', 'shafii', 'hanbali', 'jafari'];
  assert.equal(FIQH_SCHOOLS.length, 5);
  assert.deepEqual(
    FIQH_CATEGORIES.map((c) => c.id),
    ['all', 'taharah', 'salah', 'zakah_siyam', 'hajj', 'muamalat_family']
  );
  assert.equal(FIQH_TOPICS.length, 18);

  for (const topic of FIQH_TOPICS) {
    assert.ok(topic.evidenceAr.length > 0);
    for (const id of schoolIds) {
      const ruling = topic.rulings[id];
      assert.ok(ruling, `Missing ${id} ruling on topic ${topic.id}`);
      assert.ok(ruling.rulingAr.length > 0 && ruling.rulingEn.length > 0);
      assert.ok(ruling.sourceBookAr.length > 0);
    }
  }
});

test('filterFiqhTopics filters accurately across all 5 categories and Arabic/English queries', () => {
  assert.equal(filterFiqhTopics(FIQH_TOPICS, 'taharah', '').length, 4);
  assert.equal(filterFiqhTopics(FIQH_TOPICS, 'salah', '').length, 5);
  assert.equal(filterFiqhTopics(FIQH_TOPICS, 'zakah_siyam', '').length, 4);
  assert.equal(filterFiqhTopics(FIQH_TOPICS, 'hajj', '').length, 2);
  assert.equal(filterFiqhTopics(FIQH_TOPICS, 'muamalat_family', '').length, 3);

  const qSearch = filterFiqhTopics(FIQH_TOPICS, 'all', 'الوضوء');
  assert.ok(qSearch.length >= 2);

  const enSearch = filterFiqhTopics(FIQH_TOPICS, 'zakah_siyam', 'jewelry');
  assert.equal(enSearch.length, 1);
  assert.equal(enSearch[0].id, 'zakah-jewelry-fasting');
});
