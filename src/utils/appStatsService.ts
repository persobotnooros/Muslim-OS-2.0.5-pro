import { doc, getDoc, increment, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebaseSync';
import { RealAppCounts, sanitizeRealCounts } from './appStatsMath';

const STATS_COLLECTION = 'app_stats';
const STATS_DOC_ID = 'global';
const STATS_PATH = `${STATS_COLLECTION}/${STATS_DOC_ID}`;

const CACHE_KEY = 'muslim_os_app_stats_cache_v1';
const VISIT_SESSION_KEY = 'muslim_os_visit_recorded_v1';

export const APP_STATS_UPDATED_EVENT = 'muslim_os_stats_updated';

export function readCachedRealCounts(): RealAppCounts {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return { realDownloads: 0, realVisits: 0 };
    return sanitizeRealCounts(JSON.parse(raw));
  } catch {
    return { realDownloads: 0, realVisits: 0 };
  }
}

function writeCachedRealCounts(counts: RealAppCounts): RealAppCounts {
  const safe = sanitizeRealCounts(counts);
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(safe));
  } catch {
    // Ignore storage quota errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<RealAppCounts>(APP_STATS_UPDATED_EVENT, { detail: safe }));
  }
  return safe;
}

/**
 * Fetches the authoritative global real visits/downloads counts from Firestore.
 * Falls back gracefully to the last cached counts if offline or unreachable.
 */
export async function fetchGlobalRealCounts(): Promise<RealAppCounts> {
  const cached = readCachedRealCounts();
  try {
    const snap = await getDoc(doc(db, STATS_COLLECTION, STATS_DOC_ID));
    if (snap.exists()) {
      const counts = sanitizeRealCounts(snap.data());
      return writeCachedRealCounts(counts);
    }
    return cached;
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.GET, STATS_PATH);
    } catch {
      // Logged structured Firestore error; keep non-fatal fallback so UI stays usable offline
    }
    return cached;
  }
}

async function incrementCounterField(field: 'realVisits' | 'realDownloads'): Promise<RealAppCounts> {
  const cached = readCachedRealCounts();
  const optimistic: RealAppCounts = {
    realDownloads: cached.realDownloads + (field === 'realDownloads' ? 1 : 0),
    realVisits: cached.realVisits + (field === 'realVisits' ? 1 : 0),
  };
  writeCachedRealCounts(optimistic);

  const ref = doc(db, STATS_COLLECTION, STATS_DOC_ID);
  try {
    const existingSnap = await getDoc(ref);
    if (!existingSnap.exists()) {
      await setDoc(ref, {
        realVisits: field === 'realVisits' ? 1 : 0,
        realDownloads: field === 'realDownloads' ? 1 : 0,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        [field]: increment(1),
        updatedAt: serverTimestamp(),
      });
    }
    return await fetchGlobalRealCounts();
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.WRITE, STATS_PATH);
    } catch {
      // Non-fatal fallback: keep optimistic local cache when offline or rules reject
    }
    return optimistic;
  }
}

/**
 * Records one real visit per browser session (prevents tab-switch or F5 inflation within the same session).
 */
export async function recordRealVisitOncePerSession(): Promise<RealAppCounts> {
  let alreadyCounted = false;
  try {
    alreadyCounted = sessionStorage.getItem(VISIT_SESSION_KEY) === '1';
  } catch {
    alreadyCounted = false;
  }

  if (alreadyCounted) {
    return fetchGlobalRealCounts();
  }

  try {
    sessionStorage.setItem(VISIT_SESSION_KEY, '1');
  } catch {
    // Ignore storage errors
  }

  return incrementCounterField('realVisits');
}

/**
 * Records a real download action (Mushaf PDF, classical book PDF, recitation audio, or PWA install).
 */
export async function recordRealDownload(): Promise<RealAppCounts> {
  return incrementCounterField('realDownloads');
}
