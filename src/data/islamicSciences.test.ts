import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TAJWEED_MAKHARIJ_17,
  TAJWEED_CHAPTERS,
  TAJWEED_QUIZ_QUESTIONS,
} from './tajweedData';
import {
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

test('Nahw Al-Ajurrumiyyah dataset includes verbatim Matn quotes, I’rab breakdowns, and quizzes', () => {
  assert.equal(NAHW_AJURRUMIYYAH_CHAPTERS.length, 5);
  for (const chapter of NAHW_AJURRUMIYYAH_CHAPTERS) {
    assert.ok(chapter.sections.length >= 1);
    for (const section of chapter.sections) {
      assert.ok(section.matnQuoteAr.includes('«'));
      assert.ok(section.summaryPointsAr.length >= 2);
      assert.ok(section.examples.length >= 1);
      for (const ex of section.examples) {
        assert.ok(ex.sentenceAr.length > 0);
        assert.ok(ex.irabBreakdownAr.length > 0);
      }
    }
  }
  assert.ok(NAHW_QUIZ_QUESTIONS.length >= 4);
  for (const q of NAHW_QUIZ_QUESTIONS) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.optionsAr.length);
    assert.equal(q.optionsAr.length, q.optionsEn.length);
  }
});

test('Fiqh comparative dataset covers all 5 Madhhabs with source books on every topic', () => {
  const schoolIds: FiqhSchoolId[] = ['hanafi', 'maliki', 'shafii', 'hanbali', 'jafari'];
  assert.equal(FIQH_SCHOOLS.length, 5);
  assert.ok(FIQH_CATEGORIES.some((c) => c.id === 'all'));
  assert.ok(FIQH_TOPICS.length >= 6);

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

test('filterFiqhTopics filters accurately by category and Arabic/English query', () => {
  const salahOnly = filterFiqhTopics(FIQH_TOPICS, 'salah', '');
  assert.ok(salahOnly.length >= 2);
  assert.ok(salahOnly.every((t) => t.category === 'salah'));

  const qSearch = filterFiqhTopics(FIQH_TOPICS, 'all', 'الوضوء');
  assert.ok(qSearch.length >= 2);

  const enSearch = filterFiqhTopics(FIQH_TOPICS, 'zakah_siyam', 'jewelry');
  assert.equal(enSearch.length, 1);
  assert.equal(enSearch[0].id, 'zakah-jewelry-fasting');
});
