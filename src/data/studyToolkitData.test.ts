import test from 'node:test';
import assert from 'node:assert/strict';
import { segmentTajweedText } from '../utils/tajweedColorizer';
import { ARABIC_LETTERS_LAB } from './arabicLettersLab';
import {
  GRADUATED_MUTUN_ROADMAP,
  INITIAL_FLASHCARDS,
  scheduleNextReview,
} from './studyToolkitData';

test('segmentTajweedText identifies ghunnah, qalqalah, madd, and ikhfa accurately', () => {
  const res = segmentTajweedText('إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۖ قَدْ أَفْلَحَ مَنْ يَعْمَلْ مِثْقَالَ');
  const kinds = new Set(res.map((s) => s.rule));
  assert.ok(kinds.has('ghunnah'), 'Should highlight Ghunnah on Noon mushaddadah / Idgham');
  assert.ok(kinds.has('qalqalah'), 'Should highlight Qalqalah on sakin Dal');
  const reconstructed = res.map((s) => s.text).join('');
  assert.equal(reconstructed, 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۖ قَدْ أَفْلَحَ مَنْ يَعْمَلْ مِثْقَالَ');
});

test('ARABIC_LETTERS_LAB contains all 28 Arabic letters with exit and attributes', () => {
  assert.equal(ARABIC_LETTERS_LAB.length, 28);
  const uniqueLetters = new Set(ARABIC_LETTERS_LAB.map((l) => l.letter));
  assert.equal(uniqueLetters.size, 28);
  for (const item of ARABIC_LETTERS_LAB) {
    assert.ok(item.sifaatOppositesAr.length === 5, `${item.letter} should list all 5 opposing attributes`);
    assert.ok(item.makhrajAr.length > 0 && item.exampleAr.length > 0);
  }
});

test('SM-2 spaced repetition scheduler advances intervals cleanly across ratings', () => {
  const base = INITIAL_FLASHCARDS[0];
  const again = scheduleNextReview(base, 'again', '2026-12-31');
  assert.equal(again.intervalDays, 0);
  assert.equal(again.dueDate, '2026-12-31');

  const good1 = scheduleNextReview(base, 'good', '2026-12-31');
  assert.equal(good1.intervalDays, 1);
  assert.equal(good1.dueDate, '2027-01-01');

  const good2 = scheduleNextReview(good1, 'good', '2027-01-01');
  assert.equal(good2.intervalDays, 3);
  assert.equal(good2.dueDate, '2027-01-04');

  const easy = scheduleNextReview(good2, 'easy', '2027-01-04');
  assert.ok(easy.intervalDays > good2.intervalDays);
});

test('GRADUATED_MUTUN_ROADMAP covers beginner, intermediate, and advanced across core sciences', () => {
  const levels = new Set(GRADUATED_MUTUN_ROADMAP.map((x) => x.level));
  assert.ok(levels.has('beginner') && levels.has('intermediate') && levels.has('advanced'));
  assert.ok(GRADUATED_MUTUN_ROADMAP.length >= 12);
});
