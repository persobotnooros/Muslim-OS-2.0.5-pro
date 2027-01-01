export const BACKUP_FORMAT_ID = 'muslim-os-backup';
export const BACKUP_SCHEMA_VERSION = 1;
export const STORAGE_MODE_KEY = 'muslim_os_storage_mode_v1';
export const LAST_FILE_BACKUP_AT_KEY = 'muslim_os_last_file_backup_at_v1';
export const ALLOWED_KEY_PREFIX = 'muslim_os_';
export const MAX_BACKUP_BYTES = 2 * 1024 * 1024; // 2 MB

// Global aggregate counters cache is intentionally excluded from personal backup files
const EXCLUDED_KEYS = new Set<string>([
  'muslim_os_app_stats_cache_v1',
]);

const FORBIDDEN_KEYS = new Set<string>(['__proto__', 'constructor', 'prototype']);

export type StoragePreference = 'google' | 'local_file' | 'both';

export interface BackupSettingsMeta {
  cityName: string;
  madhhab: string;
  lang: string;
  darkMode: boolean;
}

export interface MuslimOsBackupFile {
  format: typeof BACKUP_FORMAT_ID;
  version: number;
  appName: 'MUSLIM OS';
  exportedAt: string;
  entryCount: number;
  settings: BackupSettingsMeta;
  data: Record<string, string>;
}

export type ParseBackupResult =
  | { ok: true; backup: MuslimOsBackupFile; entries: Record<string, string> }
  | {
      ok: false;
      errorCode: 'empty' | 'too_large' | 'invalid_json' | 'invalid_format' | 'no_entries';
    };

export interface BackupSummary {
  totalKeys: number;
  hasNotes: boolean;
  hasKhatma: boolean;
  hasArbaeen: boolean;
  hasMutun: boolean;
  hasTajweed: boolean;
  hasStudyTools: boolean;
}

export function isValidStoragePreference(value: unknown): value is StoragePreference {
  return value === 'google' || value === 'local_file' || value === 'both';
}

export function normalizeStoragePreference(value: unknown): StoragePreference {
  return isValidStoragePreference(value) ? value : 'google';
}

export function isSafePersonalStorageKey(key: string): boolean {
  if (!key || typeof key !== 'string') return false;
  if (FORBIDDEN_KEYS.has(key)) return false;
  if (EXCLUDED_KEYS.has(key)) return false;
  if (!key.startsWith(ALLOWED_KEY_PREFIX)) return false;
  if (key.length > 160) return false;
  return /^[a-zA-Z0-9_.\-]+$/.test(key);
}

/**
 * Collects all personal `muslim_os_*` entries from a Web Storage-like object.
 */
export function collectUserEntriesFromStorage(
  storage: Pick<Storage, 'length' | 'key' | 'getItem'>
): Record<string, string> {
  const entries: Record<string, string> = {};
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key || !isSafePersonalStorageKey(key)) continue;
    const val = storage.getItem(key);
    if (typeof val === 'string') {
      entries[key] = val;
    }
  }
  return entries;
}

export function buildBackupPayload(
  entries: Record<string, string>,
  settings: BackupSettingsMeta,
  nowIso: string = new Date().toISOString()
): MuslimOsBackupFile {
  const safeEntries: Record<string, string> = {};
  for (const [k, v] of Object.entries(entries)) {
    if (isSafePersonalStorageKey(k) && typeof v === 'string') {
      safeEntries[k] = v;
    }
  }

  return {
    format: BACKUP_FORMAT_ID,
    version: BACKUP_SCHEMA_VERSION,
    appName: 'MUSLIM OS',
    exportedAt: nowIso,
    entryCount: Object.keys(safeEntries).length,
    settings: {
      cityName: String(settings.cityName || 'Tunis, Tunisia'),
      madhhab: settings.madhhab === 'jafari' ? 'general' : String(settings.madhhab || 'general'),
      lang: String(settings.lang || 'ar'),
      darkMode: Boolean(settings.darkMode),
    },
    data: safeEntries,
  };
}

export function formatBackupFilename(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `muslim-os-backup-${y}-${m}-${d}.json`;
}

export function parseAndValidateBackup(rawJson: string): ParseBackupResult {
  if (typeof rawJson !== 'string' || rawJson.trim().length === 0) {
    return { ok: false, errorCode: 'empty' };
  }
  if (rawJson.length > MAX_BACKUP_BYTES) {
    return { ok: false, errorCode: 'too_large' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, errorCode: 'invalid_json' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, errorCode: 'invalid_format' };
  }

  const obj = parsed as Record<string, unknown>;
  if (
    obj.format !== BACKUP_FORMAT_ID ||
    typeof obj.version !== 'number' ||
    !obj.data ||
    typeof obj.data !== 'object' ||
    Array.isArray(obj.data)
  ) {
    return { ok: false, errorCode: 'invalid_format' };
  }

  const entries: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj.data as Record<string, unknown>)) {
    if (isSafePersonalStorageKey(k) && typeof v === 'string') {
      entries[k] = v;
    }
  }

  if (Object.keys(entries).length === 0) {
    return { ok: false, errorCode: 'no_entries' };
  }

  const rawSettings = (obj.settings && typeof obj.settings === 'object'
    ? obj.settings
    : {}) as Record<string, unknown>;

  const backup: MuslimOsBackupFile = {
    format: BACKUP_FORMAT_ID,
    version: obj.version,
    appName: 'MUSLIM OS',
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
    entryCount: Object.keys(entries).length,
    settings: {
      cityName:
        typeof rawSettings.cityName === 'string'
          ? rawSettings.cityName
          : entries.muslim_os_city || 'Tunis, Tunisia',
      madhhab:
        typeof rawSettings.madhhab === 'string'
          ? rawSettings.madhhab === 'jafari'
            ? 'general'
            : rawSettings.madhhab
          : entries.muslim_os_madhhab || 'general',
      lang:
        typeof rawSettings.lang === 'string'
          ? rawSettings.lang
          : entries.muslim_os_lang || 'ar',
      darkMode:
        typeof rawSettings.darkMode === 'boolean'
          ? rawSettings.darkMode
          : entries.muslim_os_theme === 'dark',
    },
    data: entries,
  };

  return { ok: true, backup, entries };
}

export function summarizeBackupEntries(entries: Record<string, string>): BackupSummary {
  const keys = Object.keys(entries);
  return {
    totalKeys: keys.length,
    hasNotes: Boolean(entries.muslim_os_notes_v1 && entries.muslim_os_notes_v1 !== '[]'),
    hasKhatma: Boolean(entries.muslim_os_khatma && entries.muslim_os_khatma !== '[]'),
    hasArbaeen: Boolean(
      entries.muslim_os_arbaeen_memorized_v1 && entries.muslim_os_arbaeen_memorized_v1 !== '[]'
    ),
    hasMutun: keys.some((k) => k.startsWith('muslim_os_mutun') || k.startsWith('muslim_os_matn_memo')),
    hasTajweed: Boolean(entries.muslim_os_tajweed_done || entries.muslim_os_tajweed_progress_v1),
    hasStudyTools: keys.some(
      (k) =>
        k === 'muslim_os_wird_tracker_v1' ||
        k === 'muslim_os_flashcards_v1' ||
        k === 'muslim_os_fawaid_v1'
    ),
  };
}
