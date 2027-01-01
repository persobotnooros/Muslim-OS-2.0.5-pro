import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TAJWEED_CLASSICAL_BOOKS,
  TUNISIAN_QALUN_EDITIONS,
  buildArchiveDetailsUrl,
  buildArchiveEmbedUrl,
  buildArchivePdfUrl,
  buildQaloonSurahApiUrl,
} from './tajweedBooksData.ts';

test('TUNISIAN_QALUN_EDITIONS contains 5 verified Archive.org Qalun Tajweed & Tunisian Mushaf editions', () => {
  assert.equal(TUNISIAN_QALUN_EDITIONS.length, 5);
  assert.equal(TUNISIAN_QALUN_EDITIONS[0].identifier, 'qalooon-taj');
  for (const ed of TUNISIAN_QALUN_EDITIONS) {
    assert.ok(ed.identifier.length > 3);
    assert.ok(ed.pdfFileName.endsWith('.pdf'));
    assert.ok(buildArchiveEmbedUrl(ed.identifier).startsWith('https://archive.org/embed/'));
    assert.ok(buildArchiveDetailsUrl(ed.identifier).startsWith('https://archive.org/details/'));
    assert.ok(buildArchivePdfUrl(ed.identifier, ed.pdfFileName).startsWith('https://archive.org/download/'));
  }
});

test('TAJWEED_CLASSICAL_BOOKS includes Al-Dani, Muqaddimat al-Nawawi (not Adab), and Ibn Yalusha', () => {
  assert.equal(TAJWEED_CLASSICAL_BOOKS.length, 3);
  const ids = TAJWEED_CLASSICAL_BOOKS.map((b) => b.id);
  assert.deepEqual(ids, ['muktafa-dani', 'muqaddimat-nawawi', 'ibn-yalusha']);
  for (const book of TAJWEED_CLASSICAL_BOOKS) {
    assert.ok(book.editions.length >= 1);
    assert.ok(book.keyTopicsAr.length >= 3);
    assert.ok(book.bibliographicNoteAr.length > 20);
  }
});

test('buildQaloonSurahApiUrl clamps surah numbers into 1..114', () => {
  assert.equal(
    buildQaloonSurahApiUrl(0),
    'https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranqaloon/1.json'
  );
  assert.equal(
    buildQaloonSurahApiUrl(114),
    'https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranqaloon/114.json'
  );
  assert.equal(
    buildQaloonSurahApiUrl(200),
    'https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranqaloon/114.json'
  );
});
