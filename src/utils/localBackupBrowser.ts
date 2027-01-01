import {
  BackupSettingsMeta,
  LAST_FILE_BACKUP_AT_KEY,
  MuslimOsBackupFile,
  STORAGE_MODE_KEY,
  StoragePreference,
  buildBackupPayload,
  collectUserEntriesFromStorage,
  formatBackupFilename,
  normalizeStoragePreference,
  parseAndValidateBackup,
  ParseBackupResult,
} from './localBackupUtils';

export interface SaveFilePickerHandle {
  name: string;
  createWritable: () => Promise<{
    write: (data: string) => Promise<void>;
    close: () => Promise<void>;
  }>;
}

export function getSavedStoragePreference(): StoragePreference {
  try {
    return normalizeStoragePreference(localStorage.getItem(STORAGE_MODE_KEY));
  } catch {
    return 'google';
  }
}

export function saveStoragePreference(mode: StoragePreference): void {
  try {
    localStorage.setItem(STORAGE_MODE_KEY, mode);
  } catch {
    // Ignore storage error
  }
}

export function getLastFileBackupTimestamp(): string | null {
  try {
    return localStorage.getItem(LAST_FILE_BACKUP_AT_KEY);
  } catch {
    return null;
  }
}

export function setLastFileBackupTimestamp(iso: string): void {
  try {
    localStorage.setItem(LAST_FILE_BACKUP_AT_KEY, iso);
  } catch {
    // Ignore
  }
}

export function supportsFileSystemAccessPicker(): boolean {
  return typeof window !== 'undefined' && typeof (window as unknown as { showSaveFilePicker?: unknown }).showSaveFilePicker === 'function';
}

export function createCurrentBackupPayload(settings: BackupSettingsMeta): MuslimOsBackupFile {
  const entries = collectUserEntriesFromStorage(localStorage);
  return buildBackupPayload(entries, settings);
}

/**
 * Triggers a standard standalone `.json` file download on the user's device.
 */
export function downloadBackupFile(settings: BackupSettingsMeta): MuslimOsBackupFile {
  const payload = createCurrentBackupPayload(settings);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = formatBackupFilename();
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setLastFileBackupTimestamp(payload.exportedAt);
  return payload;
}

/**
 * Opens the native save-file picker (desktop Chromium/Edge) so the user selects a standalone file path.
 */
export async function pickStandaloneBackupFile(): Promise<SaveFilePickerHandle | null> {
  if (!supportsFileSystemAccessPicker()) return null;
  const picker = (window as unknown as {
    showSaveFilePicker: (opts: unknown) => Promise<SaveFilePickerHandle>;
  }).showSaveFilePicker;
  const handle = await picker({
    suggestedName: formatBackupFilename(),
    types: [
      {
        description: 'MUSLIM OS Backup JSON',
        accept: { 'application/json': ['.json'] },
      },
    ],
  });
  return handle;
}

/**
 * Writes the complete user backup JSON directly into a linked standalone file handle.
 */
export async function writeBackupToHandle(
  handle: SaveFilePickerHandle,
  settings: BackupSettingsMeta
): Promise<MuslimOsBackupFile> {
  const payload = createCurrentBackupPayload(settings);
  const json = JSON.stringify(payload, null, 2);
  const writable = await handle.createWritable();
  await writable.write(json);
  await writable.close();
  setLastFileBackupTimestamp(payload.exportedAt);
  return payload;
}

/**
 * Reads, validates, and applies a user-selected standalone `.json` backup file into localStorage.
 */
export async function importBackupFromFile(file: File): Promise<ParseBackupResult> {
  const text = await file.text();
  const result = parseAndValidateBackup(text);
  if (!result.ok) {
    return result;
  }
  for (const [k, v] of Object.entries(result.entries)) {
    try {
      localStorage.setItem(k, v);
    } catch {
      // Skip keys that exceed browser storage quota
    }
  }
  return result;
}
