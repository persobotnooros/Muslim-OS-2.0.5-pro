import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKUP_FORMAT_ID,
  MAX_BACKUP_BYTES,
  buildBackupPayload,
  collectUserEntriesFromStorage,
  formatBackupFilename,
  isSafePersonalStorageKey,
  normalizeStoragePreference,
  parseAndValidateBackup,
  summarizeBackupEntries,
} from './localBackupUtils';

test('isSafePersonalStorageKey allows personal muslim_os keys and blocks excluded/unsafe keys', () => {
  assert.equal(isSafePersonalStorageKey('muslim_os_khatma'), true);
  assert.equal(isSafePersonalStorageKey('muslim_os_notes_v1'), true);
  assert.equal(isSafePersonalStorageKey('muslim_os_app_stats_cache_v1'), false);
  assert.equal(isSafePersonalStorageKey('other_app_key'), false);
  assert.equal(isSafePersonalStorageKey('__proto__'), false);
  assert.equal(isSafePersonalStorageKey('muslim_os_bad key with space'), false);
});

test('collectUserEntriesFromStorage skips global stats cache and non-app keys', () => {
  const map = new Map<string, string>([
    ['muslim_os_city', 'Kairouan, Tunisia'],
    ['muslim_os_tasbih', '33'],
    ['muslim_os_app_stats_cache_v1', '{"realVisits":5}'],
    ['random_key', 'ignored'],
  ]);
  const keys = Array.from(map.keys());
  const mockStorage = {
    length: keys.length,
    key: (i: number) => keys[i] ?? null,
    getItem: (k: string) => map.get(k) ?? null,
  };
  const result = collectUserEntriesFromStorage(mockStorage);
  assert.deepEqual(result, {
    muslim_os_city: 'Kairouan, Tunisia',
    muslim_os_tasbih: '33',
  });
});

test('buildBackupPayload and parseAndValidateBackup round-trip safely and reject invalid inputs', () => {
  const payload = buildBackupPayload(
    {
      muslim_os_khatma: '[1,2,3]',
      muslim_os_notes_v1: '[{"id":"1","text":"note"}]',
      muslim_os_app_stats_cache_v1: 'should_be_filtered',
      bad_key: 'should_be_filtered',
    },
    { cityName: 'Tunis, Tunisia', madhhab: 'maliki', lang: 'ar', darkMode: true },
    '2027-01-01T10:00:00.000Z'
  );

  assert.equal(payload.format, BACKUP_FORMAT_ID);
  assert.equal(payload.entryCount, 2);
  assert.equal('muslim_os_app_stats_cache_v1' in payload.data, false);
  assert.equal('bad_key' in payload.data, false);

  const parsed = parseAndValidateBackup(JSON.stringify(payload));
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.backup.settings.madhhab, 'maliki');
    assert.equal(parsed.entries.muslim_os_khatma, '[1,2,3]');
  }

  assert.deepEqual(parseAndValidateBackup(''), { ok: false, errorCode: 'empty' });
  assert.deepEqual(parseAndValidateBackup('{not json'), { ok: false, errorCode: 'invalid_json' });
  assert.deepEqual(parseAndValidateBackup('{"format":"wrong","version":1,"data":{}}'), {
    ok: false,
    errorCode: 'invalid_format',
  });
  assert.deepEqual(
    parseAndValidateBackup(JSON.stringify({ format: BACKUP_FORMAT_ID, version: 1, data: {} })),
    { ok: false, errorCode: 'no_entries' }
  );
  assert.deepEqual(parseAndValidateBackup('x'.repeat(MAX_BACKUP_BYTES + 1)), {
    ok: false,
    errorCode: 'too_large',
  });
});

test('formatBackupFilename, normalizeStoragePreference, and summarizeBackupEntries work accurately', () => {
  assert.equal(formatBackupFilename(new Date(2027, 0, 5)), 'muslim-os-backup-2027-01-05.json');
  assert.equal(normalizeStoragePreference('local_file'), 'local_file');
  assert.equal(normalizeStoragePreference('both'), 'both');
  assert.equal(normalizeStoragePreference('invalid'), 'google');

  const summary = summarizeBackupEntries({
    muslim_os_notes_v1: '[{"id":"1"}]',
    muslim_os_khatma: '[1]',
    muslim_os_arbaeen_memorized_v1: '[1,2]',
    muslim_os_mutun_done_v1: '[]',
    muslim_os_tajweed_done: '["a"]',
  });
  assert.equal(summary.totalKeys, 5);
  assert.equal(summary.hasNotes, true);
  assert.equal(summary.hasKhatma, true);
  assert.equal(summary.hasArbaeen, true);
  assert.equal(summary.hasMutun, true);
  assert.equal(summary.hasTajweed, true);
  assert.equal(summary.hasStudyTools, false);
});
