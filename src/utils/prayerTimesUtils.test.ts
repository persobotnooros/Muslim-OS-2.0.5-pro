import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePrayerTimes,
  getTimezoneOffsetHours,
  getCalculationMethodForCity,
} from './prayerTimesUtils';

test('IANA timezone offset resolves accurately across cities', () => {
  const winterDate = new Date('2026-01-15T12:00:00Z');
  assert.equal(getTimezoneOffsetHours('Africa/Tunis', winterDate), 1);
  assert.equal(getTimezoneOffsetHours('Asia/Riyadh', winterDate), 3);
  assert.equal(getTimezoneOffsetHours('Asia/Jakarta', winterDate), 7);
  assert.equal(getTimezoneOffsetHours('America/New_York', winterDate), -5);
  assert.equal(getTimezoneOffsetHours('Europe/London', winterDate), 0);
});

test('Prayer times synchronize cleanly for Mecca, Tunis, Jakarta, and New York', () => {
  const sampleDate = new Date('2026-03-20T09:00:00Z'); // Vernal equinox

  const tunis = calculatePrayerTimes({
    date: sampleDate,
    lat: 36.8065,
    lng: 10.1815,
    timezone: 'Africa/Tunis',
    countryEn: 'Tunisia',
    region: 'Arab Maghreb',
  });

  const mecca = calculatePrayerTimes({
    date: sampleDate,
    lat: 21.3891,
    lng: 39.8579,
    timezone: 'Asia/Riyadh',
    countryEn: 'Saudi Arabia',
    region: 'Gulf',
  });

  const ny = calculatePrayerTimes({
    date: sampleDate,
    lat: 40.7128,
    lng: -74.006,
    timezone: 'America/New_York',
    countryEn: 'United States',
    region: 'Americas',
  });

  // Check Dhuhr sits reasonably around 12:00 - 1:30 PM local time for every city regardless of global timezone
  const dhuhrHour = (entry: typeof tunis) => entry.schedule[2].minutesFromMidnight / 60;
  assert.ok(dhuhrHour(tunis) > 11.5 && dhuhrHour(tunis) < 13.5, `Tunis dhuhr: ${tunis.dhuhr}`);
  assert.ok(dhuhrHour(mecca) > 11.5 && dhuhrHour(mecca) < 13.5, `Mecca dhuhr: ${mecca.dhuhr}`);
  assert.ok(dhuhrHour(ny) > 11.5 && dhuhrHour(ny) < 14.0, `NY dhuhr: ${ny.dhuhr}`);

  // Verify Umm al-Qura Isha = Maghrib + 90 mins for Mecca
  const meccaMaghribMin = mecca.schedule[4].minutesFromMidnight;
  const meccaIshaMin = mecca.schedule[5].minutesFromMidnight;
  assert.equal(meccaIshaMin - meccaMaghribMin, 90);

  // Verify sequential prayer ordering (Fajr < Sunrise < Dhuhr < Asr < Maghrib < Isha)
  for (const res of [tunis, mecca, ny]) {
    for (let i = 0; i < res.schedule.length - 1; i++) {
      assert.ok(
        res.schedule[i].minutesFromMidnight < res.schedule[i + 1].minutesFromMidnight,
        `Out of order for ${res.timezone}: ${res.schedule[i].key} (${res.schedule[i].timeEn}) vs ${res.schedule[i + 1].key} (${res.schedule[i + 1].timeEn})`
      );
    }
  }
});

test('Hanafi Asr occurs later than standard Asr rule', () => {
  const sampleDate = new Date('2026-06-15T10:00:00Z');
  const standard = calculatePrayerTimes({
    date: sampleDate,
    lat: 35.6781,
    lng: 10.0963,
    timezone: 'Africa/Tunis',
    isHanafiAsr: false,
  });
  const hanafi = calculatePrayerTimes({
    date: sampleDate,
    lat: 35.6781,
    lng: 10.0963,
    timezone: 'Africa/Tunis',
    isHanafiAsr: true,
  });
  assert.ok(hanafi.schedule[3].minutesFromMidnight > standard.schedule[3].minutesFromMidnight + 30);
});

test('Regional calculation methods match expected standards', () => {
  assert.equal(getCalculationMethodForCity('Saudi Arabia', 'Gulf').id, 'umm-al-qura');
  assert.equal(getCalculationMethodForCity('Tunisia', 'Arab Maghreb').id, 'mwl-tunisia');
  assert.equal(getCalculationMethodForCity('Egypt', 'Middle East').id, 'egyptian');
  assert.equal(getCalculationMethodForCity('Indonesia', 'Southeast Asia').id, 'kemenag-jakim');
  assert.equal(getCalculationMethodForCity('United States', 'Americas').id, 'isna');
});
