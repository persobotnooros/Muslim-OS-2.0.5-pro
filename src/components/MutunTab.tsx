import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
  HelpCircle,
  Info,
  Loader2,
  RotateCcw,
  ScrollText,
  Search,
  Table2,
} from 'lucide-react';
import {
  MUTUN_LIBRARY,
  MUTUN_QUIZ_QUESTIONS,
  TOTAL_MUTUN_VERSES,
  loadMatnChapters,
  type MatnChapter,
  type MatnId,
  type MatnVerse,
} from '../data/mutunData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import { MutunMemorizerPanel } from './MutunMemorizerPanel';
import { GRADUATED_MUTUN_ROADMAP } from '../data/studyToolkitData';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface MutunTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
  onOpenAppTab?: (tab: 'tajweed' | 'mutun' | 'nahw' | 'fiqh' | 'aqidah' | 'knowledge') => void;
}

const STORAGE_MUTUN_DONE = 'muslim_os_mutun_done_v1';
const STORAGE_MUTUN_BOOKMARKS = 'muslim_os_mutun_bookmarks_v1';
const STORAGE_MUTUN_BOOKMARK_META = 'muslim_os_mutun_bookmark_meta_v1';

type MutunViewMode = 'study' | 'memorizer' | 'roadmap' | 'bookmarks' | 'quiz';
type MemorizeMaskMode = 'none' | 'ajuz' | 'full';

interface BookmarkSnapshot {
  key: string;
  matnTitleAr: string;
  matnTitleEn: string;
  chapterTitleAr: string;
  chapterTitleEn: string;
  verse: MatnVerse;
}

function splitForMasking(text: string): { first: string; second: string } {
  const words = text.trim().split(/\s+/);
  if (words.length <= 2) return { first: text, second: '' };
  const mid = Math.ceil(words.length / 2);
  return {
    first: words.slice(0, mid).join(' '),
    second: words.slice(mid).join(' '),
  };
}

export default function MutunTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
  onOpenAppTab,
}: MutunTabProps) {
  const [activeMatnId, setActiveMatnId] = useState<MatnId>('tuhfah');
  const [viewMode, setViewMode] = useState<MutunViewMode>('study');
  const [activeChapterId, setActiveChapterId] = useState<string>(MUTUN_LIBRARY[0].chapters[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showTafsir, setShowTafsir] = useState<boolean>(true);
  const [maskMode, setMaskMode] = useState<MemorizeMaskMode>('none');
  const [revealedVerses, setRevealedVerses] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const [chaptersByMatn, setChaptersByMatn] = useState<Partial<Record<MatnId, MatnChapter[]>>>(() => {
    const init: Partial<Record<MatnId, MatnChapter[]>> = {};
    for (const m of MUTUN_LIBRARY) {
      if (m.chapters.length > 0) init[m.id] = m.chapters;
    }
    return init;
  });
  const [loadingMatnId, setLoadingMatnId] = useState<MatnId | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MUTUN_DONE);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MUTUN_BOOKMARKS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookmarkMeta, setBookmarkMeta] = useState<Record<string, BookmarkSnapshot>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MUTUN_BOOKMARK_META);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const activeMatn = useMemo(
    () => MUTUN_LIBRARY.find((m) => m.id === activeMatnId) || MUTUN_LIBRARY[0],
    [activeMatnId]
  );

  const loadedChapters = chaptersByMatn[activeMatnId] || activeMatn.chapters;

  useEffect(() => {
    let cancelled = false;
    if (chaptersByMatn[activeMatn.id]?.length) {
      setLoadingMatnId(null);
      setLoadError(null);
      return;
    }
    setLoadingMatnId(activeMatn.id);
    setLoadError(null);
    loadMatnChapters(activeMatn)
      .then((chapters) => {
        if (cancelled) return;
        setChaptersByMatn((prev) => ({ ...prev, [activeMatn.id]: chapters }));
        if (chapters.length > 0) {
          setActiveChapterId(chapters[0].id);
        }
        setLoadingMatnId(null);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError(
          isArabic
            ? 'تعذّر تحميل نص المتن محلياً. يرجى المحاولة مرة أخرى.'
            : 'Unable to load the complete text locally. Please try again.'
        );
        setLoadingMatnId(null);
      });
    return () => {
      cancelled = true;
    };
  }, [activeMatn, chaptersByMatn, isArabic]);

  const selectMatn = (id: MatnId) => {
    const next = MUTUN_LIBRARY.find((m) => m.id === id);
    if (!next) return;
    setActiveMatnId(id);
    const cached = chaptersByMatn[id] || next.chapters;
    if (cached.length > 0) {
      setActiveChapterId(cached[0].id);
    }
    setSearchQuery('');
    setRevealedVerses({});
    setLoadError(null);
    if (viewMode === 'bookmarks') setViewMode('study');
  };

  const retryLoadActive = () => {
    setLoadError(null);
    setLoadingMatnId(activeMatn.id);
    loadMatnChapters(activeMatn)
      .then((chapters) => {
        setChaptersByMatn((prev) => ({ ...prev, [activeMatn.id]: chapters }));
        if (chapters.length > 0) setActiveChapterId(chapters[0].id);
        setLoadingMatnId(null);
      })
      .catch(() => {
        setLoadError(
          isArabic
            ? 'تعذّر تحميل نص المتن محلياً. يرجى المحاولة مرة أخرى.'
            : 'Unable to load the complete text locally. Please try again.'
        );
        setLoadingMatnId(null);
      });
  };

  const toggleChapterDone = (chapterId: string) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      try {
        localStorage.setItem(STORAGE_MUTUN_DONE, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleBookmark = (verseKey: string, snapshot?: BookmarkSnapshot) => {
    setBookmarks((prev) => {
      const exists = prev.includes(verseKey);
      const next = exists ? prev.filter((k) => k !== verseKey) : [...prev, verseKey];
      try {
        localStorage.setItem(STORAGE_MUTUN_BOOKMARKS, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      setBookmarkMeta((prevMeta) => {
        const nextMeta = { ...prevMeta };
        if (exists) {
          delete nextMeta[verseKey];
        } else if (snapshot) {
          nextMeta[verseKey] = snapshot;
        }
        try {
          localStorage.setItem(STORAGE_MUTUN_BOOKMARK_META, JSON.stringify(nextMeta));
        } catch {
          // Ignore storage errors
        }
        return nextMeta;
      });
      return next;
    });
  };

  const toggleRevealVerse = (verseKey: string) => {
    setRevealedVerses((prev) => ({ ...prev, [verseKey]: !prev[verseKey] }));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return loadedChapters;
    return loadedChapters.filter((ch) => {
      const hay = [
        ch.titleAr,
        ch.titleEn,
        ch.summaryAr,
        ch.summaryEn,
        ...ch.verses.map(
          (v) =>
            `${v.number} ${v.fullTextAr || ''} ${v.sadrAr || ''} ${v.ajuzAr || ''} ${v.tafsirAr || ''} ${v.tafsirEn || ''} ${v.examplesAr || ''}`
        ),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [loadedChapters, normalizedQuery]);

  const activeChapter = useMemo(() => {
    const found = filteredChapters.find((c) => c.id === activeChapterId);
    return found || filteredChapters[0] || loadedChapters[0] || null;
  }, [filteredChapters, activeChapterId, loadedChapters]);

  const chapterIndex = useMemo(
    () => (activeChapter ? loadedChapters.findIndex((c) => c.id === activeChapter.id) : -1),
    [loadedChapters, activeChapter]
  );

  const prevChapter = chapterIndex > 0 ? loadedChapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex >= 0 && chapterIndex < loadedChapters.length - 1
      ? loadedChapters[chapterIndex + 1]
      : null;

  const matnCompletedCount = useMemo(
    () => loadedChapters.filter((c) => completedChapters.includes(c.id)).length,
    [loadedChapters, completedChapters]
  );
  const matnPct =
    loadedChapters.length > 0
      ? Math.round((matnCompletedCount / loadedChapters.length) * 100)
      : 0;

  const bookmarkedItems = useMemo(() => {
    const items: BookmarkSnapshot[] = [];
    const seen = new Set<string>();
    for (const matn of MUTUN_LIBRARY) {
      const chs = chaptersByMatn[matn.id] || matn.chapters;
      for (const ch of chs) {
        for (const v of ch.verses) {
          const key = `${matn.id}:${v.number}`;
          if (bookmarks.includes(key)) {
            seen.add(key);
            items.push({
              key,
              matnTitleAr: matn.titleAr,
              matnTitleEn: matn.titleEn,
              chapterTitleAr: ch.titleAr,
              chapterTitleEn: ch.titleEn,
              verse: v,
            });
          }
        }
      }
    }
    for (const key of bookmarks) {
      if (!seen.has(key) && bookmarkMeta[key]) {
        items.push(bookmarkMeta[key]);
      }
    }
    return items;
  }, [bookmarks, chaptersByMatn, bookmarkMeta]);

  const quizScore = useMemo(
    () =>
      MUTUN_QUIZ_QUESTIONS.reduce(
        (sum, q) => (quizAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
        0
      ),
    [quizAnswers]
  );

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  return (
    <div className="space-y-6" data-testid="mutun-tab">
      {/* Header Banner */}
      <div
        className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`}
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <ScrollText className="w-6 h-6 text-amber-500 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {isArabic
                ? 'خزانة المتون العلمية لطلبة التجويد وحفظة القرآن'
                : 'Classical Mutun Library for Tajweed & Quran Memorizers'}
            </h2>
          </div>
          <p className={`text-xs sm:text-sm ${mutedText}`}>
            {isArabic
              ? `١٠ متون علمية كاملة بأبياتها الموثقة بلا نقصان (${TOTAL_MUTUN_VERSES} بيتاً): تحفة الأطفال، الجزرية، الشاطبية، الدرة، طيبة النشر، السلسبيل الشافي، السمنودية، المفيد، نونية السخاوي، والخاقانية`
              : `10 complete classical Mutun with zero omissions (${TOTAL_MUTUN_VERSES} verses): Tuhfah, Jazariyyah, Shatibiyyah, Durrah, Tayyibah, Salsabeel, Samnodiyyah, Mufeed, Sakhawiyyah & Khaqaniyyah`}
          </p>
        </div>

        <div className={`p-3.5 rounded-xl min-w-[230px] ${innerCardBg}`}>
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className={headingText}>
              {isArabic ? 'تقدم حفظ الأبواب' : 'Chapter Progress'}
            </span>
            <span className="text-amber-500">
              {matnCompletedCount} / {loadedChapters.length || '—'} ({matnPct}%)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-emerald-950/60 overflow-hidden border border-emerald-700/40">
            <div
              className="h-full bg-amber-500 transition-all duration-300"
              style={{ width: `${matnPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mutun Selector Grid (2 balanced rows of 5 on desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {MUTUN_LIBRARY.map((matn) => {
          const active = matn.id === activeMatnId;
          return (
            <button
              key={matn.id}
              type="button"
              onClick={() => selectMatn(matn.id)}
              className={`p-3.5 rounded-2xl border text-start transition flex flex-col justify-between gap-2 ${
                active
                  ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-md'
                  : darkMode
                  ? 'bg-emerald-900/55 border-emerald-800 text-amber-50 hover:border-amber-500/50'
                  : 'bg-white border-emerald-200 text-emerald-950 hover:bg-emerald-50'
              }`}
            >
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-bold leading-snug">
                  {isArabic ? matn.titleAr : matn.titleEn}
                </p>
                <p className={`text-[11px] leading-snug ${active ? 'text-emerald-950/80' : mutedText}`}>
                  {isArabic ? matn.authorAr : matn.authorEn}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-current/15 text-[11px] font-bold">
                <span>
                  {isArabic ? matn.totalVersesLabelAr : matn.totalVersesLabelEn}
                </span>
                <span className="opacity-80">
                  {matn.hasVerseTafsir
                    ? isArabic
                      ? 'متن + شرح'
                      : 'Text + Tafsir'
                    : isArabic
                    ? 'متن كامل'
                    : 'Full Text'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Scholarly Integrity Notice */}
      <div
        className={`p-4 rounded-2xl border flex items-start gap-3 ${
          darkMode
            ? 'bg-amber-500/10 border-amber-500/35 text-amber-100'
            : 'bg-amber-50 border-amber-300 text-emerald-950'
        }`}
      >
        <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm leading-relaxed">
          <strong className="text-amber-500">
            {isArabic ? 'توثيق علمي وأمانة نقل: ' : 'Scholarly Integrity Note: '}
          </strong>
          {isArabic ? activeMatn.scholarlyNoteAr : activeMatn.scholarlyNoteEn}
        </p>
      </div>

      {/* Controls Bar: Mode Tabs + Search + Memorization Mask */}
      <div className={`p-4 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'study'}
              onClick={() => setViewMode('study')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                viewMode === 'study'
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:bg-emerald-800/70'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{isArabic ? 'المتن والتفسير' : 'Text & Tafsir'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'memorizer'}
              onClick={() => setViewMode('memorizer')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                viewMode === 'memorizer'
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:bg-emerald-800/70'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{isArabic ? 'مُحفّظ الأبيات اليومي' : 'Daily Memorizer'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'roadmap'}
              onClick={() => setViewMode('roadmap')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                viewMode === 'roadmap'
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:bg-emerald-800/70'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <ScrollText className="w-4 h-4 shrink-0" />
              <span>{isArabic ? 'خريطة المتون المتدرجة' : 'Learning Roadmap'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'bookmarks'}
              onClick={() => setViewMode('bookmarks')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                viewMode === 'bookmarks'
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:bg-emerald-800/70'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <Bookmark className="w-4 h-4 shrink-0" />
              <span>
                {isArabic
                  ? `محفوظات المراجعة (${bookmarks.length})`
                  : `Bookmarks (${bookmarks.length})`}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'quiz'}
              onClick={() => setViewMode('quiz')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                viewMode === 'quiz'
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:bg-emerald-800/70'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>{isArabic ? 'اختبار المتون' : 'Mutun Quiz'}</span>
            </button>
          </div>

          {viewMode === 'study' && (
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={isArabic ? 'بحث في أبيات المتن وشرحه' : 'Search verses and commentary'}
                placeholder={
                  isArabic
                    ? 'ابحث (الإظهار، القلقلة، الضاد، الوقف...)'
                    : 'Search (Idgham, Qalqalah, Waqf...)'
                }
                className={`w-full ps-9 pe-3 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-amber-500 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                    : 'bg-white border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45'
                }`}
              />
            </div>
          )}
        </div>

        {/* Memorization Aids Toolbar */}
        {viewMode === 'study' && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-emerald-500/20">
            {activeMatn.hasVerseTafsir && (
              <button
                type="button"
                onClick={() => setShowTafsir((prev) => !prev)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                  showTafsir
                    ? darkMode
                      ? 'bg-emerald-700 text-amber-200 border-amber-400/50'
                      : 'bg-emerald-900 text-amber-100 border-emerald-800'
                    : darkMode
                    ? 'bg-emerald-950/70 text-emerald-200 border-emerald-800'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                }`}
              >
                {showTafsir ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>
                  {isArabic
                    ? showTafsir
                      ? 'إظهار التفسير والشواهد'
                      : 'التفسير مخفي (وضع الحفظ الصافي)'
                    : showTafsir
                    ? 'Showing Tafsir'
                    : 'Tafsir Hidden'}
                </span>
              </button>
            )}

            <span className={`text-xs font-semibold mx-1 ${mutedText}`}>
              {isArabic ? 'وضع اختبار الحفظ:' : 'Test Mode:'}
            </span>
            {([
              { id: 'none', ar: 'إظهار كامل', en: 'Show All' },
              { id: 'ajuz', ar: 'إخفاء العَجُز (الشطر ٢)', en: 'Hide 2nd Half' },
              { id: 'full', ar: 'إخفاء البيت كاملاً', en: 'Hide Full Verse' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setMaskMode(opt.id);
                  setRevealedVerses({});
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  maskMode === opt.id
                    ? 'bg-amber-500 text-emerald-950 border-amber-400'
                    : darkMode
                    ? 'bg-emerald-950/70 text-amber-100 border-emerald-800 hover:border-amber-500/50'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                {isArabic ? opt.ar : opt.en}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* VIEW 1: STUDY & TAFSIR */}
      {viewMode === 'study' && (
        <div className="space-y-5">
          {/* Reference Code Table (for Shatibiyyah, Durrah, Tayyibah) */}
          {activeMatn.referenceRows && activeMatn.referenceRows.length > 0 && (
            <div className={`p-5 rounded-2xl ${cardBg} shadow-md space-y-3`}>
              <div className="flex items-center gap-2">
                <Table2 className="w-5 h-5 text-amber-500 shrink-0" />
                <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                  {isArabic ? activeMatn.referenceTableTitleAr : activeMatn.referenceTableTitleEn}
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeMatn.referenceRows.map((row, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl ${innerCardBg} space-y-1`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-amber-500">{row.codeAr}</span>
                      <span className={`text-xs font-bold ${headingText}`}>
                        {isArabic ? row.labelAr : row.labelEn}
                      </span>
                    </div>
                    <p className={`text-xs leading-relaxed ${mutedText}`}>
                      {isArabic ? row.detailsAr : row.detailsEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Loading / Error / Chapters Index + Verse Reader */}
          {loadingMatnId === activeMatn.id ? (
            <div className={`p-10 rounded-2xl ${cardBg} flex flex-col items-center justify-center gap-3 text-center`}>
              <Loader2 className="w-7 h-7 text-amber-500 animate-spin" />
              <p className="text-sm font-bold">
                {isArabic
                  ? `جارٍ تحميل أبيات ${activeMatn.titleAr} كاملة (${activeMatn.expectedVerseCount} بيتاً)...`
                  : `Loading all ${activeMatn.expectedVerseCount} verses of ${activeMatn.titleEn}...`}
              </p>
            </div>
          ) : loadError ? (
            <div className={`p-8 rounded-2xl ${cardBg} flex flex-col items-center justify-center gap-3 text-center`}>
              <p className="text-sm font-bold text-red-400">{loadError}</p>
              <button
                type="button"
                onClick={retryLoadActive}
                className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 text-xs font-bold hover:bg-amber-400 transition"
              >
                {isArabic ? 'إعادة المحاولة' : 'Retry'}
              </button>
            </div>
          ) : activeChapter ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <aside className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2 lg:max-h-[760px] lg:overflow-y-auto`}>
                <div className="flex items-center justify-between px-2 pb-2 border-b border-emerald-500/20">
                  <h3 className={`text-sm font-bold ${headingText}`}>
                    {isArabic ? 'أبواب المتن' : 'Chapters'}
                  </h3>
                  <span className="text-[11px] font-bold text-amber-500">
                    {filteredChapters.length} / {loadedChapters.length}
                  </span>
                </div>
                {filteredChapters.length === 0 ? (
                  <p className={`text-xs p-3 ${mutedText}`}>
                    {isArabic ? 'لا توجد أبواب مطابقة لبحثك.' : 'No chapters match your search.'}
                  </p>
                ) : (
                  filteredChapters.map((ch) => {
                    const selected = ch.id === activeChapter.id;
                    const done = completedChapters.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapterId(ch.id)}
                        className={`w-full text-start p-3 rounded-xl border transition flex items-start gap-2.5 ${
                          selected
                            ? 'bg-amber-500 text-emerald-950 border-amber-400 font-bold shadow'
                            : darkMode
                            ? 'bg-emerald-950/60 border-emerald-800 text-amber-100 hover:border-amber-500/50'
                            : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                            selected
                              ? 'bg-emerald-950 text-amber-300'
                              : 'bg-amber-500/20 text-amber-500'
                          }`}
                        >
                          {ch.order}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm leading-snug">
                            {isArabic ? ch.titleAr : ch.titleEn}
                          </p>
                          <p className={`text-[10px] mt-0.5 ${selected ? 'text-emerald-950/75' : mutedText}`}>
                            {ch.verses.length} {isArabic ? 'بيتاً' : 'verses'}
                          </p>
                        </div>
                        {done && (
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              selected ? 'text-emerald-950' : 'text-emerald-500'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </aside>

              <div className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-500/20 pb-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-amber-500">
                      {isArabic ? activeMatn.titleAr : activeMatn.titleEn} · {activeMatn.meterAr}
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold">
                      {activeChapter.order}. {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
                    </h3>
                    {(activeChapter.summaryAr || activeChapter.summaryEn) && (
                      <p className={`text-xs sm:text-sm ${mutedText}`}>
                        {isArabic ? activeChapter.summaryAr : activeChapter.summaryEn}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleChapterDone(activeChapter.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 ${
                      completedChapters.includes(activeChapter.id)
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                        : darkMode
                        ? 'bg-emerald-950 border border-emerald-700 text-amber-300 hover:border-amber-400'
                        : 'bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    {completedChapters.includes(activeChapter.id) ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                    <span>
                      {completedChapters.includes(activeChapter.id)
                        ? isArabic
                          ? 'تم حفظ الباب'
                          : 'Memorized'
                        : isArabic
                        ? 'تحديد الباب كمحفوظ'
                        : 'Mark Memorized'}
                    </span>
                  </button>
                </div>

                {/* Verses List */}
                <div className="space-y-3.5">
                  {activeChapter.verses.map((v) => {
                    const vKey = `${activeMatn.id}:${v.number}`;
                    const isBookmarked = bookmarks.includes(vKey);
                    const isRevealed = revealedVerses[vKey] || maskMode === 'none';
                    const hideSadr = maskMode === 'full' && !isRevealed;
                    const hideAjuz = (maskMode === 'ajuz' || maskMode === 'full') && !isRevealed;
                    const hasHemistichs = Boolean(v.sadrAr && v.ajuzAr);
                    const fullLine = v.fullTextAr || `${v.sadrAr || ''} ${v.ajuzAr || ''}`.trim();
                    const maskedSplit = !hasHemistichs ? splitForMasking(fullLine) : null;

                    return (
                      <article key={vKey} className={`p-4 sm:p-5 rounded-xl ${innerCardBg} space-y-3`}>
                        <div className="flex items-start justify-between gap-2">
                          <span className="min-w-[28px] h-7 px-1.5 rounded-lg bg-amber-500/20 text-amber-500 text-xs font-bold flex items-center justify-center shrink-0">
                            {v.number}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {maskMode !== 'none' && (
                              <button
                                type="button"
                                onClick={() => toggleRevealVerse(vKey)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition flex items-center gap-1 ${
                                  darkMode
                                    ? 'bg-emerald-900/70 border-emerald-700 text-amber-300 hover:border-amber-400'
                                    : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                                }`}
                              >
                                {isRevealed ? (
                                  <EyeOff className="w-3.5 h-3.5" />
                                ) : (
                                  <Eye className="w-3.5 h-3.5" />
                                )}
                                <span>
                                  {isRevealed
                                    ? isArabic
                                      ? 'إخفاء'
                                      : 'Hide'
                                    : isArabic
                                    ? 'إظهار'
                                    : 'Reveal'}
                                </span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                toggleBookmark(vKey, {
                                  key: vKey,
                                  matnTitleAr: activeMatn.titleAr,
                                  matnTitleEn: activeMatn.titleEn,
                                  chapterTitleAr: activeChapter.titleAr,
                                  chapterTitleEn: activeChapter.titleEn,
                                  verse: v,
                                })
                              }
                              aria-label={isArabic ? 'حفظ البيت للمراجعة' : 'Bookmark verse'}
                              className={`p-1.5 rounded-lg border transition ${
                                isBookmarked
                                  ? 'bg-amber-500 text-emerald-950 border-amber-400'
                                  : darkMode
                                  ? 'bg-emerald-900/70 border-emerald-700 text-amber-200 hover:border-amber-400'
                                  : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                              }`}
                            >
                              <Bookmark className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {hasHemistichs ? (
                          <div
                            className={`p-4 rounded-xl border grid grid-cols-1 md:grid-cols-2 gap-3 text-center ${
                              darkMode
                                ? 'bg-amber-500/10 border-amber-500/35 text-amber-200'
                                : 'bg-amber-50 border-amber-300 text-emerald-950'
                            }`}
                            dir="rtl"
                          >
                            <p className="font-arabic text-base sm:text-lg font-bold leading-loose">
                              {hideSadr ? '••••••••••  (اضغط إظهار)' : v.sadrAr}
                            </p>
                            <p className="font-arabic text-base sm:text-lg font-bold leading-loose md:border-s md:border-amber-500/30 md:ps-3">
                              {hideAjuz ? '••••••••••  (اضغط إظهار)' : v.ajuzAr}
                            </p>
                          </div>
                        ) : (
                          <div
                            className={`p-4 rounded-xl border text-center ${
                              darkMode
                                ? 'bg-amber-500/10 border-amber-500/35 text-amber-200'
                                : 'bg-amber-50 border-amber-300 text-emerald-950'
                            }`}
                            dir="rtl"
                          >
                            <p className="font-arabic text-base sm:text-lg font-bold leading-loose">
                              {hideSadr
                                ? '••••••••••••••••  (اضغط إظهار)'
                                : hideAjuz && maskedSplit
                                ? `${maskedSplit.first}  ••••••  (اضغط إظهار)`
                                : fullLine}
                            </p>
                          </div>
                        )}

                        {showTafsir && (v.tafsirAr || v.tafsirEn) && (
                          <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                            <p>
                              <strong className={headingText}>
                                {isArabic ? 'الشرح والتفسير: ' : 'Explanation: '}
                              </strong>
                              {isArabic ? v.tafsirAr : v.tafsirEn}
                            </p>
                            {v.examplesAr && (
                              <p className={`text-xs font-arabic ${darkMode ? 'text-amber-300/90' : 'text-emerald-900'}`}>
                                {v.examplesAr}
                              </p>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>

                {/* Prev / Next Chapter Navigation */}
                {loadedChapters.length > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-emerald-500/20">
                    <button
                      type="button"
                      disabled={!prevChapter}
                      onClick={() => prevChapter && setActiveChapterId(prevChapter.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                        prevChapter
                          ? darkMode
                            ? 'bg-emerald-950 border border-emerald-700 text-amber-200 hover:border-amber-400'
                            : 'bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                          : 'opacity-40 cursor-not-allowed bg-emerald-950/30 border border-emerald-800/40'
                      }`}
                    >
                      {isArabic ? (
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronLeft className="w-4 h-4 shrink-0" />
                      )}
                      <span>
                        {prevChapter
                          ? isArabic
                            ? `السابق (${prevChapter.order}): ${prevChapter.titleAr}`
                            : `Previous (${prevChapter.order}): ${prevChapter.titleEn}`
                          : isArabic
                          ? 'بداية المتن'
                          : 'First Chapter'}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={!nextChapter}
                      onClick={() => nextChapter && setActiveChapterId(nextChapter.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                        nextChapter
                          ? 'bg-amber-500 text-emerald-950 hover:bg-amber-400 shadow'
                          : 'opacity-40 cursor-not-allowed bg-emerald-950/30 border border-emerald-800/40'
                      }`}
                    >
                      <span>
                        {nextChapter
                          ? isArabic
                            ? `التالي (${nextChapter.order}): ${nextChapter.titleAr}`
                            : `Next (${nextChapter.order}): ${nextChapter.titleEn}`
                          : isArabic
                          ? 'ختام المتن'
                          : 'Final Chapter'}
                      </span>
                      {isArabic ? (
                        <ChevronLeft className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* VIEW 2: BOOKMARKS */}
      {viewMode === 'bookmarks' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
          <h3 className="text-lg font-bold">
            {isArabic ? 'الأبيات المحفوظة للمراجعة والتثبيت' : 'Bookmarked Verses for Review'}
          </h3>
          {bookmarkedItems.length === 0 ? (
            <p className={`text-sm py-8 text-center ${mutedText}`}>
              {isArabic
                ? 'لم تحفظ أي أبيات للمراجعة بعد. اضغط على أيقونة الحفظ بجانب أي بيت لإضافته هنا.'
                : 'No verses bookmarked yet. Click the bookmark icon beside any verse to save it here.'}
            </p>
          ) : (
            <div className="space-y-3">
              {bookmarkedItems.map((item) => (
                <div key={item.key} className={`p-4 rounded-xl ${innerCardBg} space-y-2`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-amber-500">
                      {isArabic ? item.matnTitleAr : item.matnTitleEn} ·{' '}
                      {isArabic ? item.chapterTitleAr : item.chapterTitleEn} (#{item.verse.number})
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(item.key)}
                      className="text-xs text-red-400 hover:underline font-semibold"
                    >
                      {isArabic ? 'إزالة' : 'Remove'}
                    </button>
                  </div>
                  <p className="font-arabic text-base sm:text-lg font-bold text-center" dir="rtl">
                    {item.verse.sadrAr && item.verse.ajuzAr
                      ? `${item.verse.sadrAr}  ✦  ${item.verse.ajuzAr}`
                      : item.verse.fullTextAr}
                  </p>
                  {(item.verse.tafsirAr || item.verse.tafsirEn) && (
                    <p className={`text-xs leading-relaxed ${mutedText}`}>
                      {isArabic ? item.verse.tafsirAr : item.verse.tafsirEn}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: QUIZ */}
      {viewMode === 'quiz' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-3">
            <div>
              <h3 className="text-lg font-bold">
                {isArabic
                  ? 'اختبار حفظ وفهم المتون (التحفة والجزرية والشاطبية والدرة)'
                  : 'Mutun Memorization & Comprehension Quiz'}
              </h3>
              <p className={`text-xs ${mutedText}`}>
                {isArabic
                  ? `النتيجة الحالية: ${quizScore} من ${MUTUN_QUIZ_QUESTIONS.length}`
                  : `Current Score: ${quizScore} / ${MUTUN_QUIZ_QUESTIONS.length}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                darkMode
                  ? 'bg-emerald-950 border border-emerald-800 text-amber-300 hover:border-amber-500'
                  : 'bg-emerald-50 border border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isArabic ? 'إعادة الاختبار' : 'Reset Quiz'}</span>
            </button>
          </div>

          <div className="space-y-4">
            {MUTUN_QUIZ_QUESTIONS.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              const options = isArabic ? q.optionsAr : q.optionsEn;
              return (
                <div key={q.id} className={`p-4 rounded-xl ${innerCardBg} space-y-3`}>
                  <p className="text-sm font-bold">
                    {qIdx + 1}. {isArabic ? q.questionAr : q.questionEn}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {options.map((opt, idx) => {
                      const isPicked = chosen === idx;
                      const isCorrect = idx === q.correctIndex;
                      let cls = darkMode
                        ? 'bg-emerald-900/70 border-emerald-800 text-amber-50 hover:border-amber-500/60'
                        : 'bg-white border-emerald-200 text-emerald-950 hover:bg-emerald-50';
                      if (answered) {
                        if (isCorrect) {
                          cls = 'bg-emerald-600 border-emerald-500 text-white font-bold';
                        } else if (isPicked) {
                          cls = 'bg-red-600/80 border-red-500 text-white';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`p-3 rounded-xl border text-xs sm:text-sm text-start transition min-h-[44px] ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p
                      className={`text-xs leading-relaxed pt-1 ${
                        darkMode ? 'text-amber-200' : 'text-emerald-900'
                      }`}
                    >
                      <strong>{isArabic ? 'التوضيح: ' : 'Explanation: '}</strong>
                      {isArabic ? q.explanationAr : q.explanationEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* DAILY MEMORIZER PANEL */}
      {viewMode === 'memorizer' && (
        <MutunMemorizerPanel
          matnId={activeMatn.id}
          matnTitleAr={activeMatn.titleAr}
          matnTitleEn={activeMatn.titleEn}
          chapters={loadedChapters}
          isArabic={isArabic}
          darkMode={darkMode}
        />
      )}

      {/* GRADUATED MUTUN ROADMAP */}
      {viewMode === 'roadmap' && (
        <div className="space-y-4" data-testid="mutun-graduated-roadmap">
          <div className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-1.5`}>
            <h3 className={`text-base sm:text-lg font-extrabold ${headingText}`}>
              {isArabic
                ? 'خريطة المتون المتدرجة لطالب العلم (مبتدئ ← متوسط ← متقدم)'
                : 'Graduated Mutun Learning Roadmap'}
            </h3>
            <p className={`text-xs sm:text-sm ${mutedText}`}>
              {isArabic
                ? 'مسارات تعليمية متدرجة وموثوقة في التجويد والعقيدة والحديث والفقه والنحو مع انتقال مباشر للأقسام والمتون المدمجة في التطبيق.'
                : 'Structured progression across Tajweed, Aqidah, Hadith, Fiqh, and Nahw with direct links into built-in modules.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GRADUATED_MUTUN_ROADMAP.map((item) => {
              const lvlLabel =
                item.level === 'beginner'
                  ? isArabic
                    ? 'مستوى مبتدئ'
                    : 'Beginner'
                  : item.level === 'intermediate'
                  ? isArabic
                    ? 'مستوى متوسط'
                    : 'Intermediate'
                  : isArabic
                  ? 'مستوى متقدم'
                  : 'Advanced';
              const lvlCls =
                item.level === 'beginner'
                  ? 'bg-emerald-500/20 text-emerald-500 border-emerald-500/40'
                  : item.level === 'intermediate'
                  ? 'bg-amber-500/20 text-amber-500 border-amber-500/40'
                  : 'bg-sky-500/20 text-sky-400 border-sky-500/40';
              return (
                <article key={item.id} className={`p-4 sm:p-5 rounded-2xl ${cardBg} shadow-sm flex flex-col gap-2.5`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-bold ${mutedText}`}>
                      {isArabic ? item.disciplineAr : item.disciplineEn}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-lg border text-[10px] font-bold ${lvlCls}`}>
                      {lvlLabel}
                    </span>
                  </div>
                  <h4 className={`text-sm sm:text-base font-extrabold ${headingText}`}>
                    {isArabic ? item.titleAr : item.titleEn}
                  </h4>
                  <p className="text-[11px] font-semibold text-amber-500">{item.authorAr}</p>
                  <p className={`text-xs leading-relaxed flex-1 ${mutedText}`}>
                    {isArabic ? item.summaryAr : item.summaryEn}
                  </p>
                  {item.builtInMatnId ? (
                    <button
                      type="button"
                      onClick={() => {
                        selectMatn(item.builtInMatnId!);
                        setViewMode('memorizer');
                      }}
                      className="mt-1 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold transition"
                    >
                      {isArabic ? 'افتح المتن في المحفّظ' : 'Open in Memorizer'}
                    </button>
                  ) : item.builtInTab && onOpenAppTab ? (
                    <button
                      type="button"
                      onClick={() => onOpenAppTab(item.builtInTab!)}
                      className={`mt-1 px-3 py-2 rounded-xl border text-xs font-bold transition ${
                        darkMode
                          ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:border-amber-400'
                          : 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
                      }`}
                    >
                      {isArabic ? 'الانتقال للقسم' : 'Go to Section'}
                    </button>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      )}

      <SyncedSectionNotes
        sectionId="mutun"
        notes={notes}
        isArabic={isArabic}
        darkMode={darkMode}
        onToggleComplete={onToggleNoteComplete}
        onDeleteNote={onDeleteNote}
        onQuickAdd={onQuickAddNote}
        onOpenNotesTab={onOpenNotesTab}
      />
    </div>
  );
}
