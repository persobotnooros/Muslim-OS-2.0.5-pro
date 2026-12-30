import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeNoteText,
  createNoteRecord,
  formatLocalDate,
  getNotesForSection,
  getReminderStatus,
} from './smartNotes';

// Wednesday, Dec 30, 2026
const WED = new Date(2026, 11, 30, 10, 0, 0);
// Thursday, Dec 31, 2026
const THU = new Date(2026, 11, 31, 10, 0, 0);

test('detects Arabic fasting note with next Thursday (including typo صيم)', () => {
  const res1 = analyzeNoteText('أريد صيام الخميس القادم', WED);
  assert.deepEqual(res1.linkedSections, ['fasting']);
  assert.equal(res1.category, 'fasting');
  assert.equal(res1.reminderDate, '2026-12-31');

  const res2 = analyzeNoteText('اريد صيم الخميس القادم ان شاء الله', THU);
  assert.deepEqual(res2.linkedSections, ['fasting']);
  // On Thursday, "الخميس القادم" resolves to next week's Thursday (+7 days)
  assert.equal(res2.reminderDate, '2027-01-07');
});

test('detects English fasting note with next Thursday', () => {
  const res = analyzeNoteText('I want to fast next Thursday', WED);
  assert.deepEqual(res.linkedSections, ['fasting']);
  assert.equal(res.reminderDate, '2026-12-31');

  const resOnThu = analyzeNoteText('I want to fast next Thursday', THU);
  assert.equal(resOnThu.reminderDate, '2027-01-07');
});

test('detects multi-section Arabic note with tomorrow reminder', () => {
  const res = analyzeNoteText('تذكير بصلاة الفجر وأذكار الصباح غداً', WED);
  assert.ok(res.linkedSections.includes('prayer'));
  assert.ok(res.linkedSections.includes('adhkar'));
  assert.equal(res.reminderDate, '2026-12-31');
});

test('detects Quran surah note on Friday and explicit Zakat date', () => {
  const quran = analyzeNoteText('Read Surah Al-Kahf on Friday', WED);
  assert.deepEqual(quran.linkedSections, ['quran']);
  assert.equal(quran.reminderDate, '2027-01-01');

  const zakat = analyzeNoteText('Pay Zakat on 2027-01-15', WED);
  assert.deepEqual(zakat.linkedSections, ['finance']);
  assert.equal(zakat.reminderDate, '2027-01-15');
});

test('syncs created notes into linked section lists sorted soonest first', () => {
  const later = createNoteRecord('Fast Monday', { now: WED });
  const sooner = createNoteRecord('أريد صيام الخميس القادم', { now: WED });
  const other = createNoteRecord('Read Hadith lesson tomorrow', { now: WED });

  const fastingNotes = getNotesForSection([later, sooner, other], 'fasting');
  assert.equal(fastingNotes.length, 2);
  assert.equal(fastingNotes[0].id, sooner.id);
  assert.equal(fastingNotes[1].id, later.id);

  const dashboardReminders = getNotesForSection([later, sooner, other], 'dashboard');
  assert.equal(dashboardReminders.length, 3);
  assert.equal(dashboardReminders[0].reminderDate, '2026-12-31');
});

test('computes reminder status accurately relative to local today', () => {
  const today = formatLocalDate(WED);
  assert.equal(getReminderStatus('2026-12-29', today), 'overdue');
  assert.equal(getReminderStatus('2026-12-30', today), 'today');
  assert.equal(getReminderStatus('2026-12-31', today), 'tomorrow');
  assert.equal(getReminderStatus('2027-01-07', today), 'upcoming');
  assert.equal(getReminderStatus(undefined, today), 'none');
});
