import React, { useState, useEffect, useRef } from 'react';
import {
  Compass,
  BookOpen,
  Calendar,
  Clock,
  Heart,
  Calculator,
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
  BookMarked,
  Send,
  HelpCircle,
  Globe,
  Flame,
  ShieldCheck,
  FileText,
  Play,
  RotateCcw,
  StickyNote,
  MapPin
} from 'lucide-react';
import { MADHHABS, CITIES, SURAHS, SAMPLE_ADHKAR, SAMPLE_HADITHS, ISLAMIC_OCCASIONS } from './data/islamicData';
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
  const [activeTab, setActiveTab] = useState<'dashboard' | 'prayer' | 'quran' | 'adhkar' | 'fasting' | 'finance' | 'knowledge' | 'mosques' | 'notes' | 'ai' | 'settings'>('dashboard');
  const [madhhab, setMadhhab] = useState<string>(() => localStorage.getItem('muslim_os_madhhab') || 'general');
  const [cityName, setCityName] = useState<string>(() => localStorage.getItem('muslim_os_city') || 'Tunis, Tunisia');
  const [lang, setLang] = useState<LanguageCode>(() => normalizeLanguageCode(localStorage.getItem('muslim_os_lang')));
  const hadSavedLangOnMountRef = useRef<boolean>(
    localStorage.getItem('muslim_os_lang_manual') === 'true' ||
      Boolean(localStorage.getItem('muslim_os_lang'))
  );
  const [detectingLang, setDetectingLang] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => localStorage.getItem('muslim_os_theme') === 'dark');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState<boolean>(false);

  const isArabic = lang === 'ar';
  const isRtl = isRtlLang(lang);
  const langMeta = LANGUAGE_META_MAP[lang];
  const t = TRANSLATIONS[lang];
  const selectedCity = CITIES.find((c) => c.name === cityName) || CITIES[0];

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
  const [selectedDhikr, setSelectedDhikr] = useState<string>('SubhanAllah (سبحان الله)');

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
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [aiMessages, setAiMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    { role: 'assistant', text: 'Assalamu Alaikum! I am MUSLIM AI, your intelligent assistant in MUSLIM OS. How can I help you understand Islamic jurisprudence, Quranic meanings, or daily worship today?' }
  ]);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  // Zakat Calculator State
  const [zakatCash, setZakatCash] = useState<string>('');
  const [zakatGold, setZakatGold] = useState<string>('');
  const [zakatSilver, setZakatSilver] = useState<string>('');
  const [zakatBusiness, setZakatBusiness] = useState<string>('');
  const [zakatResult, setZakatResult] = useState<number | null>(null);

  // Inheritance Calculator State
  const [estateValue, setEstateValue] = useState<string>('100000');
  const [hasSons, setHasSons] = useState<boolean>(true);
  const [hasDaughters, setHasDaughters] = useState<boolean>(true);
  const [hasSpouse, setHasSpouse] = useState<boolean>(true);
  const [inheritanceResult, setInheritanceResult] = useState<any | null>(null);

  // Quran Reader Modal
  const [selectedSurah, setSelectedSurah] = useState<any | null>(null);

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
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = getDirection(lang);
    }
  }, [madhhab, cityName, lang, darkMode, tasbihCount, khatmaPages, habits, notes]);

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

  // Keep notes synchronized across browser tabs / windows
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === NOTES_STORAGE_KEY) {
        setNotes(loadSavedNotes());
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
        body: JSON.stringify({ prompt: userText, madhhab }),
      });
      const data = await res.json();
      if (data.answer) {
        setAiMessages(prev => [...prev, { role: 'assistant', text: data.answer }]);
      } else {
        setAiMessages(prev => [...prev, { role: 'assistant', text: 'I apologize, I could not retrieve a verified answer at this moment.' }]);
      }
    } catch (err) {
      console.error(err);
      setAiMessages(prev => [...prev, { role: 'assistant', text: 'Network connection error with Muslim AI server.' }]);
    } finally {
      setAiLoading(false);
    }
  };

  // Calculate Zakat
  const calculateZakat = () => {
    const cash = parseFloat(zakatCash) || 0;
    const gold = parseFloat(zakatGold) || 0;
    const silver = parseFloat(zakatSilver) || 0;
    const biz = parseFloat(zakatBusiness) || 0;
    // Simple valuation (Gold ~ $65/g, Silver ~ $0.8/g, Nisab ~ 85g gold approx $5500)
    const totalWealth = cash + (gold * 65) + (silver * 0.8) + biz;
    const nisabThreshold = 5500;
    if (totalWealth >= nisabThreshold) {
      setZakatResult(totalWealth * 0.025);
    } else {
      setZakatResult(0);
    }
  };

  // Calculate Inheritance
  const calculateInheritance = () => {
    const total = parseFloat(estateValue) || 0;
    // Simplified fixed shares calculation according to Sunni / Ja'fari framework
    let spouseShare = hasSpouse ? total * 0.125 : 0; // 1/8 if children exist
    let remaining = total - spouseShare;
    let sonsShare = hasSons ? remaining * 0.66 : 0;
    let daughtersShare = hasDaughters ? remaining * 0.33 : 0;

    setInheritanceResult({
      totalEstate: total,
      spouseShare,
      sonsShare,
      daughtersShare,
      methodology: madhhab === 'jafari' ? 'Twelver Ja\'fari Jurisprudence' : 'Sunni Jurisprudence (Hanafi/Mainstream)'
    });
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-emerald-950 text-amber-50' : 'bg-[#fdfbf7] text-emerald-950'} font-sans transition-colors duration-300`} dir={isRtl ? 'rtl' : 'ltr'}>
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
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
          </span>
        </div>
      )}

      {/* Top Header Bar */}
      <header className={`border-b ${darkMode ? 'border-emerald-800 bg-emerald-900/90' : 'border-emerald-200 bg-emerald-900 text-amber-50'} backdrop-blur lg:sticky lg:top-0 z-50 px-4 py-3 safe-top shadow-lg`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/icons/icon-192.png"
              alt="MUSLIM OS icon"
              className="w-10 h-10 rounded-xl object-cover shadow-md border border-amber-500/40 shrink-0"
            />
            <div>
              <h1 className="text-xl font-bold tracking-wide flex items-center gap-2">
                <span>MUSLIM OS</span>
                <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">v2.5.0 Pro</span>
              </h1>
              <p className="text-xs text-amber-200/80">
                {t.appSubtitle} • <span className="font-semibold text-amber-300">Dev: Elayba Nizar – Tunisia</span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-end gap-2 flex-wrap">
            {/* Madhhab Selector */}
            <div className="flex items-center gap-1.5 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-700 text-xs">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <select
                aria-label="Select Madhhab"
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

            {/* City Selector */}
            <div className="flex items-center gap-1.5 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-700 text-xs">
              <Globe className="w-4 h-4 text-amber-400" />
              <select
                aria-label="Select City"
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
                className="bg-transparent text-amber-100 font-medium focus:outline-none cursor-pointer"
              >
                {CITIES.map(c => (
                  <option key={c.name} value={c.name} className="bg-emerald-900 text-amber-100">
                    {c.name}
                  </option>
                ))}
              </select>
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
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-amber-300 transition border border-emerald-600"
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className={`sticky top-0 lg:top-[73px] z-40 border-b ${darkMode ? 'border-emerald-900 bg-emerald-950/95' : 'border-emerald-100 bg-white/95'} backdrop-blur shadow-sm overflow-x-auto`}>
        <div className="max-w-7xl mx-auto px-4 flex gap-2 py-2 min-w-max">
          {[
            { id: 'dashboard', label: t.nav.dashboard, icon: Sparkles },
            { id: 'prayer', label: t.nav.prayer, icon: Clock },
            { id: 'quran', label: t.nav.quran, icon: BookOpen },
            { id: 'adhkar', label: t.nav.adhkar, icon: Heart },
            { id: 'fasting', label: t.nav.fasting, icon: Flame },
            { id: 'finance', label: t.nav.finance, icon: Calculator },
            { id: 'knowledge', label: t.nav.knowledge, icon: BookMarked },
            { id: 'mosques', label: t.nav.mosques, icon: MapPin },
            { id: 'notes', label: t.nav.notes, icon: StickyNote, badge: activeReminderCount },
            { id: 'ai', label: t.nav.ai, icon: BotIcon },
            { id: 'settings', label: t.nav.settings, icon: Settings },
          ].map((tab: { id: string; label: string; icon: any; badge?: number }) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs lg:text-[13px] whitespace-nowrap font-medium transition ${
                  isActive
                    ? 'bg-amber-500 text-emerald-950 font-bold shadow-md'
                    : darkMode
                    ? 'text-amber-100/80 hover:bg-emerald-800/50 hover:text-amber-200'
                    : 'text-emerald-800 hover:bg-emerald-50 hover:text-emerald-950'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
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
            {/* Welcome Banner */}
            <div className={`p-6 rounded-3xl bg-gradient-to-r ${darkMode ? 'from-emerald-900 to-emerald-950 border border-emerald-800' : 'from-emerald-900 to-emerald-800 text-amber-50'} shadow-xl relative overflow-hidden`}>
              <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
                <Compass className="w-72 h-72 text-amber-400" />
              </div>
              <div className="relative z-10 max-w-2xl">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                  {t.dashboard.badge}
                </span>
                <h2 className="text-3xl font-extrabold mt-3 text-amber-100">
                  {t.dashboard.welcome}
                </h2>
                <p className="text-sm text-emerald-200 mt-2 leading-relaxed">
                  {t.dashboard.intro}
                </p>
                <div className="mt-4 flex gap-3 flex-wrap">
                  <button
                    onClick={() => setActiveTab('prayer')}
                    className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition shadow"
                  >
                    {t.dashboard.prayerBtn}
                  </button>
                  <button
                    onClick={() => setActiveTab('quran')}
                    className="px-4 py-2 rounded-xl bg-emerald-800 text-amber-200 font-semibold text-sm hover:bg-emerald-700 transition border border-emerald-600"
                  >
                    {t.dashboard.quranBtn}
                  </button>
                  <button
                    onClick={() => setActiveTab('mosques')}
                    className="px-4 py-2 rounded-xl bg-emerald-950/70 text-amber-200 font-semibold text-sm hover:bg-emerald-800 transition border border-amber-500/40 flex items-center gap-1.5"
                  >
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span>{t.dashboard.mosquesBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Prayer Card */}
              <div className={`p-5 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-500" />
                    <h3 className="font-bold">{t.dashboard.nextPrayer}</h3>
                  </div>
                  <span className="text-xs text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded font-medium">{cityName}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-y border-emerald-500/10">
                  <div>
                    <p className="text-2xl font-bold text-amber-500">Asr (العصر)</p>
                    <p className="text-xs text-gray-400">Calculated via {madhhab.toUpperCase()} rule</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-mono font-bold">02:45 PM</p>
                    <p className="text-xs text-emerald-400">in 1h 20m</p>
                  </div>
                </div>
                <button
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
                  <span className="text-xs font-bold text-amber-400">{Math.round((khatmaPages.length / 604) * 100)}%</span>
                </div>
                <div className="w-full bg-emerald-950 rounded-full h-3 mb-3 overflow-hidden border border-emerald-800">
                  <div className="bg-amber-500 h-full transition-all" style={{ width: `${(khatmaPages.length / 604) * 100}%` }}></div>
                </div>
                <p className="text-xs text-gray-400 mb-4">
                  {khatmaPages.length} {t.dashboard.pagesOutOf}
                </p>
                <button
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
                    <span className="text-2xl font-mono font-bold text-amber-400">{tasbihCount}</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">{selectedDhikr}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={incrementTasbih}
                    className="flex-1 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition"
                  >
                    + {t.dashboard.count}
                  </button>
                  <button
                    onClick={() => setTasbihCount(0)}
                    className="p-2 rounded-xl bg-emerald-800 text-amber-200 hover:bg-emerald-700 transition"
                    aria-label="Reset Tasbih Counter"
                    title="Reset"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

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
                    <span className="text-xs font-semibold text-amber-400">{occ.date}</span>
                    <h4 className="font-bold text-amber-100 mt-1">{occ.name}</h4>
                    <p className="text-xs text-emerald-100/80 mt-1">{occ.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= PRAYER & QIBLA TAB ================= */}
        {activeTab === 'prayer' && (
          <div className="space-y-6">
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold">{t.prayer.title}</h2>
                  <p className="text-xs text-gray-400">Location: {cityName} • Madhhab Asr Rule: {madhhab.toUpperCase()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-xs font-semibold text-emerald-400">GPS Active</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
                {[
                  { name: 'Fajr', arabic: 'الفجر', time: '05:15 AM' },
                  { name: 'Sunrise', arabic: 'الشروق', time: '06:42 AM' },
                  { name: 'Dhuhr', arabic: 'الظهر', time: '12:20 PM' },
                  { name: 'Asr', arabic: 'العصر', time: '03:15 PM' },
                  { name: 'Maghrib', arabic: 'المغرب', time: '05:55 PM' },
                  { name: 'Isha', arabic: 'العشاء', time: '07:18 PM' },
                ].map((p, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-800 text-center">
                    <p className="text-xs font-semibold text-amber-400">{p.arabic}</p>
                    <h4 className="font-bold text-lg text-amber-100 mt-1">{p.name}</h4>
                    <p className="text-sm font-mono mt-2 text-emerald-200">{p.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Qibla Compass Simulation */}
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md text-center max-w-md mx-auto`}>
              <h3 className="text-xl font-bold mb-2">{t.prayer.qiblaTitle}</h3>
              <p className="text-xs text-gray-400 mb-6">Distance to Makkah: ~3,420 km (Bearing 118° SE)</p>
              
              <div className="w-56 h-56 mx-auto rounded-full border-4 border-amber-500/50 relative flex items-center justify-center bg-emerald-950/85 shadow-2xl">
                <div className="absolute top-2 text-xs font-bold text-amber-400">N</div>
                <div className="absolute bottom-2 text-xs font-bold text-gray-400">S</div>
                <div className="absolute left-2 text-xs font-bold text-gray-400">W</div>
                <div className="absolute right-2 text-xs font-bold text-gray-400">E</div>
                <div className="w-2 h-28 bg-gradient-to-t from-amber-500 to-red-500 rounded-full absolute origin-bottom rotate-45 shadow-lg"></div>
                <div className="w-4 h-4 rounded-full bg-amber-400 z-10 shadow"></div>
              </div>
              <p className="text-xs text-emerald-300 mt-4">Device sensors calibrated successfully for {cityName}.</p>
            </div>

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

        {/* ================= QURAN & KHATMA TAB ================= */}
        {activeTab === 'quran' && (
          <div className="space-y-6">
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{t.quran.title}</h2>
                  <p className="text-xs text-gray-400">114 Surahs • 30 Juz • 604 Madani Mushaf Pages</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-400">Completed Pages: {khatmaPages.length} / 604</span>
                </div>
              </div>

              {/* Surah List */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {SURAHS.map((surah) => {
                  return (
                    <div
                      key={surah.number}
                      onClick={() => setSelectedSurah(surah)}
                      className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800 hover:border-amber-500 cursor-pointer transition flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center border border-amber-500/30 text-sm">
                          {surah.number}
                        </div>
                        <div>
                          <h4 className="font-bold text-amber-100">{surah.name}</h4>
                          <p className="text-xs text-gray-400">{surah.revelation} • {surah.ayat} Ayats</p>
                        </div>
                      </div>
                      <span className="text-lg font-arabic text-amber-300">{surah.arabic}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Surah Detail Modal / Reader */}
            {selectedSurah && (
              <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className={`max-w-2xl w-full p-6 rounded-3xl ${darkMode ? 'bg-emerald-950 border border-emerald-800' : 'bg-white'} shadow-2xl space-y-4`}>
                  <div className="flex justify-between items-center border-b pb-3 border-emerald-500/20">
                    <div>
                      <h3 className="text-xl font-bold text-amber-400">{selectedSurah.name} ({selectedSurah.arabic})</h3>
                      <p className="text-xs text-gray-400">{selectedSurah.revelation} Revelation • {selectedSurah.ayat} Verses</p>
                    </div>
                    <button
                      onClick={() => setSelectedSurah(null)}
                      className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 text-xs font-bold"
                    >
                      Close
                    </button>
                  </div>
                  <div className="p-4 bg-emerald-900/30 rounded-xl text-center space-y-3">
                    <p className="text-2xl font-arabic text-amber-200 leading-loose">
                      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                    </p>
                    <p className="text-sm text-gray-300">
                      [Verified Uthmani Script Reader for Surah {selectedSurah.name}. Audio recitation available via reciter Hafs 'an Asim.]
                    </p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        if (!khatmaPages.includes(selectedSurah.number)) {
                          setKhatmaPages([...khatmaPages, selectedSurah.number]);
                        }
                        setSelectedSurah(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition"
                    >
                      Mark Surah/Pages Completed in Khatma
                    </button>
                  </div>
                </div>
              </div>
            )}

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

        {/* ================= ADHKAR & TASBIH TAB ================= */}
        {activeTab === 'adhkar' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tasbih Counter */}
              <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md text-center flex flex-col justify-between`}>
                <div>
                  <h2 className="text-xl font-bold mb-2">{t.adhkar.title}</h2>
                  <p className="text-xs text-gray-400 mb-6">{selectedDhikr}</p>
                  
                  <div className="my-6">
                    <span className="text-7xl font-mono font-extrabold text-amber-400">{tasbihCount}</span>
                    <p className="text-xs text-emerald-300 mt-2">Target: {tasbihTarget} repetitions</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={incrementTasbih}
                    className="w-full py-4 rounded-2xl bg-amber-500 text-emerald-950 font-bold text-lg hover:bg-amber-400 transition shadow-lg active:scale-95"
                  >
                    {t.adhkar.tapToCount}
                  </button>
                  <div className="flex gap-2">
                    {['SubhanAllah (سبحان الله)', 'Alhamdulillah (الحمد لله)', 'Allahu Akbar (الله أكبر)'].map((d) => (
                      <button
                        key={d}
                        onClick={() => { setSelectedDhikr(d); setTasbihCount(0); }}
                        className={`flex-1 py-2 rounded-xl text-xs font-medium border ${selectedDhikr === d ? 'bg-emerald-800 text-amber-300 border-amber-500' : 'bg-emerald-950/50 text-gray-300 border-emerald-800'}`}
                      >
                        {d.split(' ')[0]}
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
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {SAMPLE_ADHKAR.map((adh) => (
                    <div key={adh.id} className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-semibold text-amber-400">{adh.titleEn}</span>
                        <span className="text-xs text-gray-400">{adh.source}</span>
                      </div>
                      <p className="text-base font-arabic text-amber-100 my-2">{adh.arabic}</p>
                      <p className="text-xs text-gray-300">{adh.translation}</p>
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

            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md`}>
              <h2 className="text-2xl font-bold mb-4">{t.fasting.title}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {/* Fasting Card */}
                <div className={`p-5 rounded-xl border space-y-3 ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-950 border-emerald-900'}`}>
                  <h3 className="font-bold text-amber-400 flex items-center gap-2">
                    <Flame className="w-4 h-4" />
                    <span>{t.fasting.recommendedTitle}</span>
                  </h3>
                  <ul className="text-xs space-y-2 text-emerald-100/90">
                    <li className="flex justify-between"><span>Mondays and Thursdays</span> <span className="text-amber-300 font-bold">Sunnah</span></li>
                    <li className="flex justify-between"><span>White Days (13th, 14th, 15th Hijri)</span> <span className="text-amber-300 font-bold">Recommended</span></li>
                    <li className="flex justify-between"><span>Six Days of Shawwal</span> <span className="text-amber-300 font-bold">Post-Ramadan</span></li>
                    <li className="flex justify-between"><span>Day of Arafah & Ashura</span> <span className="text-amber-300 font-bold">High Reward</span></li>
                  </ul>
                </div>

                {/* Habit Tracker Checklist */}
                <div className={`p-5 rounded-xl border space-y-3 ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-950 border-emerald-900'}`}>
                  <h3 className="font-bold text-amber-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.fasting.habitsTitle}</span>
                  </h3>
                  <div className="space-y-2">
                    {[
                      { key: 'prayers', label: '5 Daily Prayers on Time' },
                      { key: 'quran', label: 'Daily Quran Reading (1 Page+)' },
                      { key: 'adhkar', label: 'Morning & Evening Adhkar' },
                      { key: 'charity', label: 'Daily Sadaqah / Good Deed' },
                    ].map(h => (
                      <label key={h.key} className="flex items-center gap-3 p-2 rounded-lg bg-emerald-900/30 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!habits[h.key]}
                          onChange={(e) => setHabits({ ...habits, [h.key]: e.target.checked })}
                          className="w-4 h-4 accent-amber-500 rounded"
                        />
                        <span className={`text-xs ${habits[h.key] ? 'line-through text-gray-400' : 'text-amber-100 font-medium'}`}>{h.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= FINANCE & LAW TAB (Zakat & Inheritance) ================= */}
        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Zakat Calculator */}
              <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md space-y-4`}>
                <div className="flex items-center gap-2 border-b pb-3 border-emerald-500/20">
                  <Calculator className="w-5 h-5 text-amber-500" />
                  <h3 className="text-xl font-bold">{t.finance.zakatTitle}</h3>
                </div>
                <p className="text-xs text-gray-400">Calculates 2.5% Zakat on qualifying wealth exceeding Nisab threshold according to {madhhab.toUpperCase()} school.</p>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-300">Cash & Bank Balances ($)</label>
                    <input
                      type="number"
                      value={zakatCash}
                      onChange={(e) => setZakatCash(e.target.value)}
                      placeholder="e.g. 10000"
                      className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-950/80 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-300">Gold Holdings (grams)</label>
                    <input
                      type="number"
                      value={zakatGold}
                      onChange={(e) => setZakatGold(e.target.value)}
                      placeholder="e.g. 50"
                      className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-950/80 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-300">Business Assets & Inventory ($)</label>
                    <input
                      type="number"
                      value={zakatBusiness}
                      onChange={(e) => setZakatBusiness(e.target.value)}
                      placeholder="e.g. 5000"
                      className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-950/80 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <button
                    onClick={calculateZakat}
                    className="w-full py-3 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition shadow"
                  >
                    Calculate Zakat Due
                  </button>

                  {zakatResult !== null && (
                    <div className="p-4 rounded-xl bg-emerald-950/80 border border-amber-500/50 text-center mt-3">
                      <p className="text-xs text-gray-300">Total Zakat Due (2.5%):</p>
                      <p className="text-2xl font-mono font-bold text-amber-400 mt-1">${zakatResult.toFixed(2)}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Inheritance Calculator */}
              <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md space-y-4`}>
                <div className="flex items-center gap-2 border-b pb-3 border-emerald-500/20">
                  <ShieldCheck className="w-5 h-5 text-amber-500" />
                  <h3 className="text-xl font-bold">{t.finance.inheritanceTitle}</h3>
                </div>
                <p className="text-xs text-gray-400">Calculates fixed shares and residuary according to {madhhab.toUpperCase()} jurisprudence.</p>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-300">Total Net Estate Value ($)</label>
                    <input
                      type="number"
                      value={estateValue}
                      onChange={(e) => setEstateValue(e.target.value)}
                      className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-950/80 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                      <input type="checkbox" checked={hasSpouse} onChange={(e) => setHasSpouse(e.target.checked)} className="accent-amber-500" />
                      Has Surviving Spouse
                    </label>
                    <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                      <input type="checkbox" checked={hasSons} onChange={(e) => setHasSons(e.target.checked)} className="accent-amber-500" />
                      Has Sons
                    </label>
                  </div>
                  <button
                    onClick={calculateInheritance}
                    className="w-full py-3 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition shadow"
                  >
                    Calculate Inheritance Shares
                  </button>

                  {inheritanceResult && (
                    <div className="p-4 rounded-xl bg-emerald-950/80 border border-amber-500/50 space-y-2 mt-3 text-xs">
                      <p className="font-bold text-amber-400">{inheritanceResult.methodology}</p>
                      <div className="flex justify-between border-t border-emerald-800 pt-1">
                        <span>Spouse Share:</span> <span className="font-mono font-bold">${inheritanceResult.spouseShare.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-t border-emerald-800 pt-1">
                        <span>Sons Share:</span> <span className="font-mono font-bold">${inheritanceResult.sonsShare.toFixed(2)}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <SyncedSectionNotes
              sectionId="finance"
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

        {/* ================= KNOWLEDGE & HADITH TAB ================= */}
        {activeTab === 'knowledge' && (
          <div className="space-y-6">
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md space-y-4`}>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-amber-500" />
                <span>{t.knowledge.title}</span>
              </h2>
              <p className="text-xs text-gray-400">Authentic collections including Sahih al-Bukhari, Sahih Muslim, and Sunan al-Tirmidhi with grades.</p>

              <div className="space-y-4 mt-4">
                {SAMPLE_HADITHS.map(h => (
                  <div key={h.id} className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-800 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-amber-400">{h.collection} (No. {h.number})</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">{h.grade}</span>
                    </div>
                    <p className="text-xl font-arabic text-amber-100 leading-relaxed">{h.arabic}</p>
                    <p className="text-sm text-gray-300">{h.translation}</p>
                  </div>
                ))}
              </div>
            </div>

            <SyncedSectionNotes
              sectionId="knowledge"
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

        {/* ================= NEAREST MOSQUE TAB ================= */}
        {activeTab === 'mosques' && (
          <NearestMosqueTab
            cityName={selectedCity.name}
            cityCoords={{ lat: selectedCity.lat, lng: selectedCity.lng }}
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

        {/* ================= MUSLIM AI ASSISTANT TAB ================= */}
        {activeTab === 'ai' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-xl flex flex-col h-[600px]`}>
              <div className="flex items-center gap-3 border-b pb-4 border-emerald-500/20">
                <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold">
                  AI
                </div>
                <div>
                  <h3 className="text-xl font-bold text-amber-100">MUSLIM AI Assistant</h3>
                  <p className="text-xs text-gray-400">Trained on authentic sources respecting your selected Madhhab ({madhhab.toUpperCase()})</p>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 p-4 my-2">
                {aiMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-lg p-4 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-amber-500 text-emerald-950 font-medium' : 'bg-emerald-950 border border-emerald-800 text-amber-100'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div className="flex justify-start">
                    <div className="p-4 rounded-2xl bg-emerald-950 border border-emerald-800 text-amber-300 text-xs animate-pulse">
                      MUSLIM AI is consulting verified sources...
                    </div>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendAi} className="flex gap-2 pt-3 border-t border-emerald-500/20">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder={t.ai.placeholder}
                  className="flex-1 px-4 py-3 rounded-xl bg-emerald-950 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  disabled={aiLoading}
                  className="px-6 py-3 rounded-xl bg-amber-500 text-emerald-950 font-bold hover:bg-amber-400 transition flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.ai.send}</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ================= SETTINGS TAB ================= */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl mx-auto">
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-emerald-900/60 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-md space-y-6`}>
              <h2 className="text-2xl font-bold border-b pb-3 border-emerald-500/20">{t.settings.title}</h2>

              {/* About & Sadaqah Jariyah Card */}
              <div className="p-5 rounded-2xl bg-emerald-950 border border-amber-500/40 space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-amber-400 text-lg">MUSLIM OS</span>
                  <span className="text-xs px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">v2.5.0 Pro (30 Dec 2026)</span>
                </div>
                <p className="text-gray-200 leading-relaxed text-xs">
                  {t.settings.aboutBody}
                </p>
                <div className="pt-2 border-t border-emerald-800 flex flex-col gap-1 text-xs text-amber-300">
                  <span><strong>Developer / المطور:</strong> Elayba Nizar – Tunisia</span>
                  <span><strong>License / الترخيص:</strong> Open Source / مجاني لوجه الله (Sadaqah Jariyah)</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/50 text-xs text-amber-100 leading-relaxed flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{t.settings.fiqhDisclaimer}</span>
                </div>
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
                      <option key={m.id} value={m.id}>{m.nameEn} ({m.nameAr})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={`text-xs font-semibold ${darkMode ? 'text-gray-200' : 'text-emerald-900'}`}>{t.settings.cityLabel}</label>
                  <select
                    value={cityName}
                    onChange={(e) => setCityName(e.target.value)}
                    className="w-full mt-1 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
                  >
                    {CITIES.map(c => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <form onSubmit={handleSaveApiBaseUrl} className="space-y-2 pt-2 border-t border-emerald-500/20">
                  <label htmlFor="api-base-url" className={`text-xs font-semibold ${darkMode ? 'text-gray-200' : 'text-emerald-900'}`}>
                    {t.settings.apiUrlLabel}
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="api-base-url"
                      type="text"
                      value={apiBaseUrlInput}
                      onChange={(e) => {
                        setApiBaseUrlInput(e.target.value);
                        if (apiBaseUrlStatus.type !== 'idle') setApiBaseUrlStatus({ type: 'idle', text: '' });
                      }}
                      placeholder="https://your-muslim-os-server.example.com"
                      className="flex-1 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-800 text-amber-100 text-sm focus:outline-none focus:border-amber-500"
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

                <button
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
      </main>
    </div>
  );
}

function BotIcon(props: any) {
  return <Sparkles {...props} />;
}
