import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatDaysRemaining,
  formatLocalDateToISO,
  getCalendarDaysDiff,
  getHijriDateInfo,
  getUpcomingVoluntaryFastingDays,
  parseISOLocalDate,
} from './fastingUtils.ts';

test('formatLocalDateToISO formats YYYY-MM-DD correctly', () => {
  const d = new Date(2026, 11, 31, 12, 0, 0);
  assert.equal(formatLocalDateToISO(d), '2026-12-31');
});

test('parseISOLocalDate parses YYYY-MM-DD into midday Date', () => {
  const d = parseISOLocalDate('2026-12-31');
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 11);
  assert.equal(d.getDate(), 31);
});

test('getCalendarDaysDiff computes day delta accurately', () => {
  const base = new Date(2026, 11, 30, 10, 0, 0); // 30 Dec 2026
  assert.equal(getCalendarDaysDiff('2026-12-30', base), 0);
  assert.equal(getCalendarDaysDiff('2026-12-31', base), 1);
  assert.equal(getCalendarDaysDiff('2027-01-04', base), 5);
  assert.equal(getCalendarDaysDiff('2026-12-25', base), -5);
});

test('formatDaysRemaining provides grammatical countdown in Arabic and English', () => {
  assert.equal(formatDaysRemaining(0, true), 'اليوم (فرصة الصيام الآن)');
  assert.equal(formatDaysRemaining(0, false), 'Today (Fasting Day)');

  assert.equal(formatDaysRemaining(1, true), 'غداً (متبقي يوم واحد)');
  assert.equal(formatDaysRemaining(1, false), 'Tomorrow (1 day left)');

  assert.equal(formatDaysRemaining(2, true), 'بعد يومين (متبقي يومان)');
  assert.equal(formatDaysRemaining(2, false), 'In 2 days');

  assert.equal(formatDaysRemaining(4, true), 'بعد 4 أيام');
  assert.equal(formatDaysRemaining(4, false), 'In 4 days');

  assert.equal(formatDaysRemaining(15, true), 'بعد 15 يوماً');
  assert.equal(formatDaysRemaining(15, false), 'In 15 days');

  assert.equal(formatDaysRemaining(-1, true), 'انقضى');
  assert.equal(formatDaysRemaining(-1, false), 'Passed');
});

test('getHijriDateInfo extracts day, month and year for given dates', () => {
  const d = new Date(2026, 11, 30, 12, 0, 0); // Dec 30, 2026
  const hijri = getHijriDateInfo(d);
  assert.ok(hijri.day >= 1 && hijri.day <= 30);
  assert.ok(hijri.month >= 1 && hijri.month <= 12);
  assert.ok(hijri.year >= 1445 && hijri.year <= 1450);
  assert.ok(hijri.monthNameAr.length > 0);
  assert.ok(hijri.monthNameEn.length > 0);
});

test('getUpcomingVoluntaryFastingDays produces Thursday, Monday, and White Days sorted soonest first', () => {
  const wednesday = new Date(2026, 11, 30, 12, 0, 0); // Wednesday
  const items = getUpcomingVoluntaryFastingDays(wednesday);

  assert.equal(items.length, 3);
  // Next Thursday is tomorrow (1 day away)
  assert.equal(items[0].type, 'thursday');
  assert.equal(items[0].targetDate, '2026-12-31');
  assert.equal(items[0].daysRemaining, 1);
  assert.equal(items[0].remainingLabelAr, 'غداً (متبقي يوم واحد)');

  // Next Monday is in 5 days (4 Jan 2027)
  assert.equal(items[1].type, 'monday');
  assert.equal(items[1].targetDate, '2027-01-04');
  assert.equal(items[1].daysRemaining, 5);

  // White days (13, 14, 15 Hijri)
  assert.equal(items[2].type, 'white_days');
  assert.ok(items[2].daysRemaining >= 1);
  assert.ok(items[2].hijriLabelAr.includes('13 و14 و15'));
});

test('getUpcomingVoluntaryFastingDays marks today when base date falls on Monday or Thursday', () => {
  const thursday = new Date(2026, 11, 31, 12, 0, 0); // Thursday
  const items = getUpcomingVoluntaryFastingDays(thursday);

  const thu = items.find((i) => i.type === 'thursday');
  assert.ok(thu);
  assert.equal(thu?.daysRemaining, 0);
  assert.equal(thu?.titleAr, 'صيام اليوم (الخميس)');
  assert.equal(thu?.remainingLabelAr, 'اليوم (فرصة الصيام الآن)');
});
