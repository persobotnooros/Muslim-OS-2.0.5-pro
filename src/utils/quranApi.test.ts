import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BISMILLAH_TEXT,
  QURAN_RIWAYAHS,
  RIWAYAH_RECITERS,
  buildEveryAyahUrl,
  buildSurahAudioUrl,
  curateAndSortTafsirs,
  filterSurahs,
  filterTafsirs,
  formatSurahTitleAr,
  formatTafsirParagraphs,
  getReciterById,
  isTafsirRtl,
  normalizePageNumber,
  stripBomAndBismillah,
  toArabicDigits,
  type QuranSurahMeta,
  type TafsirEdition,
} from './quranApi.ts';

test('stripBomAndBismillah removes BOM and duplicated Bismillah on Surah 2+ ayah 1 only', () => {
  assert.equal(stripBomAndBismillah(`\uFEFF${BISMILLAH_TEXT}`, 1, 1), BISMILLAH_TEXT);
  assert.equal(stripBomAndBismillah(`${BISMILLAH_TEXT} الٓمٓ`, 2, 1), 'الٓمٓ');
  assert.equal(
    stripBomAndBismillah('ذَٰلِكَ ٱلْكِتَٰبُ', 2, 2),
    'ذَٰلِكَ ٱلْكِتَٰبُ'
  );
  assert.equal(stripBomAndBismillah('بَرَآءَةٌۭ مِّنَ ٱللَّهِ', 9, 1), 'بَرَآءَةٌۭ مِّنَ ٱللَّهِ');
});

test('toArabicDigits converts ASCII numbers to Eastern Arabic-Indic digits', () => {
  assert.equal(toArabicDigits(1), '١');
  assert.equal(toArabicDigits(114), '١١٤');
  assert.equal(toArabicDigits(604), '٦٠٤');
});

test('normalizePageNumber clamps pages between 1 and 604', () => {
  assert.equal(normalizePageNumber(0), 1);
  assert.equal(normalizePageNumber(-5), 1);
  assert.equal(normalizePageNumber(250.4), 250);
  assert.equal(normalizePageNumber(999), 604);
  assert.equal(normalizePageNumber(Number.NaN), 1);
});

test('isTafsirRtl identifies RTL and LTR tafsir languages accurately', () => {
  assert.equal(isTafsirRtl('arabic'), true);
  assert.equal(isTafsirRtl('Urdu'), true);
  assert.equal(isTafsirRtl('english'), false);
  assert.equal(isTafsirRtl('russian'), false);
  assert.equal(isTafsirRtl('french'), false);
});

test('curateAndSortTafsirs deduplicates slugs, enriches Arabic names, and pins top classics first', () => {
  const input: TafsirEdition[] = [
    { id: 1, slug: 'en-tafisr-ibn-kathir', name: 'Ibn Kathir', author_name: 'Ibn Kathir', language_name: 'english' },
    { id: 2, slug: 'ar-tafsir-ibn-kathir', name: 'Tafsir Ibn Kathir', author_name: 'Ibn Kathir', language_name: 'arabic' },
    { id: 3, slug: 'ar-tafsir-muyassar', name: 'Tafsir Muyassar', author_name: 'KFC', language_name: 'arabic' },
    { id: 4, slug: 'ar-tafsir-muyassar', name: 'Duplicate Muyassar', author_name: 'KFC', language_name: 'arabic' },
    { id: 5, slug: 'unknown-taf', name: 'Other Tafsir', author_name: 'Scholar', language_name: 'french' },
  ];

  const result = curateAndSortTafsirs(input, true);
  assert.equal(result.length, 4);
  assert.equal(result[0].slug, 'ar-tafsir-muyassar');
  assert.equal(result[0].nameAr, 'التفسير الميسر');
  assert.equal(result[1].slug, 'ar-tafsir-ibn-kathir');
  assert.equal(result[1].nameAr, 'تفسير ابن كثير');
  assert.equal(result[2].slug, 'en-tafisr-ibn-kathir');
  assert.equal(result[3].slug, 'unknown-taf');
});

test('filterTafsirs supports language and multilingual search queries', () => {
  const editions = curateAndSortTafsirs([
    { id: 1, slug: 'ar-tafsir-ibn-kathir', name: 'Tafsir Ibn Kathir', author_name: 'Ibn Kathir', language_name: 'arabic' },
    { id: 2, slug: 'ar-tafseer-tahrir-al-tanwir', name: 'Tahrir wa Tanwir', author_name: 'Ibn Ashur', language_name: 'arabic' },
    { id: 3, slug: 'en-tafisr-ibn-kathir', name: 'Tafsir Ibn Kathir', author_name: 'Ibn Kathir', language_name: 'english' },
  ]);

  assert.equal(filterTafsirs(editions, '', 'arabic').length, 2);
  assert.equal(filterTafsirs(editions, 'عاشور', 'all').length, 1);
  assert.equal(filterTafsirs(editions, 'kathir', 'english').length, 1);
  assert.equal(filterTafsirs(editions, 'التحرير', 'arabic')[0].slug, 'ar-tafseer-tahrir-al-tanwir');
});

test('filterSurahs searches diacritic-insensitive Arabic, English name, and Surah number', () => {
  const surahs: QuranSurahMeta[] = [
    { number: 1, name: 'سُورَةُ ٱلْفَاتِحَةِ', englishName: 'Al-Faatiha', englishNameTranslation: 'The Opening', numberOfAyahs: 7, revelationType: 'Meccan' },
    { number: 2, name: 'سُورَةُ البَقَرَةِ', englishName: 'Al-Baqara', englishNameTranslation: 'The Cow', numberOfAyahs: 286, revelationType: 'Medinan' },
    { number: 18, name: 'سُورَةُ الكَهْفِ', englishName: 'Al-Kahf', englishNameTranslation: 'The Cave', numberOfAyahs: 110, revelationType: 'Meccan' },
  ];

  assert.equal(filterSurahs(surahs, 'الكهف', 'all')[0].number, 18);
  assert.equal(filterSurahs(surahs, 'البقره', 'all')[0].number, 2);
  assert.equal(filterSurahs(surahs, '18', 'all')[0].number, 18);
  assert.equal(filterSurahs(surahs, 'cow', 'Medinan')[0].number, 2);
  assert.equal(filterSurahs(surahs, '', 'Meccan').length, 2);
});

test('formatTafsirParagraphs strips tags safely and splits paragraphs cleanly', () => {
  const raw = '<p>الفقرة الأولى&nbsp;هنا.</p><p>الفقرة &quot;الثانية&quot;.<br/>تكملة.</p>\n\nفقرة ثالثة';
  const paras = formatTafsirParagraphs(raw);
  assert.deepEqual(paras, ['الفقرة الأولى هنا.', 'الفقرة "الثانية". تكملة.', 'فقرة ثالثة']);
});

test('formatSurahTitleAr avoids duplicating the word سورة', () => {
  assert.equal(formatSurahTitleAr('سُورَةُ ٱلْفَاتِحَةِ'), 'سُورَةُ ٱلْفَاتِحَةِ');
  assert.equal(formatSurahTitleAr('سورة الكهف'), 'سورة الكهف');
  assert.equal(formatSurahTitleAr('الكهف'), 'سورة الكهف');
});

test('every Qiraah/Riwayah has at least one reciter with complete 114-surah audio URL builder', () => {
  for (const rw of QURAN_RIWAYAHS) {
    const reciters = RIWAYAH_RECITERS.filter((r) => r.riwayahId === rw.id);
    assert.ok(reciters.length >= 1, `Missing reciters for Riwayah ${rw.id}`);
    for (const rec of reciters) {
      const surah1 = buildSurahAudioUrl(rec, 1);
      const surah114 = buildSurahAudioUrl(rec, 114);
      assert.ok(surah1.startsWith('https://') && surah1.endsWith('/001.mp3'), `Invalid URL: ${surah1}`);
      assert.ok(surah114.startsWith('https://') && surah114.endsWith('/114.mp3'), `Invalid URL: ${surah114}`);
    }
  }
});

test('buildEveryAyahUrl and legacy reciter ID mapping resolve valid audio URLs', () => {
  const warshAyah = buildEveryAyahUrl('https://everyayah.com/data/warsh/warsh_yassin_al_jazaery_64kbps/', 2, 255);
  assert.equal(warshAyah, 'https://everyayah.com/data/warsh/warsh_yassin_al_jazaery_64kbps/002255.mp3');

  assert.equal(getReciterById('ar.omaralkazabri').id, 'warsh.omar_kazabri');
  assert.equal(getReciterById('ar.muhammadalaalimaldokali').id, 'qalun.dokali');
  assert.equal(getReciterById('ar.muftahalsaltany').id, 'duri.saltani');
});
