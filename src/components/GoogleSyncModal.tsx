import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle,
  Cloud,
  FileJson,
  FolderOpen,
  HardDrive,
  HardDriveDownload,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Upload,
  User as UserIcon,
  X,
} from 'lucide-react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  auth,
  loadUserProgressFromCloud,
  loadUserSettingsFromCloud,
  logoutUser,
  saveUserProgressToCloud,
  saveUserSettingsToCloud,
  signInWithGoogle,
} from '../utils/firebaseSync';
import { NOTES_STORAGE_KEY } from '../utils/smartNotes';
import {
  StoragePreference,
  collectUserEntriesFromStorage,
  isSafePersonalStorageKey,
  summarizeBackupEntries,
} from '../utils/localBackupUtils';
import {
  SaveFilePickerHandle,
  createCurrentBackupPayload,
  downloadBackupFile,
  getLastFileBackupTimestamp,
  getSavedStoragePreference,
  importBackupFromFile,
  pickStandaloneBackupFile,
  saveStoragePreference,
  supportsFileSystemAccessPicker,
  writeBackupToHandle,
} from '../utils/localBackupBrowser';

interface GoogleSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  darkMode: boolean;
  initialSection?: 'google' | 'local_file';
  currentSettings: { cityName: string; madhhab: string; lang: string; darkMode: boolean };
  onApplyCloudSettings: (settings: any, progress?: any) => void;
  onStoragePreferenceChange?: (mode: StoragePreference) => void;
}

export const GoogleSyncModal: React.FC<GoogleSyncModalProps> = ({
  isOpen,
  onClose,
  isArabic,
  darkMode,
  initialSection,
  currentSettings,
  onApplyCloudSettings,
  onStoragePreferenceChange,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [storageMode, setStorageMode] = useState<StoragePreference>(() => getSavedStoragePreference());
  const [activeSection, setActiveSection] = useState<'google' | 'local_file'>(() => {
    if (initialSection) return initialSection;
    return getSavedStoragePreference() === 'local_file' ? 'local_file' : 'google';
  });
  const [linkedFileHandle, setLinkedFileHandle] = useState<SaveFilePickerHandle | null>(null);
  const [lastFileBackupAt, setLastFileBackupAt] = useState<string | null>(() =>
    getLastFileBackupTimestamp()
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canPickFile = supportsFileSystemAccessPicker();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (isOpen && initialSection) {
      setActiveSection(initialSection);
    }
    if (isOpen) {
      setLastFileBackupAt(getLastFileBackupTimestamp());
      setErrorMsg(null);
    }
  }, [isOpen, initialSection]);

  if (!isOpen) return null;

  const liveSummary = summarizeBackupEntries(collectUserEntriesFromStorage(localStorage));

  const showSuccess = (msg: string) => {
    setErrorMsg(null);
    setSyncStatus(msg);
    setTimeout(() => setSyncStatus(null), 4500);
  };

  const handleSelectStorageMode = (mode: StoragePreference) => {
    setStorageMode(mode);
    saveStoragePreference(mode);
    onStoragePreferenceChange?.(mode);
    if (mode === 'local_file') {
      setActiveSection('local_file');
    } else if (mode === 'google') {
      setActiveSection('google');
    }
    showSuccess(
      isArabic
        ? mode === 'google'
          ? 'تم اختيار الحفظ والمزامنة عبر حساب قوقل (السحابة).'
          : mode === 'local_file'
          ? 'تم اختيار الحفظ في ملف مستقل على جهازك.'
          : 'تم اختيار الحفظ المزدوج: حساب قوقل + ملف مستقل على جهازك.'
        : mode === 'google'
        ? 'Storage mode set to Google Cloud Sync.'
        : mode === 'local_file'
        ? 'Storage mode set to Standalone Local File on your device.'
        : 'Storage mode set to Both (Google Cloud + Local File).'
    );
  };

  const handleSignIn = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const u = await signInWithGoogle();
      setUser(u);
      showSuccess(
        isArabic ? 'تم تسجيل الدخول بنجاح عبر حساب Google' : 'Successfully signed in with Google'
      );
    } catch (err: any) {
      setErrorMsg(
        err?.message || (isArabic ? 'فشل تسجيل الدخول عبر Google' : 'Google sign-in failed')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await logoutUser();
      setUser(null);
      showSuccess(isArabic ? 'تم تسجيل الخروج بنجاح' : 'Signed out successfully');
    } catch {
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

      const localEntries = collectUserEntriesFromStorage(localStorage);
      const localProgress = {
        notes: localStorage.getItem(NOTES_STORAGE_KEY) || '[]',
        khatma: localStorage.getItem('muslim_os_khatma') || '[]',
        tasbih: localStorage.getItem('muslim_os_tasbih') || '0',
        tajweed:
          localStorage.getItem('muslim_os_tajweed_done') ||
          localStorage.getItem('muslim_os_tajweed_progress_v1') ||
          '{}',
        mutun: localStorage.getItem('muslim_os_mutun_done_v1') || '[]',
        nahw:
          localStorage.getItem('muslim_os_nahw_done') ||
          localStorage.getItem('muslim_os_nahw_progress_v1') ||
          '{}',
        balaghah:
          localStorage.getItem('muslim_os_balaghah_done') ||
          localStorage.getItem('muslim_os_balaghah_done_v1') ||
          '[]',
        arud:
          localStorage.getItem('muslim_os_arud_done') ||
          localStorage.getItem('muslim_os_arud_done_v1') ||
          '[]',
        shamela:
          localStorage.getItem('muslim_os_shamela_bookmarks') ||
          localStorage.getItem('muslim_os_shamela_bookmarks_v1') ||
          '[]',
        arbaeen: localStorage.getItem('muslim_os_arbaeen_memorized_v1') || '[]',
        fastingAlerts: localStorage.getItem('muslim_os_fasting_alerts_v1') || '{}',
        myDashboard: localStorage.getItem('muslim_os_my_dashboard_v1') || '',
        quranEncQuiz: localStorage.getItem('muslim_os_quran_enc_quiz_v1') || '{}',
        allEntriesJson: JSON.stringify(localEntries),
      };
      await saveUserProgressToCloud(user.uid, 'app_state', localProgress);

      if (storageMode === 'both') {
        if (linkedFileHandle) {
          const payload = await writeBackupToHandle(linkedFileHandle, currentSettings);
          setLastFileBackupAt(payload.exportedAt);
        } else {
          const payload = downloadBackupFile(currentSettings);
          setLastFileBackupAt(payload.exportedAt);
        }
      }

      showSuccess(
        isArabic
          ? storageMode === 'both'
            ? 'تم الحفظ في سحابة قوقل وفي ملف النسخة الاحتياطية على جهازك بنجاح!'
            : 'تم حفظ ومزامنة جميع الإعدادات والإنجازات والملاحظات بالسحابة بنجاح!'
          : storageMode === 'both'
          ? 'Saved to both Google Cloud and your local backup file!'
          : 'Successfully synced all settings, notes, and achievements to Google Cloud!'
      );
    } catch (err: any) {
      setErrorMsg(
        err?.message || (isArabic ? 'فشل مزامنة البيانات بالسحابة' : 'Cloud sync failed')
      );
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
        if (cloudProgress.allEntriesJson) {
          try {
            const entries = JSON.parse(cloudProgress.allEntriesJson) as Record<string, unknown>;
            for (const [k, v] of Object.entries(entries)) {
              if (isSafePersonalStorageKey(k) && typeof v === 'string') {
                localStorage.setItem(k, v);
              }
            }
          } catch {
            // Fallback to individual fields below
          }
        }
        if (cloudProgress.notes) localStorage.setItem(NOTES_STORAGE_KEY, cloudProgress.notes);
        if (cloudProgress.khatma) localStorage.setItem('muslim_os_khatma', cloudProgress.khatma);
        if (cloudProgress.tasbih) localStorage.setItem('muslim_os_tasbih', cloudProgress.tasbih);
        if (cloudProgress.tajweed) localStorage.setItem('muslim_os_tajweed_done', cloudProgress.tajweed);
        if (cloudProgress.mutun) localStorage.setItem('muslim_os_mutun_done_v1', cloudProgress.mutun);
        if (cloudProgress.nahw) localStorage.setItem('muslim_os_nahw_done', cloudProgress.nahw);
        if (cloudProgress.balaghah) localStorage.setItem('muslim_os_balaghah_done', cloudProgress.balaghah);
        if (cloudProgress.arud) localStorage.setItem('muslim_os_arud_done', cloudProgress.arud);
        if (cloudProgress.shamela) localStorage.setItem('muslim_os_shamela_bookmarks', cloudProgress.shamela);
        if (cloudProgress.arbaeen) localStorage.setItem('muslim_os_arbaeen_memorized_v1', cloudProgress.arbaeen);
        if (cloudProgress.fastingAlerts) {
          localStorage.setItem('muslim_os_fasting_alerts_v1', cloudProgress.fastingAlerts);
        }
        if (cloudProgress.myDashboard) {
          localStorage.setItem('muslim_os_my_dashboard_v1', cloudProgress.myDashboard);
        }
        if (cloudProgress.quranEncQuiz) {
          localStorage.setItem('muslim_os_quran_enc_quiz_v1', cloudProgress.quranEncQuiz);
        }
      }

      if (cloudSettings || cloudProgress) {
        onApplyCloudSettings(cloudSettings, cloudProgress);
      }

      showSuccess(
        isArabic
          ? 'تم استرجاع جميع إعداداتك وإنجازاتك وملاحظاتك من سحابة Google بنجاح!'
          : 'Successfully restored all settings, notes, and progress from Google Cloud!'
      );
    } catch (err: any) {
      setErrorMsg(
        err?.message || (isArabic ? 'فشل استرجاع البيانات من السحابة' : 'Cloud restore failed')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToLocalFile = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const payload = linkedFileHandle
        ? await writeBackupToHandle(linkedFileHandle, currentSettings)
        : downloadBackupFile(currentSettings);
      setLastFileBackupAt(payload.exportedAt);
      showSuccess(
        isArabic
          ? linkedFileHandle
            ? `تم حفظ ${payload.entryCount} بنداً (التغييرات والإنجازات والمعلومات) مباشرة داخل الملف "${linkedFileHandle.name}".`
            : `تم تحميل ملف النسخة الاحتياطية المستقل بنجاح (${payload.entryCount} بنداً من الإعدادات والإنجازات).`
          : linkedFileHandle
          ? `Saved ${payload.entryCount} items directly to "${linkedFileHandle.name}".`
          : `Standalone backup file downloaded (${payload.entryCount} saved items).`
      );
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        setErrorMsg(
          isArabic
            ? 'تعذّر الحفظ داخل الملف المرتبط. جرّب زر تحميل نسخة احتياطية (.json).'
            : 'Could not write to linked file. Try downloading a standalone .json backup instead.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCopy = () => {
    setErrorMsg(null);
    const payload = downloadBackupFile(currentSettings);
    setLastFileBackupAt(payload.exportedAt);
    showSuccess(
      isArabic
        ? `تم حفظ ملف مستقل جديد على جهازك (${payload.entryCount} بنداً).`
        : `Standalone backup file saved to your device (${payload.entryCount} items).`
    );
  };

  const handleLinkStandaloneFile = async () => {
    setErrorMsg(null);
    try {
      const handle = await pickStandaloneBackupFile();
      if (!handle) return;
      setLinkedFileHandle(handle);
      const payload = await writeBackupToHandle(handle, currentSettings);
      setLastFileBackupAt(payload.exportedAt);
      showSuccess(
        isArabic
          ? `تم ربط الملف "${handle.name}" وحفظ ${payload.entryCount} بنداً فيه. يمكنك الآن تحديثه بضغطة واحدة في أي وقت.`
          : `Linked "${handle.name}" and saved ${payload.entryCount} items.`
      );
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        setErrorMsg(
          isArabic
            ? 'تعذّر فتح نافذة اختيار الملف في هذا المتصفح. استخدم زر «حفظ ملف مستقل (.json)».'
            : 'File picker is unavailable here. Use the "Save Standalone File (.json)" button.'
        );
      }
    }
  };

  const handleImportFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await importBackupFromFile(file);
      if (!res.ok) {
        const msgMap = {
          empty: isArabic ? 'الملف فارغ.' : 'The selected file is empty.',
          too_large: isArabic ? 'حجم الملف أكبر من الحد المسموح (2 MB).' : 'File exceeds the 2 MB safety limit.',
          invalid_json: isArabic ? 'صيغة الملف غير صالحة (ليس ملف JSON صحيحاً).' : 'Invalid JSON file format.',
          invalid_format: isArabic
            ? 'هذا الملف ليس نسخة احتياطية صالحة من نظام المسلم.'
            : 'This file is not a valid MUSLIM OS backup file.',
          no_entries: isArabic ? 'لا توجد بيانات محفوظة داخل هذا الملف.' : 'No saved data found in this file.',
        };
        setErrorMsg(msgMap[res.errorCode]);
        return;
      }

      onApplyCloudSettings(res.backup.settings, {
        notes: res.entries[NOTES_STORAGE_KEY],
        khatma: res.entries.muslim_os_khatma,
        tasbih: res.entries.muslim_os_tasbih,
      });

      showSuccess(
        isArabic
          ? `تم استرجاع ${res.backup.entryCount} بنداً من التغييرات والإنجازات والمعلومات بنجاح!`
          : `Restored ${res.backup.entryCount} items from your backup file!`
      );
    } catch {
      setErrorMsg(
        isArabic ? 'حدث خطأ أثناء قراءة الملف.' : 'Failed to read the selected backup file.'
      );
    } finally {
      setLoading(false);
    }
  };

  const formattedLastBackup = lastFileBackupAt
    ? new Date(lastFileBackupAt).toLocaleString(isArabic ? 'ar-TN' : 'en-US')
    : null;

  const modalCardBg = darkMode
    ? 'bg-[#071f18] text-amber-50 border-emerald-700/70'
    : 'bg-white text-emerald-950 border-emerald-200';
  const subtleBg = darkMode
    ? 'bg-emerald-950/75 border-emerald-800/80 text-emerald-100'
    : 'bg-emerald-50/75 border-emerald-200 text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';

  const modeOptions: Array<{
    id: StoragePreference;
    labelAr: string;
    labelEn: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'google', labelAr: 'حساب قوقل', labelEn: 'Google Cloud', icon: Cloud },
    { id: 'local_file', labelAr: 'ملف مستقل على جهازي', labelEn: 'Device File', icon: HardDrive },
    { id: 'both', labelAr: 'كلاهما معاً', labelEn: 'Both', icon: ShieldCheck },
  ];

  const previewCount = createCurrentBackupPayload(currentSettings).entryCount;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sync-modal-title"
    >
      <div
        className={`rounded-3xl shadow-2xl max-w-lg w-full border overflow-hidden max-h-[92vh] flex flex-col ${modalCardBg}`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 p-5 text-white relative shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label={isArabic ? 'إغلاق النافذة' : 'Close dialog'}
            className="absolute top-4 end-4 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-amber-500/20 border border-amber-400/40 rounded-2xl flex items-center justify-center shrink-0">
              {activeSection === 'local_file' ? (
                <HardDriveDownload className="w-6 h-6 text-amber-300" />
              ) : (
                <Cloud className="w-6 h-6 text-amber-300" />
              )}
            </div>
            <div>
              <h3 id="sync-modal-title" className="text-lg font-extrabold text-amber-50">
                {isArabic
                  ? 'خيارات الحفظ والمزامنة'
                  : 'Sync & Local File Backup'}
              </h3>
              <p className="text-emerald-100/90 text-xs mt-0.5 leading-relaxed">
                {isArabic
                  ? 'اختر طريقة حفظ تغييراتك وإنجازاتك ومعلوماتك: عبر سحابة قوقل أو في ملف مستقل على جهازك.'
                  : 'Choose where to save your settings, progress, and notes: Google Cloud or a standalone file on your device.'}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 overflow-y-auto">
          {/* User Storage Preference Selector */}
          <div className={`p-3 rounded-2xl border space-y-2 ${subtleBg}`}>
            <p className="text-xs font-bold">
              {isArabic ? 'أنت تختار مكان حفظ بياناتك وإنجازاتك:' : 'Choose your preferred storage method:'}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {modeOptions.map((opt) => {
                const Icon = opt.icon;
                const active = storageMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`storage-mode-${opt.id}`}
                    onClick={() => handleSelectStorageMode(opt.id)}
                    className={`px-2 py-2 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition text-center ${
                      active
                        ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                        : darkMode
                        ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100 hover:border-amber-400/60'
                        : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="leading-tight">{isArabic ? opt.labelAr : opt.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section Switcher Tabs */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="sync-tab-google"
              onClick={() => setActiveSection('google')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                activeSection === 'google'
                  ? 'bg-emerald-800 text-amber-200 border-amber-400'
                  : darkMode
                  ? 'bg-emerald-950/50 border-emerald-800 text-emerald-200 hover:border-emerald-600'
                  : 'bg-emerald-50/70 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <Cloud className="w-4 h-4 shrink-0" />
              <span>{isArabic ? 'مزامنة قوقل' : 'Google Sync'}</span>
            </button>
            <button
              type="button"
              data-testid="sync-tab-local-file"
              onClick={() => setActiveSection('local_file')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                activeSection === 'local_file'
                  ? 'bg-emerald-800 text-amber-200 border-amber-400'
                  : darkMode
                  ? 'bg-emerald-950/50 border-emerald-800 text-emerald-200 hover:border-emerald-600'
                  : 'bg-emerald-50/70 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <FileJson className="w-4 h-4 shrink-0" />
              <span>{isArabic ? 'ملف مستقل على الجهاز' : 'Local Backup File'}</span>
            </button>
          </div>

          {syncStatus && (
            <div className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
              darkMode
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-100'
                : 'bg-emerald-50 border-emerald-300 text-emerald-950'
            }`}>
              <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${darkMode ? 'text-emerald-400' : 'text-emerald-700'}`} />
              <span>{syncStatus}</span>
            </div>
          )}

          {errorMsg && (
            <div className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
              darkMode
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-100'
                : 'bg-rose-50 border-rose-300 text-rose-900'
            }`}>
              <AlertCircle className={`w-4 h-4 shrink-0 mt-0.5 ${darkMode ? 'text-rose-400' : 'text-rose-700'}`} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* PANEL 1: Google Cloud Sync */}
          {activeSection === 'google' && (
            <>
              {!user ? (
                <div className="text-center py-3 space-y-3">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto border ${subtleBg}`}
                  >
                    <UserIcon className="w-7 h-7 opacity-80" />
                  </div>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    {isArabic
                      ? 'سجّل دخولك بحساب Google لمزامنة إعداداتك وملاحظاتك وتقدمك في الحفظ والختم عبر أجهزتك.'
                      : 'Sign in with Google to sync your settings, notes, and progress across your devices.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleSignIn}
                    disabled={loading}
                    className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-600 text-amber-50 font-bold rounded-xl shadow transition flex items-center justify-center gap-2 disabled:opacity-50 text-xs sm:text-sm"
                  >
                    {loading ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>{isArabic ? 'تسجيل الدخول باستخدام Google' : 'Sign in with Google'}</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className={`flex items-center gap-3 p-3 rounded-xl border ${subtleBg}`}>
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Avatar"
                        className="w-11 h-11 rounded-full object-cover border-2 border-emerald-500 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-emerald-700 text-amber-100 flex items-center justify-center font-bold shrink-0">
                        {user.displayName?.[0] || 'U'}
                      </div>
                    )}
                    <div className="overflow-hidden flex-1">
                      <h4 className="font-bold truncate text-sm">
                        {user.displayName || 'Google User'}
                      </h4>
                      <p className={`text-xs truncate ${mutedText}`}>{user.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleSyncToCloud}
                      disabled={loading}
                      className="py-2.5 px-3 bg-emerald-700 hover:bg-emerald-600 text-amber-50 font-bold rounded-xl shadow transition flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                    >
                      {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Cloud className="w-4 h-4" />}
                      <span>{isArabic ? 'حفظ بالسحابة' : 'Backup to Cloud'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSyncFromCloud}
                      disabled={loading}
                      className="py-2.5 px-3 bg-teal-700 hover:bg-teal-600 text-amber-50 font-bold rounded-xl shadow transition flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                    >
                      {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                      <span>{isArabic ? 'استرجاع من السحابة' : 'Restore Data'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={loading}
                    className={`w-full py-2 px-4 rounded-xl border font-semibold transition flex items-center justify-center gap-2 text-xs ${subtleBg}`}
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'تسجيل الخروج' : 'Sign Out'}</span>
                  </button>
                </div>
              )}
            </>
          )}

          {/* PANEL 2: Standalone Local File on User's Device */}
          {activeSection === 'local_file' && (
            <div className="space-y-3" data-testid="local-file-backup-panel">
              <div className={`p-3.5 rounded-2xl border space-y-2 ${subtleBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold flex items-center gap-1.5">
                    <FileJson className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>
                      {isArabic ? 'محتوى الملف المستقل (.json):' : 'Included in standalone file (.json):'}
                    </span>
                  </span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                    darkMode
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      : 'bg-amber-100 text-amber-900 border-amber-300'
                  }`}>
                    {isArabic ? `${previewCount} بنداً` : `${previewCount} items`}
                  </span>
                </div>
                <p className={`text-[11px] leading-relaxed ${mutedText}`}>
                  {isArabic
                    ? 'يحفظ جميع إعداداتك (المدينة، المذهب، اللغة، الوضع الليلي) وإنجازاتك ومعلوماتك (الختمة، الأربعين النووية، المتون، التجويد، الملاحظات، التسبيح، وأدوات طالب العلم) في ملف واحد مستقل على جهازك دون الحاجة لتسجيل الدخول.'
                    : 'Saves all your preferences (city, madhhab, language, theme) and achievements (Khatma, Arbaeen, Mutun, Tajweed, notes, Tasbih, study toolkit) into a single portable file on your device with no login required.'}
                </p>
                {liveSummary.totalKeys > 0 && (
                  <p className={`text-[11px] font-semibold ${mutedText}`}>
                    {isArabic ? 'يشمل حالياً: ' : 'Currently tracked: '}
                    {[
                      isArabic ? 'الإعدادات الشخصية' : 'Preferences',
                      liveSummary.hasKhatma ? (isArabic ? 'الختمة' : 'Khatma') : null,
                      liveSummary.hasNotes ? (isArabic ? 'الملاحظات' : 'Notes') : null,
                      liveSummary.hasArbaeen ? (isArabic ? 'الأربعين' : 'Arbaeen') : null,
                      liveSummary.hasMutun ? (isArabic ? 'المتون' : 'Mutun') : null,
                      liveSummary.hasTajweed ? (isArabic ? 'التجويد' : 'Tajweed') : null,
                    ]
                      .filter(Boolean)
                      .join(' • ')}
                  </p>
                )}
                {linkedFileHandle && (
                  <p className={`text-[11px] font-bold ${darkMode ? 'text-emerald-300' : 'text-emerald-800'}`}>
                    {isArabic
                      ? `الملف المرتبط حالياً: ${linkedFileHandle.name}`
                      : `Linked file: ${linkedFileHandle.name}`}
                  </p>
                )}
                {formattedLastBackup && (
                  <p className={`text-[11px] ${mutedText}`}>
                    {isArabic ? `آخر حفظ محلي: ${formattedLastBackup}` : `Last local save: ${formattedLastBackup}`}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  data-testid="save-local-backup-btn"
                  onClick={linkedFileHandle ? handleSaveToLocalFile : handleDownloadCopy}
                  disabled={loading}
                  className="py-2.5 px-3 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold rounded-xl shadow transition flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                >
                  <HardDriveDownload className="w-4 h-4 shrink-0" />
                  <span>
                    {linkedFileHandle
                      ? isArabic
                        ? 'تحديث الملف المرتبط'
                        : 'Update Linked File'
                      : isArabic
                      ? 'حفظ ملف مستقل (.json)'
                      : 'Save Standalone File (.json)'}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="import-local-backup-btn"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                  className="py-2.5 px-3 bg-emerald-700 hover:bg-emerald-600 text-amber-50 font-bold rounded-xl shadow transition flex items-center justify-center gap-2 text-xs disabled:opacity-50"
                >
                  <Upload className="w-4 h-4 shrink-0" />
                  <span>
                    {isArabic ? 'استرجاع من ملف (.json)' : 'Restore From File (.json)'}
                  </span>
                </button>
              </div>

              {canPickFile && (
                <button
                  type="button"
                  data-testid="link-standalone-file-btn"
                  onClick={handleLinkStandaloneFile}
                  disabled={loading}
                  className={`w-full py-2 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition ${
                    darkMode
                      ? 'bg-emerald-950/70 border-amber-500/40 text-amber-200 hover:bg-emerald-900'
                      : 'bg-amber-50 border-amber-300 text-emerald-950 hover:bg-amber-100'
                  }`}
                >
                  <FolderOpen className="w-4 h-4 shrink-0" />
                  <span>
                    {linkedFileHandle
                      ? isArabic
                        ? 'تغيير الملف المستقل المرتبط'
                        : 'Change Linked Device File'
                      : isArabic
                      ? 'اختيار ملف مستقل على جهازي للحفظ المباشر'
                      : 'Choose Standalone File for Direct Saving'}
                  </span>
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFileChange}
                className="hidden"
                data-testid="local-backup-file-input"
              />
            </div>
          )}

          {/* Footer Close */}
          <div className="pt-2 border-t border-emerald-500/15 text-center">
            <button
              type="button"
              onClick={onClose}
              className={`px-6 py-2 rounded-xl border font-semibold text-xs transition ${subtleBg}`}
            >
              {isArabic ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
