import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAWARITH_CHAPTERS,
  ZAKAT_CHAPTERS,
  ZAKAT_MAWARITH_HADITHS,
  ZAKAT_MAWARITH_REFERENCES,
  ZAKAT_MAWARITH_VERSES,
} from './zakatMawarithData';

test('Zakat & Mawarith verses include key Quranic texts with multi-tafsir citations', () => {
  const refs = ZAKAT_MAWARITH_VERSES.map((v) => v.id);
  for (const required of [
    'zv-tawbah-103',
    'zv-tawbah-60',
    'zv-tawbah-34',
    'mv-nisa-11',
    'mv-nisa-12',
    'mv-nisa-176',
  ]) {
    assert.ok(refs.includes(required), `Missing verse ${required}`);
  }
  for (const v of ZAKAT_MAWARITH_VERSES) {
    assert.ok(v.ayahTextAr.startsWith('﴿') && v.ayahTextAr.endsWith('﴾'));
    assert.ok(v.tafsirs.length >= 2, `${v.id} should cite at least 2 major tafsirs`);
    for (const tf of v.tafsirs) {
      assert.ok(tf.scholarAr.length > 0 && tf.bookAr.length > 0 && tf.summaryAr.length > 0);
    }
  }
});

test('Zakat & Mawarith hadiths carry narrator, source collection, and numbering', () => {
  assert.ok(ZAKAT_MAWARITH_HADITHS.filter((h) => h.domain === 'zakat').length >= 7);
  assert.ok(ZAKAT_MAWARITH_HADITHS.filter((h) => h.domain === 'mawarith').length >= 3);
  for (const h of ZAKAT_MAWARITH_HADITHS) {
    assert.ok(h.hadithTextAr.length > 10);
    assert.ok(h.narratorAr.length > 0);
    assert.ok(h.sourceAr.length > 0);
    assert.ok(h.rulingSummaryAr.length > 0);
  }
});

test('Zakat and Mawarith chapters include structured Nisab and Fixed Shares tables', () => {
  assert.equal(ZAKAT_CHAPTERS.length, 6);
  assert.equal(MAWARITH_CHAPTERS.length, 7);

  const zakatWealth = ZAKAT_CHAPTERS.find((c) => c.id === 'z-ch3-wealth');
  assert.ok(zakatWealth?.table && zakatWealth.table.rows.length >= 8);

  const mawarithShares = MAWARITH_CHAPTERS.find((c) => c.id === 'm-ch4-shares');
  assert.ok(mawarithShares?.table && mawarithShares.table.rows.length === 6);
});

test('References list covers Tafsir, Hadith, Fiqh/Zakat, and Mawarith classics', () => {
  const categories = new Set(ZAKAT_MAWARITH_REFERENCES.map((r) => r.category));
  assert.ok(categories.has('tafsir'));
  assert.ok(categories.has('hadith'));
  assert.ok(categories.has('fiqh_zakat'));
  assert.ok(categories.has('mawarith'));
  assert.ok(ZAKAT_MAWARITH_REFERENCES.length >= 10);
});
