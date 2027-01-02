// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_UPDATE_MANIFEST,
  SELF_UPDATE_THRESHOLD_DAYS,
  daysSinceLastUpdate,
  isManifestNewer,
  isSafeHttpsUrl,
  isSelfUpdateDue,
  mergeLinks,
  shouldRunStartupUpdateCheck,
  validateUpdateManifest,
} from './selfUpdateService.ts';

test('700-day self-update threshold triggers strictly after more than 700 days', () => {
  const baseMs = Date.parse('2027-01-01T00:00:00.000Z');
  const baseIso = '2027-01-01T00:00:00.000Z';
  const day = 86_400_000;

  assert.equal(daysSinceLastUpdate(baseIso, baseMs + 699 * day), 699);
  assert.equal(isSelfUpdateDue(baseIso, SELF_UPDATE_THRESHOLD_DAYS, baseMs + 699 * day), false);
  assert.equal(isSelfUpdateDue(baseIso, SELF_UPDATE_THRESHOLD_DAYS, baseMs + 700 * day), false);
  assert.equal(isSelfUpdateDue(baseIso, SELF_UPDATE_THRESHOLD_DAYS, baseMs + 701 * day), true);
  assert.equal(isSelfUpdateDue('invalid-date', SELF_UPDATE_THRESHOLD_DAYS, baseMs), true);
});

test('isSafeHttpsUrl allows only valid https URLs', () => {
  assert.equal(isSafeHttpsUrl('https://shamela.ws'), true);
  assert.equal(isSafeHttpsUrl('https://github.com/nizartech/Muslim-OS-2.0.5-pro'), true);
  assert.equal(isSafeHttpsUrl('http://insecure.example.com'), false);
  assert.equal(isSafeHttpsUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpsUrl('data:text/html,<h1>x</h1>'), false);
  assert.equal(isSafeHttpsUrl(''), false);
});

test('validateUpdateManifest sanitizes unsafe URLs and preserves defaults', () => {
  const valid = validateUpdateManifest({
    schemaVersion: 1,
    appVersion: '2.6.0',
    manifestUpdatedAt: '2029-01-10T00:00:00.000Z',
    updateCycleDays: 700,
    officialRepoUrl: 'javascript:evil()',
    links: {
      shamela: 'https://shamela.ws/new',
      badLink: 'http://evil.example.com',
    },
    sources: [
      {
        id: 'new-src',
        labelAr: 'مصدر جديد موثوق',
        labelEn: 'Verified Source',
        url: 'https://dorar.net',
        category: 'hadith',
      },
      {
        id: 'bad-src',
        labelAr: 'رابط غير آمن',
        url: 'javascript:alert(1)',
        category: 'bad',
      },
    ],
  });

  assert.ok(valid);
  assert.equal(valid.appVersion, '2.6.0');
  assert.equal(valid.officialRepoUrl, DEFAULT_UPDATE_MANIFEST.officialRepoUrl);
  assert.equal(valid.links.shamela, 'https://shamela.ws/new');
  assert.equal(valid.links.badLink, undefined);
  assert.equal(valid.links.waqfeya, DEFAULT_UPDATE_MANIFEST.links.waqfeya);
  assert.equal(valid.sources.length, 1);
  assert.equal(valid.sources[0].id, 'new-src');

  assert.equal(validateUpdateManifest(null), null);
  assert.equal(validateUpdateManifest({ schemaVersion: 0 }), null);
});

test('mergeLinks preserves bundled defaults when incoming link is invalid', () => {
  const merged = mergeLinks(
    { shamela: 'https://shamela.ws', waqfeya: 'https://waqfeya.net' },
    { shamela: 'http://bad.example.com', dorar: 'https://dorar.net' }
  );
  assert.equal(merged.shamela, 'https://shamela.ws');
  assert.equal(merged.waqfeya, 'https://waqfeya.net');
  assert.equal(merged.dorar, 'https://dorar.net');
});

test('shouldRunStartupUpdateCheck respects auto/manual modes while always enforcing 700-day override', () => {
  const baseMs = Date.parse('2027-01-01T00:00:00.000Z');
  const baseIso = '2027-01-01T00:00:00.000Z';
  const day = 86_400_000;

  assert.deepEqual(
    shouldRunStartupUpdateCheck('auto', baseIso, SELF_UPDATE_THRESHOLD_DAYS, baseMs + 10 * day),
    { shouldCheck: true, reason: 'auto_mode' }
  );
  assert.deepEqual(
    shouldRunStartupUpdateCheck('manual', baseIso, SELF_UPDATE_THRESHOLD_DAYS, baseMs + 10 * day),
    { shouldCheck: false, reason: 'manual_skipped' }
  );
  assert.deepEqual(
    shouldRunStartupUpdateCheck('manual', baseIso, SELF_UPDATE_THRESHOLD_DAYS, baseMs + 700 * day),
    { shouldCheck: false, reason: 'manual_skipped' }
  );
  assert.deepEqual(
    shouldRunStartupUpdateCheck('manual', baseIso, SELF_UPDATE_THRESHOLD_DAYS, baseMs + 701 * day),
    { shouldCheck: true, reason: 'threshold_700_days' }
  );
  assert.deepEqual(
    shouldRunStartupUpdateCheck('auto', baseIso, SELF_UPDATE_THRESHOLD_DAYS, baseMs + 701 * day),
    { shouldCheck: true, reason: 'threshold_700_days' }
  );
});

test('isManifestNewer detects newer appVersion or manifestUpdatedAt timestamp', () => {
  const current = DEFAULT_UPDATE_MANIFEST;
  assert.equal(isManifestNewer({ ...current }, current), false);
  assert.equal(
    isManifestNewer({ ...current, manifestUpdatedAt: '2026-01-01T00:00:00.000Z' }, current),
    false
  );
  assert.equal(
    isManifestNewer({ ...current, manifestUpdatedAt: '2028-01-01T00:00:00.000Z' }, current),
    true
  );
  assert.equal(
    isManifestNewer({ ...current, appVersion: '2.6.0' }, current),
    true
  );
});

