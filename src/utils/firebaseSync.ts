import { initializeApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const db = getFirestore(app, (firebaseConfig as any).firestoreDatabaseId || 'ai-studio-remixmuslimos-25cc4c53-f934-4176-9914-11f2519e569d');
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firebase configuration or internet offline.');
      return false;
    }
    return true;
  }
}

// Initial connection test on boot
testFirestoreConnection();

export async function signInWithGoogle(): Promise<User | null> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    throw error;
  }
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

export async function saveUserSettingsToCloud(userId: string, settings: { cityName: string; madhhab: string; lang: string; darkMode: boolean }) {
  if (!userId) return;
  const path = `users/${userId}/settings/preferences`;
  try {
    const ref = doc(db, 'users', userId, 'settings', 'preferences');
    await setDoc(ref, {
      userId,
      cityName: settings.cityName,
      madhhab: settings.madhhab,
      lang: settings.lang,
      darkMode: settings.darkMode,
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function loadUserSettingsFromCloud(userId: string): Promise<any | null> {
  if (!userId) return null;
  const path = `users/${userId}/settings/preferences`;
  try {
    const ref = doc(db, 'users', userId, 'settings', 'preferences');
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data();
    }
    return null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveUserProgressToCloud(userId: string, dataType: string, payload: any) {
  if (!userId) return;
  const path = `users/${userId}/progress/${dataType}`;
  try {
    const ref = doc(db, 'users', userId, 'progress', dataType);
    await setDoc(ref, {
      userId,
      dataType,
      payloadJson: JSON.stringify(payload),
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function loadUserProgressFromCloud(userId: string, dataType: string): Promise<any | null> {
  if (!userId) return null;
  const path = `users/${userId}/progress/${dataType}`;
  try {
    const ref = doc(db, 'users', userId, 'progress', dataType);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return data.payloadJson ? JSON.parse(data.payloadJson) : null;
    }
    return null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}
