import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AQIDAH_CHAPTERS,
  AQIDAH_HADITHS,
  AQIDAH_REFERENCES,
  AQIDAH_VERSES,
} from './aqidahData';

test('Aqidah verses include core creed verses with 4 major classical tafsirs each', () => {
  const ids = AQIDAH_VERSES.map((v) => v.id);
  for (const required of [
    'aqv-dhariyat-56',
    'aqv-ikhlas-1-4',
    'aqv-shura-11',
    'aqv-baqarah-255',
    'aqv-nisa-48',
    'aqv-nahl-36',
    'aqv-baqarah-285',
    'aqv-qamar-49',
  ]) {
    assert.ok(ids.includes(required), `Missing verse ${required}`);
  }
  for (const v of AQIDAH_VERSES) {
    assert.ok(v.ayahTextAr.startsWith('﴿') && v.ayahTextAr.endsWith('﴾'));
    assert.equal(v.tafsirs.length, 4, `${v.id} should cite all 4 major tafsirs`);
    for (const tf of v.tafsirs) {
      assert.ok(tf.scholarAr.length > 0 && tf.bookAr.length > 0 && tf.summaryAr.length > 0);
    }
  }
});

test('Aqidah hadiths carry narrator, verified source, and theological benefit', () => {
  assert.ok(AQIDAH_HADITHS.length >= 10);
  const uniqueIds = new Set(AQIDAH_HADITHS.map((h) => h.id));
  assert.equal(uniqueIds.size, AQIDAH_HADITHS.length);
  assert.ok(AQIDAH_HADITHS.some((h) => h.id === 'aqh-jibril'));
  assert.ok(AQIDAH_HADITHS.some((h) => h.id === 'aqh-haqq-allah'));
  for (const h of AQIDAH_HADITHS) {
    assert.ok(h.hadithTextAr.length > 10);
    assert.ok(h.narratorAr.length > 0);
    assert.ok(h.sourceAr.length > 0);
    assert.ok(h.benefitSummaryAr.length > 0);
  }
});

test('Aqidah chapters are ordered cleanly and include key structured comparison tables', () => {
  assert.equal(AQIDAH_CHAPTERS.length, 11);
  assert.equal(AQIDAH_CHAPTERS.filter((c) => c.domain === 'tawheed').length, 5);
  assert.equal(AQIDAH_CHAPTERS.filter((c) => c.domain === 'arkan').length, 6);

  const tawheed3 = AQIDAH_CHAPTERS.find((c) => c.id === 'aq-tawheed-3');
  assert.equal(tawheed3?.table?.rows.length, 3);

  const kalimah = AQIDAH_CHAPTERS.find((c) => c.id === 'aq-kalimat-tawheed');
  assert.equal(kalimah?.table?.rows.length, 7);

  const qadar = AQIDAH_CHAPTERS.find((c) => c.id === 'aq-qadar');
  assert.equal(qadar?.table?.rows.length, 4);

  const malaikah = AQIDAH_CHAPTERS.find((c) => c.id === 'aq-malaikah');
  assert.ok(malaikah?.table && malaikah.table.rows.length >= 7);

  const yawmAkhir = AQIDAH_CHAPTERS.find((c) => c.id === 'aq-yawm-akhir');
  assert.equal(yawmAkhir?.table?.rows.length, 5);
});

test('Aqidah references cover Tafsir, Hadith, Creed Mutun, and Classical Aqidah works', () => {
  const categories = new Set(AQIDAH_REFERENCES.map((r) => r.category));
  assert.ok(categories.has('tafsir'));
  assert.ok(categories.has('hadith'));
  assert.ok(categories.has('aqidah_mutun'));
  assert.ok(categories.has('aqidah_books'));
  assert.ok(AQIDAH_REFERENCES.length >= 12);
});
