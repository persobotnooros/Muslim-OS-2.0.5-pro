import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateQiblaInfo } from './qiblaUtils.ts';

test('calculates realistic Qibla bearing and distance for Tunis, Tunisia', () => {
  const info = calculateQiblaInfo({ lat: 36.8065, lng: 10.1815 });
  assert.ok(info.distanceKm > 3200 && info.distanceKm < 3500, `Unexpected distance: ${info.distanceKm}`);
  assert.ok(info.bearingDegrees >= 105 && info.bearingDegrees <= 120, `Unexpected bearing: ${info.bearingDegrees}`);
  assert.equal(info.cardinalEn, 'SE');
  assert.equal(info.cardinalAr, 'جنوب شرق');
});

test('calculates realistic Qibla bearing for London and New York', () => {
  const london = calculateQiblaInfo({ lat: 51.5074, lng: -0.1278 });
  assert.ok(london.bearingDegrees >= 115 && london.bearingDegrees <= 122);
  assert.equal(london.cardinalEn, 'SE');

  const ny = calculateQiblaInfo({ lat: 40.7128, lng: -74.006 });
  assert.ok(ny.bearingDegrees >= 55 && ny.bearingDegrees <= 62);
  assert.equal(ny.cardinalEn, 'NE');
  assert.equal(ny.cardinalAr, 'شمال شرق');
});

test('handles Kaaba origin cleanly', () => {
  const info = calculateQiblaInfo({ lat: 21.4225, lng: 39.8262 });
  assert.equal(info.distanceKm, 0);
  assert.equal(info.bearingDegrees, 0);
});
