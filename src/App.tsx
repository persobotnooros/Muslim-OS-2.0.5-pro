// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useState, useEffect, useRef } from 'react';
import {
  Compass,
  BookOpen,
  Calendar,
  Clock,
  Heart,
  Sparkles,
  Settings,
  User,
  Bell,
  Sun,
  Moon,
  Volume2,
  CheckCircle2,
  ChevronRight,
  Search,
  RefreshCw,
  Award,
  GraduationCap,
  Library,
  BookMarked,
  Send,
  HelpCircle,
  Globe,
  Flame,
  ShieldCheck,
  Lock,
  FileText,
  Play,
  RotateCcw,
  StickyNote,
  MapPin,
  ExternalLink,
  Navigation,
  ArrowRightLeft,
  Loader2,
  Mic,
  PenTool,
  Scale,
  ScrollText,
  Copy,
  Check,
  AlertTriangle,
  MessageCircle,
  Feather,
  Music,
  Cloud,
  Landmark,
  Layers,
  History,
  BookText,
  Star,
  Info,
  HardDriveDownload,
  HeartHandshake,
  Users,
  Network,
  LayoutGrid,
} from 'lucide-react';
import {
  MADHHABS,
  SAMPLE_ADHKAR,
  ISLAMIC_OCCASIONS,
  DHIKR_OPTIONS,
  DAILY_PRAYER_SCHEDULE,
  RECOMMENDED_FASTING_DAYS,
  DAILY_HABIT_ITEMS,
} from './data/islamicData';
import {
  ALL_ISLAMIC_CITIES,
  findClosestIslamicCity,
  groupCitiesByCountry,
  requestGpsCoordinates,
} from './data/islamicCountries';
import ShamelaHadithTab from './components/ShamelaHadithTab';
import TajweedTab from './components/TajweedTab';
import MutunTab from './components/MutunTab';
import ContactDeveloperTab from './components/ContactDeveloperTab';
import ZakatMawarithTab from './components/ZakatMawarithTab';
import NahwTab from './components/NahwTab';
import SarfTab from './components/SarfTab';
import FiqhTab from './components/FiqhTab';
import AqidahTab from './components/AqidahTab';
import IslamicSectsTab from './components/IslamicSectsTab';
import ArbaeenTab from './components/ArbaeenTab';
import SeerahTab from './components/SeerahTab';
import ProphetsTab from './components/ProphetsTab';
import SmartIslamicSearchTab from './components/SmartIslamicSearchTab';
import FamilyGuideTab from './components/FamilyGuideTab';
import ScholarsEncyclopediaTab from './components/ScholarsEncyclopediaTab';
import IslamicSciencesTreeTab from './components/IslamicSciencesTreeTab';
import IslamicAtlasTab from './components/IslamicAtlasTab';
import QuranSciencesEncyclopediaTab from './components/QuranSciencesEncyclopediaTab';
import MyMuslimOsDashboard from './components/MyMuslimOsDashboard';
import {
  MY_DASHBOARD_STORAGE_KEY,
  MyMuslimOsState,
  loadMyMuslimOsState,
  saveMyMuslimOsState,
} from './utils/myMuslimOsLayout';
import AboutSystemTab from './components/AboutSystemTab';
import UserProtectionTab from './components/UserProtectionTab';
import BalaghahTab from './components/BalaghahTab';
import ArudTab from './components/ArudTab';
import StudyToolkitTab from './components/StudyToolkitTab';
import StudentLibraryTab from './components/StudentLibraryTab';
import DualHijriCalendar from './components/DualHijriCalendar';
import DateConverterModal from './components/DateConverterModal';
import InteractiveQiblaCompass from './components/InteractiveQiblaCompass';
import { GoogleSyncModal } from './components/GoogleSyncModal';
import AppStatsGauges from './components/AppStatsGauges';
import { computeDisplayTotals, RealAppCounts } from './utils/appStatsMath';
import {
  APP_STATS_UPDATED_EVENT,
  readCachedRealCounts,
  recordRealDownload,
  recordRealVisitOncePerSession,
} from './utils/appStatsService';
import { calculateQiblaInfo } from './utils/qiblaUtils';
import { calculatePrayerTimes } from './utils/prayerTimesUtils';
import {
  API_BASE_URL_STORAGE_KEY,
  getDetectLanguageEndpoint,
  getMuslimAiEndpoint,
  getSavedApiBaseUrl,
  isNativePlatform,
  normalizeApiBaseUrl,
} from './utils/apiConfig';
import {
  AppSectionId,
  NOTES_STORAGE_KEY,
  NoteRecord,
  createNoteRecord,
  getActiveReminderCount,
  loadSavedNotes,
} from './utils/smartNotes';
import { NotesTab } from './components/NotesTab';
import { SyncedSectionNotes } from './components/SyncedSectionNotes';
import { NearestMosqueTab } from './components/NearestMosqueTab';
import { TunisianShrinesTab } from './components/TunisianShrinesTab';
import QuranTab from './components/QuranTab';
import MushafQalunTab from './components/MushafQalunTab';
import MasahifDirectoryTab from './components/MasahifDirectoryTab';
import VoluntaryFastingCard from './components/VoluntaryFastingCard';
import { VoluntaryFastingItem } from './utils/fastingUtils';
import { SectionFeedbackPanel } from './components/SectionFeedbackPanel';
import { isSectionFeedbackEnabled } from './utils/sectionFeedbackService';
import FocusPomodoroGuard from './components/FocusPomodoroGuard';
import SelfUpdatePanel from './components/SelfUpdatePanel';
import {
  SelfUpdateState,
  loadSelfUpdateState,
  runSelfUpdateCheck,
} from './utils/selfUpdateService';
import {
  LANGUAGES,
  LANGUAGE_META_MAP,
  LanguageCode,
  TRANSLATIONS,
  getDirection,
  isRtlLang,
  isSupportedLanguageCode,
  normalizeLanguageCode,
} from './i18n/translations';
import { countryCodeToLanguage, languageFromAcceptLanguage } from './i18n/ipLanguage';

export default function App() {
  // Navigation & State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'prayer' | 'quran' | 'qalun' | 'masahif' | 'quran-encyclopedia' | 'sciences-tree' | 'scholars' | 'islamic-atlas' | 'family' | 'tajweed' | 'mutun' | 'nahw' | 'sarf' | 'fiqh' | 'aqidah' | 'sects' | 'arbaeen' | 'seerah' | 'prophets' | 'balaghah' | 'arud' | 'study' | 'library' | 'adhkar' | 'fasting' | 'finance' | 'knowledge' | 'mosques' | 'shrines' | 'notes' | 'ai' | 'contact' | 'about' | 'privacy' | 'settings'>(() => {
    if (typeof window !== 'undefined') {
      const paramTab = new URLSearchParams(window.location.search).get('tab');
      if (paramTab === 'smart-search') return 'ai';
      const allowed = ['dashboard', 'prayer', 'quran', 'qalun', 'masahif', 'quran-encyclopedia', 'sciences-tree', 'scholars', 'islamic-atlas', 'family', 'tajweed', 'mutun', 'nahw', 'sarf', 'fiqh', 'aqidah', 'sects', 'arbaeen', 'seerah', 'prophets', 'balaghah', 'arud', 'study', 'library', 'adhkar', 'fasting', 'finance', 'knowledge', 'mosques', 'shrines', 'notes', 'ai', 'contact', 'about', 'privacy', 'settings'];
      if (paramTab && allowed.includes(paramTab)) {
        return paramTab as 'dashboard';
      }
    }
    return 'dashboard';
  });
  const [myOsState, setMyOsState] = useState<MyMuslimOsState>(() => loadMyMuslimOsState());
  const [focusTopicId, setFocusTopicId] = useState<string | null>(null);
  const [focusScholarId, setFocusScholarId] = useState<string | null>(null);
  const [focusScienceId, setFocusScienceId] = useState<string | null>(null);
  const [focusPlaceId, setFocusPlaceId] = useState<string | null>(null);
  const [focusChapterId, setFocusChapterId] = useState<string | null>(null);
  const [focusSearchQuery, setFocusSearchQuery] = useState<string | null>(null);
  const [searchNonce, setSearchNonce] = useState<number>(0);
  const [headerSearchQuery, setHeaderSearchQuery] = useState<string>('');
  const [headerSearchFocused, setHeaderSearchFocused] = useState<boolean>(false);
  const [headerSearchComposing, setHeaderSearchComposing] = useState<boolean>(false);
  const [selfUpdateState, setSelfUpdateState] = useState<SelfUpdateState>(() => loadSelfUpdateState());
  const [autoUpdateToastReason, setAutoUpdateToastReason] = useState<
    'auto_mode' | 'threshold_700_days' | null
  >(null);

  // Startup check: honors user's auto/manual mode, while always running after > 700 days
  useEffect(() => {
    let active = true;
    void runSelfUpdateCheck({ force: false }).then((res) => {
      if (!active) return;
      if (res.didRunNetworkCheck) {
        setSelfUpdateState(res.state);
        if (res.wasUpdated && (res.reason === 'auto_mode' || res.reason === 'threshold_700_days')) {
          setAutoUpdateToastReason(res.reason);
        }
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleCrossNavigate = (tab: string, focusId?: string) => {
    const resolvedTab = tab === 'smart-search' ? 'ai' : tab;
    if (resolvedTab === 'family') setFocusTopicId(focusId || null);
    else if (resolvedTab === 'scholars') setFocusScholarId(focusId || null);
    else if (resolvedTab === 'sciences-tree') setFocusScienceId(focusId || null);
    else if (resolvedTab === 'islamic-atlas') setFocusPlaceId(focusId || null);
    else if (resolvedTab === 'quran-encyclopedia') setFocusChapterId(focusId || null);
    else if (resolvedTab === 'ai') {
      setFocusSearchQuery(focusId || null);
      setSearchNonce((n) => n + 1);
    }
    setActiveTab(resolvedTab as any);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  const [madhhab, setMadhhab] = useState<string>(() => {
    const saved = localStorage.getItem('muslim_os_madhhab') || 'general';
    return saved === 'jafari' ? 'general' : saved;
  });
  const [cityName, setCityName] = useState<string>(() => localStorage.getItem('muslim_os_city') || 'Tunis, Tunisia');
  const [lang, setLang] = useState<LanguageCode>(() => normalizeLanguageCode(localStorage.getItem('muslim_os_lang')));
  const hadSavedLangOnMountRef = useRef<boolean>(
    localStorage.getItem('muslim_os_lang_manual') === 'true' ||
      Boolean(localStorage.getItem('muslim_os_lang'))
  );
  const [detectingLang, setDetectingLang] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => localStorage.getItem('muslim_os_theme') === 'dark');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState<boolean>(false);
  const [showConverterModal, setShowConverterModal] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('converter') === '1';
    }
    return false;
  });
  const [gpsLoading, setGpsLoading] = useState<boolean>(false);
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(() => {
    try {
      const saved = localStorage.getItem('muslim_os_gps_coords');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [gpsStatusMsg, setGpsStatusMsg] = useState<string | null>(null);
  const [showGoogleSyncModal, setShowGoogleSyncModal] = useState<boolean>(false);
  const [syncModalSection, setSyncModalSection] = useState<'google' | 'local_file'>('google');
  const [copiedDevPhone, setCopiedDevPhone] = useState<boolean>(false);
  const [realAppCounts, setRealAppCounts] = useState<RealAppCounts>(() => readCachedRealCounts());

  useEffect(() => {
    let active = true;
    const handleStatsUpdated = (event: Event) => {
      const custom = event as CustomEvent<RealAppCounts>;
      if (custom.detail && active) {
        setRealAppCounts(custom.detail);
      }
    };
    const handleAppInstalled = () => {
      void recordRealDownload().then((next) => {
        if (active) setRealAppCounts(next);
      });
    };

    window.addEventListener(APP_STATS_UPDATED_EVENT, handleStatsUpdated);
    window.addEventListener('appinstalled', handleAppInstalled);

    void recordRealVisitOncePerSession().then((next) => {
      if (active) setRealAppCounts(next);
    });

    return () => {
      active = false;
      window.removeEventListener(APP_STATS_UPDATED_EVENT, handleStatsUpdated);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const appStatsTotals = React.useMemo(
    () => computeDisplayTotals(realAppCounts),
    [realAppCounts]
  );

  const handleCopyDevPhone = async () => {
    const num = '0021653991109';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(num);
      } else {
        const ta = document.createElement('textarea');
        ta.value = num;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedDevPhone(true);
      setTimeout(() => setCopiedDevPhone(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const isArabic = lang === 'ar';
  const isRtl = isRtlLang(lang);
  const langMeta = LANGUAGE_META_MAP[lang];
  const t = TRANSLATIONS[lang];
  const selectedCity = ALL_ISLAMIC_CITIES.find((c) => c.name === cityName) || ALL_ISLAMIC_CITIES[0];
  const countryGroups = React.useMemo(() => groupCitiesByCountry(ALL_ISLAMIC_CITIES), []);
  const selectedCountryGroup =
    countryGroups.find((g) => g.countryEn === selectedCity.countryEn) || countryGroups[0];
  const activeCoords = gpsCoords || { lat: selectedCity.lat, lng: selectedCity.lng };
  const selectedMadhhab = MADHHABS.find((m) => m.id === madhhab) || MADHHABS[0];
  const selectedCityLabel = isArabic ? selectedCity.nameAr : selectedCity.name;
  const selectedMadhhabLabel = isArabic ? selectedMadhhab.nameAr : selectedMadhhab.nameEn;
  const qiblaInfo = calculateQiblaInfo(activeCoords);

  // Periodic 30s tick for real-time prayer schedule & countdown synchronization
  const [nowMinuteTick, setNowMinuteTick] = useState<number>(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNowMinuteTick(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  const currentPrayerTimes = React.useMemo(() => {
    return calculatePrayerTimes({
      date: new Date(nowMinuteTick),
      lat: activeCoords.lat,
      lng: activeCoords.lng,
      timezone: selectedCity.timezone,
      isHanafiAsr: madhhab === 'hanafi',
      countryEn: selectedCity.countryEn,
      region: selectedCity.region,
    });
  }, [nowMinuteTick, activeCoords.lat, activeCoords.lng, selectedCity, madhhab]);

  const handleSelectManualCity = (nextCityName: string) => {
    setCityName(nextCityName);
    setGpsCoords(null);
    setGpsStatusMsg(null);
    try {
      localStorage.removeItem('muslim_os_gps_coords');
    } catch {
      // Ignore
    }
  };

  const handleDetectGpsLocation = async () => {
    setGpsLoading(true);
    setGpsStatusMsg(null);
    try {
      const { lat, lng } = await requestGpsCoordinates();
      const closest = findClosestIslamicCity(lat, lng);
      setCityName(closest.name);
      setGpsCoords({ lat, lng });
      try {
        localStorage.setItem('muslim_os_gps_coords', JSON.stringify({ lat, lng }));
      } catch {
        // Ignore
      }
      setGpsStatusMsg(
        isArabic
          ? `تم تحديد موقعك عبر GPS (${closest.nameAr})`
          : `GPS Active (${closest.name})`
      );
      setTimeout(() => setGpsStatusMsg(null), 4500);
    } catch {
      setGpsStatusMsg(
        isArabic
          ? 'تعذر الوصول إلى GPS. يرجى تفعيل إذن الموقع في الجهاز.'
          : 'Could not access GPS. Please allow location access.'
      );
      setTimeout(() => setGpsStatusMsg(null), 4500);
    } finally {
      setGpsLoading(false);
    }
  };

  const handleManualLanguageChange = (nextRaw: string) => {
    const next = normalizeLanguageCode(nextRaw);
    localStorage.setItem('muslim_os_lang_manual', 'true');
    setLang(next);
  };

  const detectLanguageByIp = async (force = false) => {
    if (!force && localStorage.getItem('muslim_os_lang_manual') === 'true') {
      return;
    }
    setDetectingLang(true);
    try {
      const endpoint = getDetectLanguageEndpoint();
      let detected: LanguageCode | null = null;

      if (!(isNativePlatform() && endpoint.startsWith('/'))) {
        try {
          const res = await fetch(endpoint, { signal: AbortSignal.timeout(3500) });
          if (res.ok) {
            const data = await res.json();
            if (isSupportedLanguageCode(data?.language)) {
              detected = data.language;
            }
          }
        } catch {
          // Fall through cleanly
        }
      } else {
        // Native APK without configured server URL: try direct IP country lookup
        try {
          const res = await fetch('https://ipapi.co/country/', { signal: AbortSignal.timeout(3000) });
          if (res.ok) {
            const countryCode = (await res.text()).trim();
            detected = countryCodeToLanguage(countryCode);
          }
        } catch {
          // Fall through cleanly
        }
      }

      if (!detected && typeof navigator !== 'undefined') {
        detected = languageFromAcceptLanguage(
          Array.isArray(navigator.languages) ? navigator.languages.join(',') : navigator.language
        );
      }

      if (detected) {
        setLang(detected);
      }
    } finally {
      setDetectingLang(false);
    }
  };

  // Tasbih state
  const [tasbihCount, setTasbihCount] = useState<number>(() => Number(localStorage.getItem('muslim_os_tasbih')) || 0);
  const [tasbihTarget, setTasbihTarget] = useState<number>(33);
  const [selectedDhikrId, setSelectedDhikrId] = useState<string>('subhanallah');
  const activeDhikr = DHIKR_OPTIONS.find((d) => d.id === selectedDhikrId) || DHIKR_OPTIONS[0];
  const activeDhikrLabel = isArabic ? activeDhikr.labelAr : activeDhikr.labelEn;

  // Khatma state
  const [khatmaPages, setKhatmaPages] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('muslim_os_khatma');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Habits state
  const [habits, setHabits] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('muslim_os_habits_' + new Date().toDateString());
      return saved ? JSON.parse(saved) : { prayers: false, quran: false, adhkar: false, charity: false };
    } catch {
      return { prayers: false, quran: false, adhkar: false, charity: false };
    }
  });

  // Muslim AI chat state
  const getAiGreeting = (arabic: boolean) =>
    arabic
      ? 'السلام عليكم! أنا مساعد مسلم الذكي في تطبيق نظام المسلم (MUSLIM OS). كيف يمكنني مساعدتك اليوم في فهم أحكام الفقه أو معاني القرآن أو العبادات اليومية؟'
      : 'Assalamu Alaikum! I am MUSLIM AI, your intelligent assistant in MUSLIM OS. How can I help you understand Islamic jurisprudence, Quranic meanings, or daily worship today?';

  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [aiMessages, setAiMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>(() => [
    { role: 'assistant', text: getAiGreeting(normalizeLanguageCode(localStorage.getItem('muslim_os_lang')) === 'ar') }
  ]);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  // Android APK / Remote AI Server URL State
  const [apiBaseUrlInput, setApiBaseUrlInput] = useState<string>(() => getSavedApiBaseUrl());
  const [apiBaseUrlStatus, setApiBaseUrlStatus] = useState<{ type: 'idle' | 'saved' | 'error'; text: string }>({
    type: 'idle',
    text: '',
  });

  // Smart Notes & Cross-Section Synced Reminders
  const [notes, setNotes] = useState<NoteRecord[]>(() => loadSavedNotes());
  const activeReminderCount = getActiveReminderCount(notes);

  const handleAddNote = (
    content: string,
    linkedSections: AppSectionId[],
    reminderDate?: string
  ): NoteRecord => {
    const created = createNoteRecord(content, { linkedSections, reminderDate });
    setNotes(prev => [created, ...prev]);
    return created;
  };

  const handleQuickAddNote = (
    content: string,
    contextSection?: Exclude<AppSectionId, 'dashboard'>
  ) => {
    const created = createNoteRecord(content, { contextSection });
    setNotes(prev => [created, ...prev]);
  };

  const handleToggleNoteComplete = (id: string) => {
    const nowIso = new Date().toISOString();
    setNotes(prev =>
      prev.map(n => (n.id === id ? { ...n, completed: !n.completed, updatedAt: nowIso } : n))
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const handleUpdateNote = (
    id: string,
    updates: { content: string; linkedSections: AppSectionId[]; reminderDate?: string }
  ) => {
    const nowIso = new Date().toISOString();
    setNotes(prev =>
      prev.map(n =>
        n.id === id
          ? {
              ...n,
              content: updates.content,
              linkedSections: updates.linkedSections,
              reminderDate: updates.reminderDate,
              category:
                updates.linkedSections.length > 0
                  ? (updates.linkedSections[0] as NoteRecord['category'])
                  : 'general',
              updatedAt: nowIso,
            }
          : n
      )
    );
  };

  const handleSyncFastingAlertToNotes = (item: VoluntaryFastingItem, active: boolean) => {
    if (active) {
      const exists = notes.some(
        n => !n.completed && n.reminderDate === item.targetDate && n.linkedSections.includes('fasting')
      );
      if (!exists) {
        const text = isArabic
          ? `${item.titleAr} (${item.dateLabelAr}) — سنة مؤكدة وموعد سحور`
          : `${item.titleEn} (${item.dateLabelEn}) — Sunnah fast and Suhoor`;
        handleAddNote(text, ['fasting', 'dashboard'], item.targetDate);
      }
    } else {
      setNotes(prev =>
        prev.filter(
          n => !(n.reminderDate === item.targetDate && n.linkedSections.includes('fasting'))
        )
      );
    }
  };

  const incrementTasbih = () => {
    setTasbihCount(prev => prev + 1);
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(15);
    }
  };

  const handleSaveApiBaseUrl = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const normalized = normalizeApiBaseUrl(apiBaseUrlInput);
      if (normalized) {
        localStorage.setItem(API_BASE_URL_STORAGE_KEY, normalized);
        setApiBaseUrlInput(normalized);
        setApiBaseUrlStatus({
          type: 'saved',
          text: t.settings.savedUrl,
        });
      } else {
        localStorage.removeItem(API_BASE_URL_STORAGE_KEY);
        setApiBaseUrlInput('');
        setApiBaseUrlStatus({
          type: 'saved',
          text: t.settings.clearedUrl,
        });
      }
    } catch (err: any) {
      setApiBaseUrlStatus({
        type: 'error',
        text: err?.message || 'Invalid URL.',
      });
    }
  };

  // Sync with LocalStorage and HTML lang/dir attributes
  useEffect(() => {
    localStorage.setItem('muslim_os_madhhab', madhhab);
    localStorage.setItem('muslim_os_city', cityName);
    localStorage.setItem('muslim_os_lang', lang);
    localStorage.setItem('muslim_os_theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('muslim_os_tasbih', tasbihCount.toString());
    localStorage.setItem('muslim_os_khatma', JSON.stringify(khatmaPages));
    localStorage.setItem('muslim_os_habits_' + new Date().toDateString(), JSON.stringify(habits));
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    saveMyMuslimOsState(myOsState);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = getDirection(lang);
      document.title = isArabic
        ? 'نظام المسلم — MUSLIM OS | نظام تشغيل الحياة الإسلامية'
        : 'MUSLIM OS — نظام المسلم | The Complete Islamic Life Operating System';
    }
    setAiMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'assistant') {
        const expected = getAiGreeting(isArabic);
        if (prev[0].text !== expected) {
          return [{ role: 'assistant', text: expected }];
        }
      }
      return prev;
    });
  }, [madhhab, cityName, lang, isArabic, darkMode, tasbihCount, khatmaPages, habits, notes, myOsState]);

  // Auto-detect language by IP on first visit when user has not saved/chosen one
  useEffect(() => {
    if (!hadSavedLangOnMountRef.current) {
      void detectLanguageByIp(false);
    }
  }, []);

  // Listen for Google Maps Platform quota exhaustion events (top-level so unmount never clears it)
  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Keep notes and customizable dashboard synchronized across browser tabs / windows
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === NOTES_STORAGE_KEY) {
        setNotes(loadSavedNotes());
      } else if (e.key === MY_DASHBOARD_STORAGE_KEY) {
        setMyOsState(loadMyMuslimOsState());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Handle AI Submission
  const handleSendAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim() || aiLoading) return;

    const userText = aiPrompt.trim();
    setAiPrompt('');
    setAiMessages(prev => [...prev, { role: 'user', text: userText }]);
    setAiLoading(true);

    const endpoint = getMuslimAiEndpoint();
    if (isNativePlatform() && endpoint.startsWith('/')) {
      setAiMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: t.ai.apkNotice,
        },
      ]);
      setAiLoading(false);
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText, madhhab, lang }),
      });
      const data = await res.json();
      if (data.answer) {
        setAiMessages(prev => [...prev, { role: 'assistant', text: data.answer }]);
      } else {
        setAiMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            text: isArabic
              ? 'أعتذر، تعذر الحصول على إجابة موثقة في الوقت الحالي.'
              : 'I apologize, I could not retrieve a verified answer at this moment.',
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setAiMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: isArabic
            ? 'تعذر الاتصال بخادم مساعد مسلم الذكي حالياً.'
            : 'Network connection error with Muslim AI server.',
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-emerald-950 text-amber-50' : 'bg-[#fdfbf7] text-emerald-950'} font-sans transition-colors duration-300`} dir={isRtl ? 'rtl' : 'ltr'}>
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            {isArabic ? (
              <>
                تم الوصول إلى الحد الأقصى لحصة خرائط جوجل. إذا كنت مالك التطبيق، راجع{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  موقع مطوري الخرائط
                </a>{' '}
                لتحديث حسابك.
              </>
            ) : (
              <>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </>
            )}
          </span>
        </div>
      )}

      {/* Top Header Bar */}
      <header className={`border-b ${darkMode ? 'border-emerald-800 bg-emerald-900/90' : 'border-emerald-200 bg-emerald-900 text-amber-50'} backdrop-blur lg:sticky lg:top-0 z-50 px-4 py-3 safe-top shadow-lg`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 text-start focus:outline-none group"
            aria-label={isArabic ? 'نظام المسلم - MUSLIM OS - الرئيسية' : 'MUSLIM OS - نظام المسلم - Dashboard'}
          >
            <img
              src="/icons/icon-192.png"
              alt={isArabic ? 'شعار نظام المسلم MUSLIM OS' : 'MUSLIM OS نظام المسلم logo'}
              className="w-11 h-11 rounded-xl object-cover shadow-md border border-amber-400/50 shrink-0 group-hover:scale-105 transition"
            />
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-wide flex items-center gap-2 flex-wrap">
                {isArabic ? (
                  <>
                    <span className="text-amber-50">نظام المسلم</span>
                    <span className="text-amber-400/60 font-light" aria-hidden="true">|</span>
                    <span className="text-amber-300 tracking-wider text-base sm:text-lg" dir="ltr">MUSLIM OS</span>
                  </>
                ) : (
                  <>
                    <span className="text-amber-50 tracking-wider" dir="ltr">MUSLIM OS</span>
                    <span className="text-amber-400/60 font-light" aria-hidden="true">|</span>
                    <span className="text-amber-300 font-arabic text-xl sm:text-2xl leading-none" dir="rtl">نظام المسلم</span>
                  </>
                )}
                <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold" dir="ltr">
                  v2.5.0 Pro
                </span>
              </h1>
              <p className="text-xs text-amber-200/85 leading-relaxed">
                {t.appSubtitle}{' '}
                <span className="whitespace-nowrap">
                  •{' '}
                  <span className="font-semibold text-amber-300" dir="ltr">
                    Dev by Elayba Nizar-Tunisia
                  </span>
                </span>
              </p>
            </div>
          </button>

          <div className="flex flex-col items-center md:items-end gap-1.5">
            {/* Compact Rectangular Odometer Counters (Downloads & Visits) */}
            <AppStatsGauges totals={appStatsTotals} isArabic={isArabic} />

            <div className="flex items-center justify-center md:justify-end gap-2 flex-wrap">
              {/* Madhhab Selector */}
            <div className="flex items-center gap-1.5 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-700 text-xs">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <select
                aria-label={t.selectMadhhab}
                value={madhhab}
                onChange={(e) => setMadhhab(e.target.value)}
                className="bg-transparent text-amber-100 font-medium focus:outline-none cursor-pointer"
              >
                {MADHHABS.map(m => (
                  <option key={m.id} value={m.id} className="bg-emerald-900 text-amber-100">
                    {isArabic ? m.nameAr : m.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* City / Islamic Country Selector + GPS */}
            <div className="flex items-center gap-1.5 bg-emerald-950/40 px-2.5 py-1.5 rounded-lg border border-emerald-700 text-xs">
              <Globe className="w-4 h-4 text-amber-400 shrink-0" />
              <select
                aria-label={t.selectCity}
                value={selectedCity.name}
                onChange={(e) => handleSelectManualCity(e.target.value)}
                className="bg-transparent text-amber-100 font-medium focus:outline-none cursor-pointer max-w-[138px] truncate"
              >
                {countryGroups.map((grp) => (
                  <optgroup
                    key={grp.countryEn}
                    label={isArabic ? grp.countryAr : grp.countryEn}
                    className="bg-emerald-950 text-amber-300 font-bold"
                  >
                    {grp.cities.map((c) => (
                      <option key={c.id} value={c.name} className="bg-emerald-900 text-amber-100 font-normal">
                        {isArabic ? c.nameAr : c.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <button
                type="button"
                onClick={handleDetectGpsLocation}
                disabled={gpsLoading}
                className="p-1 rounded bg-amber-500/20 hover:bg-amber-500/40 text-amber-300 border border-amber-500/40 transition shrink-0"
                title={isArabic ? 'تحديد البلد والموقع تلقائياً عبر GPS' : 'Auto-detect Country via GPS'}
                aria-label={isArabic ? 'تحديد الموقع عبر GPS' : 'Detect Location via GPS'}
              >
                {gpsLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Navigation className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Language Selector (12 Languages) */}
            <div className="flex items-center gap-1.5 bg-emerald-800 px-2.5 py-1.5 rounded-lg border border-emerald-600 text-xs">
              <select
                aria-label={t.selectLanguage}
                value={lang}
                onChange={(e) => handleManualLanguageChange(e.target.value)}
                className="bg-transparent text-amber-200 font-bold focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-emerald-900 text-amber-100">
                    {l.nativeName}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-amber-300 transition border border-emerald-600"
              aria-label={
                isArabic
                  ? darkMode
                    ? 'التبديل إلى الوضع النهاري'
                    : 'التبديل إلى الوضع الليلي'
                  : darkMode
                  ? 'Switch to Light Mode'
                  : 'Switch to Dark Mode'
              }
              title={
                isArabic
                  ? darkMode
                    ? 'الوضع النهاري'
                    : 'الوضع الليلي'
                  : 'Toggle Theme'
              }
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setSyncModalSection('google');
                setShowGoogleSyncModal(true);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-amber-300 font-semibold transition border border-emerald-600 flex items-center gap-1.5 text-xs shadow-sm whitespace-nowrap"
              title={isArabic ? 'مزامنة حساب Google' : 'Google Sync'}
            >
              <Cloud className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{isArabic ? 'مزامنة قوقل' : 'Google Sync'}</span>
            </button>

            <button
              type="button"
              data-testid="header-local-file-btn"
              onClick={() => {
                setSyncModalSection('local_file');
                setShowGoogleSyncModal(true);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 font-semibold transition border border-amber-400/50 flex items-center gap-1.5 text-xs shadow-sm whitespace-nowrap"
              title={isArabic ? 'حفظ في ملف مستقل على الجهاز' : 'Save to Standalone Device File'}
            >
              <HardDriveDownload className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="hidden sm:inline">{isArabic ? 'ملف مستقل' : 'Local File'}</span>
            </button>
            </div>
          </div>
        </div>
      </header>

      {/* Google-style Smart Islamic Search Bar ABOVE the Navigation Menu */}
      <div className={`border-b ${darkMode ? 'border-emerald-800/80 bg-emerald-950/95' : 'border-emerald-200/80 bg-[#f6f1e6]/95'} backdrop-blur px-4 py-2.5 shadow-sm`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCrossNavigate('ai', headerSearchQuery.trim() || undefined);
          }}
          className="max-w-3xl mx-auto flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none z-10" />
            <input
              type="text"
              data-testid="top-smart-search-input"
              value={headerSearchQuery}
              onChange={(e) => setHeaderSearchQuery(e.target.value)}
              onInput={(e) => setHeaderSearchQuery(e.currentTarget.value)}
              onFocus={() => setHeaderSearchFocused(true)}
              onBlur={() => setHeaderSearchFocused(false)}
              onCompositionStart={() => setHeaderSearchComposing(true)}
              onCompositionEnd={(e) => {
                setHeaderSearchComposing(false);
                setHeaderSearchQuery(e.currentTarget.value);
              }}
              aria-label={isArabic ? 'محرك البحث الإسلامي الذكي' : 'Smart Islamic Search Engine'}
              className={`w-full ps-11 sm:ps-12 pe-10 py-2.5 sm:py-3 rounded-full border-2 text-sm sm:text-base transition focus:outline-none focus:ring-2 focus:ring-amber-500/40 shadow-inner ${
                darkMode
                  ? 'bg-emerald-900/90 border-amber-500/50 text-amber-50 focus:border-amber-400'
                  : 'bg-white border-emerald-700/40 text-emerald-950 focus:border-amber-500'
              }`}
            />
            {!headerSearchFocused && !headerSearchComposing && headerSearchQuery.length === 0 && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 start-11 sm:start-12 end-10 truncate text-sm sm:text-base font-bold animate-pulse select-none ${
                  darkMode ? 'text-amber-300/90' : 'text-emerald-800/80'
                }`}
              >
                {isArabic ? 'محرك البحث الاسلامي الذكي' : 'Smart Islamic Search Engine'}
              </span>
            )}
            {headerSearchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setHeaderSearchQuery('')}
                aria-label={isArabic ? 'مسح البحث' : 'Clear search'}
                className="absolute top-1/2 -translate-y-1/2 end-3.5 text-xs font-bold text-amber-500 hover:text-amber-400 px-1.5 py-0.5 rounded-full"
              >
                ×
              </button>
            )}
          </div>
          <button
            type="submit"
            data-testid="top-smart-search-submit"
            className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs sm:text-sm shadow-md transition whitespace-nowrap flex items-center gap-1.5 shrink-0"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{isArabic ? 'بحث' : 'Search'}</span>
          </button>
        </form>
      </div>

      {/* Navigation Tabs */}
      <nav className={`sticky top-0 lg:top-[98px] z-40 border-b ${darkMode ? 'border-emerald-900 bg-emerald-950/95' : 'border-emerald-100 bg-white/95'} backdrop-blur shadow-sm overflow-x-auto lg:overflow-x-visible`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 flex gap-1.5 lg:flex-wrap lg:justify-center py-2 min-w-max lg:min-w-0">
          {[
            // 1. الرئيسية
            { id: 'dashboard', label: t.nav.dashboard, icon: Sparkles },
            // 2. الترتيب الدقيق المطلوب بعد الرئيسية
            { id: 'sciences-tree', label: t.nav.sciencesTree, icon: Network },
            { id: 'study', label: t.nav.study, icon: GraduationCap },
            { id: 'qalun', label: t.nav.qalun, icon: BookMarked },
            { id: 'masahif', label: t.nav.masahif, icon: BookOpen },
            { id: 'mutun', label: t.nav.mutun, icon: ScrollText },
            { id: 'tajweed', label: t.nav.tajweed, icon: Mic },
            { id: 'nahw', label: t.nav.nahw, icon: PenTool },
            { id: 'sarf', label: t.nav.sarf, icon: Layers },
            { id: 'balaghah', label: t.nav.balaghah, icon: Feather },
            { id: 'aqidah', label: t.nav.aqidah, icon: ShieldCheck },
            { id: 'quran-encyclopedia', label: t.nav.quranEncyclopedia, icon: BookOpen },
            { id: 'library', label: t.nav.library || (isArabic ? 'مكتبة الطالب' : 'Student Library'), icon: Library },
            // 3. باقي العلوم والأدوات مرتبة حسب أهميتها في حياة الطالب
            { id: 'knowledge', label: t.nav.knowledge, icon: BookMarked },
            { id: 'arbaeen', label: t.nav.arbaeen, icon: BookText },
            { id: 'fiqh', label: t.nav.fiqh, icon: Scale },
            { id: 'arud', label: t.nav.arud, icon: Music },
            { id: 'scholars', label: t.nav.scholars, icon: Users },
            { id: 'islamic-atlas', label: t.nav.islamicAtlas, icon: Globe },
            { id: 'seerah', label: t.nav.seerah, icon: Compass },
            { id: 'prophets', label: t.nav.prophets, icon: Star },
            { id: 'sects', label: t.nav.sects, icon: History },
            { id: 'quran', label: t.nav.quran, icon: BookOpen },
            { id: 'prayer', label: t.nav.prayer, icon: Clock },
            { id: 'adhkar', label: t.nav.adhkar, icon: Heart },
            { id: 'fasting', label: t.nav.fasting, icon: Flame },
            { id: 'family', label: t.nav.family, icon: HeartHandshake },
            { id: 'finance', label: t.nav.finance, icon: BookMarked },
            { id: 'notes', label: t.nav.notes, icon: StickyNote, badge: activeReminderCount },
            { id: 'shrines', label: t.nav.shrines, icon: Landmark },
            { id: 'mosques', label: t.nav.mosques, icon: MapPin },
            // 4. الإعدادات والمعلومات الرسمية في نهاية القائمة
            { id: 'settings', label: t.nav.settings, icon: Settings },
            { id: 'contact', label: t.nav.contact, icon: MessageCircle, blinkType: 'contact' },
            { id: 'about', label: t.nav.about, icon: Info, blinkType: 'about' },
            { id: 'privacy', label: t.nav.privacy, icon: Lock, blinkType: 'privacy' },
          ].map((tab: { id: string; label: string; icon: any; badge?: number; blinkType?: string }) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                data-testid={`nav-${tab.id}-btn`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs whitespace-nowrap font-medium transition ${
                  isActive
                    ? 'bg-amber-500 text-emerald-950 font-bold shadow-md'
                    : tab.blinkType === 'contact'
                    ? darkMode
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-400/50 hover:bg-amber-500/25 font-bold'
                      : 'bg-amber-50 text-amber-800 border border-amber-400/80 hover:bg-amber-100 font-bold'
                    : tab.blinkType === 'about'
                    ? darkMode
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/50 hover:bg-emerald-500/25 font-bold'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-400/80 hover:bg-emerald-100 font-bold'
                    : tab.blinkType === 'privacy'
                    ? darkMode
                      ? 'bg-rose-500/15 text-rose-300 border border-rose-400/50 hover:bg-rose-500/25 font-bold'
                      : 'bg-rose-50 text-rose-800 border border-rose-400/80 hover:bg-rose-100 font-bold'
                    : darkMode
                    ? 'text-amber-100/80 hover:bg-emerald-800/50 hover:text-amber-200'
                    : 'text-emerald-800 hover:bg-emerald-50 hover:text-emerald-950'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span
                  className={
                    tab.blinkType === 'contact'
                      ? 'nav-blink-contact font-bold'
                      : tab.blinkType === 'about'
                      ? 'nav-blink-about font-bold'
                      : tab.blinkType === 'privacy'
                      ? 'nav-blink-privacy font-bold'
                      : ''
                  }
                >
                  {tab.label}
                </span>
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span
                    className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                      isActive ? 'bg-emerald-950 text-amber-300' : 'bg-amber-500 text-emerald-950'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-6 safe-bottom">
        {/* ================= DASHBOARD TAB ================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Personalization Switch: Default vs My Muslim OS */}
            <div className={`p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${darkMode ? 'bg-emerald-900/50 border-emerald-800/80' : 'bg-white border-emerald-200'} shadow-sm`}>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <LayoutGrid className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="font-bold">
                  {myOsState.mode === 'custom'
                    ? isArabic
                      ? 'وضع صفحتي الشخصية (My Muslim OS) مفعّل — اسحب ورتّب بطاقاتك بحرية'
                      : 'My Muslim OS custom layout active'
                    : isArabic
                    ? 'الصفحة الرئيسية الافتراضية الكاملة'
                    : 'Default classic dashboard'}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {myOsState.mode === 'default' ? (
                  <button
                    type="button"
                    data-testid="toggle-my-muslim-os-btn"
                    onClick={() => setMyOsState((prev) => ({ ...prev, mode: 'custom' }))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs shadow transition"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'تخصيص صفحتي (My Muslim OS)' : 'Customize My Page'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    data-testid="restore-default-dashboard-btn"
                    onClick={() => setMyOsState((prev) => ({ ...prev, mode: 'default' }))}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:bg-emerald-800' : 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'}`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'العودة للصفحة الافتراضية' : 'Back to Default View'}</span>
                  </button>
                )}
              </div>
            </div>

            {myOsState.mode === 'custom' ? (
              <MyMuslimOsDashboard
                isArabic={isArabic}
                darkMode={darkMode}
                state={myOsState}
                onUpdateState={setMyOsState}
                completedJuzCount={Math.round((khatmaPages.length / 604) * 30)}
                tasbihCount={tasbihCount}
                onIncrementTasbih={incrementTasbih}
                nextPrayerLabelAr={currentPrayerTimes.nextPrayerNameAr}
                nextPrayerLabelEn={currentPrayerTimes.nextPrayerNameEn}
                nextPrayerTime={currentPrayerTimes.nextPrayerTime}
                qiblaDeg={qiblaInfo.bearingDegrees}
                selectedCityLabel={selectedCityLabel}
                notesCount={notes.length}
                activeReminderCount={activeReminderCount}
                onNavigateTab={handleCrossNavigate}
              />
            ) : (
              <>
            {/* Welcome Banner */}
            <div className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${darkMode ? 'from-emerald-900 to-emerald-950 border border-emerald-800' : 'from-emerald-900 to-emerald-800 text-amber-50'} shadow-xl relative overflow-hidden`}>
              <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
                <Compass className="w-72 h-72 text-amber-400" />
              </div>
              <div className="relative z-10 flex flex-col items-center justify-center text-center">
                <div className="max-w-3xl mx-auto flex flex-col items-center">
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    <img
                      src="/icons/icon-192.png"
                      alt={isArabic ? 'شعار نظام المسلم' : 'MUSLIM OS logo'}
                      className="w-12 h-12 rounded-2xl border border-amber-400/50 shadow-lg shrink-0"
                    />
                    <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                      {t.dashboard.badge}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 text-amber-100 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                    <span>{t.dashboard.welcome}</span>
                    <span className="text-sm sm:text-base font-bold text-amber-300 bg-amber-500/15 border border-amber-400/35 px-2.5 py-0.5 rounded-lg" dir={isArabic ? 'ltr' : 'rtl'}>
                      {isArabic ? 'MUSLIM OS' : 'نظام المسلم'}
                    </span>
                  </h2>
                  <p className="text-sm text-emerald-100/90 mt-2 leading-relaxed max-w-2xl mx-auto">
                    {t.dashboard.intro}
                  </p>
                  <div className="mt-5 flex gap-3 flex-wrap justify-center">
                    <button
                      type="button"
                      onClick={() => setActiveTab('prayer')}
                      className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition shadow"
                    >
                      {t.dashboard.prayerBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowConverterModal(true)}
                      className="px-4 py-2 rounded-xl bg-amber-500/20 text-amber-200 font-semibold text-sm hover:bg-amber-500/30 transition border border-amber-400/50 flex items-center gap-1.5"
                    >
                      <ArrowRightLeft className="w-4 h-4 text-amber-400" />
                      <span>{isArabic ? 'محول التاريخ الهجري والميلادي' : 'Hijri ↔ Gregorian Converter'}</span>
                    </button>
                  </div>
                  {gpsStatusMsg && (
                    <div className="mt-3 text-xs font-semibold text-amber-300 bg-emerald-950/70 border border-amber-500/30 px-3 py-1.5 rounded-xl inline-flex items-center justify-center gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-amber-400" />
                      <span>{gpsStatusMsg}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Developer Note on Cloudflare & GitHub Hosting & Sustainability */}
            <div className={`p-5 rounded-2xl ${darkMode ? 'bg-emerald-950/80 border border-emerald-700/60' : 'bg-emerald-50 border border-emerald-200'} shadow-md relative overflow-hidden`}>
              <div className="flex items-start gap-3.5">
                <div className={`p-2.5 bg-amber-500/25 ${darkMode ? 'text-amber-300' : 'text-amber-700'} rounded-xl shrink-0 mt-0.5 border border-amber-500/35`}>
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h4 className={`font-bold text-base ${darkMode ? 'text-amber-300' : 'text-amber-800'}`}>
                    {isArabic ? 'رسالة أمان واستدامة التطبيق (صدقة جارية)' : 'Application Sustainability & Security Note'}
                  </h4>
                  <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-emerald-100/90' : 'text-emerald-900/90'}`}>
                    {isArabic
                      ? 'رغم قدرة المطور على إنشاء موقع خاص ومستقل للتطبيق، إلا أنه فُضِّل استضافته على سحابة Cloudflare و GitHub لضمان أعلى معايير الحماية والأمان وبقاء التطبيق مجانياً بالكامل ومتاحاً لجميع المسلمين بلا إعلانات ولا رسوم. وبما أن الأعمار بيد الله، فإن قَدَرَ الله وتوفي المطور يوماً، فإن تكاليف استضافات المواقع الخاصة تتوقف ويتوقف معها التطبيق، أما الاستضافة على GitHub و Cloudflare فتضمن بقاء التطبيق مستمراً وحياً لخدمة الأمة كصدقة جارية بفضل الله. كما يمكن للمستخدم تحديث التطبيق (الروابط والمصادر الرسمية) في أي وقت من قسم الإعدادات، فضلاً عن التحديث الذاتي كل 700 يوم.'
                      : 'Though capable of setting up a private standalone website, hosting on Cloudflare and GitHub was chosen for superior security, robust protection, and keeping the app 100% free forever. As life is in Allah’s hands, if the developer passes away, private server maintenance fees would cease and the app would shut down. Hosting via GitHub and Cloudflare ensures the app remains permanently active and freely available as an ongoing charity (Sadaqah Jariyah). Users can also manually update the app’s official links and sources at any time from the Settings section, alongside automatic updates every 700 days.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className={`mt-1 inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border transition ${
                      darkMode
                        ? 'bg-emerald-900/70 border-amber-400/40 text-amber-300 hover:bg-emerald-800'
                        : 'bg-white border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'الانتقال إلى قسم الإعدادات للتحديث' : 'Open Settings to Update'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Prayer Card */}
              <div className={`p-5 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
                <div className="flex items-center justify-between mb-4 gap-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                    <h3 className="font-bold">{t.dashboard.nextPrayer}</h3>
                  </div>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded font-medium">
                    {selectedCityLabel}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-y border-emerald-500/10 gap-3">
                  <div>
                    <p className="text-2xl font-bold text-amber-500">
                      {isArabic ? currentPrayerTimes.nextPrayerNameAr : currentPrayerTimes.nextPrayerNameEn}
                    </p>
                    <p className={`text-xs ${darkMode ? 'text-emerald-200/75' : 'text-emerald-800/75'}`}>
                      {isArabic
                        ? `وفق: ${selectedMadhhabLabel}`
                        : `Rule: ${selectedMadhhabLabel}`}
                    </p>
                  </div>
                  <div className="text-end shrink-0">
                    <p className="text-xl font-mono font-bold inline-flex items-baseline gap-1.5 justify-end">
                      <span dir="ltr">{currentPrayerTimes.nextPrayerTime.split(' ')[0]}</span>
                      <span className="text-sm font-sans font-semibold text-amber-500">
                        {isArabic
                          ? currentPrayerTimes.nextPrayerTime.endsWith('AM')
                            ? 'ص'
                            : 'م'
                          : currentPrayerTimes.nextPrayerTime.split(' ')[1]}
                      </span>
                    </p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400">
                      {isArabic ? currentPrayerTimes.timeRemainingAr : currentPrayerTimes.timeRemainingEn}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('prayer')}
                  className={`w-full mt-4 py-2 rounded-xl text-xs font-semibold transition ${
                    darkMode
                      ? 'bg-emerald-800/60 text-amber-300 hover:bg-emerald-800'
                      : 'bg-emerald-900 text-amber-200 hover:bg-emerald-800'
                  }`}
                >
                  {t.dashboard.viewAllPrayers}
                </button>
              </div>

              {/* Khatma Progress */}
              <div className={`p-5 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amber-500" />
                    <h3 className="font-bold">{t.dashboard.khatmaProgress}</h3>
                  </div>
                  <span className="text-xs font-bold text-amber-500">{Math.round((khatmaPages.length / 604) * 100)}%</span>
                </div>
                <div className="w-full bg-emerald-950 rounded-full h-3 mb-3 overflow-hidden border border-emerald-800">
                  <div className="bg-amber-500 h-full transition-all" style={{ width: `${(khatmaPages.length / 604) * 100}%` }}></div>
                </div>
                <p className={`text-xs mb-4 ${darkMode ? 'text-emerald-200/75' : 'text-emerald-800/75'}`}>
                  {khatmaPages.length} {t.dashboard.pagesOutOf}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('quran')}
                  className="w-full py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs hover:bg-amber-400 transition"
                >
                  {t.dashboard.openQuran}
                </button>
              </div>

              {/* Tasbih & Daily Adhkar */}
              <div className={`p-5 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-amber-500" />
                      <h3 className="font-bold">{t.dashboard.quickTasbih}</h3>
                    </div>
                    <span className="text-2xl font-mono font-bold text-amber-500">{tasbihCount}</span>
                  </div>
                  <p className={`text-xs mb-3 ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
                    {activeDhikrLabel}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={incrementTasbih}
                    className="flex-1 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition"
                  >
                    + {t.dashboard.count}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTasbihCount(0)}
                    className="p-2 rounded-xl bg-emerald-800 text-amber-200 hover:bg-emerald-700 transition"
                    aria-label={isArabic ? 'تصفير عداد التسبيح' : 'Reset Tasbih Counter'}
                    title={isArabic ? 'تصفير العداد' : 'Reset'}
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Voluntary Fasting Days with Countdown & Alert Activation */}
            <VoluntaryFastingCard
              isArabic={isArabic}
              darkMode={darkMode}
              onOpenFastingTab={() => setActiveTab('fasting')}
              onSyncNoteReminder={handleSyncFastingAlertToNotes}
            />

            {/* Dual Hijri & Gregorian Calendar Corner with Colored Fasting & Occasions */}
            <DualHijriCalendar
              isArabic={isArabic}
              darkMode={darkMode}
              onOpenConverter={() => setShowConverterModal(true)}
              onSyncReminder={(title, dateIso) => {
                handleAddNote(title, ['fasting', 'dashboard'], dateIso);
              }}
            />

            {/* Synced Active Reminders from Notes */}
            <SyncedSectionNotes
              sectionId="dashboard"
              notes={notes}
              isArabic={isArabic}
              darkMode={darkMode}
              onToggleComplete={handleToggleNoteComplete}
              onDeleteNote={handleDeleteNote}
              onQuickAdd={handleQuickAddNote}
              onOpenNotesTab={() => setActiveTab('notes')}
              onNavigateSection={(sec) => setActiveTab(sec)}
              allowQuickAdd={false}
            />

            {/* Upcoming Islamic Occasions */}
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-500" />
                <span>{t.dashboard.upcomingOccasions}</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ISLAMIC_OCCASIONS.slice(0, 3).map((occ, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border ${
                      darkMode
                        ? 'bg-emerald-950/60 border-emerald-800/80'
                        : 'bg-emerald-950 border-emerald-900'
                    }`}
                  >
                    <span className="text-xs font-semibold text-amber-400">
                      {isArabic ? occ.dateAr : occ.date}
                    </span>
                    <h4 className="font-bold text-amber-100 mt-1">
                      {isArabic ? occ.nameAr : occ.name}
                    </h4>
                    <p className="text-xs text-emerald-100/85 mt-1 leading-relaxed">
                      {isArabic ? occ.descriptionAr : occ.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
              </>
            )}
          </div>
        )}

        {/* ================= PRAYER & QIBLA TAB ================= */}
        {activeTab === 'prayer' && (
          <div className="space-y-6">
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
              <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                <div>
                  <h2 className="text-2xl font-bold">{t.prayer.title}</h2>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-emerald-200/75' : 'text-emerald-800/80'}`}>
                    {isArabic
                      ? `الموقع: ${selectedCityLabel} • التوقيت المحلي للمدينة: ${currentPrayerTimes.cityLocalTime} (UTC${currentPrayerTimes.utcOffsetHours >= 0 ? '+' : ''}${currentPrayerTimes.utcOffsetHours}) • المذهب لصلاة العصر: ${selectedMadhhabLabel}`
                      : `Location: ${selectedCityLabel} • City Local Time: ${currentPrayerTimes.cityLocalTime} (UTC${currentPrayerTimes.utcOffsetHours >= 0 ? '+' : ''}${currentPrayerTimes.utcOffsetHours}) • Madhhab Asr Rule: ${selectedMadhhabLabel}`}
                  </p>
                  <p className={`text-[11px] mt-0.5 ${darkMode ? 'text-amber-400/80' : 'text-emerald-700/80'}`}>
                    {isArabic
                      ? `طريقة الحساب المعتمدة: ${currentPrayerTimes.method.nameAr}`
                      : `Calculation Standard: ${currentPrayerTimes.method.nameEn}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {isArabic ? 'المواقيت متزامنة مع المدينة' : 'Times Synchronized'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-2">
                {currentPrayerTimes.schedule.map((p) => {
                  const isNext = p.key === currentPrayerTimes.nextPrayerKey;
                  return (
                    <div
                      key={p.key}
                      className={`p-4 rounded-xl border text-center transition ${
                        isNext
                          ? 'bg-amber-500/20 border-amber-400 ring-2 ring-amber-400/50'
                          : darkMode
                          ? 'bg-emerald-950/60 border-emerald-800'
                          : 'bg-emerald-950 border-emerald-900'
                      }`}
                    >
                      {!isArabic && (
                        <p className="text-xs font-semibold text-amber-400">
                          {p.nameAr}
                        </p>
                      )}
                      <h4 className={`font-bold text-lg ${isArabic ? 'text-amber-400' : 'text-amber-100 mt-1'}`}>
                        {isArabic ? p.nameAr : p.nameEn}
                      </h4>
                      <p className="text-sm font-mono mt-2 text-emerald-200 inline-flex items-baseline justify-center gap-1.5">
                        <span dir="ltr">{p.timeEn.split(' ')[0]}</span>
                        <span className="text-xs font-sans text-amber-300">
                          {isArabic ? (p.timeEn.endsWith('AM') ? 'ص' : 'م') : p.timeEn.split(' ')[1]}
                        </span>
                      </p>
                      {isNext && (
                        <span className="mt-2 inline-block text-[11px] font-bold text-amber-300 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-amber-400/40">
                          {isArabic ? currentPrayerTimes.timeRemainingAr : currentPrayerTimes.timeRemainingEn}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Hardware Phone Compass Qibla Locator */}
            <InteractiveQiblaCompass
              qiblaInfo={qiblaInfo}
              cityName={selectedCityLabel}
              isArabic={isArabic}
              darkMode={darkMode}
            />

            <SyncedSectionNotes
              sectionId="prayer"
              notes={notes}
              isArabic={isArabic}
              darkMode={darkMode}
              onToggleComplete={handleToggleNoteComplete}
              onDeleteNote={handleDeleteNote}
              onQuickAdd={handleQuickAddNote}
              onOpenNotesTab={() => setActiveTab('notes')}
            />
          </div>
        )}

        {/* ================= TUNISIAN SHRINES & SITES TAB ================= */}
        {activeTab === 'shrines' && (
          <TunisianShrinesTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= QURAN & KHATMA TAB ================= */}
        {activeTab === 'quran' && (
          <div className="space-y-6">
            <QuranTab
              isArabic={isArabic}
              darkMode={darkMode}
              khatmaPages={khatmaPages}
              onSetKhatmaPages={setKhatmaPages}
              labels={{
                title: t.quran.title,
                completedPages: t.quran.completedPages,
                markCompleted: t.quran.markCompleted,
                close: t.quran.close,
              }}
            />

            <SyncedSectionNotes
              sectionId="quran"
              notes={notes}
              isArabic={isArabic}
              darkMode={darkMode}
              onToggleComplete={handleToggleNoteComplete}
              onDeleteNote={handleDeleteNote}
              onQuickAdd={handleQuickAddNote}
              onOpenNotesTab={() => setActiveTab('notes')}
            />
          </div>
        )}

        {/* ================= TUNISIAN QALUN MUSHAF TAB ================= */}
        {activeTab === 'qalun' && (
          <MushafQalunTab isArabic={isArabic} darkMode={darkMode} />
        )}

        {/* ================= PRINTED MASAHIF & QIRAAT GUIDE TAB ================= */}
        {activeTab === 'masahif' && (
          <MasahifDirectoryTab isArabic={isArabic} darkMode={darkMode} />
        )}

        {/* ================= ADHKAR & TASBIH TAB ================= */}
        {activeTab === 'adhkar' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tasbih Counter */}
              <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md text-center flex flex-col justify-between`}>
                <div>
                  <h2 className="text-xl font-bold mb-2">{t.adhkar.title}</h2>
                  <p className={`text-xs mb-6 ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
                    {activeDhikrLabel}
                  </p>

                  <div className="my-6">
                    <span className="text-7xl font-mono font-extrabold text-amber-500">{tasbihCount}</span>
                    <p className="text-xs text-emerald-600 dark:text-emerald-300 mt-2">
                      {isArabic
                        ? `الهدف: ${tasbihTarget} تسبيحة`
                        : `Target: ${tasbihTarget} repetitions`}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={incrementTasbih}
                      className="flex-1 py-4 rounded-2xl bg-amber-500 text-emerald-950 font-bold text-lg hover:bg-amber-400 transition shadow-lg active:scale-95"
                    >
                      {t.adhkar.tapToCount}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTasbihCount(0)}
                      aria-label={isArabic ? 'تصفير عداد التسبيح' : 'Reset Tasbih Counter'}
                      title={isArabic ? 'تصفير العداد' : 'Reset'}
                      className="px-4 rounded-2xl bg-emerald-900 text-amber-200 hover:bg-emerald-800 transition border border-emerald-700"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {DHIKR_OPTIONS.map((d) => (
                      <button
                        type="button"
                        key={d.id}
                        onClick={() => {
                          setSelectedDhikrId(d.id);
                          setTasbihCount(0);
                        }}
                        className={`flex-1 py-2 px-1 rounded-xl text-xs font-semibold border transition ${
                          selectedDhikrId === d.id
                            ? 'bg-emerald-900 text-amber-300 border-amber-500'
                            : darkMode
                            ? 'bg-emerald-950/60 text-emerald-100 border-emerald-800 hover:border-amber-500/40'
                            : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:border-amber-500'
                        }`}
                      >
                        {isArabic ? d.shortAr : d.shortEn}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Adhkar Daily List */}
              <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md space-y-4`}>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Heart className="w-5 h-5 text-amber-500" />
                  <span>{t.adhkar.dailyAdhkar}</span>
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto pe-1">
                  {SAMPLE_ADHKAR.map((adh) => (
                    <div
                      key={adh.id}
                      className={`p-4 rounded-xl border ${
                        darkMode
                          ? 'bg-emerald-950/55 border-emerald-800'
                          : 'bg-emerald-950 border-emerald-900'
                      }`}
                    >
                      <div className="flex justify-between items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-bold text-amber-400">
                          {isArabic ? adh.titleAr : adh.titleEn}
                        </span>
                        <span className="text-xs text-emerald-200/80">
                          {isArabic ? `${adh.sourceAr} • التكرار: ${adh.count}` : adh.source}
                        </span>
                      </div>
                      <p className="text-base font-arabic text-amber-100 my-2 leading-loose">{adh.arabic}</p>
                      <p className="text-xs text-emerald-100/85 leading-relaxed">
                        {isArabic ? adh.benefitAr : adh.translation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <SyncedSectionNotes
              sectionId="adhkar"
              notes={notes}
              isArabic={isArabic}
              darkMode={darkMode}
              onToggleComplete={handleToggleNoteComplete}
              onDeleteNote={handleDeleteNote}
              onQuickAdd={handleQuickAddNote}
              onOpenNotesTab={() => setActiveTab('notes')}
            />
          </div>
        )}

        {/* ================= FASTING & HABITS TAB ================= */}
        {activeTab === 'fasting' && (
          <div className="space-y-6">
            <SyncedSectionNotes
              sectionId="fasting"
              notes={notes}
              isArabic={isArabic}
              darkMode={darkMode}
              onToggleComplete={handleToggleNoteComplete}
              onDeleteNote={handleDeleteNote}
              onQuickAdd={handleQuickAddNote}
              onOpenNotesTab={() => setActiveTab('notes')}
            />

            {/* Voluntary Fasting Schedule with Countdowns and Reminder Controls */}
            <VoluntaryFastingCard
              isArabic={isArabic}
              darkMode={darkMode}
              onSyncNoteReminder={handleSyncFastingAlertToNotes}
            />

            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
              <h2 className="text-2xl font-bold mb-4">{t.fasting.title}</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {/* Fasting Card */}
                <div className={`p-5 rounded-xl border space-y-3 ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-950 border-emerald-900'}`}>
                  <h3 className="font-bold text-amber-400 flex items-center gap-2">
                    <Flame className="w-4 h-4" />
                    <span>{t.fasting.recommendedTitle}</span>
                  </h3>
                  <ul className="text-xs space-y-2.5 text-emerald-100/95">
                    {RECOMMENDED_FASTING_DAYS.map((day) => (
                      <li key={day.labelEn} className="flex justify-between items-center gap-2">
                        <span>{isArabic ? day.labelAr : day.labelEn}</span>
                        <span className="text-amber-300 font-bold shrink-0">
                          {isArabic ? day.tagAr : day.tagEn}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Habit Tracker Checklist */}
                <div className={`p-5 rounded-xl border space-y-3 ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-950 border-emerald-900'}`}>
                  <h3 className="font-bold text-amber-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.fasting.habitsTitle}</span>
                  </h3>
                  <div className="space-y-2">
                    {DAILY_HABIT_ITEMS.map(h => (
                      <label key={h.key} className="flex items-center gap-3 p-2.5 rounded-lg bg-emerald-900/40 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!habits[h.key]}
                          onChange={(e) => setHabits({ ...habits, [h.key]: e.target.checked })}
                          className="w-4 h-4 accent-amber-500 rounded"
                        />
                        <span className={`text-xs ${habits[h.key] ? 'line-through text-emerald-200/50' : 'text-amber-100 font-medium'}`}>
                          {isArabic ? h.labelAr : h.labelEn}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= ZAKAT & INHERITANCE ENCYCLOPEDIA TAB ================= */}
        {activeTab === 'finance' && (
          <ZakatMawarithTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= TAJWEED (AYMAN SUWAYD) TAB ================= */}
        {activeTab === 'tajweed' && (
          <TajweedTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= MUTUN (TUHFAH & JAZARIYYAH) TAB ================= */}
        {activeTab === 'mutun' && (
          <MutunTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
            onOpenAppTab={(tab) => setActiveTab(tab)}
          />
        )}

        {/* ================= ARABIC GRAMMAR (AL-AJURRUMIYYAH) TAB ================= */}
        {activeTab === 'nahw' && (
          <NahwTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= SARF (ARABIC MORPHOLOGY) TAB ================= */}
        {activeTab === 'sarf' && (
          <SarfTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= COMPARATIVE MADHHAB FIQH TAB ================= */}
        {activeTab === 'fiqh' && (
          <FiqhTab
            isArabic={isArabic}
            darkMode={darkMode}
            madhhab={madhhab}
            onChangeMadhhab={setMadhhab}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= AQIDAH & ISLAMIC CREED TAB ================= */}
        {activeTab === 'aqidah' && (
          <AqidahTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= ISLAMIC SECTS, SCHOOLS & SUFISM TAB ================= */}
        {activeTab === 'sects' && (
          <IslamicSectsTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= 40 HADITH NAWAWI TAB ================= */}
        {activeTab === 'arbaeen' && (
          <ArbaeenTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= PROPHETIC SEERAH TAB ================= */}
        {activeTab === 'seerah' && (
          <SeerahTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= STORIES OF THE PROPHETS TAB ================= */}
        {activeTab === 'prophets' && (
          <ProphetsTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= BALAGHAH (ARABIC RHETORIC) TAB ================= */}
        {activeTab === 'balaghah' && (
          <BalaghahTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= ARUD (ARABIC PROSODY) TAB ================= */}
        {activeTab === 'arud' && (
          <ArudTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= STUDENT TOOLKIT TAB ================= */}
        {activeTab === 'study' && (
          <StudyToolkitTab isArabic={isArabic} darkMode={darkMode} />
        )}

        {/* ================= STUDENT LIBRARY TAB ================= */}
        {activeTab === 'library' && (
          <StudentLibraryTab isArabic={isArabic} darkMode={darkMode} />
        )}

        {/* ================= KNOWLEDGE & HADITH TAB ================= */}
        {activeTab === 'knowledge' && (
          <ShamelaHadithTab
            isArabic={isArabic}
            darkMode={darkMode}
            notes={notes}
            onToggleNoteComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onQuickAddNote={handleQuickAddNote}
            onOpenNotesTab={() => setActiveTab('notes')}
          />
        )}

        {/* ================= NEAREST MOSQUE TAB ================= */}
        {activeTab === 'mosques' && (
          <NearestMosqueTab
            cityName={selectedCityLabel}
            cityCoords={activeCoords}
            mapsLang={langMeta.mapsLang}
            darkMode={darkMode}
            t={t.mosques}
          />
        )}

        {/* ================= SMART NOTES & REMINDERS TAB ================= */}
        {activeTab === 'notes' && (
          <NotesTab
            notes={notes}
            isArabic={isArabic}
            darkMode={darkMode}
            ui={t.notesUi}
            onAddNote={handleAddNote}
            onToggleComplete={handleToggleNoteComplete}
            onDeleteNote={handleDeleteNote}
            onUpdateNote={handleUpdateNote}
            onNavigateSection={(sec) => setActiveTab(sec)}
          />
        )}

        {/* ================= SMART ISLAMIC SEARCH & AI RESEARCH TAB (Replaces Google Topic Search) ================= */}
        {activeTab === 'ai' && (
          <SmartIslamicSearchTab
            isArabic={isArabic}
            darkMode={darkMode}
            lang={lang}
            madhhab={madhhab}
            initialQuery={focusSearchQuery}
            searchNonce={searchNonce}
            onNavigateTab={handleCrossNavigate}
          />
        )}

        {/* ================= QURAN SCIENCES GRAND ENCYCLOPEDIA TAB ================= */}
        {activeTab === 'quran-encyclopedia' && (
          <QuranSciencesEncyclopediaTab
            isArabic={isArabic}
            darkMode={darkMode}
            focusChapterId={focusChapterId}
            onNavigateTab={handleCrossNavigate}
          />
        )}

        {/* ================= INTERACTIVE ISLAMIC SCIENCES TREE TAB ================= */}
        {activeTab === 'sciences-tree' && (
          <IslamicSciencesTreeTab
            isArabic={isArabic}
            darkMode={darkMode}
            focusScienceId={focusScienceId}
            onNavigateTab={handleCrossNavigate}
          />
        )}

        {/* ================= ISLAMIC SCHOLARS ENCYCLOPEDIA TAB ================= */}
        {activeTab === 'scholars' && (
          <ScholarsEncyclopediaTab
            isArabic={isArabic}
            darkMode={darkMode}
            focusScholarId={focusScholarId}
            onNavigateTab={handleCrossNavigate}
          />
        )}

        {/* ================= INTERACTIVE ISLAMIC ATLAS TAB ================= */}
        {activeTab === 'islamic-atlas' && (
          <IslamicAtlasTab
            isArabic={isArabic}
            darkMode={darkMode}
            focusPlaceId={focusPlaceId}
            onNavigateTab={handleCrossNavigate}
          />
        )}

        {/* ================= MUSLIM FAMILY GUIDE TAB ================= */}
        {activeTab === 'family' && (
          <FamilyGuideTab
            isArabic={isArabic}
            darkMode={darkMode}
            activeMadhhab={madhhab}
            focusTopicId={focusTopicId}
            onNavigateTab={handleCrossNavigate}
          />
        )}

        {/* ================= CONTACT DEVELOPER TAB ================= */}
        {activeTab === 'contact' && (
          <ContactDeveloperTab isArabic={isArabic} darkMode={darkMode} />
        )}

        {/* ================= ABOUT SYSTEM TAB ================= */}
        {activeTab === 'about' && (
          <AboutSystemTab
            isArabic={isArabic}
            darkMode={darkMode}
            aboutBody={t.settings.aboutBody}
            fiqhDisclaimer={t.settings.fiqhDisclaimer}
          />
        )}

        {/* ================= USER PROTECTION & PRIVACY TAB ================= */}
        {activeTab === 'privacy' && (
          <UserProtectionTab
            isArabic={isArabic}
            darkMode={darkMode}
            onOpenSettings={() => setActiveTab('settings')}
            onOpenSync={() => {
              setSyncModalSection('local_file');
              setShowGoogleSyncModal(true);
            }}
          />
        )}

        {/* ================= SETTINGS TAB ================= */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl mx-auto">
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md space-y-6`}>
              <h2 className="text-2xl font-bold border-b pb-3 border-emerald-500/20">{t.settings.title}</h2>

              {/* Dedicated Highlighted Developer WhatsApp Contact Section */}
              <div
                className={`p-5 rounded-2xl border-2 shadow-md space-y-4 ${
                  darkMode
                    ? 'bg-emerald-950/90 border-[#25D366]/70'
                    : 'bg-[#25D366]/10 border-[#25D366]/60'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-lg shrink-0"
                    aria-hidden="true"
                  >
                    <WhatsAppIcon className="w-8 h-8" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p
                      className={`text-xs font-bold uppercase tracking-wide ${
                        darkMode ? 'text-[#25D366]' : 'text-[#128C7E]'
                      }`}
                    >
                      {isArabic ? 'التواصل مع المطور • واتساب' : 'Developer Contact • WhatsApp'}
                    </p>
                    <p
                      className={`text-xl sm:text-2xl font-mono font-extrabold tracking-wider select-all ${
                        darkMode ? 'text-white' : 'text-emerald-950'
                      }`}
                      dir="ltr"
                    >
                      0021653991109
                    </p>
                    <p
                      className={`text-xs font-medium ${
                        darkMode ? 'text-emerald-200/80' : 'text-emerald-900/80'
                      }`}
                    >
                      <span dir="ltr">Elayba Nizar - Tunisia</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <a
                    href="https://wa.me/21653991109"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow transition flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>{isArabic ? 'مراسلة المطور عبر واتساب' : 'Chat on WhatsApp'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDevPhone}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl border font-bold text-sm transition flex items-center justify-center gap-2 shrink-0 ${
                      darkMode
                        ? 'bg-emerald-900 border-emerald-700 text-amber-200 hover:bg-emerald-800'
                        : 'bg-white border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                    }`}
                  >
                    {copiedDevPhone ? (
                      <>
                        <Check className="w-4 h-4 text-[#25D366] shrink-0" />
                        <span>{isArabic ? 'تم نسخ الرقم' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" />
                        <span>{isArabic ? 'نسخ الرقم' : 'Copy Number'}</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('contact')}
                  className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border font-bold text-sm transition flex items-center justify-center gap-2 ${
                    darkMode
                      ? 'bg-amber-500/20 border-amber-400/60 text-amber-200 hover:bg-amber-500/30'
                      : 'bg-amber-50 border-amber-400 text-emerald-950 hover:bg-amber-100'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-amber-500" />
                  <span>
                    {isArabic
                      ? 'إرسال رسالة مبوّبة حسب أقسام التطبيق'
                      : 'Send a Categorized Message by App Section'}
                  </span>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <label htmlFor="settings-language" className={`text-xs font-semibold ${darkMode ? 'text-gray-200' : 'text-emerald-900'}`}>{t.settings.languageLabel}</label>
                    <button
                      type="button"
                      disabled={detectingLang}
                      onClick={() => {
                        localStorage.removeItem('muslim_os_lang_manual');
                        void detectLanguageByIp(true);
                      }}
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition disabled:opacity-50 ${
                        darkMode
                          ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:bg-emerald-800'
                          : 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                      }`}
                    >
                      <Globe className="w-3 h-3" />
                      <span>{detectingLang ? '...' : t.settings.autoDetectLangBtn}</span>
                    </button>
                  </div>
                  <select
                    id="settings-language"
                    value={lang}
                    onChange={(e) => handleManualLanguageChange(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.nativeName} — {l.englishName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={`text-xs font-semibold ${darkMode ? 'text-gray-200' : 'text-emerald-900'}`}>{t.settings.madhhabLabel}</label>
                  <select
                    value={madhhab}
                    onChange={(e) => setMadhhab(e.target.value)}
                    className="w-full mt-1 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                  >
                    {MADHHABS.map(m => (
                      <option key={m.id} value={m.id}>
                        {isArabic ? m.nameAr : `${m.nameEn} (${m.nameAr})`}
                      </option>
                    ))}
                  </select>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-emerald-200/70' : 'text-emerald-800/75'}`}>
                    {isArabic ? selectedMadhhab.descriptionAr : selectedMadhhab.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="settings-country" className={`text-xs font-semibold ${darkMode ? 'text-gray-200' : 'text-emerald-900'}`}>
                      {t.settings.cityLabel}
                    </label>
                    <button
                      type="button"
                      onClick={handleDetectGpsLocation}
                      disabled={gpsLoading}
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg border transition disabled:opacity-50 ${
                        darkMode
                          ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:bg-emerald-800'
                          : 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                      }`}
                    >
                      {gpsLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Navigation className="w-3 h-3" />}
                      <span>{isArabic ? 'تحديد البلد والمدينة عبر GPS' : 'Detect Country & City via GPS'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="settings-country" className={`block text-[11px] mb-1 opacity-80 ${darkMode ? 'text-emerald-200' : 'text-emerald-900'}`}>
                        {isArabic ? 'الدولة الإسلامية' : 'Country'}
                      </label>
                      <select
                        id="settings-country"
                        value={selectedCountryGroup.countryEn}
                        onChange={(e) => {
                          const grp = countryGroups.find((g) => g.countryEn === e.target.value);
                          if (grp && grp.cities[0]) {
                            handleSelectManualCity(grp.cities[0].name);
                          }
                        }}
                        className="w-full px-3 py-2.5 rounded-xl bg-emerald-950 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                      >
                        {countryGroups.map((grp) => (
                          <option key={grp.countryEn} value={grp.countryEn}>
                            {isArabic ? `${grp.countryAr} (${grp.cities.length} مدن)` : `${grp.countryEn} (${grp.cities.length} cities)`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="settings-city" className={`block text-[11px] mb-1 opacity-80 ${darkMode ? 'text-emerald-200' : 'text-emerald-900'}`}>
                        {isArabic ? 'المدينة' : 'City'}
                      </label>
                      <select
                        id="settings-city"
                        value={selectedCity.name}
                        onChange={(e) => handleSelectManualCity(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-emerald-950 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                      >
                        {selectedCountryGroup.cities.map((c) => (
                          <option key={c.id} value={c.name}>
                            {isArabic ? c.nameAr : c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSaveApiBaseUrl} className="space-y-2 pt-2 border-t border-emerald-500/20">
                  <label htmlFor="api-base-url" className={`text-xs font-semibold ${darkMode ? 'text-gray-200' : 'text-emerald-900'}`}>
                    {t.settings.apiUrlLabel}
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="api-base-url"
                      type="text"
                      dir="ltr"
                      value={apiBaseUrlInput}
                      onChange={(e) => {
                        setApiBaseUrlInput(e.target.value);
                        if (apiBaseUrlStatus.type !== 'idle') setApiBaseUrlStatus({ type: 'idle', text: '' });
                      }}
                      placeholder="https://your-muslim-os-server.example.com"
                      className="flex-1 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-800 text-amber-100 placeholder:text-emerald-200/40 text-sm focus:outline-none focus:border-amber-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition shrink-0"
                    >
                      {t.settings.save}
                    </button>
                  </div>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-emerald-800/80'}`}>
                    {t.settings.apiUrlHint}
                  </p>
                  {apiBaseUrlStatus.type !== 'idle' && (
                    <p
                      className={`text-xs font-medium ${
                        apiBaseUrlStatus.type === 'error'
                          ? darkMode ? 'text-red-400' : 'text-red-700'
                          : darkMode ? 'text-emerald-400' : 'text-emerald-700'
                      }`}
                    >
                      {apiBaseUrlStatus.text}
                    </p>
                  )}
                </form>

                {/* Automatic 700-Day Self-Update Panel */}
                <SelfUpdatePanel
                  isArabic={isArabic}
                  darkMode={darkMode}
                  state={selfUpdateState}
                  onStateChange={setSelfUpdateState}
                />

                <button
                  type="button"
                  onClick={() => {
                    localStorage.clear();
                    window.location.reload();
                  }}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition border ${
                    darkMode
                      ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30 border-red-500/30'
                      : 'bg-red-50 text-red-700 hover:bg-red-100 border-red-200'
                  }`}
                >
                  {t.settings.resetData}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Section-scoped User Feedback Panel (Excluded in Settings, About, Privacy, and Contact) */}
        {isSectionFeedbackEnabled(activeTab) && (
          <SectionFeedbackPanel
            sectionId={activeTab}
            sectionLabel={
              ({
                'quran-encyclopedia': t.nav.quranEncyclopedia,
                'sciences-tree': t.nav.sciencesTree,
                'islamic-atlas': t.nav.islamicAtlas,
                family: t.nav.family,
                scholars: t.nav.scholars,
              } as Record<string, string>)[activeTab] ||
              (t.nav as Record<string, string>)[activeTab] ||
              (isArabic ? 'هذا القسم' : activeTab)
            }
            isArabic={isArabic}
            darkMode={darkMode}
          />
        )}
      </main>

      {/* Compact Persistent Attribution & License Footer (Web & Android APK) */}
      <footer
        data-testid="app-license-footer"
        className={`mt-8 border-t text-xs py-4 px-4 pb-16 sm:pb-4 ${
          darkMode
            ? 'border-emerald-800/70 bg-emerald-950/60 text-emerald-200/80'
            : 'border-emerald-200/80 bg-emerald-50/60 text-emerald-900/80'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-start">
          <p className="font-medium">
            <span dir="ltr" className="font-mono">
              © 2026-2027 MUSLIM OS
            </span>{' '}
            {isArabic ? '(نظام المسلم) • المطوِّر الأصلي:' : '• Original Creator:'}{' '}
            <span dir="ltr" className="font-semibold text-amber-500">
              Elayba Nizar - Tunisia
            </span>{' '}
            <span dir="ltr" className="font-mono opacity-80">
              • Apache-2.0
            </span>
          </p>
          <button
            type="button"
            onClick={() => handleCrossNavigate('about')}
            className={`px-3 py-1 rounded-lg border font-bold text-[11px] transition whitespace-nowrap ${
              darkMode
                ? 'border-amber-500/40 text-amber-300 hover:bg-amber-500/15'
                : 'border-emerald-300 text-emerald-900 hover:bg-emerald-100'
            }`}
          >
            {isArabic ? 'التعريف والترخيص (Apache 2.0)' : 'About & License (Apache 2.0)'}
          </button>
        </div>
      </footer>

      {/* Bidirectional Hijri <-> Gregorian Date Converter Modal */}
      <DateConverterModal
        isOpen={showConverterModal}
        onClose={() => setShowConverterModal(false)}
        isArabic={isArabic}
        darkMode={darkMode}
      />

      {/* Google Account Sync & Cloud Backup Modal */}
      <GoogleSyncModal
        isOpen={showGoogleSyncModal}
        onClose={() => setShowGoogleSyncModal(false)}
        isArabic={isArabic}
        darkMode={darkMode}
        initialSection={syncModalSection}
        currentSettings={{ cityName, madhhab, lang, darkMode }}
        onApplyCloudSettings={(s, progress) => {
          if (s) {
            if (s.cityName) setCityName(s.cityName);
            if (s.madhhab) setMadhhab(s.madhhab === 'jafari' ? 'general' : s.madhhab);
            if (s.lang) setLang(s.lang);
            if (typeof s.darkMode === 'boolean') setDarkMode(s.darkMode);
          }
          if (progress) {
            if (progress.notes) {
              try {
                setNotes(JSON.parse(progress.notes));
              } catch {}
            }
            if (progress.khatma) {
              try {
                setKhatmaPages(JSON.parse(progress.khatma));
              } catch {}
            }
            if (progress.tasbih) {
              setTasbihCount(Number(progress.tasbih) || 0);
            }
            if (progress.myDashboard) {
              try {
                localStorage.setItem(MY_DASHBOARD_STORAGE_KEY, progress.myDashboard);
              } catch {}
              setMyOsState(loadMyMuslimOsState());
            } else {
              setMyOsState(loadMyMuslimOsState());
            }
          }
        }}
      />

      {/* Fixed Non-Intrusive Anti-Distraction Pomodoro Timer */}
      <FocusPomodoroGuard
        currentTab={activeTab}
        getTabLabel={(tabId) =>
          ({
            'quran-encyclopedia': t.nav.quranEncyclopedia,
            'sciences-tree': t.nav.sciencesTree,
            'islamic-atlas': t.nav.islamicAtlas,
            family: t.nav.family,
            scholars: t.nav.scholars,
          } as Record<string, string>)[tabId] ||
          (t.nav as Record<string, string>)[tabId] ||
          tabId
        }
        onRestoreTab={(tabId) => setActiveTab(tabId as any)}
        isArabic={isArabic}
        darkMode={darkMode}
      />

      {/* Discreet toast shown only when an automatic GitHub or 700-day self-update completes */}
      {autoUpdateToastReason && (
        <div
          data-testid="auto-update-toast"
          className={`fixed top-20 end-4 z-[70] max-w-sm rounded-2xl border p-3.5 shadow-2xl flex items-start gap-2.5 text-xs ${
            darkMode
              ? 'bg-emerald-950/95 border-amber-400/60 text-amber-50'
              : 'bg-white border-emerald-300 text-emerald-950'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p className="leading-relaxed flex-1 font-semibold">
            {autoUpdateToastReason === 'threshold_700_days'
              ? isArabic
                ? 'تم التحديث الذاتي للروابط والمصادر الرسمية من GitHub بعد مرور أكثر من 700 يوم على آخر تحديث.'
                : 'Official links and verified sources were automatically refreshed from GitHub after 700+ days.'
              : isArabic
              ? 'تم تحديث الروابط والمصادر الرسمية تلقائياً من المستودع الرسمي على GitHub.'
              : 'Official links and verified sources were automatically updated from the official GitHub repository.'}
          </p>
          <button
            type="button"
            onClick={() => setAutoUpdateToastReason(null)}
            className="text-amber-500 hover:opacity-80 font-bold"
            aria-label={isArabic ? 'إغلاق' : 'Close'}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

function BotIcon(props: any) {
  return <Sparkles {...props} />;
}

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.62a11.94 11.94 0 0 0 5.86 1.5h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.44ZM12.07 21.86h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.96.98-3.58-.24-.37a9.89 9.89 0 0 1-1.52-5.31c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.91 7.01c0 5.47-4.45 9.9-9.96 9.9Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}
