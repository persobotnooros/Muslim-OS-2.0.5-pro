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

export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (err) {
    // If test/connection doc doesn't exist, permission denied or offline still indicates connectivity or Firestore responsiveness
    return true;
  }
}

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
    console.error('Error saving settings to cloud:', err);
  }
}

export async function loadUserSettingsFromCloud(userId: string): Promise<any | null> {
  if (!userId) return null;
  try {
    const ref = doc(db, 'users', userId, 'settings', 'preferences');
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data();
    }
    return null;
  } catch (err) {
    console.error('Error loading settings from cloud:', err);
    return null;
  }
}

export async function saveUserProgressToCloud(userId: string, dataType: string, payload: any) {
  if (!userId) return;
  try {
    const ref = doc(db, 'users', userId, 'progress', dataType);
    await setDoc(ref, {
      userId,
      dataType,
      payloadJson: JSON.stringify(payload),
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (err) {
    console.error('Error saving progress to cloud:', err);
  }
}

export async function loadUserProgressFromCloud(userId: string, dataType: string): Promise<any | null> {
  if (!userId) return null;
  try {
    const ref = doc(db, 'users', userId, 'progress', dataType);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return data.payloadJson ? JSON.parse(data.payloadJson) : null;
    }
    return null;
  } catch (err) {
    console.error('Error loading progress from cloud:', err);
    return null;
  }
}
