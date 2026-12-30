/**
 * Unit tests for Islamic countries directory and GPS nearest-city resolution.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_ISLAMIC_CITIES,
  createGpsCityOption,
  findClosestIslamicCity,
  groupCitiesByCountry,
} from './islamicCountries.ts';

test('ALL_ISLAMIC_CITIES contains all major Islamic countries and multiple major cities per country', () => {
  assert.ok(ALL_ISLAMIC_CITIES.length >= 180, `Expected >= 180 cities, got ${ALL_ISLAMIC_CITIES.length}`);

  const requiredCountries = [
    'Tunisia', 'Saudi Arabia', 'Egypt', 'Algeria', 'Morocco', 'Palestine',
    'Jordan', 'Syria', 'Iraq', 'Turkey', 'Indonesia', 'Malaysia', 'Pakistan',
    'Bangladesh', 'Afghanistan', 'Iran', 'Qatar', 'Kuwait', 'UAE', 'Oman',
    'Bahrain', 'Yemen', 'Libya', 'Sudan', 'Mauritania', 'Somalia', 'Djibouti',
    'Comoros', 'Senegal', 'Nigeria', 'Mali', 'Niger', 'Chad', 'Uzbekistan',
    'Kazakhstan', 'Azerbaijan', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan',
    'Bosnia & Herzegovina', 'Albania', 'Maldives', 'Brunei'
  ];

  for (const country of requiredCountries) {
    const countryMatches = ALL_ISLAMIC_CITIES.filter((c) => c.countryEn.includes(country));
    assert.ok(countryMatches.length >= 2, `Expected >= 2 major cities for ${country}, got ${countryMatches.length}`);
  }
});

test('groupCitiesByCountry groups all cities cleanly with unique IDs', () => {
  const groups = groupCitiesByCountry();
  assert.ok(groups.length >= 57, `Expected >= 57 countries, got ${groups.length}`);
  const tunisia = groups.find((g) => g.countryEn === 'Tunisia');
  assert.ok(tunisia && tunisia.cities.some((c) => c.name.includes('Sfax')));
  assert.ok(tunisia && tunisia.cities.some((c) => c.name.includes('Kairouan')));
  const ids = new Set(ALL_ISLAMIC_CITIES.map((c) => c.id));
  assert.equal(ids.size, ALL_ISLAMIC_CITIES.length, 'Every city id must be unique');
});

test('all Islamic cities have valid coordinates, non-empty names, and timezones', () => {
  for (const city of ALL_ISLAMIC_CITIES) {
    assert.ok(city.lat >= -90 && city.lat <= 90, `Invalid lat for ${city.name}: ${city.lat}`);
    assert.ok(city.lng >= -180 && city.lng <= 180, `Invalid lng for ${city.name}: ${city.lng}`);
    assert.ok(city.name.trim().length > 0, `Empty name for city ${city.id}`);
    assert.ok(city.nameAr.trim().length > 0, `Empty Arabic name for city ${city.id}`);
    assert.ok(city.timezone.trim().length > 0, `Empty timezone for city ${city.id}`);
  }
});

test('findClosestIslamicCity resolves Tunis for coordinates near Tunis', () => {
  // Near Tunis (36.81, 10.19)
  const closest = findClosestIslamicCity(36.81, 10.19);
  assert.equal(closest.countryEn, 'Tunisia');
  assert.equal(closest.capital, 'Tunis');
});

test('findClosestIslamicCity resolves Mecca for coordinates near Mecca', () => {
  // Near Mecca (21.4, 39.82)
  const closest = findClosestIslamicCity(21.4, 39.82);
  assert.equal(closest.name, 'Mecca, Saudi Arabia');
});

test('createGpsCityOption creates custom option with accurate coordinates', () => {
  const custom = createGpsCityOption(35.8, 10.6, ALL_ISLAMIC_CITIES.find(c => c.id === 'tn-tunis'));
  assert.equal(custom.lat, 35.8);
  assert.equal(custom.lng, 10.6);
  assert.ok(custom.nameAr.includes('موقعي الحالي'));
});
