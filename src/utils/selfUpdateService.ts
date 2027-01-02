// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

export const SELF_UPDATE_THRESHOLD_DAYS = 700;
export const SELF_UPDATE_STORAGE_KEY = 'muslim_os_self_update_state_v1';
export const DEFAULT_BASELINE_UPDATED_AT = '2027-01-01T00:00:00.000Z';
export const LOCAL_MANIFEST_URL = '/data/update-manifest.json';
export const GITHUB_RAW_MANIFEST_URL =
  'https://raw.githubusercontent.com/nizartech/Muslim-OS-2.0.5-pro/main/public/data/update-manifest.json';

const MS_PER_DAY = 86_400_000;

export interface UpdatableSourceItem {
  id: string;
  labelAr: string;
  labelEn: string;
  url: string;
  category: string;
}

export interface UpdateManifest {
  schemaVersion: number;
  appVersion: string;
  manifestUpdatedAt: string;
  updateCycleDays: number;
  officialRepoUrl: string;
  noticeAr: string;
  noticeEn: string;
  links: Record<string, string>;
  sources: UpdatableSourceItem[];
}

export type SelfUpdateStatus = 'idle' | 'up_to_date' | 'updated' | 'offline_fallback';

export interface SelfUpdateState {
  lastUpdatedAt: string;
  lastCheckedAt: string | null;
  lastStatus: SelfUpdateStatus;
  updatesAppliedCount: number;
  manifest: UpdateManifest;
}

export interface SelfUpdateCheckResult {
  didRunNetworkCheck: boolean;
  wasUpdated: boolean;
  source: 'remote_github' | 'local_manifest' | 'none';
  daysElapsed: number;
  daysRemaining: number;
  state: SelfUpdateState;
}

export const DEFAULT_UPDATE_MANIFEST: UpdateManifest = {
  schemaVersion: 1,
  appVersion: '2.5.0',
  manifestUpdatedAt: DEFAULT_BASELINE_UPDATED_AT,
  updateCycleDays: SELF_UPDATE_THRESHOLD_DAYS,
  officialRepoUrl: 'https://github.com/nizartech/Muslim-OS-2.0.5-pro',
  noticeAr:
    'يُفحَص التحديث الذاتي للروابط والمصادر تلقائياً عند مرور أكثر من 700 يوم على آخر تحديث، دون المساس ببيانات المستخدم المحفوظة.',
  noticeEn:
    'Links and verified sources automatically refresh when more than 700 days have passed since the last update, without touching your saved user data.',
  links: {
    quranApi: 'https://api.alquran.cloud/v1',
    kingFahdComplex: 'https://qurancomplex.gov.sa',
    shamela: 'https://shamela.ws',
    waqfeya: 'https://waqfeya.net',
    dorar: 'https://dorar.net',
    islamqa: 'https://islamqa.info',
    binbaz: 'https://binbaz.org.sa',
    sunnah: 'https://sunnah.com',
    archiveIslamic: 'https://archive.org',
  },
  sources: [
    {
      id: 'king-fahd-complex',
      labelAr: 'مجمع الملك فهد لطباعة المصحف الشريف',
      labelEn: 'King Fahd Complex for the Printing of the Holy Quran',
      url: 'https://qurancomplex.gov.sa',
      category: 'quran',
    },
    {
      id: 'shamela-library',
      labelAr: 'المكتبة الشاملة',
      labelEn: 'Al-Maktaba Al-Shamela',
      url: 'https://shamela.ws',
      category: 'library',
    },
    {
      id: 'waqfeya-library',
      labelAr: 'المكتبة الوقفية للكتب المصورة',
      labelEn: 'Al-Waqfeya Digital Library',
      url: 'https://waqfeya.net',
      category: 'library',
    },
    {
      id: 'dorar-sunnah',
      labelAr: 'الدرر السنية — الموسوعة الحديثية والفقهية',
      labelEn: 'Al-Dorar Al-Saniyyah',
      url: 'https://dorar.net',
      category: 'hadith',
    },
    {
      id: 'sunnah-com',
      labelAr: 'موسوعة السنة النبوية (Sunnah.com)',
      labelEn: 'Sunnah.com Hadith Collection',
      url: 'https://sunnah.com',
      category: 'hadith',
    },
    {
      id: 'alquran-cloud',
      labelAr: 'واجهة القرآن الكريم الرقمية (AlQuran Cloud)',
      labelEn: 'AlQuran Cloud API',
      url: 'https://api.alquran.cloud/v1',
      category: 'api',
    },
  ],
};

export function isSafeHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 500) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function daysSinceLastUpdate(
  lastUpdatedAtIso: string,
  nowMs: number = Date.now()
): number {
  const ts = Date.parse(lastUpdatedAtIso);
  if (!Number.isFinite(ts)) return SELF_UPDATE_THRESHOLD_DAYS + 1;
  const diff = Math.max(0, nowMs - ts);
  return Math.floor(diff / MS_PER_DAY);
}

export function isSelfUpdateDue(
  lastUpdatedAtIso: string,
  thresholdDays: number = SELF_UPDATE_THRESHOLD_DAYS,
  nowMs: number = Date.now()
): boolean {
  return daysSinceLastUpdate(lastUpdatedAtIso, nowMs) > thresholdDays;
}

export function mergeLinks(
  baseLinks: Record<string, string>,
  incomingLinks: Record<string, string>
): Record<string, string> {
  const merged: Record<string, string> = { ...baseLinks };
  for (const [key, value] of Object.entries(incomingLinks)) {
    if (/^[a-zA-Z0-9_-]{1,48}$/.test(key) && isSafeHttpsUrl(value)) {
      merged[key] = value.trim();
    }
  }
  return merged;
}

export function validateUpdateManifest(raw: unknown): UpdateManifest | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const schemaVersion = Number(obj.schemaVersion);
  if (!Number.isInteger(schemaVersion) || schemaVersion < 1) return null;

  const appVersion =
    typeof obj.appVersion === 'string' && obj.appVersion.trim()
      ? obj.appVersion.trim().slice(0, 32)
      : DEFAULT_UPDATE_MANIFEST.appVersion;

  const manifestUpdatedAt =
    typeof obj.manifestUpdatedAt === 'string' && Number.isFinite(Date.parse(obj.manifestUpdatedAt))
      ? new Date(obj.manifestUpdatedAt).toISOString()
      : new Date().toISOString();

  const updateCycleDays =
    Number.isFinite(Number(obj.updateCycleDays)) && Number(obj.updateCycleDays) >= 1
      ? Math.min(3650, Math.round(Number(obj.updateCycleDays)))
      : SELF_UPDATE_THRESHOLD_DAYS;

  const officialRepoUrl = isSafeHttpsUrl(obj.officialRepoUrl)
    ? obj.officialRepoUrl.trim()
    : DEFAULT_UPDATE_MANIFEST.officialRepoUrl;

  const noticeAr =
    typeof obj.noticeAr === 'string'
      ? obj.noticeAr.trim().slice(0, 400)
      : DEFAULT_UPDATE_MANIFEST.noticeAr;

  const noticeEn =
    typeof obj.noticeEn === 'string'
      ? obj.noticeEn.trim().slice(0, 400)
      : DEFAULT_UPDATE_MANIFEST.noticeEn;

  const rawLinks =
    obj.links && typeof obj.links === 'object' ? (obj.links as Record<string, unknown>) : {};
  const safeLinks: Record<string, string> = {};
  for (const [key, val] of Object.entries(rawLinks).slice(0, 40)) {
    if (/^[a-zA-Z0-9_-]{1,48}$/.test(key) && isSafeHttpsUrl(val)) {
      safeLinks[key] = val.trim();
    }
  }

  const rawSources = Array.isArray(obj.sources) ? obj.sources : [];
  const safeSources: UpdatableSourceItem[] = [];
  for (const item of rawSources.slice(0, 50)) {
    if (!item || typeof item !== 'object') continue;
    const s = item as Record<string, unknown>;
    if (!isSafeHttpsUrl(s.url)) continue;
    const id = typeof s.id === 'string' && s.id.trim() ? s.id.trim().slice(0, 64) : '';
    const labelAr = typeof s.labelAr === 'string' ? s.labelAr.trim().slice(0, 140) : '';
    const labelEn = typeof s.labelEn === 'string' ? s.labelEn.trim().slice(0, 140) : labelAr;
    const category = typeof s.category === 'string' ? s.category.trim().slice(0, 32) : 'general';
    if (!id || !labelAr) continue;
    safeSources.push({
      id,
      labelAr,
      labelEn,
      url: s.url.trim(),
      category,
    });
  }

  return {
    schemaVersion,
    appVersion,
    manifestUpdatedAt,
    updateCycleDays,
    officialRepoUrl,
    noticeAr,
    noticeEn,
    links: mergeLinks(DEFAULT_UPDATE_MANIFEST.links, safeLinks),
    sources: safeSources.length > 0 ? safeSources : DEFAULT_UPDATE_MANIFEST.sources,
  };
}

export function loadSelfUpdateState(): SelfUpdateState {
  const fallback: SelfUpdateState = {
    lastUpdatedAt: DEFAULT_BASELINE_UPDATED_AT,
    lastCheckedAt: null,
    lastStatus: 'idle',
    updatesAppliedCount: 0,
    manifest: DEFAULT_UPDATE_MANIFEST,
  };
  try {
    const raw = localStorage.getItem(SELF_UPDATE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SelfUpdateState>;
    const validManifest = validateUpdateManifest(parsed.manifest) || DEFAULT_UPDATE_MANIFEST;
    const lastUpdatedAt =
      typeof parsed.lastUpdatedAt === 'string' && Number.isFinite(Date.parse(parsed.lastUpdatedAt))
        ? new Date(parsed.lastUpdatedAt).toISOString()
        : validManifest.manifestUpdatedAt;
    const lastCheckedAt =
      typeof parsed.lastCheckedAt === 'string' && Number.isFinite(Date.parse(parsed.lastCheckedAt))
        ? new Date(parsed.lastCheckedAt).toISOString()
        : null;
    const lastStatus: SelfUpdateStatus =
      parsed.lastStatus === 'updated' ||
      parsed.lastStatus === 'up_to_date' ||
      parsed.lastStatus === 'offline_fallback'
        ? parsed.lastStatus
        : 'idle';
    return {
      lastUpdatedAt,
      lastCheckedAt,
      lastStatus,
      updatesAppliedCount: Math.max(0, Number(parsed.updatesAppliedCount) || 0),
      manifest: validManifest,
    };
  } catch {
    return fallback;
  }
}

export function saveSelfUpdateState(state: SelfUpdateState): void {
  try {
    localStorage.setItem(SELF_UPDATE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 8000): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function clearStaleCachesSafely(): Promise<void> {
  try {
    if (typeof window !== 'undefined' && 'caches' in window) {
      const names = await window.caches.keys();
      await Promise.all(
        names
          .filter((name) => name.includes('muslim') || name.includes('workbox'))
          .map((name) => window.caches.delete(name))
      );
    }
  } catch {
    // ignore cache cleanup errors
  }
}

export async function runSelfUpdateCheck(options?: {
  force?: boolean;
  nowMs?: number;
}): Promise<SelfUpdateCheckResult> {
  const force = Boolean(options?.force);
  const nowMs = options?.nowMs ?? Date.now();
  const current = loadSelfUpdateState();
  const elapsed = daysSinceLastUpdate(current.lastUpdatedAt, nowMs);
  const due = isSelfUpdateDue(current.lastUpdatedAt, SELF_UPDATE_THRESHOLD_DAYS, nowMs);

  if (!force && !due) {
    return {
      didRunNetworkCheck: false,
      wasUpdated: false,
      source: 'none',
      daysElapsed: elapsed,
      daysRemaining: Math.max(0, SELF_UPDATE_THRESHOLD_DAYS - elapsed),
      state: current,
    };
  }

  let validManifest: UpdateManifest | null = null;
  let source: 'remote_github' | 'local_manifest' | 'none' = 'none';

  const remoteRaw = await fetchJsonWithTimeout(GITHUB_RAW_MANIFEST_URL);
  validManifest = validateUpdateManifest(remoteRaw);
  if (validManifest) {
    source = 'remote_github';
  } else {
    const localRaw = await fetchJsonWithTimeout(LOCAL_MANIFEST_URL);
    validManifest = validateUpdateManifest(localRaw);
    if (validManifest) {
      source = 'local_manifest';
    }
  }

  const nowIso = new Date(nowMs).toISOString();

  if (validManifest) {
    await clearStaleCachesSafely();
    const nextState: SelfUpdateState = {
      lastUpdatedAt: nowIso,
      lastCheckedAt: nowIso,
      lastStatus: 'updated',
      updatesAppliedCount: current.updatesAppliedCount + 1,
      manifest: validManifest,
    };
    saveSelfUpdateState(nextState);
    return {
      didRunNetworkCheck: true,
      wasUpdated: true,
      source,
      daysElapsed: 0,
      daysRemaining: SELF_UPDATE_THRESHOLD_DAYS,
      state: nextState,
    };
  }

  const offlineState: SelfUpdateState = {
    ...current,
    lastCheckedAt: nowIso,
    lastStatus: 'offline_fallback',
  };
  saveSelfUpdateState(offlineState);
  return {
    didRunNetworkCheck: true,
    wasUpdated: false,
    source: 'none',
    daysElapsed: elapsed,
    daysRemaining: Math.max(0, SELF_UPDATE_THRESHOLD_DAYS - elapsed),
    state: offlineState,
  };
}
