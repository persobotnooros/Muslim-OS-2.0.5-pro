import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsSearchUrl,
  buildOpenStreetMapSearchUrl,
  buildQuranComUrl,
  calculateDistanceMeters,
  extractLatLng,
  formatDistance,
  isQuotaExceededError,
  isSafeHttpUrl,
} from './mosqueUtils.ts';

test('calculateDistanceMeters returns ~0 for identical points and reasonable city distance', () => {
  const zero = calculateDistanceMeters({ lat: 36.8065, lng: 10.1815 }, { lat: 36.8065, lng: 10.1815 });
  assert.ok(zero < 1);

  // Tunis to Kairouan (~125-160 km straight-line ~130km)
  const dist = calculateDistanceMeters({ lat: 36.8065, lng: 10.1815 }, { lat: 35.6781, lng: 10.0963 });
  assert.ok(dist > 120000 && dist < 135000, `Unexpected distance: ${dist}`);
});

test('formatDistance formats meters and kilometers with localized units', () => {
  assert.equal(formatDistance(350, 'km', 'm'), '350 m');
  assert.equal(formatDistance(1450, 'km', 'm'), '1.5 km');
  assert.equal(formatDistance(12400, 'كم', 'م'), '12 كم');
  assert.equal(formatDistance(NaN), '');
});

test('external map URLs encode coordinates safely and center properly', () => {
  const dirUrl = buildGoogleMapsDirectionsUrl({ lat: 36.8065, lng: 10.1815 });
  assert.ok(dirUrl.startsWith('https://www.google.com/maps/dir/?api=1&destination='));
  assert.ok(dirUrl.includes('36.8065'));

  const searchUrl = buildGoogleMapsSearchUrl({ lat: 36.8065, lng: 10.1815 });
  assert.equal(searchUrl, 'https://www.google.com/maps/search/mosque/@36.806500,10.181500,14z');

  const osmUrl = buildOpenStreetMapSearchUrl({ lat: 36.8065, lng: 10.1815 });
  assert.equal(osmUrl, 'https://www.openstreetmap.org/search?query=mosque#map=15/36.80650/10.18150');

  assert.equal(buildQuranComUrl(18, true), 'https://quran.com/ar/18');
  assert.equal(buildQuranComUrl(18, false), 'https://quran.com/18');
  assert.equal(isSafeHttpUrl('https://maps.google.com'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl(''), false);
});

test('extractLatLng supports both POJO and LatLng getter functions', () => {
  assert.deepEqual(extractLatLng({ lat: 21.4, lng: 39.8 }), { lat: 21.4, lng: 39.8 });
  assert.deepEqual(extractLatLng({ lat: () => 21.4, lng: () => 39.8 }), { lat: 21.4, lng: 39.8 });
  assert.equal(extractLatLng(null), null);
});

test('isQuotaExceededError matches quota errors without false positives on empty results', () => {
  assert.equal(isQuotaExceededError({ status: 429 }), true);
  assert.equal(isQuotaExceededError({ status: 'RESOURCE_EXHAUSTED' }), true);
  assert.equal(isQuotaExceededError(new Error('OverQuotaMapError: quota reached')), true);
  assert.equal(isQuotaExceededError(new Error('Network offline')), false);
  assert.equal(isQuotaExceededError(null), false);
});
