import React, { useState, useEffect } from 'react';
import { Cloud, LogIn, LogOut, CheckCircle, RefreshCw, AlertCircle, User as UserIcon, ShieldCheck } from 'lucide-react';
import {
  auth,
  signInWithGoogle,
  logoutUser,
  saveUserSettingsToCloud,
  loadUserSettingsFromCloud,
  saveUserProgressToCloud,
  loadUserProgressFromCloud,
} from '../utils/firebaseSync';
import { onAuthStateChanged, User } from 'firebase/auth';
import { NOTES_STORAGE_KEY } from '../utils/smartNotes';

interface GoogleSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  currentSettings: { cityName: string; madhhab: string; lang: string; darkMode: boolean };
  onApplyCloudSettings: (settings: any, progress?: any) => void;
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
      setSyncStatus(
        isArabic ? 'تم تسجيل الدخول بنجاح عبر حساب Google' : 'Successfully signed in with Google'
      );
      setTimeout(() => setSyncStatus(null), 3500);
    } catch (err: any) {
      setErrorMsg(err?.message || (isArabic ? 'فشل تسجيل الدخول عبر Google' : 'Google sign-in failed'));
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await logoutUser();
      setUser(null);
      setSyncStatus(isArabic ? 'تم تسجيل الخروج بنجاح' : 'Signed out successfully');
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

      // Save complete app progress states
      const localProgress = {
        notes: localStorage.getItem(NOTES_STORAGE_KEY) || '[]',
        khatma: localStorage.getItem('muslim_os_khatma') || '[]',
        tasbih: localStorage.getItem('muslim_os_tasbih') || '0',
        tajweed: localStorage.getItem('muslim_os_tajweed_progress_v1') || '{}',
        mutun: localStorage.getItem('muslim_os_mutun_done_v1') || '[]',
        nahw: localStorage.getItem('muslim_os_nahw_progress_v1') || '{}',
        balaghah: localStorage.getItem('muslim_os_balaghah_done_v1') || '[]',
        arud: localStorage.getItem('muslim_os_arud_done_v1') || '[]',
        shamela: localStorage.getItem('muslim_os_shamela_bookmarks_v1') || '[]',
        fastingAlerts: localStorage.getItem('muslim_os_fasting_alerts_v1') || '{}',
      };
      await saveUserProgressToCloud(user.uid, 'app_state', localProgress);

      setSyncStatus(
        isArabic
          ? 'تم حفظ ومزامنة جميع الإعدادات وملاحظاتك وتقدم الختم بالسحابة بنجاح!'
          : 'Successfully synced all settings, notes, and progress to Google Cloud!'
      );
      setTimeout(() => setSyncStatus(null), 4000);
    } catch (err: any) {
      setErrorMsg(err?.message || (isArabic ? 'فشل مزامنة البيانات بالسحابة' : 'Cloud sync failed'));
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
      const cloudProgress = await loadUserProgressFromCloud(user.uid, 'app_state');

      if (cloudProgress) {
        if (cloudProgress.notes) localStorage.setItem(NOTES_STORAGE_KEY, cloudProgress.notes);
        if (cloudProgress.khatma) localStorage.setItem('muslim_os_khatma', cloudProgress.khatma);
        if (cloudProgress.tasbih) localStorage.setItem('muslim_os_tasbih', cloudProgress.tasbih);
        if (cloudProgress.tajweed) localStorage.setItem('muslim_os_tajweed_progress_v1', cloudProgress.tajweed);
        if (cloudProgress.mutun) localStorage.setItem('muslim_os_mutun_done_v1', cloudProgress.mutun);
        if (cloudProgress.nahw) localStorage.setItem('muslim_os_nahw_progress_v1', cloudProgress.nahw);
        if (cloudProgress.balaghah) localStorage.setItem('muslim_os_balaghah_done_v1', cloudProgress.balaghah);
        if (cloudProgress.arud) localStorage.setItem('muslim_os_arud_done_v1', cloudProgress.arud);
        if (cloudProgress.shamela) localStorage.setItem('muslim_os_shamela_bookmarks_v1', cloudProgress.shamela);
        if (cloudProgress.fastingAlerts) localStorage.setItem('muslim_os_fasting_alerts_v1', cloudProgress.fastingAlerts);
      }

      if (cloudSettings || cloudProgress) {
        onApplyCloudSettings(cloudSettings, cloudProgress);
      }

      setSyncStatus(
        isArabic
          ? 'تم استرجاع ومزامنة جميع إعداداتك وملاحظاتك وتطوراتك من سحابة Google بنجاح!'
          : 'Successfully restored all settings, notes, and progress from Google Cloud!'
      );
      setTimeout(() => setSyncStatus(null), 4000);
    } catch (err: any) {
      setErrorMsg(err?.message || (isArabic ? 'فشل استرجاع البيانات من السحابة' : 'Cloud restore failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-md w-full border border-emerald-500/20 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 p-6 text-white text-center relative">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3 backdrop-blur-md shadow-inner">
            <Cloud className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-bold">
            {isArabic ? 'مزامنة حساب Google وحفظ التطورات' : 'Google Account Sync & Cloud Backup'}
          </h3>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1 leading-relaxed">
            {isArabic
              ? 'احفظ إعداداتك، مواقيت مدينتك، ملاحظاتك، وتقدمك في الحفظ والختم عبر سحابة Google مجاناً وبأمان'
              : 'Safely sync your city prayer times, notes, and study progress across devices via Google'}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {syncStatus && (
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs sm:text-sm flex items-center gap-2">
              <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-600" />
              <span>{syncStatus}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 rounded-xl text-xs sm:text-sm flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {!user ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-500">
                <UserIcon className="w-8 h-8" />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {isArabic
                  ? 'لم تقم بتسجيل الدخول بعد. سجل دخولك بحساب Google لمزامنة إعداداتك وتقدمك بين جميع أجهزتك.'
                  : 'You are not signed in. Sign in with Google to enable cloud sync across all your devices.'}
              </p>
              <button
                type="button"
                onClick={handleSignIn}
                disabled={loading}
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50 text-sm"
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
                  <img
                    src={user.photoURL}
                    alt="Avatar"
                    className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                    {user.displayName?.[0] || 'U'}
                  </div>
                )}
                <div className="overflow-hidden flex-1">
                  <h4 className="font-bold text-slate-900 dark:text-white truncate text-sm">
                    {user.displayName || 'Google User'}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSyncToCloud}
                  disabled={loading}
                  className="py-3 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-50"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Cloud className="w-4 h-4" />}
                  <span>{isArabic ? 'حفظ بالسحابة' : 'Backup to Cloud'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSyncFromCloud}
                  disabled={loading}
                  className="py-3 px-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-50"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                  <span>{isArabic ? 'استرجاع البيانات' : 'Restore Data'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={loading}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span>{isArabic ? 'تسجيل الخروج' : 'Sign Out'}</span>
              </button>
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium rounded-xl text-xs sm:text-sm transition-all"
            >
              {isArabic ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
