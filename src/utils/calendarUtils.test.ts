/**
 * Unit tests for Hijri/Gregorian calendar conversion and fasting day calculations.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMonthCalendarGrid,
  convertGregorianToHijri,
  convertHijriToGregorian,
  evaluateDaySignificance,
  HIJRI_MONTHS,
} from './calendarUtils.ts';

test('HIJRI_MONTHS contains all 12 Islamic months in order', () => {
  assert.equal(HIJRI_MONTHS.length, 12);
  assert.equal(HIJRI_MONTHS[0].nameEn, 'Muharram');
  assert.equal(HIJRI_MONTHS[8].nameEn, 'Ramadan');
  assert.equal(HIJRI_MONTHS[11].nameEn, 'Dhu al-Hijjah');
});

test('convertGregorianToHijri converts 2026-12-30 to Rajab 1448 AH', () => {
  const d = new Date(2026, 11, 30, 12, 0, 0);
  const h = convertGregorianToHijri(d);
  assert.equal(h.year, 1448);
  assert.equal(h.month, 7); // Rajab
  assert.equal(h.day, 21);
  assert.ok(h.formattedAr.includes('1448'));
});

test('convertHijriToGregorian accurately resolves Gregorian date from Hijri inputs', () => {
  const g = convertHijriToGregorian(1448, 7, 21);
  assert.equal(g.getFullYear(), 2026);
  assert.equal(g.getMonth(), 11); // December
  assert.equal(g.getDate(), 30);

  // Round-trip check
  const backToHijri = convertGregorianToHijri(g);
  assert.equal(backToHijri.year, 1448);
  assert.equal(backToHijri.month, 7);
  assert.equal(backToHijri.day, 21);
});

test('evaluateDaySignificance tags Thursday as Sunnah fast', () => {
  const thu = new Date(2026, 11, 31, 12, 0, 0); // Thursday Dec 31, 2026
  const sig = evaluateDaySignificance(thu);
  assert.equal(sig.isThursday, true);
  assert.equal(sig.isFasting, true);
  assert.ok(sig.fastingTypes.some(t => t.includes('الخميس')));
});

test('evaluateDaySignificance tags Monday as Sunnah fast', () => {
  const mon = new Date(2027, 0, 4, 12, 0, 0); // Monday Jan 4, 2027
  const sig = evaluateDaySignificance(mon);
  assert.equal(sig.isMonday, true);
  assert.equal(sig.isFasting, true);
  assert.ok(sig.fastingTypes.some(t => t.includes('الإثنين')));
});

test('evaluateDaySignificance tags White Days (13, 14, 15 Hijri)', () => {
  // 13 Sha'ban 1448 is around Jan 21, 2027
  const g13 = convertHijriToGregorian(1448, 8, 13);
  const sig13 = evaluateDaySignificance(g13);
  assert.equal(sig13.isWhiteDay, true);
  assert.equal(sig13.isFasting, true);
  assert.ok(sig13.fastingTypes.some(t => t.includes('البيض')));
});

test('buildMonthCalendarGrid returns 42 cells covering full 6-week layout', () => {
  const grid = buildMonthCalendarGrid(2026, 11); // December 2026
  assert.equal(grid.length, 42);
  const currentMonthCells = grid.filter(c => c.isCurrentMonth);
  assert.equal(currentMonthCells.length, 31); // 31 days in December
  assert.ok(grid[0].hijriDay >= 1 && grid[0].hijriDay <= 30);
});
