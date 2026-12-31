import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  BookOpen,
  Search,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ExternalLink,
  Volume2,
  Square,
  RefreshCw,
  Library,
  FileText,
  Sparkles,
  BookMarked,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Loader2,
  X,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Compass,
} from 'lucide-react';
import { SURAHS } from '../data/islamicData';
import { buildQuranComUrl } from '../utils/mosqueUtils';
import {
  BISMILLAH_TEXT,
  FALLBACK_TAFSIR_EDITIONS,
  LANGUAGE_LABELS_AR,
  POPULAR_TAFSIR_SLUGS,
  TOTAL_QURAN_PAGES,
  TOTAL_QURAN_SURAHS,
  QURAN_RIWAYAHS,
  RIWAYAH_RECITERS,
  buildSurahAudioUrl,
  getReciterById,
  type QuranRiwayahId,
  type RiwayahReciter,
  curateAndSortTafsirs,
  fetchAllSurahs,
  fetchPageContent,
  fetchSurahAudioUrls,
  fetchSurahContent,
  fetchSurahTafsir,
  fetchTafsirEditions,
  filterSurahs,
  filterTafsirs,
  formatSurahTitleAr,
  formatTafsirParagraphs,
  isTafsirRtl,
  normalizePageNumber,
  toArabicDigits,
  type QuranAyah,
  type QuranPageContent,
  type QuranSurahContent,
  type QuranSurahMeta,
  type TafsirAyahEntry,
  type TafsirEdition,
} from '../utils/quranApi';
import {
  TajweedColoredText,
  TajweedColorLegend,
  type TajweedRuleKind,
} from '../utils/tajweedColorizer';
import { RecitationRecorder } from './RecitationRecorder';

interface QuranTabProps {
  isArabic: boolean;
  darkMode: boolean;
  khatmaPages: number[];
  onSetKhatmaPages: (pages: number[]) => void;
  labels: {
    title: string;
    completedPages: string;
    markCompleted: string;
    close: string;
  };
}

const STARTER_SURAHS: QuranSurahMeta[] = SURAHS.map((s) => ({
  number: s.number,
  name: `سورة ${s.arabic}`,
  englishName: s.name,
  englishNameTranslation: s.name,
  numberOfAyahs: s.ayat,
  revelationType: s.revelation,
}));

const STORAGE_TAFSIR_SLUG = 'muslim_os_selected_tafsir';
const STORAGE_FONT_SIZE = 'muslim_os_quran_font_size';
const STORAGE_RECITER_ID = 'muslim_os_quran_reciter';

export default function QuranTab({
  isArabic,
  darkMode,
  khatmaPages,
  onSetKhatmaPages,
  labels,
}: QuranTabProps) {
  // Navigation within Quran tab
  const [subView, setSubView] = useState<'index' | 'reader' | 'tafsirs'>('index');
  const [readerSource, setReaderSource] = useState<'surah' | 'page'>('surah');
  const [readerLayout, setReaderLayout] = useState<'mushaf' | 'verses'>('mushaf');

  // Surah Catalog (all 114)
  const [surahs, setSurahs] = useState<QuranSurahMeta[]>(STARTER_SURAHS);
  const [surahsLoading, setSurahsLoading] = useState(false);
  const [surahQuery, setSurahQuery] = useState('');
  const [revelationFilter, setRevelationFilter] = useState<'all' | 'Meccan' | 'Medinan'>('all');
  const [pageJumpInput, setPageJumpInput] = useState('1');

  // Active Surah / Page content
  const [activeSurahNumber, setActiveSurahNumber] = useState<number>(1);
  const [activePageNumber, setActivePageNumber] = useState<number>(1);
  const [surahContent, setSurahContent] = useState<QuranSurahContent | null>(null);
  const [pageContent, setPageContent] = useState<QuranPageContent | null>(null);
  const [readerLoading, setReaderLoading] = useState(false);
  const [readerError, setReaderError] = useState<string | null>(null);
  const [readerRetryTick, setReaderRetryTick] = useState(0);

  // Reading preferences
  const [fontSize, setFontSize] = useState<number>(() => {
    const saved = Number(localStorage.getItem(STORAGE_FONT_SIZE));
    return Number.isFinite(saved) && saved >= 20 && saved <= 44 ? saved : 28;
  });
  const [showTranslation, setShowTranslation] = useState<boolean>(!isArabic);
  const [tajweedColorMode, setTajweedColorMode] = useState<boolean>(true);
  const [tajweedFilterRule, setTajweedFilterRule] = useState<'all' | TajweedRuleKind>('all');
  const [autoFollowRecitation, setAutoFollowRecitation] = useState<boolean>(true);
  const [continuousRecitation, setContinuousRecitation] = useState<boolean>(true);
  const ayahRefs = useRef<Map<string, HTMLElement>>(new Map());

  // Riwayah & Reciters Audio selection
  const [selectedReciterId, setSelectedReciterId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_RECITER_ID) || 'ar.alafasy';
    return getReciterById(saved).id;
  });
  const [showRiwayahModal, setShowRiwayahModal] = useState<boolean>(false);
  const [selectedModalRiwayahId, setSelectedModalRiwayahId] = useState<QuranRiwayahId>('hafs');

  const activeReciter = useMemo(
    () => getReciterById(selectedReciterId),
    [selectedReciterId]
  );

  const activeRiwayah = useMemo(
    () => QURAN_RIWAYAHS.find((r) => r.id === activeReciter.riwayahId) || QURAN_RIWAYAHS[0],
    [activeReciter]
  );

  // Audio playback (full Surah player + verse-by-verse)
  const [audioUrls, setAudioUrls] = useState<Record<string, string>>({});
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [playingSurahNum, setPlayingSurahNum] = useState<number | null>(null);
  const [isAudioPaused, setIsAudioPaused] = useState<boolean>(false);
  const [audioLoadingKey, setAudioLoadingKey] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState<{ currentTime: number; duration: number }>({
    currentTime: 0,
    duration: 0,
  });
  const [audioError, setAudioError] = useState<string | null>(null);
  const [audioModeNotice, setAudioModeNotice] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Tafsir Catalog (all 155 editions)
  const [tafsirEditions, setTafsirEditions] = useState<TafsirEdition[]>(() =>
    curateAndSortTafsirs(FALLBACK_TAFSIR_EDITIONS, isArabic)
  );
  const [tafsirCatalogLoading, setTafsirCatalogLoading] = useState(false);
  const [selectedTafsirSlug, setSelectedTafsirSlug] = useState<string>(() => {
    return localStorage.getItem(STORAGE_TAFSIR_SLUG) || (isArabic ? 'ar-tafsir-ibn-kathir' : 'en-tafisr-ibn-kathir');
  });
  const [showTafsirPicker, setShowTafsirPicker] = useState(false);
  const [tafsirQuery, setTafsirQuery] = useState('');
  const [tafsirLangFilter, setTafsirLangFilter] = useState<string>(isArabic ? 'arabic' : 'all');

  // Selected Ayah & Tafsir Content
  const [selectedAyah, setSelectedAyah] = useState<QuranAyah | null>(null);
  const [tafsirEntries, setTafsirEntries] = useState<TafsirAyahEntry[]>([]);
  const [tafsirLoading, setTafsirLoading] = useState(false);
  const [tafsirError, setTafsirError] = useState<string | null>(null);
  const [tafsirRetryTick, setTafsirRetryTick] = useState(0);
  const [tafsirFontSize, setTafsirFontSize] = useState<number>(16);

  const tafsirPanelRef = useRef<HTMLDivElement | null>(null);

  // Persist user preferences
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TAFSIR_SLUG, selectedTafsirSlug);
    } catch {
      // Ignore storage errors
    }
  }, [selectedTafsirSlug]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FONT_SIZE, String(fontSize));
    } catch {
      // Ignore storage errors
    }
  }, [fontSize]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Load all 114 Surahs once
  useEffect(() => {
    const controller = new AbortController();
    setSurahsLoading(true);
    fetchAllSurahs(controller.signal)
      .then((list) => {
        setSurahs(list);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          // Keep starter surahs silently so UI remains usable offline
        }
      })
      .finally(() => setSurahsLoading(false));
    return () => controller.abort();
  }, []);

  // Load full 155 Tafsir catalog once
  useEffect(() => {
    const controller = new AbortController();
    setTafsirCatalogLoading(true);
    fetchTafsirEditions(isArabic, controller.signal)
      .then((list) => {
        setTafsirEditions(list);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          // Keep curated fallback editions
        }
      })
      .finally(() => setTafsirCatalogLoading(false));
    return () => controller.abort();
  }, [isArabic]);

  // Load active Surah content when in reader/surah mode
  useEffect(() => {
    if (subView !== 'reader' || readerSource !== 'surah') return;
    const controller = new AbortController();
    setReaderLoading(true);
    fetchSurahContent(activeSurahNumber, controller.signal)
      .then((content) => {
        setSurahContent(content);
        if (content.ayahs.length > 0) {
          setSelectedAyah((prev) =>
            prev && prev.surahNumber === content.meta.number ? prev : content.ayahs[0]
          );
          setActivePageNumber(content.ayahs[0].page || 1);
          setPageJumpInput(String(content.ayahs[0].page || 1));
        }
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setReaderError(
            isArabic
              ? 'تعذر تحميل نص السورة. تأكد من اتصالك بالإنترنت ثم أعد المحاولة.'
              : 'Could not load Surah text. Please check your connection and retry.'
          );
        }
      })
      .finally(() => setReaderLoading(false));

    return () => controller.abort();
  }, [subView, readerSource, activeSurahNumber, isArabic, readerRetryTick]);

  // Load active Mushaf Page content when in reader/page mode
  useEffect(() => {
    if (subView !== 'reader' || readerSource !== 'page') return;
    const controller = new AbortController();
    setReaderLoading(true);
    setReaderError(null);

    fetchPageContent(activePageNumber, controller.signal)
      .then((content) => {
        setPageContent(content);
        setPageJumpInput(String(content.page));
        if (content.ayahs.length > 0) {
          setSelectedAyah((prev) =>
            prev && prev.page === content.page ? prev : content.ayahs[0]
          );
        }
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setReaderError(
            isArabic
              ? 'تعذر تحميل صفحة المصحف. تأكد من اتصالك بالإنترنت ثم أعد المحاولة.'
              : 'Could not load Mushaf page. Please check your connection and retry.'
          );
        }
      })
      .finally(() => setReaderLoading(false));

    return () => controller.abort();
  }, [subView, readerSource, activePageNumber, isArabic, readerRetryTick]);

  // Load Tafsir for selected Ayah's Surah + active Tafsir edition
  const tafsirSurahNum = selectedAyah?.surahNumber || activeSurahNumber;
  useEffect(() => {
    if (subView !== 'reader' || !selectedTafsirSlug) return;
    const controller = new AbortController();
    setTafsirLoading(true);
    setTafsirError(null);

    fetchSurahTafsir(selectedTafsirSlug, tafsirSurahNum, controller.signal)
      .then((entries) => {
        setTafsirEntries(entries);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setTafsirEntries([]);
          setTafsirError(
            isArabic
              ? 'تعذر تحميل هذا التفسير لهذه السورة حالياً. يمكنك تجربة تفسير آخر أو إعادة المحاولة.'
              : 'Could not load this Tafsir for the selected Surah right now. Try another edition or retry.'
          );
        }
      })
      .finally(() => setTafsirLoading(false));

    return () => controller.abort();
  }, [subView, selectedTafsirSlug, tafsirSurahNum, isArabic, tafsirRetryTick]);

  // Derived data
  const filteredSurahs = useMemo(
    () => filterSurahs(surahs, surahQuery, revelationFilter),
    [surahs, surahQuery, revelationFilter]
  );

  const availableTafsirLanguages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const ed of tafsirEditions) {
      counts.set(ed.language_name, (counts.get(ed.language_name) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => {
      if (a[0] === 'arabic') return -1;
      if (b[0] === 'arabic') return 1;
      if (a[0] === 'english') return -1;
      if (b[0] === 'english') return 1;
      return b[1] - a[1];
    });
  }, [tafsirEditions]);

  const filteredTafsirs = useMemo(
    () => filterTafsirs(tafsirEditions, tafsirQuery, tafsirLangFilter),
    [tafsirEditions, tafsirQuery, tafsirLangFilter]
  );

  const popularTafsirs = useMemo(
    () =>
      POPULAR_TAFSIR_SLUGS.map((slug) => tafsirEditions.find((e) => e.slug === slug)).filter(
        Boolean
      ) as TafsirEdition[],
    [tafsirEditions]
  );

  const activeTafsir = useMemo(
    () => tafsirEditions.find((e) => e.slug === selectedTafsirSlug) || tafsirEditions[0],
    [tafsirEditions, selectedTafsirSlug]
  );

  const activeAyahs: QuranAyah[] = useMemo(() => {
    if (readerSource === 'surah') return surahContent?.ayahs || [];
    return pageContent?.ayahs || [];
  }, [readerSource, surahContent, pageContent]);

  // Recitation Tracking: Proportional ayah position during whole-Surah playback
  const estimatedSurahAyah = useMemo(() => {
    if (playingKey?.startsWith('surah:') && audioProgress.duration > 0 && activeAyahs.length > 0) {
      const hasPrecedingBasmala = playingSurahNum !== 1 && playingSurahNum !== 9;
      const basmalaWeight = hasPrecedingBasmala ? 35 : 0;
      const totalWeight = activeAyahs.reduce((sum, a) => sum + (a.text.length + 15), basmalaWeight);
      const progressFraction = Math.max(0, Math.min(1, audioProgress.currentTime / audioProgress.duration));

      let accumulated = basmalaWeight / totalWeight;
      if (progressFraction <= accumulated) {
        return activeAyahs[0].numberInSurah;
      }
      for (const a of activeAyahs) {
        accumulated += (a.text.length + 15) / totalWeight;
        if (progressFraction <= accumulated) {
          return a.numberInSurah;
        }
      }
      return activeAyahs[activeAyahs.length - 1].numberInSurah;
    }
    return null;
  }, [playingKey, audioProgress.currentTime, audioProgress.duration, activeAyahs, playingSurahNum]);

  // Active reciting ayah number (exact in verse-by-verse mode, estimated in full-Surah mode)
  const activeRecitingAyahNumber = useMemo(() => {
    if (playingKey && playingKey.includes(':') && !playingKey.startsWith('surah:')) {
      const parts = playingKey.split(':');
      return Number(parts[1]);
    }
    return estimatedSurahAyah;
  }, [playingKey, estimatedSurahAyah]);

  const activeRecitingSurahNumber = useMemo(() => {
    if (playingKey && playingKey.includes(':') && !playingKey.startsWith('surah:')) {
      const parts = playingKey.split(':');
      return Number(parts[0]);
    }
    return playingSurahNum;
  }, [playingKey, playingSurahNum]);

  const activeRecitingAyahKey = useMemo(() => {
    if (!activeRecitingSurahNumber || !activeRecitingAyahNumber) return null;
    return `${activeRecitingSurahNumber}:${activeRecitingAyahNumber}`;
  }, [activeRecitingSurahNumber, activeRecitingAyahNumber]);

  // Auto-scroll follow active recitation
  useEffect(() => {
    if (!autoFollowRecitation || !activeRecitingAyahKey) return;
    const el = ayahRefs.current.get(activeRecitingAyahKey);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeRecitingAyahKey, autoFollowRecitation]);

  const currentTafsirEntry = useMemo(() => {
    if (!selectedAyah || tafsirEntries.length === 0) return null;
    const exact = tafsirEntries.find((e) => e.ayah === selectedAyah.numberInSurah);
    return exact || null;
  }, [selectedAyah, tafsirEntries]);

  const tafsirParagraphs = useMemo(
    () => formatTafsirParagraphs(currentTafsirEntry?.text || ''),
    [currentTafsirEntry]
  );

  const activeTafsirIsRtl = isTafsirRtl(activeTafsir?.language_name || 'arabic');

  // Audio controls
  const formatAudioTime = (seconds: number): string => {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingKey(null);
    setPlayingSurahNum(null);
    setIsAudioPaused(false);
    setAudioLoadingKey(null);
    setAudioProgress({ currentTime: 0, duration: 0 });
    setAudioModeNotice(null);
  };

  const getAudioElement = (): HTMLAudioElement => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'auto';
    }
    return audioRef.current;
  };

  const playSurahAudio = async (surahNumber: number, overrideReciter?: RiwayahReciter) => {
    const reciter = overrideReciter || activeReciter;
    const clamped = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, Math.round(surahNumber)));
    const key = `surah:${clamped}`;
    const url = buildSurahAudioUrl(reciter, clamped);

    if (audioRef.current) {
      audioRef.current.pause();
    }
    setAudioError(null);
    setAudioModeNotice(null);
    setAudioLoadingKey(key);
    setPlayingSurahNum(clamped);
    setIsAudioPaused(false);
    setAudioProgress({ currentTime: 0, duration: 0 });

    try {
      const audio = getAudioElement();
      audio.src = url;
      audio.onloadedmetadata = () => {
        setAudioProgress({
          currentTime: audio.currentTime || 0,
          duration: Number.isFinite(audio.duration) ? audio.duration : 0,
        });
      };
      audio.ontimeupdate = () => {
        setAudioProgress({
          currentTime: audio.currentTime || 0,
          duration: Number.isFinite(audio.duration) ? audio.duration : 0,
        });
      };
      audio.onended = () => {
        setPlayingKey(null);
        setIsAudioPaused(false);
      };
      audio.onerror = () => {
        setPlayingKey(null);
        setIsAudioPaused(false);
        setAudioLoadingKey(null);
        setAudioError(
          isArabic
            ? `تعذر تشغيل التلاوة من الخادم (${reciter.nameAr}). تأكد من اتصال الإنترنت ثم أعد المحاولة.`
            : `Could not stream audio for ${reciter.nameEn}. Please check your connection and retry.`
        );
      };
      await audio.play();
      setPlayingKey(key);
      setIsAudioPaused(false);
    } catch {
      setPlayingKey(null);
      setIsAudioPaused(false);
      setAudioError(
        isArabic
          ? 'تعذر بدء الصوت تلقائياً. اضغط على زر التشغيل مجدداً.'
          : 'Audio playback could not start automatically. Please tap Play again.'
      );
    } finally {
      setAudioLoadingKey(null);
    }
  };

  const toggleSurahPlayPause = async (surahNumber: number) => {
    const clamped = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, Math.round(surahNumber)));
    const key = `surah:${clamped}`;
    if (playingSurahNum === clamped && playingKey === key && audioRef.current) {
      if (isAudioPaused || audioRef.current.paused) {
        try {
          await audioRef.current.play();
          setIsAudioPaused(false);
        } catch {
          setAudioError(
            isArabic ? 'تعذر استئناف التلاوة.' : 'Could not resume audio playback.'
          );
        }
      } else {
        audioRef.current.pause();
        setIsAudioPaused(true);
      }
      return;
    }
    await playSurahAudio(clamped);
  };

  const handleSeekAudio = (nextTime: number) => {
    if (audioRef.current && Number.isFinite(nextTime)) {
      audioRef.current.currentTime = nextTime;
      setAudioProgress((prev) => ({ ...prev, currentTime: nextTime }));
    }
  };

  const handleSelectReciter = (reciterId: string, shouldPlayImmediately = true) => {
    const nextReciter = getReciterById(reciterId);
    setSelectedReciterId(nextReciter.id);
    setAudioUrls({});
    setAudioError(null);
    try {
      localStorage.setItem(STORAGE_RECITER_ID, nextReciter.id);
    } catch {
      // Ignore storage error
    }
    if (shouldPlayImmediately) {
      const targetSurah =
        playingSurahNum ||
        (subView === 'reader'
          ? selectedAyah?.surahNumber || activeSurahNumber
          : activeSurahNumber || 1);
      void playSurahAudio(targetSurah, nextReciter);
    } else {
      stopAudio();
    }
  };

  const handlePlayAyahAudio = async (ayah: QuranAyah) => {
    const key = `${ayah.surahNumber}:${ayah.numberInSurah}`;
    if (playingKey === key) {
      stopAudio();
      return;
    }

    const cacheKey = `${activeReciter.id}:${ayah.surahNumber}:${ayah.numberInSurah}`;
    setAudioError(null);
    setAudioModeNotice(null);
    setAudioLoadingKey(key);

    try {
      let url = audioUrls[cacheKey];
      if (!url) {
        const surahMeta = surahs.find((s) => s.number === ayah.surahNumber);
        const surahMap = await fetchSurahAudioUrls(
          ayah.surahNumber,
          activeReciter.id,
          undefined,
          surahMeta?.numberOfAyahs || 286
        );
        const entries: Record<string, string> = {};
        for (const [ayahInSurah, audioUrl] of Object.entries(surahMap)) {
          entries[`${activeReciter.id}:${ayah.surahNumber}:${ayahInSurah}`] = audioUrl;
        }
        if (Object.keys(entries).length > 0) {
          setAudioUrls((prev) => ({ ...prev, ...entries }));
        }
        url = surahMap[ayah.numberInSurah];
      }

      // If this Riwayah/reciter uses complete Surah MP3 files (Qalun, Duri, Susi, Shu'bah, Ibn Kathir, etc.),
      // play the full Surah MP3 cleanly instead of failing silently!
      if (!url) {
        setAudioModeNotice(
          isArabic
            ? `تم تشغيل السورة كاملة بصوت ${activeReciter.nameAr} (${activeReciter.riwayahNameAr})`
            : `Playing full Surah recited by ${activeReciter.nameEn} (${activeReciter.riwayahNameEn})`
        );
        await playSurahAudio(ayah.surahNumber);
        return;
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }
      setPlayingSurahNum(ayah.surahNumber);
      setIsAudioPaused(false);

      const audio = getAudioElement();
      audio.src = url;
      audio.onloadedmetadata = () => {
        setAudioProgress({
          currentTime: audio.currentTime || 0,
          duration: Number.isFinite(audio.duration) ? audio.duration : 0,
        });
      };
      audio.ontimeupdate = () => {
        setAudioProgress({
          currentTime: audio.currentTime || 0,
          duration: Number.isFinite(audio.duration) ? audio.duration : 0,
        });
      };
      audio.onended = () => {
        if (continuousRecitation) {
          const idx = activeAyahs.findIndex(
            (a) =>
              a.surahNumber === ayah.surahNumber &&
              a.numberInSurah === ayah.numberInSurah
          );
          if (idx >= 0 && idx < activeAyahs.length - 1) {
            const nextAyah = activeAyahs[idx + 1];
            void handlePlayAyahAudio(nextAyah);
            return;
          }
        }
        setPlayingKey(null);
        setIsAudioPaused(false);
      };
      audio.onerror = () => {
        setPlayingKey(null);
        setAudioLoadingKey(null);
        setAudioError(
          isArabic ? 'تعذر تشغيل صوت الآية.' : 'Could not play Ayah audio.'
        );
      };
      await audio.play();
      setPlayingKey(key);
    } catch {
      // Fallback gracefully to the guaranteed full-Surah MP3 for this reciter & Riwayah
      await playSurahAudio(ayah.surahNumber);
    } finally {
      setAudioLoadingKey(null);
    }
  };

  const startContinuousRecitation = (fromAyah?: QuranAyah) => {
    if (activeAyahs.length === 0) return;
    const startAyah = fromAyah || selectedAyah || activeAyahs[0];
    setContinuousRecitation(true);
    setAutoFollowRecitation(true);
    void handlePlayAyahAudio(startAyah);
  };

  // Actions
  const openSurah = (surahNum: number) => {
    const clamped = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, surahNum));
    setActiveSurahNumber(clamped);
    setReaderSource('surah');
    setSelectedAyah(null);
    setSubView('reader');
  };

  const openPage = (pageNum: number) => {
    const clamped = normalizePageNumber(pageNum);
    setActivePageNumber(clamped);
    setPageJumpInput(String(clamped));
    setReaderSource('page');
    setSelectedAyah(null);
    setSubView('reader');
  };

  const handleSelectAyah = (ayah: QuranAyah, scrollToTafsir = false) => {
    setSelectedAyah(ayah);
    if (scrollToTafsir && tafsirPanelRef.current && window.innerWidth < 1024) {
      tafsirPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStepAyah = (delta: number) => {
    if (!selectedAyah || activeAyahs.length === 0) return;
    const idx = activeAyahs.findIndex(
      (a) => a.surahNumber === selectedAyah.surahNumber && a.numberInSurah === selectedAyah.numberInSurah
    );
    if (idx === -1) return;
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < activeAyahs.length) {
      setSelectedAyah(activeAyahs[nextIdx]);
    }
  };

  const handleToggleMarkCompleted = () => {
    if (readerSource === 'page') {
      const p = activePageNumber;
      if (khatmaPages.includes(p)) {
        onSetKhatmaPages(khatmaPages.filter((x) => x !== p));
      } else {
        onSetKhatmaPages([...khatmaPages, p].sort((a, b) => a - b));
      }
      return;
    }
    // In Surah mode, mark all Mushaf pages covered by this Surah
    const pages = Array.from(new Set(activeAyahs.map((a) => a.page).filter(Boolean)));
    if (pages.length === 0) return;
    const allMarked = pages.every((p) => khatmaPages.includes(p));
    if (allMarked) {
      onSetKhatmaPages(khatmaPages.filter((x) => !pages.includes(x)));
    } else {
      const merged = new Set([...khatmaPages, ...pages]);
      onSetKhatmaPages(Array.from(merged).sort((a, b) => a - b));
    }
  };

  const isCurrentCompleted = useMemo(() => {
    if (readerSource === 'page') {
      return khatmaPages.includes(activePageNumber);
    }
    const pages = Array.from(new Set(activeAyahs.map((a) => a.page).filter(Boolean)));
    return pages.length > 0 && pages.every((p) => khatmaPages.includes(p));
  }, [readerSource, activePageNumber, activeAyahs, khatmaPages]);

  const formatLangLabel = (langKey: string): string => {
    const key = langKey.toLowerCase();
    if (isArabic) return LANGUAGE_LABELS_AR[key] || langKey;
    return langKey.charAt(0).toUpperCase() + langKey.slice(1);
  };

  const tafsirDisplayTitle = (ed: TafsirEdition | undefined): string => {
    if (!ed) return '';
    if (isArabic && ed.nameAr) return ed.nameAr;
    return ed.name;
  };

  const cardSurface = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800 text-amber-50'
    : 'bg-white border border-emerald-100 text-emerald-950';

  const khatmaPercent = Math.min(100, Math.round((khatmaPages.length / TOTAL_QURAN_PAGES) * 100));

  return (
    <div className="space-y-5">
      {/* Top Quran Header & Sub-Navigation */}
      <div className={`p-5 rounded-2xl shadow-md space-y-4 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-amber-500 shrink-0" />
              <span>{labels.title}</span>
            </h2>
            <p className={`text-xs mt-1 ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
              {isArabic
                ? `المصحف الشريف كاملاً • 114 سورة • 604 صفحات • ${tafsirEditions.length} تفسيراً معتمداً`
                : `Complete Madani Mushaf • 114 Surahs • 604 Pages • ${tafsirEditions.length} Tafsirs`}
            </p>
          </div>
          <div className="text-end">
            <span className="text-xs font-bold text-amber-500 block">
              {labels.completedPages}:{' '}
              <span dir="ltr">
                {khatmaPages.length} / {TOTAL_QURAN_PAGES} ({khatmaPercent}%)
              </span>
            </span>
            <div className="w-40 h-2 mt-1 rounded-full bg-emerald-950/30 overflow-hidden border border-emerald-500/20">
              <div
                className="h-full bg-amber-500 transition-all"
                style={{ width: `${khatmaPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Mode Switcher + Jump to Page */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-500/15">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setSubView('index');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition border ${
                subView === 'index'
                  ? 'bg-amber-500 text-emerald-950 border-amber-400'
                  : darkMode
                    ? 'bg-emerald-950/60 text-emerald-100 border-emerald-800 hover:border-amber-500/50'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>{isArabic ? 'فهرس السور (114)' : 'Surah Index (114)'}</span>
            </button>

            <button
              type="button"
              onClick={() => openPage(activePageNumber)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition border ${
                subView === 'reader' && readerSource === 'page'
                  ? 'bg-amber-500 text-emerald-950 border-amber-400'
                  : darkMode
                    ? 'bg-emerald-950/60 text-emerald-100 border-emerald-800 hover:border-amber-500/50'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isArabic ? 'تصفح المصحف بالصفحة' : 'Read by Page (604)'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                stopAudio();
                setSubView('tafsirs');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition border ${
                subView === 'tafsirs'
                  ? 'bg-amber-500 text-emerald-950 border-amber-400'
                  : darkMode
                    ? 'bg-emerald-950/60 text-emerald-100 border-emerald-800 hover:border-amber-500/50'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <Library className="w-3.5 h-3.5" />
              <span>
                {isArabic
                  ? `مكتبة التفاسير (${tafsirEditions.length})`
                  : `All Tafsirs (${tafsirEditions.length})`}
              </span>
            </button>

            {/* Riwayah & Qira'ah Selector Button */}
            <button
              type="button"
              onClick={() => {
                setSelectedModalRiwayahId(activeReciter.riwayahId);
                setShowRiwayahModal(true);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition border ${
                showRiwayahModal
                  ? 'bg-amber-500 text-emerald-950 border-amber-400'
                  : darkMode
                    ? 'bg-emerald-950/60 text-amber-300 border-amber-500/40 hover:border-amber-400'
                    : 'bg-amber-50/90 text-emerald-950 border-amber-300 hover:bg-amber-100'
              }`}
              title={isArabic ? 'اختيار الرواية والقارئ' : 'Select Riwayah & Reciter'}
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{isArabic ? activeRiwayah.nameAr : activeRiwayah.nameEn}</span>
              <span className="text-[10px] opacity-75 hidden sm:inline">
                • {isArabic ? activeReciter.nameAr : activeReciter.nameEn}
              </span>
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              openPage(Number(pageJumpInput));
            }}
            className="flex items-center gap-1.5"
          >
            <label htmlFor="mushaf-page-jump" className="text-xs opacity-80 whitespace-nowrap">
              {isArabic ? 'صفحة:' : 'Page:'}
            </label>
            <input
              id="mushaf-page-jump"
              type="number"
              min={1}
              max={TOTAL_QURAN_PAGES}
              value={pageJumpInput}
              onChange={(e) => setPageJumpInput(e.target.value)}
              className={`w-16 px-2 py-1.5 rounded-lg text-xs text-center border focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-700 text-amber-50'
                  : 'bg-white border-emerald-300 text-emerald-950'
              }`}
              dir="ltr"
            />
            <button
              type="submit"
              className="px-2.5 py-1.5 rounded-lg bg-emerald-800 text-amber-200 hover:bg-emerald-700 text-xs font-bold transition"
            >
              {isArabic ? 'انتقل' : 'Go'}
            </button>
          </form>
        </div>
      </div>

      {/* ================= PERSISTENT SURAH AUDIO PLAYER BAR ================= */}
      {(subView === 'reader' || playingSurahNum !== null) && (() => {
        const playerSurahNum =
          playingSurahNum ||
          (readerSource === 'page' && selectedAyah?.surahNumber
            ? selectedAyah.surahNumber
            : activeSurahNumber);
        const playerSurahMeta =
          surahs.find((s) => s.number === playerSurahNum) || surahs[0];
        const isCurrentSurahLoaded =
          playingSurahNum === playerSurahNum && playingKey === `surah:${playerSurahNum}`;
        const isSurahActuallyPlaying = isCurrentSurahLoaded && !isAudioPaused;
        const isSurahBuffering = audioLoadingKey === `surah:${playerSurahNum}`;

        return (
          <div
            data-testid="quran-audio-player-bar"
            className={`p-4 rounded-2xl shadow-md border space-y-2.5 ${
              darkMode
                ? 'bg-emerald-950/90 border-amber-500/40 text-amber-50'
                : 'bg-emerald-950 border-amber-500/40 text-amber-50'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  data-testid="quran-surah-play-btn"
                  onClick={() => void toggleSurahPlayPause(playerSurahNum)}
                  aria-label={
                    isSurahActuallyPlaying
                      ? isArabic
                        ? 'إيقاف تلاوة السورة مؤقتاً'
                        : 'Pause Surah Recitation'
                      : isArabic
                        ? `تشغيل تلاوة ${formatSurahTitleAr(playerSurahMeta.name)}`
                        : `Play ${playerSurahMeta.englishName}`
                  }
                  className="w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 flex items-center justify-center font-bold transition shadow shrink-0"
                >
                  {isSurahBuffering ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : isSurahActuallyPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={playerSurahNum <= 1}
                    onClick={() => void playSurahAudio(Math.max(1, playerSurahNum - 1))}
                    aria-label={isArabic ? 'السورة السابقة صوتياً' : 'Previous Surah Audio'}
                    className="p-2 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-amber-200 disabled:opacity-40 transition"
                  >
                    {isArabic ? <SkipForward className="w-4 h-4" /> : <SkipBack className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    disabled={playerSurahNum >= TOTAL_QURAN_SURAHS}
                    onClick={() => void playSurahAudio(Math.min(TOTAL_QURAN_SURAHS, playerSurahNum + 1))}
                    aria-label={isArabic ? 'السورة التالية صوتياً' : 'Next Surah Audio'}
                    className="p-2 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-amber-200 disabled:opacity-40 transition"
                  >
                    {isArabic ? <SkipBack className="w-4 h-4" /> : <SkipForward className="w-4 h-4" />}
                  </button>
                  {(playingKey !== null || playingSurahNum !== null) && (
                    <button
                      type="button"
                      onClick={stopAudio}
                      aria-label={isArabic ? 'إيقاف التلاوة' : 'Stop Audio'}
                      className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 transition"
                    >
                      <Square className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-amber-300 truncate">
                    {isArabic
                      ? `${formatSurahTitleAr(playerSurahMeta.name)} — ${activeReciter.nameAr}`
                      : `${playerSurahMeta.number}. ${playerSurahMeta.englishName} — ${activeReciter.nameEn}`}
                  </div>
                  <div className="text-[11px] text-emerald-200/80 truncate">
                    {isArabic
                      ? `${activeRiwayah.nameAr} (${activeRiwayah.qiraahAr})`
                      : `${activeRiwayah.nameEn} (${activeRiwayah.qiraahEn})`}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Active Reciting Verse Tracker Pill */}
                {activeRecitingAyahNumber && (
                  <button
                    type="button"
                    onClick={() => {
                      if (activeRecitingAyahKey) {
                        ayahRefs.current.get(activeRecitingAyahKey)?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                        });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-xs shadow transition shrink-0"
                    title={isArabic ? 'انقر للانتقال للآية التي تُتلى حالياً' : 'Click to jump to currently recited Ayah'}
                  >
                    <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                    <span>
                      {isArabic
                        ? `تتبع التلاوة: الآية ﴿${toArabicDigits(activeRecitingAyahNumber)}﴾`
                        : `Tracking Ayah ${activeRecitingAyahNumber}`}
                    </span>
                  </button>
                )}

                {/* Auto-Follow Toggle */}
                <button
                  type="button"
                  onClick={() => setAutoFollowRecitation((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 shrink-0 ${
                    autoFollowRecitation
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-emerald-900/60 text-amber-200 border-emerald-700 hover:border-amber-400'
                  }`}
                  title={isArabic ? 'تفعيل أو إيقاف التمرير التلقائي مع التلاوة' : 'Toggle auto-scroll with recitation'}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>
                    {autoFollowRecitation
                      ? isArabic
                        ? 'التتبع التلقائي: مفعّل'
                        : 'Auto-Follow: ON'
                      : isArabic
                      ? 'التتبع التلقائي: معطّل'
                      : 'Auto-Follow: OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedModalRiwayahId(activeReciter.riwayahId);
                    setShowRiwayahModal(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5 shrink-0 transition"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isArabic ? 'تغيير القارئ والرواية' : 'Change Reciter / Riwayah'}</span>
                </button>
              </div>
            </div>

            {/* Seek / Time Progress */}
            {audioProgress.duration > 0 && (
              <div className="flex items-center gap-2.5 text-[11px] font-mono text-emerald-200" dir="ltr">
                <span className="w-11 text-right">{formatAudioTime(audioProgress.currentTime)}</span>
                <input
                  type="range"
                  aria-label={isArabic ? 'شريط التقديم الصوتي' : 'Audio Seek Bar'}
                  min={0}
                  max={Math.max(1, Math.floor(audioProgress.duration))}
                  value={Math.min(Math.floor(audioProgress.duration), Math.floor(audioProgress.currentTime))}
                  onChange={(e) => handleSeekAudio(Number(e.target.value))}
                  className="flex-1 accent-amber-500 h-1.5 cursor-pointer"
                />
                <span className="w-11">{formatAudioTime(audioProgress.duration)}</span>
              </div>
            )}

            {audioModeNotice && (
              <p className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg px-2.5 py-1">
                {audioModeNotice}
              </p>
            )}

            {audioError && (
              <p className="text-xs text-red-300 bg-red-500/15 border border-red-500/30 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{audioError}</span>
              </p>
            )}
          </div>
        );
      })()}

      {/* ================= VIEW 1: ALL 114 SURAHS INDEX ================= */}
      {subView === 'index' && (
        <div className={`p-5 rounded-2xl shadow-md space-y-4 ${cardSurface}`}>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-emerald-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="text"
                value={surahQuery}
                onChange={(e) => setSurahQuery(e.target.value)}
                placeholder={
                  isArabic ? 'ابحث باسم السورة أو رقمها...' : 'Search surah name or number...'
                }
                className={`w-full ps-9 pe-3 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-50 placeholder-emerald-400/60'
                    : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 placeholder-emerald-700/50'
                }`}
              />
            </div>

            <div className="flex items-center gap-1.5">
              {(['all', 'Meccan', 'Medinan'] as const).map((rev) => (
                <button
                  key={rev}
                  type="button"
                  onClick={() => setRevelationFilter(rev)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
                    revelationFilter === rev
                      ? 'bg-emerald-900 text-amber-300 border-amber-500/60'
                      : darkMode
                        ? 'bg-emerald-950/50 text-emerald-200 border-emerald-800 hover:border-amber-500/40'
                        : 'bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {rev === 'all'
                    ? isArabic
                      ? `الكل (${surahs.length})`
                      : `All (${surahs.length})`
                    : rev === 'Meccan'
                      ? isArabic
                        ? 'مكية'
                        : 'Meccan'
                      : isArabic
                        ? 'مدنية'
                        : 'Medinan'}
                </button>
              ))}
            </div>
          </div>

          {surahsLoading && surahs.length < TOTAL_QURAN_SURAHS && (
            <div className="flex items-center gap-2 text-xs text-amber-500">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{isArabic ? 'جاري تحميل فهرس الـ 114 سورة...' : 'Loading all 114 Surahs...'}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredSurahs.map((surah) => {
              const titleAr = formatSurahTitleAr(surah.name);
              const revLabel =
                surah.revelationType === 'Meccan'
                  ? isArabic
                    ? 'مكية'
                    : 'Meccan'
                  : isArabic
                    ? 'مدنية'
                    : 'Medinan';
              const isPlayingThis =
                playingKey === `surah:${surah.number}` && !isAudioPaused;
              const isBufferingThis = audioLoadingKey === `surah:${surah.number}`;
              return (
                <div
                  key={surah.number}
                  className={`p-3 rounded-xl border transition flex items-center justify-between gap-2 ${
                    darkMode
                      ? 'bg-emerald-950/60 border-emerald-800 hover:border-amber-400'
                      : 'bg-emerald-950 border-emerald-900 hover:border-amber-400'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => openSurah(surah.number)}
                    className="flex-1 min-w-0 flex items-center justify-between text-start gap-2.5 p-1"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-300 font-bold flex items-center justify-center border border-amber-500/30 text-xs shrink-0">
                        {surah.number}
                      </div>
                      <div className="min-w-0">
                        <h4 className={`font-bold text-amber-50 truncate ${isArabic ? 'font-arabic text-lg leading-snug' : 'text-sm'}`}>
                          {isArabic ? titleAr : surah.englishName}
                        </h4>
                        <p className="text-[11px] text-emerald-200/80 truncate">
                          {isArabic
                            ? `${revLabel} • ${surah.numberOfAyahs} آية`
                            : `${revLabel} • ${surah.numberOfAyahs} Ayahs`}
                        </p>
                      </div>
                    </div>
                    <span className="text-xl font-arabic text-amber-300 shrink-0" dir="rtl">
                      {surah.name.replace(/^سُورَةُ\s+|^سورة\s+/, '')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleSurahPlayPause(surah.number)}
                    aria-label={
                      isPlayingThis
                        ? isArabic
                          ? `إيقاف ${titleAr}`
                          : `Pause ${surah.englishName}`
                        : isArabic
                          ? `تشغيل ${titleAr}`
                          : `Play ${surah.englishName}`
                    }
                    title={
                      isArabic
                        ? `استماع (${activeReciter.nameAr} - ${activeRiwayah.nameAr})`
                        : `Listen (${activeReciter.nameEn})`
                    }
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition border ${
                      isPlayingThis
                        ? 'bg-amber-500 text-emerald-950 border-amber-400'
                        : 'bg-emerald-900/90 text-amber-300 border-emerald-700 hover:bg-amber-500 hover:text-emerald-950'
                    }`}
                  >
                    {isBufferingThis ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : isPlayingThis ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {filteredSurahs.length === 0 && (
            <p className="text-center text-sm opacity-75 py-8">
              {isArabic ? 'لم يتم العثور على سور مطابقة للبحث.' : 'No Surahs match your search.'}
            </p>
          )}
        </div>
      )}

      {/* ================= VIEW 2: ALL TAFSIRS LIBRARY (155 EDITIONS) ================= */}
      {subView === 'tafsirs' && (
        <div className={`p-5 rounded-2xl shadow-md space-y-4 ${cardSurface}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Library className="w-5 h-5 text-amber-500" />
                <span>
                  {isArabic
                    ? 'مكتبة التفاسير الكاملة'
                    : 'Complete Classical & Modern Tafsir Library'}
                </span>
              </h3>
              <p className={`text-xs mt-1 ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
                {isArabic
                  ? 'اختر أي تفسير لفتحه مباشرة بجانب المصحف الشريف (أكثر من 80 تفسيراً عربياً وعشرات التفاسير المترجمة).'
                  : 'Select any Tafsir edition to read it directly beside the Quran text across all 114 Surahs.'}
              </p>
            </div>
            {tafsirCatalogLoading && (
              <span className="inline-flex items-center gap-1.5 text-xs text-amber-500">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{isArabic ? 'جاري تحديث القائمة...' : 'Updating catalog...'}</span>
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-emerald-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="text"
                value={tafsirQuery}
                onChange={(e) => setTafsirQuery(e.target.value)}
                placeholder={
                  isArabic
                    ? 'ابحث عن تفسير (مثال: ابن كثير، الطبري، القرطبي، ابن عاشور، التحرير، الرازي)...'
                    : 'Search Tafsir (e.g. Ibn Kathir, Tabari, Qurtubi, Saadi, Jalalayn, Ibn Ashur)...'
                }
                className={`w-full ps-9 pe-3 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-50 placeholder-emerald-400/60'
                    : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 placeholder-emerald-700/50'
                }`}
              />
            </div>

            <select
              aria-label={isArabic ? 'تصفية التفاسير حسب اللغة' : 'Filter Tafsirs by language'}
              value={tafsirLangFilter}
              onChange={(e) => setTafsirLangFilter(e.target.value)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-700 text-amber-100'
                  : 'bg-white border-emerald-300 text-emerald-950'
              }`}
            >
              <option value="all">
                {isArabic
                  ? `كل اللغات (${tafsirEditions.length})`
                  : `All Languages (${tafsirEditions.length})`}
              </option>
              {availableTafsirLanguages.map(([langName, count]) => (
                <option key={langName} value={langName}>
                  {formatLangLabel(langName)} ({count})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[600px] overflow-y-auto pe-1">
            {filteredTafsirs.map((ed) => {
              const isSelected = ed.slug === selectedTafsirSlug;
              return (
                <button
                  type="button"
                  key={ed.slug}
                  onClick={() => {
                    setSelectedTafsirSlug(ed.slug);
                    setSubView('reader');
                  }}
                  className={`p-4 rounded-xl border text-start transition flex flex-col gap-1.5 ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-500 ring-1 ring-amber-400'
                      : darkMode
                        ? 'bg-emerald-950/60 border-emerald-800 hover:border-amber-400/70'
                        : 'bg-emerald-50/40 border-emerald-200 hover:border-amber-500/70 hover:bg-emerald-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-sm leading-snug">
                      {tafsirDisplayTitle(ed)}
                    </h4>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-semibold shrink-0 ${
                        ed.language_name === 'arabic'
                          ? 'bg-emerald-800 text-amber-300'
                          : 'bg-slate-600/20 text-current'
                      }`}
                    >
                      {formatLangLabel(ed.language_name)}
                    </span>
                  </div>
                  <p className={`text-xs ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
                    {ed.author_name}
                  </p>
                  {isArabic && ed.nameAr && (
                    <p className="text-[11px] opacity-60 truncate" dir="ltr">
                      {ed.name}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= VIEW 3: FULL MUSHAF READER + INTEGRATED TAFSIR ================= */}
      {subView === 'reader' && (
        <div className="space-y-4">
          {/* Reader Toolbar */}
          <div className={`p-4 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-3 ${cardSurface}`}>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  stopAudio();
                  setSubView('index');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1 transition ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-200 hover:border-amber-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                {isArabic ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
                <span>{isArabic ? 'الفهرس' : 'Index'}</span>
              </button>

              <button
                type="button"
                disabled={readerSource === 'surah' ? activeSurahNumber <= 1 : activePageNumber <= 1}
                onClick={() =>
                  readerSource === 'surah'
                    ? openSurah(activeSurahNumber - 1)
                    : openPage(activePageNumber - 1)
                }
                className={`p-1.5 rounded-lg border transition disabled:opacity-40 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-200 hover:border-amber-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                }`}
                aria-label={isArabic ? 'السابق' : 'Previous'}
                title={
                  readerSource === 'surah'
                    ? isArabic
                      ? 'السورة السابقة'
                      : 'Previous Surah'
                    : isArabic
                      ? 'الصفحة السابقة'
                      : 'Previous Page'
                }
              >
                {isArabic ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>

              <div className="px-2">
                {readerSource === 'surah' && surahContent ? (
                  <div className={`font-bold text-amber-500 ${isArabic ? 'font-arabic text-lg leading-none' : 'text-sm'}`}>
                    {isArabic
                      ? formatSurahTitleAr(surahContent.meta.name)
                      : `${surahContent.meta.number}. ${surahContent.meta.englishName}`}
                  </div>
                ) : (
                  <div className="text-sm font-bold text-amber-500">
                    {isArabic
                      ? `صفحة ${activePageNumber} من ${TOTAL_QURAN_PAGES}`
                      : `Page ${activePageNumber} of ${TOTAL_QURAN_PAGES}`}
                  </div>
                )}
              </div>

              <button
                type="button"
                disabled={
                  readerSource === 'surah'
                    ? activeSurahNumber >= TOTAL_QURAN_SURAHS
                    : activePageNumber >= TOTAL_QURAN_PAGES
                }
                onClick={() =>
                  readerSource === 'surah'
                    ? openSurah(activeSurahNumber + 1)
                    : openPage(activePageNumber + 1)
                }
                className={`p-1.5 rounded-lg border transition disabled:opacity-40 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-200 hover:border-amber-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                }`}
                aria-label={isArabic ? 'التالي' : 'Next'}
                title={
                  readerSource === 'surah'
                    ? isArabic
                      ? 'السورة التالية'
                      : 'Next Surah'
                    : isArabic
                      ? 'الصفحة التالية'
                      : 'Next Page'
                }
              >
                {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Layout toggle */}
              <div className="flex rounded-lg overflow-hidden border border-emerald-600/40 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setReaderLayout('mushaf')}
                  className={`px-2.5 py-1.5 transition ${
                    readerLayout === 'mushaf'
                      ? 'bg-amber-500 text-emerald-950'
                      : darkMode
                        ? 'bg-emerald-950 text-emerald-200'
                        : 'bg-emerald-50 text-emerald-900'
                  }`}
                >
                  {isArabic ? 'المصحف' : 'Mushaf'}
                </button>
                <button
                  type="button"
                  onClick={() => setReaderLayout('verses')}
                  className={`px-2.5 py-1.5 transition ${
                    readerLayout === 'verses'
                      ? 'bg-amber-500 text-emerald-950'
                      : darkMode
                        ? 'bg-emerald-950 text-emerald-200'
                        : 'bg-emerald-50 text-emerald-900'
                  }`}
                >
                  {isArabic ? 'آية بآية' : 'Verses'}
                </button>
              </div>

              {/* Tajweed Color-Coding Toggle (self-test hide/show) */}
              <button
                type="button"
                onClick={() => setTajweedColorMode((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold transition ${
                  tajweedColorMode
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : darkMode
                    ? 'bg-emerald-950 text-amber-200 border-emerald-700 hover:border-amber-400'
                    : 'bg-white text-emerald-900 border-emerald-300 hover:bg-emerald-50'
                }`}
              >
                {tajweedColorMode
                  ? isArabic
                    ? 'إخفاء ألوان التجويد (اختبار)'
                    : 'Hide Tajweed Colors'
                  : isArabic
                  ? 'إظهار تلوين التجويد'
                  : 'Show Tajweed Colors'}
              </button>

              {/* Play & Track Recitation Button */}
              <button
                type="button"
                onClick={() => startContinuousRecitation()}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-xs flex items-center gap-1.5 transition shadow"
                title={isArabic ? 'بدء التلاوة المتواصلة وتتبع الآيات تلقائياً' : 'Start continuous verse recitation & tracking'}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isArabic ? 'تتبع التلاوة آية بآية' : 'Track Recitation'}</span>
              </button>

              {/* Auto-Follow Toggle in Reader Toolbar */}
              <button
                type="button"
                onClick={() => setAutoFollowRecitation((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold transition flex items-center gap-1 ${
                  autoFollowRecitation
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : darkMode
                    ? 'bg-emerald-950 text-amber-200 border-emerald-700'
                    : 'bg-white text-emerald-900 border-emerald-300'
                }`}
                title={isArabic ? 'التمرير التلقائي مع تلاوة الآيات' : 'Auto-scroll following the recitation'}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>
                  {autoFollowRecitation
                    ? isArabic
                      ? 'التتبع: مفعّل'
                      : 'Follow: ON'
                    : isArabic
                    ? 'التتبع: معطّل'
                    : 'Follow: OFF'}
                </span>
              </button>

              {/* Font size */}
              <div className="flex items-center gap-1 border border-emerald-600/40 rounded-lg px-1.5 py-1 text-xs">
                <button
                  type="button"
                  onClick={() => setFontSize((s) => Math.max(20, s - 2))}
                  className="px-1.5 font-bold hover:text-amber-500"
                  aria-label={isArabic ? 'تصغير خط المصحف' : 'Decrease Quran font size'}
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize((s) => Math.min(44, s + 2))}
                  className="px-1.5 font-bold hover:text-amber-500"
                  aria-label={isArabic ? 'تكبير خط المصحف' : 'Increase Quran font size'}
                >
                  A+
                </button>
              </div>

              {/* Translation toggle */}
              <button
                type="button"
                onClick={() => setShowTranslation((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                  showTranslation
                    ? 'bg-emerald-800 text-amber-300 border-amber-500/50'
                    : darkMode
                      ? 'bg-emerald-950 text-emerald-200 border-emerald-800'
                      : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                }`}
              >
                {isArabic ? 'الترجمة' : 'EN'}
              </button>

              {/* Mark Khatma completed */}
              <button
                type="button"
                onClick={handleToggleMarkCompleted}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 border transition ${
                  isCurrentCompleted
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : 'bg-amber-500 text-emerald-950 border-amber-400 hover:bg-amber-400'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {isCurrentCompleted
                    ? isArabic
                      ? 'مكتمل ✓'
                      : 'Completed ✓'
                    : labels.markCompleted}
                </span>
              </button>

              <a
                href={buildQuranComUrl(selectedAyah?.surahNumber || activeSurahNumber, isArabic)}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-1.5 rounded-lg border transition ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:border-amber-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                }`}
                title="Quran.com"
                aria-label={isArabic ? 'فتح على موقع Quran.com' : 'Open on Quran.com'}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Main Split Layout: Mushaf Book + Integrated Tafsir Reader */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* MUSHAF BOOK COLUMN */}
            <div className="lg:col-span-7 space-y-3">
              <div
                className={`rounded-3xl p-5 sm:p-7 shadow-lg border-2 ${
                  darkMode
                    ? 'bg-[#07261d] border-amber-500/40 text-amber-50'
                    : 'bg-[#fdfaf1] border-amber-600/40 text-emerald-950'
                }`}
              >
                {/* Mushaf Page Top Strip */}
                <div className="flex items-center justify-between text-xs pb-3 mb-4 border-b border-amber-500/30 font-semibold text-amber-600 dark:text-amber-300">
                  <span>
                    {readerSource === 'surah' && surahContent
                      ? `${surahContent.meta.revelationType === 'Meccan' ? (isArabic ? 'مكية' : 'Meccan') : isArabic ? 'مدنية' : 'Medinan'} • ${surahContent.meta.numberOfAyahs} ${isArabic ? 'آية' : 'Ayahs'}`
                      : pageContent
                        ? `${isArabic ? 'الجزء' : 'Juz'} ${pageContent.juz}`
                        : ''}
                  </span>
                  <span className="font-arabic text-base">
                    {readerSource === 'surah' && surahContent
                      ? formatSurahTitleAr(surahContent.meta.name)
                      : `${isArabic ? 'صفحة' : 'Page'} ${activePageNumber}`}
                  </span>
                  <span>
                    {activeAyahs[0]
                      ? `${isArabic ? 'صفحة' : 'Page'} ${activeAyahs[0].page} • ${isArabic ? 'الجزء' : 'Juz'} ${activeAyahs[0].juz}`
                      : ''}
                  </span>
                </div>

                {readerLoading && (
                  <div className="py-16 flex flex-col items-center justify-center gap-3 text-amber-500">
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <p className="text-sm font-semibold">
                      {isArabic ? 'جاري تحميل الآيات بالرسم العثماني...' : 'Loading Uthmani Quran text...'}
                    </p>
                  </div>
                )}

                {readerError && !readerLoading && (
                  <div className="py-10 text-center space-y-3">
                    <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
                    <p className="text-sm">{readerError}</p>
                    <button
                      type="button"
                      onClick={() => setReaderRetryTick((t) => t + 1)}
                      className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs inline-flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{isArabic ? 'إعادة المحاولة' : 'Retry'}</span>
                    </button>
                  </div>
                )}

                {/* MUSHAF FLOW MODE */}
                {!readerLoading && !readerError && readerLayout === 'mushaf' && activeAyahs.length > 0 && (
                  <div className="space-y-4">
                    {tajweedColorMode && (
                      <TajweedColorLegend
                        isArabic={isArabic}
                        darkMode={darkMode}
                        activeFilter={tajweedFilterRule}
                        onSelectFilter={setTajweedFilterRule}
                        onToggleEnabled={() => setTajweedColorMode((v) => !v)}
                        enabled={tajweedColorMode}
                      />
                    )}
                    {/* Bismillah banner for Surah view (except Surah 1 where it is Ayah 1, and Surah 9) */}
                    {readerSource === 'surah' &&
                      activeSurahNumber !== 1 &&
                      activeSurahNumber !== 9 && (
                        <p
                          className="text-center font-arabic text-2xl sm:text-3xl text-amber-600 dark:text-amber-300 py-2"
                          dir="rtl"
                        >
                          {BISMILLAH_TEXT}
                        </p>
                      )}

                    <p
                      className="font-arabic text-justify leading-[2.45] tracking-normal"
                      dir="rtl"
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {activeAyahs.map((ayah) => {
                        const isSelected =
                          selectedAyah?.surahNumber === ayah.surahNumber &&
                          selectedAyah?.numberInSurah === ayah.numberInSurah;
                        const showInlineSurahHeader =
                          readerSource === 'page' && ayah.numberInSurah === 1;
                        const isThisAyahReciting =
                          activeRecitingAyahNumber === ayah.numberInSurah &&
                          activeRecitingSurahNumber === ayah.surahNumber &&
                          (playingKey !== null || isAudioPaused);
                        const ayahKey = `${ayah.surahNumber}:${ayah.numberInSurah}`;

                        return (
                          <React.Fragment key={ayahKey}>
                            {showInlineSurahHeader && (
                              <span className="block my-4 py-2.5 px-4 rounded-xl bg-emerald-950 text-amber-300 border border-amber-500/40 text-center text-xl">
                                <span className="block">{formatSurahTitleAr(ayah.surahNameAr || '')}</span>
                                {ayah.surahNumber !== 1 && ayah.surahNumber !== 9 && (
                                  <span className="block mt-1 text-lg text-amber-100">
                                    {BISMILLAH_TEXT}
                                  </span>
                                )}
                              </span>
                            )}
                            <button
                              type="button"
                              ref={(el) => {
                                if (el) ayahRefs.current.set(ayahKey, el);
                                else ayahRefs.current.delete(ayahKey);
                              }}
                              onClick={() => handleSelectAyah(ayah, true)}
                              className={`inline text-right rounded-xl px-1.5 py-0.5 transition-all duration-200 cursor-pointer ${
                                isThisAyahReciting
                                  ? darkMode
                                    ? 'bg-amber-400/30 text-amber-100 ring-2 ring-amber-400 shadow-xl font-bold'
                                    : 'bg-amber-100 text-emerald-950 ring-2 ring-amber-500 shadow-md font-bold'
                                  : isSelected
                                  ? darkMode
                                    ? 'bg-amber-500/25 text-amber-100 ring-1 ring-amber-400/40'
                                    : 'bg-amber-200/75 text-emerald-950 ring-1 ring-amber-400'
                                  : darkMode
                                    ? 'hover:bg-emerald-800/60'
                                    : 'hover:bg-amber-100/70'
                              }`}
                              title={
                                isArabic
                                  ? `الآية ${ayah.numberInSurah} • انقر للتفسير أو التلاوة`
                                  : `Ayah ${ayah.numberInSurah} • Click for Tafsir`
                              }
                            >
                              {isThisAyahReciting && (
                                <span
                                  className="inline-flex items-center gap-1 mx-1 px-2 py-0.5 rounded-full bg-amber-500 text-emerald-950 text-[10px] font-black animate-pulse align-middle"
                                  aria-label={isArabic ? 'يتلو الآن' : 'Reciting'}
                                >
                                  <Volume2 className="w-3 h-3" />
                                  <span>{isArabic ? 'يتلو الآن' : 'Reciting'}</span>
                                </span>
                              )}
                              <TajweedColoredText
                                text={ayah.text}
                                enabled={tajweedColorMode}
                                darkMode={darkMode}
                                filterRule={tajweedFilterRule}
                                isArabic={isArabic}
                              />{' '}
                              <span className="text-amber-600 dark:text-amber-400 text-[0.78em] font-semibold mx-0.5 whitespace-nowrap">
                                ﴿{toArabicDigits(ayah.numberInSurah)}﴾
                              </span>{' '}
                            </button>
                          </React.Fragment>
                        );
                      })}
                    </p>

                    <p className="text-[11px] text-center opacity-70 pt-3 border-t border-amber-500/25">
                      {isArabic
                        ? 'انقر على أي آية لعرض تفسيرها، أو استخدم زر تتبع التلاوة لمتابعة القراءة تلقائياً.'
                        : 'Click any verse for Tafsir, or use Track Recitation for automatic synchronized reading.'}
                    </p>
                  </div>
                )}

                {/* VERSE-BY-VERSE MODE */}
                {!readerLoading && !readerError && readerLayout === 'verses' && activeAyahs.length > 0 && (
                  <div className="divide-y divide-amber-500/20">
                    {readerSource === 'surah' &&
                      activeSurahNumber !== 1 &&
                      activeSurahNumber !== 9 && (
                        <p
                          className="text-center font-arabic text-2xl sm:text-3xl text-amber-600 dark:text-amber-300 pb-4"
                          dir="rtl"
                        >
                          {BISMILLAH_TEXT}
                        </p>
                      )}

                    {activeAyahs.map((ayah) => {
                      const isSelected =
                        selectedAyah?.surahNumber === ayah.surahNumber &&
                        selectedAyah?.numberInSurah === ayah.numberInSurah;
                      const audioKey = `${ayah.surahNumber}:${ayah.numberInSurah}`;
                      const isPlaying = playingKey === audioKey;
                      const isAudioLoading = audioLoadingKey === audioKey;
                      const isThisAyahReciting =
                        activeRecitingAyahNumber === ayah.numberInSurah &&
                        activeRecitingSurahNumber === ayah.surahNumber &&
                        (playingKey !== null || isAudioPaused);

                      return (
                        <div
                          key={audioKey}
                          ref={(el) => {
                            if (el) ayahRefs.current.set(audioKey, el);
                            else ayahRefs.current.delete(audioKey);
                          }}
                          className={`py-4 px-3 rounded-2xl transition-all duration-200 border-2 ${
                            isThisAyahReciting
                              ? 'border-amber-400 ring-2 ring-amber-400/50 bg-amber-500/15 dark:bg-amber-950/70 shadow-xl'
                              : isSelected
                              ? darkMode
                                ? 'border-amber-500/40 bg-amber-500/10'
                                : 'border-amber-300 bg-amber-50/70'
                              : 'border-transparent'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded bg-emerald-950 text-amber-300 font-bold" dir="ltr">
                                {ayah.surahNumber}:{ayah.numberInSurah}
                              </span>
                              {isThisAyahReciting && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500 text-emerald-950 font-black text-[10px] animate-pulse">
                                  <Volume2 className="w-3 h-3" />
                                  <span>{isArabic ? 'يتلو الآن' : 'Reciting'}</span>
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handlePlayAyahAudio(ayah)}
                                className={`px-2 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition ${
                                  isPlaying
                                    ? 'bg-red-500/20 text-red-500 border-red-400/50'
                                    : darkMode
                                      ? 'bg-emerald-950 border-emerald-700 text-amber-200 hover:border-amber-400'
                                      : 'bg-white border-emerald-300 text-emerald-900 hover:bg-emerald-50'
                                }`}
                              >
                                {isAudioLoading ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : isPlaying ? (
                                  <Square className="w-3 h-3" />
                                ) : (
                                  <Volume2 className="w-3 h-3" />
                                )}
                                <span>
                                  {isPlaying
                                    ? isArabic
                                      ? 'إيقاف'
                                      : 'Stop'
                                    : isArabic
                                      ? 'تلاوة'
                                      : 'Play'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectAyah(ayah, true)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${
                                  isSelected
                                    ? 'bg-amber-500 text-emerald-950'
                                    : 'bg-emerald-800 text-amber-200 hover:bg-emerald-700'
                                }`}
                              >
                                <Sparkles className="w-3 h-3" />
                                <span>{isArabic ? 'التفسير' : 'Tafsir'}</span>
                              </button>
                            </div>
                          </div>

                          <p
                            className="font-arabic text-right leading-[2.2]"
                            dir="rtl"
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            <TajweedColoredText
                              text={ayah.text}
                              enabled={tajweedColorMode}
                              darkMode={darkMode}
                              filterRule={tajweedFilterRule}
                              isArabic={isArabic}
                            />{' '}
                            <span className="text-amber-600 dark:text-amber-400 text-[0.75em]">
                              ﴿{toArabicDigits(ayah.numberInSurah)}﴾
                            </span>
                          </p>

                          {showTranslation && ayah.translation && (
                            <p
                              className={`mt-2 text-sm leading-relaxed ${
                                darkMode ? 'text-emerald-100/85' : 'text-emerald-900/85'
                              }`}
                              dir="ltr"
                            >
                              {ayah.translation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {!readerLoading && !readerError && activeAyahs.length > 0 && (
                  <div className="pt-4 mt-4 border-t border-amber-500/20">
                    <RecitationRecorder
                      isArabic={isArabic}
                      darkMode={darkMode}
                      referenceAudioUrl={buildSurahAudioUrl(activeReciter, activeSurahNumber)}
                      referenceLabelAr={`قارئ المقارنة: ${activeReciter.nameAr}`}
                      referenceLabelEn={`Reference: ${activeReciter.nameEn}`}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* INTEGRATED TAFSIR COLUMN */}
            <div ref={tafsirPanelRef} className={`lg:col-span-5 rounded-3xl shadow-lg p-5 space-y-4 lg:sticky lg:top-4 ${cardSurface}`}>
              <div className="flex items-start justify-between gap-2 border-b border-emerald-500/20 pb-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-amber-500 text-xs font-bold">
                    <Library className="w-4 h-4 shrink-0" />
                    <span>{isArabic ? 'التفسير المدمج للآية' : 'Integrated Ayah Tafsir'}</span>
                  </div>
                  <h3 className="font-bold text-base mt-1 truncate">
                    {tafsirDisplayTitle(activeTafsir)}
                  </h3>
                  <p className={`text-[11px] truncate ${darkMode ? 'text-emerald-200/75' : 'text-emerald-800/75'}`}>
                    {activeTafsir?.author_name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowTafsirPicker((v) => !v)}
                  className="px-3 py-1.5 rounded-xl bg-amber-500 text-emerald-950 hover:bg-amber-400 text-xs font-bold shrink-0 transition"
                >
                  {isArabic
                    ? `تغيير التفسير (${tafsirEditions.length})`
                    : `All Tafsirs (${tafsirEditions.length})`}
                </button>
              </div>

              {/* Quick Switch Popular Tafsirs */}
              <div className="flex flex-wrap gap-1.5">
                {popularTafsirs.map((ed) => (
                  <button
                    key={ed.slug}
                    type="button"
                    onClick={() => {
                      setSelectedTafsirSlug(ed.slug);
                      setShowTafsirPicker(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition border ${
                      selectedTafsirSlug === ed.slug
                        ? 'bg-emerald-950 text-amber-300 border-amber-500'
                        : darkMode
                          ? 'bg-emerald-950/50 text-emerald-200 border-emerald-800 hover:border-amber-500/50'
                          : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    {isArabic
                      ? (ed.nameAr || ed.name).replace(/\s*\(.*\)\s*$/, '')
                      : ed.name.replace(/^Tafse?er\s+|^Tafsir\s+/i, '')}
                  </button>
                ))}
              </div>

              {/* Inline Searchable Picker for ALL 155 Tafsirs */}
              {showTafsirPicker && (
                <div
                  className={`p-3 rounded-2xl border space-y-2.5 ${
                    darkMode
                      ? 'bg-emerald-950/90 border-amber-500/40'
                      : 'bg-emerald-50 border-emerald-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold">
                      {isArabic ? 'اختر من جميع التفاسير المتاحة:' : 'Select from all available Tafsirs:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowTafsirPicker(false)}
                      className="p-1 rounded hover:bg-black/10"
                      aria-label={labels.close}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={tafsirQuery}
                      onChange={(e) => setTafsirQuery(e.target.value)}
                      placeholder={isArabic ? 'ابحث باسم التفسير أو المؤلف...' : 'Search tafsir or author...'}
                      className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs border focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                        darkMode
                          ? 'bg-emerald-900 border-emerald-700 text-amber-50'
                          : 'bg-white border-emerald-300 text-emerald-950'
                      }`}
                    />
                    <select
                      aria-label={isArabic ? 'لغة التفسير' : 'Tafsir language'}
                      value={tafsirLangFilter}
                      onChange={(e) => setTafsirLangFilter(e.target.value)}
                      className={`px-2 py-1.5 rounded-lg text-xs border focus:outline-none ${
                        darkMode
                          ? 'bg-emerald-900 border-emerald-700 text-amber-100'
                          : 'bg-white border-emerald-300 text-emerald-950'
                      }`}
                    >
                      <option value="all">
                        {isArabic ? `الكل (${tafsirEditions.length})` : `All (${tafsirEditions.length})`}
                      </option>
                      {availableTafsirLanguages.map(([lName, count]) => (
                        <option key={lName} value={lName}>
                          {formatLangLabel(lName)} ({count})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="max-h-56 overflow-y-auto space-y-1 pe-1">
                    {filteredTafsirs.map((ed) => (
                      <button
                        type="button"
                        key={ed.slug}
                        onClick={() => {
                          setSelectedTafsirSlug(ed.slug);
                          setShowTafsirPicker(false);
                        }}
                        className={`w-full px-3 py-2 rounded-lg text-start text-xs transition flex items-center justify-between gap-2 ${
                          ed.slug === selectedTafsirSlug
                            ? 'bg-amber-500 text-emerald-950 font-bold'
                            : darkMode
                              ? 'hover:bg-emerald-800/80 text-emerald-50'
                              : 'hover:bg-emerald-100 text-emerald-950'
                        }`}
                      >
                        <span className="truncate">{tafsirDisplayTitle(ed)}</span>
                        <span className="text-[10px] opacity-75 shrink-0">
                          {formatLangLabel(ed.language_name)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Selected Ayah Indicator + Step Prev/Next Ayah */}
              {selectedAyah && (
                <div
                  className={`p-3 rounded-xl border space-y-2 ${
                    darkMode
                      ? 'bg-emerald-950/70 border-emerald-800'
                      : 'bg-amber-50/70 border-amber-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-amber-600 dark:text-amber-300" dir="ltr">
                      {selectedAyah.surahNumber}:{selectedAyah.numberInSurah}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleStepAyah(-1)}
                        className="px-2 py-0.5 rounded bg-emerald-800/20 hover:bg-emerald-800/30 font-bold"
                        title={isArabic ? 'الآية السابقة' : 'Previous Ayah'}
                      >
                        {isArabic ? 'السابقة' : 'Prev'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStepAyah(1)}
                        className="px-2 py-0.5 rounded bg-emerald-800/20 hover:bg-emerald-800/30 font-bold"
                        title={isArabic ? 'الآية التالية' : 'Next Ayah'}
                      >
                        {isArabic ? 'التالية' : 'Next'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTafsirFontSize((s) => Math.max(13, s - 1))}
                        className="px-1.5 py-0.5 rounded border border-current/20 font-bold"
                        aria-label={isArabic ? 'تصغير خط التفسير' : 'Decrease tafsir font'}
                      >
                        A-
                      </button>
                      <button
                        type="button"
                        onClick={() => setTafsirFontSize((s) => Math.min(24, s + 1))}
                        className="px-1.5 py-0.5 rounded border border-current/20 font-bold"
                        aria-label={isArabic ? 'تكبير خط التفسير' : 'Increase tafsir font'}
                      >
                        A+
                      </button>
                    </div>
                  </div>
                  <p className="font-arabic text-base sm:text-lg leading-loose text-right" dir="rtl">
                    {selectedAyah.text} ﴿{toArabicDigits(selectedAyah.numberInSurah)}﴾
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-amber-500/20 text-xs">
                    <button
                      type="button"
                      onClick={() => void handlePlayAyahAudio(selectedAyah)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold inline-flex items-center gap-1 transition"
                      title={isArabic ? 'تشغيل تلاوة هذه الآية' : 'Play this Ayah audio'}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{isArabic ? 'استماع للآية' : 'Play Ayah'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startContinuousRecitation(selectedAyah)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold inline-flex items-center gap-1 transition"
                      title={isArabic ? 'بدء التتبع التلقائي للتلاوة من هذه الآية' : 'Track continuous recitation from this Ayah'}
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>{isArabic ? 'تتبع التلاوة من هنا' : 'Track from here'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tafsir Body */}
              <div
                className="max-h-[480px] overflow-y-auto pe-2 space-y-3 leading-relaxed"
                dir={activeTafsirIsRtl ? 'rtl' : 'ltr'}
                style={{ fontSize: `${tafsirFontSize}px` }}
              >
                {tafsirLoading && (
                  <div className="py-10 flex flex-col items-center justify-center gap-2 text-amber-500">
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span className="text-xs font-semibold">
                      {isArabic ? 'جاري تحميل التفسير...' : 'Loading Tafsir...'}
                    </span>
                  </div>
                )}

                {tafsirError && !tafsirLoading && (
                  <div className="py-6 text-center space-y-2">
                    <AlertCircle className="w-6 h-6 text-red-500 mx-auto" />
                    <p className="text-xs">{tafsirError}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setTafsirError(null);
                        setTafsirRetryTick((t) => t + 1);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 text-emerald-950 font-bold text-xs"
                    >
                      {isArabic ? 'إعادة المحاولة' : 'Retry'}
                    </button>
                  </div>
                )}

                {!tafsirLoading && !tafsirError && tafsirParagraphs.length > 0 && (
                  <div className={activeTafsirIsRtl ? 'font-arabic text-right space-y-3 leading-loose' : 'text-left space-y-3'}>
                    {tafsirParagraphs.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                )}

                {!tafsirLoading && !tafsirError && tafsirParagraphs.length === 0 && (
                  <p className="text-xs text-center opacity-75 py-8">
                    {isArabic
                      ? 'لا يتوفر نص لهذا التفسير لهذه الآية تحديداً (قد يكون التفسير مجموعاً مع الآية السابقة). يمكنك اختيار الآية السابقة أو التبديل إلى تفسير آخر.'
                      : 'No standalone entry found for this verse in this Tafsir (it may be grouped with the previous verse). Try the previous verse or switch editions.'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Riwayah & Reciter Selector Modal */}
      {showRiwayahModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div
            className={`w-full max-w-2xl max-h-[90vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden ${
              darkMode ? 'bg-emerald-950 border-emerald-800 text-white' : 'bg-white border-emerald-200 text-slate-900'
            }`}
          >
            {/* Header */}
            <div className="p-5 border-b border-emerald-800/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Volume2 className="w-5 h-5 text-amber-500" />
                <div>
                  <h3 className="text-base font-bold">
                    {isArabic ? 'اختيار الرواية والقراءة والقارئ' : 'Select Quran Riwayah & Reciter'}
                  </h3>
                  <p className="text-[11px] opacity-75">
                    {isArabic
                      ? 'استمع إلى آيات القرآن الكريم بروايات وقراءات متواترة صحيحة'
                      : 'Listen to the Holy Quran in authentic mutawatir Qira\'at and Riwayahs'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRiwayahModal(false)}
                aria-label={isArabic ? 'إغلاق' : 'Close'}
                className="p-2 rounded-xl hover:bg-black/10 dark:hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Riwayah Tabs */}
            <div className="p-3 bg-emerald-900/30 border-b border-emerald-800/40 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {QURAN_RIWAYAHS.map((rw) => (
                <button
                  key={rw.id}
                  type="button"
                  onClick={() => setSelectedModalRiwayahId(rw.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                    selectedModalRiwayahId === rw.id
                      ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                      : darkMode
                        ? 'bg-emerald-950/70 text-emerald-200 border-emerald-800 hover:bg-emerald-900'
                        : 'bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {isArabic ? rw.nameAr : rw.nameEn}
                </button>
              ))}
            </div>

            {/* Riwayah Info Banner */}
            {(() => {
              const meta = QURAN_RIWAYAHS.find((r) => r.id === selectedModalRiwayahId) || QURAN_RIWAYAHS[0];
              return (
                <div
                  className={`p-4 mx-4 mt-4 rounded-2xl border text-xs leading-relaxed space-y-1 ${
                    darkMode
                      ? 'bg-emerald-900/40 border-emerald-700/60 text-emerald-100'
                      : 'bg-amber-50 border-amber-200 text-emerald-950'
                  }`}
                >
                  <div className="font-bold text-amber-500 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {isArabic ? `${meta.nameAr} - ${meta.qiraahAr}` : `${meta.nameEn} - ${meta.qiraahEn}`}
                    </span>
                  </div>
                  <p className="opacity-90">{isArabic ? meta.descriptionAr : meta.descriptionEn}</p>
                </div>
              );
            })()}

            {/* Reciters List for the active Riwayah */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              <div className="text-xs font-bold text-emerald-500 px-1">
                {isArabic
                  ? 'اختر القارئ للاستماع والتشغيل الفوري (جميع الـ 114 سورة متوفرة):'
                  : 'Select a Reciter to activate & play immediately (all 114 Surahs available):'}
              </div>
              {RIWAYAH_RECITERS.filter((r) => r.riwayahId === selectedModalRiwayahId).map((reciter) => {
                const isSelected = activeReciter.id === reciter.id;
                return (
                  <button
                    key={reciter.id}
                    type="button"
                    onClick={() => {
                      handleSelectReciter(reciter.id, true);
                      setShowRiwayahModal(false);
                    }}
                    className={`w-full p-3.5 rounded-2xl border transition flex items-center justify-between text-start gap-3 ${
                      isSelected
                        ? darkMode
                          ? 'bg-amber-500/15 border-amber-500 text-amber-300 ring-2 ring-amber-500/30'
                          : 'bg-amber-50 border-amber-500 text-emerald-950 ring-2 ring-amber-500/30'
                        : darkMode
                          ? 'bg-emerald-950/60 border-emerald-800 hover:border-emerald-600'
                          : 'bg-white border-emerald-100 hover:border-emerald-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                          isSelected ? 'bg-amber-500 text-emerald-950' : 'bg-emerald-500/20 text-emerald-400'
                        }`}
                      >
                        <Play className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">
                          {isArabic ? reciter.nameAr : reciter.nameEn}
                        </div>
                        <div className="text-[11px] opacity-75 truncate">
                          {isArabic ? reciter.subtextAr : reciter.subtextEn}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                        isSelected
                          ? 'bg-amber-400 text-emerald-950'
                          : 'bg-emerald-800/20 text-emerald-500'
                      }`}
                    >
                      {isSelected
                        ? isArabic
                          ? 'مُفعّل • تشغيل ✓'
                          : 'Active • Play ✓'
                        : isArabic
                          ? 'اختيار وتشغيل'
                          : 'Select & Play'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-emerald-800/40 flex justify-end">
              <button
                type="button"
                onClick={() => setShowRiwayahModal(false)}
                className="px-5 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white transition"
              >
                {isArabic ? 'إغلاق ومتابعة التلاوة' : 'Close & Continue'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
