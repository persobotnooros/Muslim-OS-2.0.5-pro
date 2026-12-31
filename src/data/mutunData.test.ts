import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  MUTUN_LIBRARY,
  MUTUN_QUIZ_QUESTIONS,
  TOTAL_MUTUN_VERSES,
  countMatnVerses,
  type MatnChapter,
} from './mutunData';

test('Mutun library includes all 10 complete classical Tajweed & Qira’at works', () => {
  assert.deepEqual(
    MUTUN_LIBRARY.map((m) => m.id),
    [
      'tuhfah',
      'jazariyyah',
      'shatibiyyah',
      'durrah',
      'tayyibah',
      'salsabeel',
      'samnodiyyah',
      'mofed',
      'sakhawiyyah',
      'khaqaniyyah',
    ]
  );
  assert.equal(TOTAL_MUTUN_VERSES, 3409);
  for (const matn of MUTUN_LIBRARY) {
    assert.equal(matn.isFullVerbatimText, true, `${matn.id} must be full verbatim text`);
    assert.ok(matn.scholarlyNoteAr.length > 0);
  }
});

test('Tuhfat al-Atfal contains all 61 complete sequential verses with Tafsir', () => {
  const tuhfah = MUTUN_LIBRARY.find((m) => m.id === 'tuhfah');
  assert.ok(tuhfah);
  assert.equal(tuhfah.hasVerseTafsir, true);
  assert.equal(tuhfah.chapters.length, 10);
  assert.equal(countMatnVerses(tuhfah), 61);

  const verseNums = tuhfah.chapters.flatMap((c) => c.verses.map((v) => v.number));
  assert.deepEqual(
    verseNums,
    Array.from({ length: 61 }, (_, i) => i + 1)
  );
  for (const ch of tuhfah.chapters) {
    for (const v of ch.verses) {
      assert.ok(v.sadrAr && v.sadrAr.length > 0 && v.ajuzAr && v.ajuzAr.length > 0);
      assert.ok(v.tafsirAr && v.tafsirAr.length > 0 && v.tafsirEn && v.tafsirEn.length > 0);
    }
  }
});

test('Al-Muqaddimah Al-Jazariyyah contains all 109 complete sequential verses (107 core + 2 closing)', () => {
  const jaz = MUTUN_LIBRARY.find((m) => m.id === 'jazariyyah');
  assert.ok(jaz);
  assert.equal(jaz.hasVerseTafsir, true);
  assert.equal(jaz.chapters.length, 16);
  assert.equal(countMatnVerses(jaz), 109);

  const verseNums = jaz.chapters.flatMap((c) => c.verses.map((v) => v.number));
  assert.deepEqual(
    verseNums,
    Array.from({ length: 109 }, (_, i) => i + 1)
  );
  for (const ch of jaz.chapters) {
    for (const v of ch.verses) {
      assert.ok(v.sadrAr && v.sadrAr.length > 0 && v.ajuzAr && v.ajuzAr.length > 0);
      assert.ok(v.tafsirAr && v.tafsirAr.length > 0 && v.tafsirEn && v.tafsirEn.length > 0);
    }
  }
});

test('All 8 external Mutun JSON files exist with exact full verse counts and zero stray markdown', () => {
  const expectedCounts: Record<string, number> = {
    shatibiyyah: 1173,
    durrah: 241,
    tayyibah: 1015,
    salsabeel: 265,
    samnodiyyah: 237,
    mofed: 193,
    sakhawiyyah: 64,
    khaqaniyyah: 51,
  };

  for (const [id, expected] of Object.entries(expectedCounts)) {
    const matn = MUTUN_LIBRARY.find((m) => m.id === id);
    assert.ok(matn, `Missing library entry for ${id}`);
    assert.equal(matn.expectedVerseCount, expected);
    assert.ok(matn.dataUrl, `Missing dataUrl for ${id}`);

    const filePath = path.resolve(process.cwd(), 'public', matn.dataUrl.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(filePath), `Missing file: ${filePath}`);

    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as {
      id: string;
      totalVerses: number;
      chapters: MatnChapter[];
    };
    assert.equal(parsed.id, id);
    assert.equal(parsed.totalVerses, expected);
    assert.ok(parsed.chapters.length >= 1);

    const allVerses = parsed.chapters.flatMap((c) => c.verses);
    assert.equal(allVerses.length, expected, `Verse count mismatch for ${id}`);

    const nums = allVerses.map((v) => v.number);
    assert.equal(new Set(nums).size, expected, `Duplicate verse numbers found in ${id}`);

    for (const v of allVerses) {
      const txt = v.fullTextAr || `${v.sadrAr || ''} ${v.ajuzAr || ''}`.trim();
      assert.ok(txt.length >= 15, `Empty/short verse #${v.number} in ${id}: "${txt}"`);
      assert.ok(!txt.includes('*'), `Stray markdown asterisk in ${id} verse #${v.number}`);
    }
  }
});

test('Tayyibat al-Nashr includes verified restored verse 973', () => {
  const filePath = path.resolve(process.cwd(), 'public/data/mutun/tayyibah.json');
  const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as {
    chapters: MatnChapter[];
  };
  const v973 = parsed.chapters.flatMap((c) => c.verses).find((v) => v.number === 973);
  assert.ok(v973, 'Verse 973 must be present in tayyibah.json');
  assert.ok(v973.fullTextAr?.includes('وَالْقَصْرُ وَقْفًا فِي غِنًى'));
  assert.ok(v973.fullTextAr?.includes('وَالثَّانِ نَوِّنْ'));
});

test('Mutun reference tables remain present for Shatibiyyah, Durrah, and Tayyibah', () => {
  for (const id of ['shatibiyyah', 'durrah', 'tayyibah'] as const) {
    const matn = MUTUN_LIBRARY.find((m) => m.id === id);
    assert.ok(matn);
    assert.ok(matn.referenceRows && matn.referenceRows.length >= 3);
  }
});

test('Mutun quiz covers all key poems with valid options and indices', () => {
  assert.equal(MUTUN_QUIZ_QUESTIONS.length, 8);
  for (const q of MUTUN_QUIZ_QUESTIONS) {
    assert.equal(q.optionsAr.length, q.optionsEn.length);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.optionsAr.length);
    assert.ok(q.explanationAr.length > 0);
  }
});
