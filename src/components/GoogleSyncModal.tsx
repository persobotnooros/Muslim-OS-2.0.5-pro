import React, { useState, useEffect } from 'react';
import { Cloud, LogIn, LogOut, CheckCircle, RefreshCw, Shield, Sparkles, AlertCircle, User as UserIcon } from 'lucide-react';
import { auth, signInWithGoogle, logoutUser, saveUserSettingsToCloud, loadUserSettingsFromCloud, saveUserProgressToCloud, loadUserProgressFromCloud } from '../utils/firebaseSync';
import { onAuthStateChanged, User } from 'firebase/auth';

interface GoogleSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  currentSettings: { cityName: string; madhhab: string; lang: string; darkMode: boolean };
  onApplyCloudSettings: (settings: any) => void;
}

export const GoogleSyncModal: React.FC<GoogleSyncModalProps> = ({
  isOpen,
  onClose,
  isArabic,
  currentSettings,
  onApplyCloudSettings,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const u = await signInWithGoogle();
      setUser(u);
      setSyncStatus(isArabic ? 'تم تسجيل الدخول بنجاح عبر حساب Google' : 'Successfully signed in with Google');
      setTimeout(() => setSyncStatus(null), 3500);
    } catch (err: any) {
      setErrorMsg(err?.message || (isArabic ? 'فشل تسجيل الدخول' : 'Sign-in failed'));
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await logoutUser();
      setUser(null);
      setSyncStatus(isArabic ? 'تم تسجيل الخروج' : 'Signed out');
      setTimeout(() => setSyncStatus(null), 3000);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const handleSyncToCloud = async () => {
    if (!user) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      await saveUserSettingsToCloud(user.uid, currentSettings);
      // Also save general app local storage states as progress
      const localProgress = {
        notes: localStorage.getItem('muslim_os_notes') || '[]',
        quranBookmarks: localStorage.getItem('muslim_os_quran_bookmarks') || '[]',
        mutunProgress: localStorage.getItem('muslim_os_mutun_progress') || '{}',
        fastingLog: localStorage.getItem('muslim_os_fasting_log') || '{}',
      };
      await saveUserProgressToCloud(user.uid, 'app_state', localProgress);
      setSyncStatus(isArabic ? 'تم مزامنة إعداداتك وتقدمك بنجاح مع سحابة Google!' : 'Successfully synced settings & progress with Google Cloud!');
      setTimeout(() => setSyncStatus(null), 4000);
    } catch (err: any) {
      setErrorMsg(err?.message || (isArabic ? 'فشل مزامنة البيانات' : 'Sync failed'));
    } finally {
      setLoading(false);
    }
  };

  const handleSyncFromCloud = async () => {
    if (!user) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const cloudSettings = await loadUserSettingsFromCloud(user.uid);
      if (cloudSettings) {
        onApplyCloudSettings(cloudSettings);
      }
      const cloudProgress = await loadUserProgressFromCloud(user.uid, 'app_state');
      if (cloudProgress) {
        if (cloudProgress.notes) localStorage.setItem('muslim_os_notes', cloudProgress.notes);
        if (cloudProgress.quranBookmarks) localStorage.setItem('muslim_os_quran_bookmarks', cloudProgress.quranBookmarks);
        if (cloudProgress.mutunProgress) localStorage.setItem('muslim_os_mutun_progress', cloudProgress.mutunProgress);
        if (cloudProgress.fastingLog) localStorage.setItem('muslim_os_fasting_log', cloudProgress.fastingLog);
      }
      setSyncStatus(isArabic ? 'تم استرجاع ومزامنة إعداداتك وتقدمك من سحابة Google بنجاح!' : 'Successfully restored settings & progress from Google Cloud!');
      setTimeout(() => setSyncStatus(null), 4000);
    } catch (err: any) {
      setErrorMsg(err?.message || (isArabic ? 'فشل استرجاع البيانات' : 'Restore failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full border border-emerald-500/20 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-6 text-white text-center relative">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3 backdrop-blur-md">
            <Cloud className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-bold">
            {isArabic ? 'مزامنة حساب Google وحفظ التقدم' : 'Google Account Sync & Cloud Backup'}
          </h3>
          <p className="text-emerald-100 text-sm mt-1">
            {isArabic
              ? 'احفظ إعداداتك، مواقيت مدينتك، وتقدمك في الحفظ والختم عبر سحابة Google بأمان تام'
              : 'Safely sync your settings, city prayer times, and progress across devices via Google'}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {syncStatus && (
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-xl text-sm flex items-center gap-2">
              <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-600" />
              <span>{syncStatus}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 rounded-xl text-sm flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {!user ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-500">
                <UserIcon className="w-8 h-8" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {isArabic
                  ? 'لم تقم بتسجيل الدخول بعد. سجل دخولك بحساب Google لتفعيل المزامنة الفورية والتلقائية.'
                  : 'You are not signed in. Sign in with Google to enable cloud sync.'}
              </p>
              <button
                onClick={handleSignIn}
                disabled={loading}
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    <span>{isArabic ? 'تسجيل الدخول باستخدام Google' : 'Sign in with Google'}</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                    {user.displayName?.[0] || 'U'}
                  </div>
                )}
                <div className="overflow-hidden">
                  <h4 className="font-bold text-slate-900 dark:text-white truncate">{user.displayName || 'User'}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleSyncToCloud}
                  disabled={loading}
                  className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Cloud className="w-4 h-4" />}
                  <span>{isArabic ? 'حفظ بالسحابة' : 'Backup to Cloud'}</span>
                </button>
                <button
                  onClick={handleSyncFromCloud}
                  disabled={loading}
                  className="py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                  <span>{isArabic ? 'استرجاع البيانات' : 'Restore Data'}</span>
                </button>
              </div>

              <button
                onClick={handleSignOut}
                disabled={loading}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span>{isArabic ? 'تسجيل الخروج' : 'Sign Out'}</span>
              </button>
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium rounded-xl text-sm transition-all"
            >
              {isArabic ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
