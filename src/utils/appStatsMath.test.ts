import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_DOWNLOADS,
  BASE_VISITS,
  MAX_SAFE_COUNTER,
  computeDisplayTotals,
  computeGaugeProgress,
  sanitizeRealCounts,
  toOdometerDigits,
} from './appStatsMath';

test('base counter offsets match exact requested start values', () => {
  assert.equal(BASE_DOWNLOADS, 110011);
  assert.equal(BASE_VISITS, 250004);
});

test('computeDisplayTotals adds real counts on top of base offsets', () => {
  const zeroTotals = computeDisplayTotals({ realDownloads: 0, realVisits: 0 });
  assert.equal(zeroTotals.downloads, 110011);
  assert.equal(zeroTotals.visits, 250004);

  const liveTotals = computeDisplayTotals({ realDownloads: 19, realVisits: 120 });
  assert.equal(liveTotals.downloads, 110030);
  assert.equal(liveTotals.visits, 250124);
  assert.equal(liveTotals.realDownloads, 19);
  assert.equal(liveTotals.realVisits, 120);
});

test('sanitizeRealCounts guards against invalid, negative, fractional, and oversized values', () => {
  assert.deepEqual(sanitizeRealCounts(null), { realDownloads: 0, realVisits: 0 });
  assert.deepEqual(sanitizeRealCounts({ realDownloads: -5, realVisits: 4.9 }), {
    realDownloads: 0,
    realVisits: 4,
  });
  assert.deepEqual(sanitizeRealCounts({ realDownloads: '999', realVisits: MAX_SAFE_COUNTER + 50 }), {
    realDownloads: 0,
    realVisits: MAX_SAFE_COUNTER,
  });
});

test('toOdometerDigits produces individual LTR drum digit characters', () => {
  assert.deepEqual(toOdometerDigits(110011), ['1', '1', '0', '0', '1', '1']);
  assert.deepEqual(toOdometerDigits(250004), ['2', '5', '0', '0', '0', '4']);
  assert.deepEqual(toOdometerDigits(1000005), ['1', '0', '0', '0', '0', '0', '5']);
  assert.deepEqual(toOdometerDigits(42), ['0', '0', '0', '0', '4', '2']);
});

test('computeGaugeProgress increases monotonically and stays bounded', () => {
  const p0 = computeGaugeProgress(BASE_VISITS, BASE_VISITS);
  const p1 = computeGaugeProgress(BASE_VISITS + 5000, BASE_VISITS);
  const pMax = computeGaugeProgress(BASE_VISITS + 9999999, BASE_VISITS);
  assert.ok(p1 > p0);
  assert.ok(pMax <= 0.96);
  assert.ok(p0 >= 0.15);
});
