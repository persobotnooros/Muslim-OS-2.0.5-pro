import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARUD_BUHUR,
  ARUD_CHAPTERS,
  ARUD_QUIZ_QUESTIONS,
  ARUD_REFERENCES,
  ARUD_TAFEELAT,
  ARUD_ZIHAF_ILLAH,
  filterArudBuhur,
  filterArudChapters,
} from './arudData';

test('Arud dataset includes all 16 poetic meters (Buhur) with keys and tafilat', () => {
  assert.equal(ARUD_BUHUR.length, 16);
  const uniqueNames = new Set(ARUD_BUHUR.map((b) => b.nameAr));
  assert.equal(uniqueNames.size, 16);
  for (const b of ARUD_BUHUR) {
    assert.ok(b.nameAr.length > 0);
    assert.ok(b.keyVerseSadrAr.length > 3);
    assert.ok(b.keyVerseAjuzAr.length > 3);
    assert.ok(b.tafilatAr.length >= 4);
    assert.ok(b.summaryAr.length > 10);
  }
});

test('Arud chapters cover foundations, transcription, circles, zihaf/illah, and qawafi', () => {
  assert.equal(ARUD_CHAPTERS.length, 5);
  for (let i = 0; i < ARUD_CHAPTERS.length; i++) {
    const ch = ARUD_CHAPTERS[i];
    assert.equal(ch.order, i + 1);
    assert.ok(ch.titleAr.length > 5);
    assert.ok(ch.pointsAr.length >= 3);
  }
});

test('Arud tafilat, zihaf rules, references, and quiz are fully populated and valid', () => {
  assert.ok(ARUD_TAFEELAT.length >= 8);
  assert.ok(ARUD_ZIHAF_ILLAH.length >= 5);
  assert.ok(ARUD_REFERENCES.length >= 3);
  assert.equal(ARUD_QUIZ_QUESTIONS.length, 4);

  for (const q of ARUD_QUIZ_QUESTIONS) {
    assert.equal(q.optionsAr.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
  }

  assert.equal(filterArudChapters(ARUD_CHAPTERS, 'buhur', '').length, 1);
  assert.ok(filterArudBuhur(ARUD_BUHUR, 'الطويل').some((b) => b.id === 'bahr-طويل'));
});
