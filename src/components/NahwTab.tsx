import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
  HelpCircle,
  Info,
  Layers,
  Loader2,
  PenTool,
  RotateCcw,
  Search,
  Table2,
} from 'lucide-react';
import {
  NAHW_AJURRUMIYYAH_CHAPTERS,
  NAHW_GROUPS,
  NAHW_QUIZ_QUESTIONS,
  type NahwChapter,
} from '../data/nahwData';
import {
  ALFIYYAH_GROUPS,
  IMRITI_GROUPS,
  NAHW_EXTRA_QUIZ_QUESTIONS,
  NAHW_SOURCES_META,
  UNIFIED_NAHW_TOPICS,
  UNIFIED_TOPIC_GROUPS,
  filterPoemChapters,
  filterUnifiedTopics,
  getNahwPresetSources,
  loadNahwPoemWork,
  toggleNahwSourceSelection,
  type NahwPoemChapter,
  type NahwPoemWork,
  type NahwPresetId,
  type NahwSourceId,
  type TaggedNahwQuizQuestion,
  type UnifiedTopicGroupId,
} from '../data/nahwMutunData';
import { NahwPoemReader, type PoemMaskMode } from './NahwPoemReader';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface NahwTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

const STORAGE_NAHW_PROGRESS = 'muslim_os_nahw_done';
const STORAGE_NAHW_SOURCES = 'muslim_os_nahw_sources';

type NahwViewMode = 'matn' | 'signs' | 'quiz';

const IRAB_SIGNS_ROWS = [
  {
    stateAr: 'الرفع (4 علامات)',
    stateEn: 'Raf’ (Nominative — 4 Signs)',
    markerAr: 'الضمة (أصلية) • الواو • الألف • ثبوت النون',
    markerEn: 'Damma (Primary), Waw, Alif, Keeping Nun',
    appliesToAr:
      'الضمة: المفرد، جمع التكسير، جمع المؤنث السالم، المضارع الصحيح. الواو: جمع المذكر السالم والأسماء الستة/الخمسة. الألف: المثنى. النون: الأفعال الخمسة.',
    appliesToEn:
      'Damma: singular, broken plural, fem. plural, sound present verb. Waw: masc. plural & Five/Six Nouns. Alif: dual. Nun: Five Verbs.',
    exampleAr: 'جاءَ الطالبُ • جاءَ المسلمونَ • جاءَ الطالبانِ • يكتبونَ',
  },
  {
    stateAr: 'النصب (5 علامات)',
    stateEn: 'Nasb (Accusative — 5 Signs)',
    markerAr: 'الفتحة (أصلية) • الألف • الكسرة • الياء • حذف النون',
    markerEn: 'Fatha (Primary), Alif, Kasra, Ya, Dropping Nun',
    appliesToAr:
      'الفتحة: المفرد وجمع التكسير والمضارع. الألف: الأسماء الستة (رأيتُ أباك). الكسرة: جمع المؤنث السالم (خلق الله السماواتِ). الياء: المثنى وجمع المذكر السالم.',
    appliesToEn:
      'Fatha: singular/broken plural/present verb. Alif: Five/Six Nouns. Kasra: sound fem. plural. Ya: dual & sound masc. plural. Drop Nun: Five Verbs.',
    exampleAr: 'رأيتُ أخاكَ • أكرمتُ المسلماتِ • لن تنالوا البرَّ',
  },
  {
    stateAr: 'الخفض / الجر (3 علامات)',
    stateEn: 'Khafd / Jarr (Genitive — 3 Signs)',
    markerAr: 'الكسرة (أصلية) • الياء • الفتحة (للممنوع من الصرف)',
    markerEn: 'Kasra (Primary), Ya, Fatha (Diptotes)',
    appliesToAr:
      'الكسرة: المفرد المنصرف وجمع التكسير وجمع المؤنث السالم. الياء: الأسماء الستة والمثنى وجمع المذكر السالم. الفتحة: الاسم الذي لا ينصرف بشرط تجرده من (أل) والإضافة.',
    appliesToEn:
      'Kasra: triptotes. Ya: Five/Six Nouns, dual, and sound masc. plural. Fatha: diptotes without Al- or Idafah.',
    exampleAr: 'مررتُ بزيدٍ • سلمتُ على المسلمينَ • وأوحينا إلى إبراهيمَ',
  },
  {
    stateAr: 'الجزم (علامتان)',
    stateEn: 'Jazm (Jussive — 2 Signs)',
    markerAr: 'السكون (أصلية) • الحذف (حرف العلة أو النون)',
    markerEn: 'Sukun (Primary), Deletion (Weak Letter / Nun)',
    appliesToAr:
      'يختص بالأفعال المضارعة فقط: السكون للصحيح الآخر (لم يلدْ)، وحذف حرف العلة للمعتل الآخر (لم يدعُ / لم يخشَ / لم يرمِ)، وحذف النون للأفعال الخمسة (لم يكتبوا).',
    appliesToEn:
      'Verbs only: Sukun for sound ending; drop weak letter for defective verbs; drop Nun for Five Verbs.',
    exampleAr: 'لَمْ يَلِدْ • وَلَا تَمْشِ فِي الْأَرْضِ • لَمْ يَكْتُبُوا',
  },
];

const ALL_QUIZ_QUESTIONS: TaggedNahwQuizQuestion[] = [
  ...NAHW_QUIZ_QUESTIONS.map((q) => ({
    ...q,
    source: 'ajurrumiyyah' as const,
    sourceLabelAr: 'متن الآجرومية',
    sourceLabelEn: 'Al-Ajurrumiyyah',
  })),
  ...NAHW_EXTRA_QUIZ_QUESTIONS,
];

function AjurrumiyyahChapterContent({
  chapter,
  isArabic,
  darkMode,
  isDone,
  onToggleDone,
  compactHeader = false,
}: {
  chapter: NahwChapter;
  isArabic: boolean;
  darkMode: boolean;
  isDone: boolean;
  onToggleDone: (id: string) => void;
  compactHeader?: boolean;
}) {
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  return (
    <section
      data-testid={`ajurrumiyyah-chapter-${chapter.id}`}
      className={`space-y-4 ${compactHeader ? `p-4 sm:p-5 rounded-2xl ${innerCardBg}` : ''}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-500/20 pb-3.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border text-[11px] font-bold ${
                darkMode
                  ? 'bg-emerald-800/50 text-emerald-100 border-emerald-600/50'
                  : 'bg-emerald-100 text-emerald-950 border-emerald-300'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{isArabic ? 'متن الآجرومية (النثر)' : 'Al-Ajurrumiyyah (Prose)'}</span>
            </span>
            <span className="text-xs font-semibold text-amber-500">
              {isArabic ? chapter.ajurrumiyyahChapterAr : chapter.ajurrumiyyahChapterEn}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold">
            {isArabic ? chapter.titleAr : chapter.titleEn}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onToggleDone(chapter.id)}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 ${
            isDone
              ? 'bg-emerald-600 text-white hover:bg-emerald-500'
              : darkMode
              ? 'bg-emerald-950 border border-emerald-700 text-amber-300 hover:border-amber-400'
              : 'bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
          }`}
        >
          {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
          <span>
            {isDone
              ? isArabic
                ? 'تمت دراسة الباب'
                : 'Studied'
              : isArabic
              ? 'تحديد الباب كمكتمل'
              : 'Mark as Studied'}
          </span>
        </button>
      </div>

      <div className="space-y-4">
        {chapter.sections.map((sec) => (
          <article
            key={sec.id}
            className={`p-4 sm:p-5 rounded-xl border space-y-4 ${
              darkMode
                ? 'bg-emerald-900/45 border-emerald-800/80'
                : 'bg-white border-emerald-200/90 shadow-xs'
            }`}
          >
            <h4 className={`text-base font-bold ${headingText}`}>
              {isArabic ? sec.subtitleAr : sec.subtitleEn}
            </h4>

            <blockquote
              className={`p-4 rounded-xl border ${
                darkMode
                  ? 'bg-amber-500/10 border-amber-500/35 text-amber-200'
                  : 'bg-amber-50 border-amber-300 text-emerald-950'
              }`}
              dir="rtl"
            >
              <p className="text-[11px] font-bold text-amber-500 mb-1">
                {isArabic ? 'نص متن الآجرومية:' : 'Matn Al-Ajurrumiyyah:'}
              </p>
              <p className="font-arabic text-base sm:text-lg font-bold leading-loose">
                {sec.matnQuoteAr}
              </p>
            </blockquote>

            <p className="text-sm leading-relaxed">
              {isArabic ? sec.explanationAr : sec.explanationEn}
            </p>

            <ul className="space-y-1.5 text-xs sm:text-sm">
              {(isArabic ? sec.summaryPointsAr : sec.summaryPointsEn).map((pt, i) => (
                <li key={i} className={`flex items-start gap-2 ${mutedText}`}>
                  <span className="text-amber-500 font-bold mt-0.5">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 pt-1">
              {sec.examples.map((ex, i) => (
                <div
                  key={i}
                  className={`p-3.5 rounded-xl border ${
                    darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-50/50 border-emerald-200'
                  }`}
                >
                  <p className="font-arabic text-base sm:text-lg font-bold text-amber-500 leading-loose" dir="rtl">
                    {ex.sentenceAr}
                  </p>
                  <p className={`text-xs mt-1.5 leading-relaxed ${mutedText}`}>
                    <strong className={headingText}>{isArabic ? 'الإعراب: ' : 'I’rab: '}</strong>
                    {isArabic ? ex.irabBreakdownAr : ex.irabBreakdownEn}
                  </p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function NahwTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: NahwTabProps) {
  const [viewMode, setViewMode] = useState<NahwViewMode>('matn');
  const [selectedSources, setSelectedSources] = useState<NahwSourceId[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NAHW_SOURCES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          parsed.every((x) => x === 'ajurrumiyyah' || x === 'imriti' || x === 'alfiyyah')
        ) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage error
    }
    return ['ajurrumiyyah'];
  });

  const [works, setWorks] = useState<Partial<Record<'imriti' | 'alfiyyah', NahwPoemWork>>>({});
  const [loadingWorks, setLoadingWorks] = useState<Partial<Record<'imriti' | 'alfiyyah', boolean>>>({});
  const [loadErrors, setLoadErrors] = useState<Partial<Record<'imriti' | 'alfiyyah', string>>>({});

  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [activeUnifiedGroup, setActiveUnifiedGroup] = useState<UnifiedTopicGroupId | 'all'>('all');
  const [activeChapterId, setActiveChapterId] = useState<string>(NAHW_AJURRUMIYYAH_CHAPTERS[0].id);
  const [activeUnifiedTopicId, setActiveUnifiedTopicId] = useState<string>(UNIFIED_NAHW_TOPICS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showTafsir, setShowTafsir] = useState<boolean>(true);
  const [maskMode, setMaskMode] = useState<PoemMaskMode>('show');
  const [quizFilter, setQuizFilter] = useState<NahwSourceId | 'all'>('all');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NAHW_PROGRESS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NAHW_SOURCES, JSON.stringify(selectedSources));
    } catch {
      // Ignore storage error
    }
  }, [selectedSources]);

  const ensurePoemLoaded = (id: 'imriti' | 'alfiyyah') => {
    if (works[id] || loadingWorks[id]) return;
    setLoadingWorks((prev) => ({ ...prev, [id]: true }));
    setLoadErrors((prev) => ({ ...prev, [id]: undefined }));
    loadNahwPoemWork(id)
      .then((work) => {
        setWorks((prev) => ({ ...prev, [id]: work }));
      })
      .catch((err) => {
        setLoadErrors((prev) => ({
          ...prev,
          [id]: err instanceof Error ? err.message : 'Load error',
        }));
      })
      .finally(() => {
        setLoadingWorks((prev) => ({ ...prev, [id]: false }));
      });
  };

  useEffect(() => {
    if (selectedSources.includes('imriti')) ensurePoemLoaded('imriti');
    if (selectedSources.includes('alfiyyah')) ensurePoemLoaded('alfiyyah');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSources]);

  const toggleChapterDone = (id: string) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_NAHW_PROGRESS, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleApplyPreset = (preset: NahwPresetId) => {
    const next = getNahwPresetSources(preset);
    setSelectedSources(next);
    setActiveGroup('all');
    setActiveUnifiedGroup('all');
    setSearchQuery('');
  };

  const handleToggleSource = (target: NahwSourceId) => {
    const next = toggleNahwSourceSelection(selectedSources, target);
    setSelectedSources(next);
    setActiveGroup('all');
  };

  const isCombinedMode = selectedSources.length > 1;
  const singleSource: NahwSourceId | null = !isCombinedMode ? selectedSources[0] : null;
  const hasPoemSelected =
    selectedSources.includes('imriti') || selectedSources.includes('alfiyyah');

  const ajurrumiyyahMap = useMemo(
    () => new Map<string, NahwChapter>(NAHW_AJURRUMIYYAH_CHAPTERS.map((c) => [c.id, c])),
    []
  );
  const imritiMap = useMemo(
    () => new Map<string, NahwPoemChapter>((works.imriti?.chapters ?? []).map((c) => [c.id, c])),
    [works.imriti]
  );
  const alfiyyahMap = useMemo(
    () => new Map<string, NahwPoemChapter>((works.alfiyyah?.chapters ?? []).map((c) => [c.id, c])),
    [works.alfiyyah]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Single-source Ajurrumiyyah chapters
  const filteredAjurrumiyyah = useMemo(() => {
    return NAHW_AJURRUMIYYAH_CHAPTERS.filter((ch) => {
      if (activeGroup !== 'all' && ch.groupId !== activeGroup) return false;
      if (!normalizedQuery) return true;
      const hay = [
        ch.titleAr,
        ch.titleEn,
        ch.ajurrumiyyahChapterAr,
        ch.ajurrumiyyahChapterEn,
        ...ch.sections.map(
          (s) =>
            `${s.subtitleAr} ${s.subtitleEn} ${s.matnQuoteAr} ${s.explanationAr} ${s.explanationEn} ${s.summaryPointsAr.join(' ')} ${s.examples
              .map((ex) => `${ex.sentenceAr} ${ex.irabBreakdownAr}`)
              .join(' ')}`
        ),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [activeGroup, normalizedQuery]);

  // Single-source Poem chapters
  const activePoemWork =
    singleSource === 'imriti'
      ? works.imriti
      : singleSource === 'alfiyyah'
      ? works.alfiyyah
      : undefined;

  const filteredPoemChapters = useMemo(() => {
    if (!activePoemWork) return [];
    return filterPoemChapters(activePoemWork.chapters, activeGroup, searchQuery);
  }, [activePoemWork, activeGroup, searchQuery]);

  // Combined unified topics
  const filteredUnifiedTopics = useMemo(() => {
    return filterUnifiedTopics(
      UNIFIED_NAHW_TOPICS,
      activeUnifiedGroup,
      searchQuery,
      selectedSources,
      ajurrumiyyahMap,
      imritiMap,
      alfiyyahMap
    );
  }, [
    activeUnifiedGroup,
    searchQuery,
    selectedSources,
    ajurrumiyyahMap,
    imritiMap,
    alfiyyahMap,
  ]);

  const activeAjurrumiyyahChapter = useMemo(() => {
    return (
      filteredAjurrumiyyah.find((c) => c.id === activeChapterId) ||
      filteredAjurrumiyyah[0] ||
      NAHW_AJURRUMIYYAH_CHAPTERS[0]
    );
  }, [filteredAjurrumiyyah, activeChapterId]);

  const activePoemChapter = useMemo(() => {
    if (!activePoemWork) return undefined;
    return (
      filteredPoemChapters.find((c) => c.id === activeChapterId) ||
      filteredPoemChapters[0] ||
      activePoemWork.chapters[0]
    );
  }, [activePoemWork, filteredPoemChapters, activeChapterId]);

  const activeUnifiedTopic = useMemo(() => {
    return (
      filteredUnifiedTopics.find((t) => t.id === activeUnifiedTopicId) ||
      filteredUnifiedTopics[0] ||
      UNIFIED_NAHW_TOPICS[0]
    );
  }, [filteredUnifiedTopics, activeUnifiedTopicId]);

  // Reset active chapter cleanly when switching single sources
  useEffect(() => {
    if (singleSource === 'ajurrumiyyah') {
      if (!NAHW_AJURRUMIYYAH_CHAPTERS.some((c) => c.id === activeChapterId)) {
        setActiveChapterId(NAHW_AJURRUMIYYAH_CHAPTERS[0].id);
      }
    } else if (singleSource && activePoemWork) {
      if (!activePoemWork.chapters.some((c) => c.id === activeChapterId)) {
        setActiveChapterId(activePoemWork.chapters[0].id);
      }
    }
  }, [singleSource, activePoemWork, activeChapterId]);

  // Prev / Next helpers for single mode
  const singleGlobalIndex = useMemo(() => {
    if (singleSource === 'ajurrumiyyah') {
      return NAHW_AJURRUMIYYAH_CHAPTERS.findIndex((c) => c.id === activeAjurrumiyyahChapter.id);
    }
    if (activePoemWork && activePoemChapter) {
      return activePoemWork.chapters.findIndex((c) => c.id === activePoemChapter.id);
    }
    return -1;
  }, [singleSource, activeAjurrumiyyahChapter.id, activePoemWork, activePoemChapter]);

  const singleAllChapters =
    singleSource === 'ajurrumiyyah'
      ? NAHW_AJURRUMIYYAH_CHAPTERS
      : activePoemWork?.chapters ?? [];
  const prevSingleChapter =
    singleGlobalIndex > 0 ? singleAllChapters[singleGlobalIndex - 1] : null;
  const nextSingleChapter =
    singleGlobalIndex >= 0 && singleGlobalIndex < singleAllChapters.length - 1
      ? singleAllChapters[singleGlobalIndex + 1]
      : null;

  // Prev / Next helpers for combined mode
  const combinedTopicIndex = useMemo(
    () => filteredUnifiedTopics.findIndex((t) => t.id === activeUnifiedTopic.id),
    [filteredUnifiedTopics, activeUnifiedTopic.id]
  );
  const prevUnifiedTopic =
    combinedTopicIndex > 0 ? filteredUnifiedTopics[combinedTopicIndex - 1] : null;
  const nextUnifiedTopic =
    combinedTopicIndex >= 0 && combinedTopicIndex < filteredUnifiedTopics.length - 1
      ? filteredUnifiedTopics[combinedTopicIndex + 1]
      : null;

  // Progress tracking scoped to selected sources
  const activeScopeChapterIds = useMemo(() => {
    const ids: string[] = [];
    if (selectedSources.includes('ajurrumiyyah')) {
      for (const ch of NAHW_AJURRUMIYYAH_CHAPTERS) ids.push(ch.id);
    }
    if (selectedSources.includes('imriti')) {
      for (const ch of works.imriti?.chapters ?? []) ids.push(ch.id);
    }
    if (selectedSources.includes('alfiyyah')) {
      for (const ch of works.alfiyyah?.chapters ?? []) ids.push(ch.id);
    }
    return ids;
  }, [selectedSources, works.imriti, works.alfiyyah]);

  const fallbackTotalCount = useMemo(() => {
    return selectedSources.reduce((sum, src) => {
      const meta = NAHW_SOURCES_META.find((m) => m.id === src);
      return sum + (meta?.chapterCount ?? 0);
    }, 0);
  }, [selectedSources]);

  const totalChaptersInScope =
    activeScopeChapterIds.length > 0 ? activeScopeChapterIds.length : fallbackTotalCount;
  const completedInScopeCount = useMemo(() => {
    const set = new Set(activeScopeChapterIds);
    return completedChapters.filter((id) => set.has(id)).length;
  }, [activeScopeChapterIds, completedChapters]);
  const completionPct =
    totalChaptersInScope > 0
      ? Math.round((completedInScopeCount / totalChaptersInScope) * 100)
      : 0;

  // Quiz filtering
  const filteredQuizQuestions = useMemo(() => {
    if (quizFilter === 'all') return ALL_QUIZ_QUESTIONS;
    return ALL_QUIZ_QUESTIONS.filter((q) => q.source === quizFilter);
  }, [quizFilter]);

  const quizScore = useMemo(() => {
    return filteredQuizQuestions.reduce(
      (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
  }, [filteredQuizQuestions, quizAnswers]);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const isPresetActive = (preset: NahwPresetId) => {
    const target = getNahwPresetSources(preset);
    return (
      target.length === selectedSources.length &&
      target.every((s, idx) => s === selectedSources[idx])
    );
  };

  const pendingWorkErrors = (['imriti', 'alfiyyah'] as const).filter(
    (id) => selectedSources.includes(id) && loadErrors[id]
  );
  const pendingWorkLoads = (['imriti', 'alfiyyah'] as const).filter(
    (id) => selectedSources.includes(id) && loadingWorks[id] && !works[id]
  );

  return (
    <div className="space-y-6" data-testid="nahw-tab">
      {/* Header Banner */}
      <div
        className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`}
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <PenTool className="w-6 h-6 text-amber-500 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {isArabic
                ? 'النحو العربي المفصل (الآجرومية والعمريطي وألفية ابن مالك)'
                : 'Detailed Arabic Grammar (Ajurrumiyyah, Imriti & Alfiyyah)'}
            </h2>
          </div>
          <p className={`text-xs sm:text-sm ${mutedText}`}>
            {isArabic
              ? 'موسوعة النحو والتصريف الكاملة: متن الآجرومية (٢٦ باباً) · الدرة البهية نظم العمريطي كاملة (٢٥٤ بيتاً) · ألفية ابن مالك كاملة (١٠٠٢ بيت) مع الشرح والتفسير وحرية الاختيار بينها أو دمجها معاً'
              : 'Complete Classical Grammar & Morphology: Prose Ajurrumiyyah (26 ch.) · Complete Imriti Nazm (254 vv.) · Complete Alfiyyat Ibn Malik (1,002 vv.) with explanations & comparative combined study'}
          </p>
        </div>

        <div className={`p-3.5 rounded-xl min-w-[240px] ${innerCardBg}`}>
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className={headingText}>
              {isArabic ? 'تقدم الدراسة المحددة' : 'Selected Scope Progress'}
            </span>
            <span className="text-amber-500">
              {completedInScopeCount} / {totalChaptersInScope} ({completionPct}%)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-emerald-950/60 overflow-hidden border border-emerald-700/40">
            <div
              className="h-full bg-amber-500 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Scholarly Accuracy Clarification Banner */}
      <div
        className={`p-4 rounded-2xl border flex items-start gap-3 ${
          darkMode
            ? 'bg-amber-500/10 border-amber-500/35 text-amber-100'
            : 'bg-amber-50 border-amber-300 text-emerald-950'
        }`}
      >
        <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm leading-relaxed">
          {isArabic ? (
            <>
              <strong className="text-amber-500">تنبيه علمي ومنهجي: </strong>
              يضم هذا القسم المتون الثلاثة الكاملة بنصوصها المحققة دون اختلاق: (١){' '}
              <strong>المقدمة الآجرومية</strong> النثرية لابن آجروم (ت ٧٢٣ هـ، ٢٦ باباً)، (٢){' '}
              <strong>الدرة البهية نظم الآجرومية</strong> للعمريطي (ت ٩٨٩ هـ، ٢٥٤ بيتاً في ٣٤ باباً)،
              (٣) <strong>الخلاصة في النحو (ألفية ابن مالك)</strong> (ت ٦٧٢ هـ، ١٠٠٢ بيت في ٨٢ باباً
              من تحقيق د. عبد المحسن القاسم مع شرح مستفاد من ابن عقيل وأوضح المسالك). اختر متناً
              واحداً أو اجمع بينها معاً للمقارنة.
            </>
          ) : (
            <>
              <strong className="text-amber-500">Scholarly Note: </strong>
              Includes all three complete verified works: (1) <strong>Prose Al-Ajurrumiyyah</strong>{' '}
              (26 ch.), (2) <strong>Al-Imriti’s Nazm</strong> (254 verses / 34 ch.), and (3){' '}
              <strong>Alfiyyat Ibn Malik</strong> (1,002 verses / 82 ch., Qasim critical edition with
              Ibn Aqil-aligned explanations). Study individually or combined side-by-side.
            </>
          )}
        </p>
      </div>

      {/* Top Navigation Tabs + Search */}
      <div
        className={`p-4 rounded-2xl ${cardBg} shadow-sm flex flex-col md:flex-row gap-3 md:items-center md:justify-between`}
      >
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={isArabic ? 'أقسام النحو العربي' : 'Grammar Sections'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'matn'}
            onClick={() => setViewMode('matn')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
              viewMode === 'matn'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : darkMode
                ? 'bg-emerald-950/70 text-amber-100 hover:bg-emerald-800/70 border border-emerald-800'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{isArabic ? 'المتون والشرح والمقارنة' : 'Texts & Explanations'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'signs'}
            onClick={() => setViewMode('signs')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
              viewMode === 'signs'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : darkMode
                ? 'bg-emerald-950/70 text-amber-100 hover:bg-emerald-800/70 border border-emerald-800'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <Table2 className="w-4 h-4 shrink-0" />
            <span>{isArabic ? 'جدول علامات الإعراب' : 'Case Markers Matrix'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'quiz'}
            onClick={() => setViewMode('quiz')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
              viewMode === 'quiz'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : darkMode
                ? 'bg-emerald-950/70 text-amber-100 hover:bg-emerald-800/70 border border-emerald-800'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>{isArabic ? 'اختبار النحو والألفية' : 'Grammar Quiz'}</span>
          </button>
        </div>

        {viewMode === 'matn' && (
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={
                isArabic ? 'بحث في الأبواب والأبيات والتفسير' : 'Search chapters, verses, or commentary'
              }
              placeholder={
                isArabic
                  ? 'ابحث في الأبواب والأبيات (الكلام، الاشتغال، الممنوع...)'
                  : 'Search chapters or verses (Kalam, Ishtighal...)'
              }
              className={`w-full ps-9 pe-3 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-amber-500 ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                  : 'bg-white border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45'
              }`}
            />
          </div>
        )}
      </div>

      {/* VIEW 1: MATN / POEMS / COMBINED */}
      {viewMode === 'matn' && (
        <div className="space-y-4">
          {/* Source Selector & Freedom to Combine Panel */}
          <div className={`p-4 sm:p-5 rounded-2xl ${cardBg} shadow-sm space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-500 shrink-0" />
                <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
                  {isArabic
                    ? 'اختر المتن النحوي أو اجمع بينها معاً:'
                    : 'Choose a Grammar Text or Combine Together:'}
                </h3>
              </div>

              {/* Quick Combined / Single Presets */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    {
                      id: 'ajurrumiyyah',
                      ar: 'الآجرومية فقط',
                      en: 'Ajurrumiyyah Only',
                    },
                    {
                      id: 'imriti',
                      ar: 'نظم العمريطي فقط',
                      en: 'Imriti Only',
                    },
                    {
                      id: 'alfiyyah',
                      ar: 'ألفية ابن مالك فقط',
                      en: 'Alfiyyah Only',
                    },
                    {
                      id: 'imriti_alfiyyah',
                      ar: 'العمريطي + الألفية معاً',
                      en: 'Imriti + Alfiyyah Together',
                    },
                    {
                      id: 'all_three',
                      ar: 'الثلاثة معاً',
                      en: 'All 3 Together',
                    },
                  ] as const
                ).map((preset) => {
                  const active = isPresetActive(preset.id);
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      data-testid={`nahw-preset-${preset.id}`}
                      onClick={() => handleApplyPreset(preset.id)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition ${
                        active
                          ? 'bg-amber-500 text-emerald-950 shadow'
                          : darkMode
                          ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:border-amber-500/60'
                          : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      {isArabic ? preset.ar : preset.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Individual Multi-Select Toggle Cards (any 1, 2, or 3 freely) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {NAHW_SOURCES_META.map((src) => {
                const isSelected = selectedSources.includes(src.id);
                return (
                  <button
                    key={src.id}
                    type="button"
                    data-testid={`nahw-toggle-${src.id}`}
                    aria-pressed={isSelected}
                    onClick={() => handleToggleSource(src.id)}
                    className={`p-3.5 rounded-xl border text-start transition flex items-start justify-between gap-2.5 ${
                      isSelected
                        ? darkMode
                          ? 'bg-amber-500/15 border-amber-400 text-amber-50 shadow-sm'
                          : 'bg-amber-50 border-amber-400 text-emerald-950 shadow-sm'
                        : darkMode
                        ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100/80 hover:border-emerald-600'
                        : 'bg-emerald-50/40 border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs sm:text-sm font-bold leading-snug">
                        {isArabic ? src.titleAr : src.titleEn}
                      </p>
                      <p className={`text-[11px] ${mutedText}`}>
                        {isArabic ? src.authorAr : src.authorEn}
                      </p>
                      <p className="text-[11px] font-bold text-amber-500">
                        {isArabic ? src.formAr : src.formEn}
                      </p>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                        isSelected
                          ? 'bg-amber-500 border-amber-400 text-emerald-950'
                          : darkMode
                          ? 'bg-emerald-900/60 border-emerald-700 text-transparent'
                          : 'bg-white border-emerald-300 text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Study Controls for Poetic Works (Tafsir Toggle + Memorization Mask) */}
            {hasPoemSelected && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-500/20">
                <button
                  type="button"
                  data-testid="nahw-toggle-tafsir"
                  aria-pressed={showTafsir}
                  onClick={() => setShowTafsir((v) => !v)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                    showTafsir
                      ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                      : darkMode
                      ? 'bg-emerald-950 border border-emerald-700 text-amber-200'
                      : 'bg-emerald-50 border border-emerald-300 text-emerald-900'
                  }`}
                >
                  {showTafsir ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  <span>
                    {showTafsir
                      ? isArabic
                        ? 'التفسير والشرح ظاهر'
                        : 'Explanations Shown'
                      : isArabic
                      ? 'إظهار التفسير والشرح'
                      : 'Show Explanations'}
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`text-[11px] font-bold ${mutedText}`}>
                    {isArabic ? 'اختبار الحفظ:' : 'Memorization Mask:'}
                  </span>
                  {(
                    [
                      { id: 'show', ar: 'إظهار كامل', en: 'Full Verse' },
                      { id: 'hide_ajuz', ar: 'إخفاء العجز', en: 'Hide 2nd Half' },
                      { id: 'hide_all', ar: 'إخفاء البيت', en: 'Hide Full Verse' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      data-testid={`nahw-mask-${m.id}`}
                      onClick={() => setMaskMode(m.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${
                        maskMode === m.id
                          ? 'bg-amber-500 text-emerald-950 shadow'
                          : darkMode
                          ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:border-amber-500/50'
                          : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      {isArabic ? m.ar : m.en}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Loading or Error States */}
          {pendingWorkLoads.length > 0 && (
            <div className={`p-6 rounded-2xl ${cardBg} flex items-center justify-center gap-3`}>
              <Loader2 className="w-5 h-5 text-amber-500 animate-spin" />
              <span className="text-sm font-bold">
                {isArabic
                  ? 'جارٍ تحميل أبيات المنظومة وشرحها...'
                  : 'Loading verses and commentary...'}
              </span>
            </div>
          )}

          {pendingWorkErrors.length > 0 && (
            <div
              className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                darkMode
                  ? 'bg-red-950/50 border-red-700 text-red-100'
                  : 'bg-red-50 border-red-300 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>
                  {isArabic
                    ? 'تعذّر تحميل نص المنظومة. يرجى المحاولة مرة أخرى.'
                    : 'Failed to load poem dataset. Please retry.'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => pendingWorkErrors.forEach((id) => ensurePoemLoaded(id))}
                className="px-3 py-1.5 rounded-lg bg-amber-500 text-emerald-950 text-xs font-bold"
              >
                {isArabic ? 'إعادة المحاولة' : 'Retry'}
              </button>
            </div>
          )}

          {/* MODE A: COMBINED COMPARATIVE VIEW ("مع بعض") */}
          {isCombinedMode ? (
            <div className="space-y-4" data-testid="nahw-combined-view">
              {/* Unified Grammar Group Filter Bar */}
              <div className={`p-3.5 rounded-2xl ${cardBg} shadow-sm flex flex-wrap gap-2`}>
                <button
                  type="button"
                  onClick={() => setActiveUnifiedGroup('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    activeUnifiedGroup === 'all'
                      ? 'bg-amber-500 text-emerald-950 shadow'
                      : darkMode
                      ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:border-amber-500/50'
                      : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  {isArabic
                    ? `جميع الأبواب المقارنة (${filteredUnifiedTopics.length})`
                    : `All Comparative Topics (${filteredUnifiedTopics.length})`}
                </button>
                {UNIFIED_TOPIC_GROUPS.map((grp) => {
                  const active = activeUnifiedGroup === grp.id;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setActiveUnifiedGroup(grp.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        active
                          ? 'bg-amber-500 text-emerald-950 shadow'
                          : darkMode
                          ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:border-amber-500/50'
                          : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      {isArabic ? grp.titleAr : grp.titleEn}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Combined Index Sidebar */}
                <aside
                  className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2 lg:max-h-[780px] lg:overflow-y-auto`}
                >
                  <div className="flex items-center justify-between px-2 pb-2 border-b border-emerald-500/20">
                    <h3 className={`text-sm font-bold ${headingText}`}>
                      {isArabic ? 'فهرس الأبواب المقارن (معاً)' : 'Unified Topic Index'}
                    </h3>
                    <span className="text-[11px] font-bold text-amber-500">
                      {filteredUnifiedTopics.length}
                    </span>
                  </div>

                  {filteredUnifiedTopics.length === 0 ? (
                    <p className={`text-xs p-3 ${mutedText}`}>
                      {isArabic ? 'لا توجد أبواب مطابقة لبحثك.' : 'No topics match your search.'}
                    </p>
                  ) : (
                    filteredUnifiedTopics.map((topic) => {
                      const isSelected = activeUnifiedTopic.id === topic.id;
                      const badges: string[] = [];
                      if (
                        selectedSources.includes('ajurrumiyyah') &&
                        topic.ajurrumiyyahIds.length > 0
                      ) {
                        badges.push(isArabic ? 'الآجرومية' : 'Ajur.');
                      }
                      if (selectedSources.includes('imriti') && topic.imritiIds.length > 0) {
                        badges.push(isArabic ? 'العمريطي' : 'Imriti');
                      }
                      if (selectedSources.includes('alfiyyah') && topic.alfiyyahIds.length > 0) {
                        badges.push(isArabic ? 'الألفية' : 'Alfiyyah');
                      }

                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setActiveUnifiedTopicId(topic.id)}
                          className={`w-full text-start p-3 rounded-xl border transition flex items-start gap-2.5 ${
                            isSelected
                              ? 'bg-amber-500 text-emerald-950 border-amber-400 font-bold shadow'
                              : darkMode
                              ? 'bg-emerald-950/60 border-emerald-800 text-amber-100 hover:border-amber-500/50'
                              : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                              isSelected
                                ? 'bg-emerald-950 text-amber-300'
                                : 'bg-amber-500/20 text-amber-500'
                            }`}
                          >
                            {topic.order}
                          </span>
                          <div className="flex-1 min-w-0 space-y-1">
                            <p className="text-xs sm:text-sm leading-snug">
                              {isArabic ? topic.titleAr : topic.titleEn}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {badges.map((b) => (
                                <span
                                  key={b}
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                    isSelected
                                      ? 'bg-emerald-950/20 text-emerald-950'
                                      : darkMode
                                      ? 'bg-emerald-900 text-amber-300'
                                      : 'bg-white text-emerald-900 border border-emerald-200'
                                  }`}
                                >
                                  {b}
                                </span>
                              ))}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </aside>

                {/* Combined Main Pane */}
                <div className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-6`}>
                  <div className="border-b border-emerald-500/20 pb-3.5 space-y-1">
                    <p className="text-xs font-bold text-amber-500">
                      {isArabic
                        ? `دراسة مقارنة موحّدة · المحور ${activeUnifiedTopic.order}`
                        : `Unified Comparative Study · Topic ${activeUnifiedTopic.order}`}
                    </p>
                    <h3 className="text-xl font-bold">
                      {isArabic ? activeUnifiedTopic.titleAr : activeUnifiedTopic.titleEn}
                    </h3>
                  </div>

                  {/* 1. Prose Al-Ajurrumiyyah matching chapters (if selected) */}
                  {selectedSources.includes('ajurrumiyyah') &&
                    activeUnifiedTopic.ajurrumiyyahIds.map((id) => {
                      const ch = ajurrumiyyahMap.get(id);
                      if (!ch) return null;
                      return (
                        <AjurrumiyyahChapterContent
                          key={ch.id}
                          chapter={ch}
                          isArabic={isArabic}
                          darkMode={darkMode}
                          isDone={completedChapters.includes(ch.id)}
                          onToggleDone={toggleChapterDone}
                          compactHeader
                        />
                      );
                    })}

                  {/* 2. Al-Imriti matching chapters (if selected) */}
                  {selectedSources.includes('imriti') &&
                    activeUnifiedTopic.imritiIds.length > 0 &&
                    works.imriti && (
                      <NahwPoemReader
                        chapters={activeUnifiedTopic.imritiIds
                          .map((id) => imritiMap.get(id))
                          .filter((c): c is NahwPoemChapter => Boolean(c))}
                        sourceLabelAr="الدرة البهية نظم العمريطي"
                        sourceLabelEn="Al-'Imriti's Nazm"
                        accentColor="emerald"
                        isArabic={isArabic}
                        darkMode={darkMode}
                        showTafsir={showTafsir}
                        maskMode={maskMode}
                        completedChapters={completedChapters}
                        onToggleChapterDone={toggleChapterDone}
                        compactHeader
                      />
                    )}

                  {/* 3. Alfiyyat Ibn Malik matching chapters (if selected) */}
                  {selectedSources.includes('alfiyyah') &&
                    activeUnifiedTopic.alfiyyahIds.length > 0 &&
                    works.alfiyyah && (
                      <NahwPoemReader
                        chapters={activeUnifiedTopic.alfiyyahIds
                          .map((id) => alfiyyahMap.get(id))
                          .filter((c): c is NahwPoemChapter => Boolean(c))}
                        sourceLabelAr="ألفية ابن مالك (الخلاصة)"
                        sourceLabelEn="Alfiyyat Ibn Malik"
                        accentColor="amber"
                        isArabic={isArabic}
                        darkMode={darkMode}
                        showTafsir={showTafsir}
                        maskMode={maskMode}
                        completedChapters={completedChapters}
                        onToggleChapterDone={toggleChapterDone}
                        compactHeader
                      />
                    )}

                  {/* Prev / Next Topic Navigation */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-emerald-500/20">
                    <button
                      type="button"
                      disabled={!prevUnifiedTopic}
                      onClick={() =>
                        prevUnifiedTopic && setActiveUnifiedTopicId(prevUnifiedTopic.id)
                      }
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                        prevUnifiedTopic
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
                        {prevUnifiedTopic
                          ? isArabic
                            ? `السابق (${prevUnifiedTopic.order}): ${prevUnifiedTopic.titleAr}`
                            : `Previous (${prevUnifiedTopic.order}): ${prevUnifiedTopic.titleEn}`
                          : isArabic
                          ? 'بداية الفهرس'
                          : 'First Topic'}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={!nextUnifiedTopic}
                      onClick={() =>
                        nextUnifiedTopic && setActiveUnifiedTopicId(nextUnifiedTopic.id)
                      }
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                        nextUnifiedTopic
                          ? 'bg-amber-500 text-emerald-950 hover:bg-amber-400 shadow'
                          : 'opacity-40 cursor-not-allowed bg-emerald-950/30 border border-emerald-800/40'
                      }`}
                    >
                      <span>
                        {nextUnifiedTopic
                          ? isArabic
                            ? `التالي (${nextUnifiedTopic.order}): ${nextUnifiedTopic.titleAr}`
                            : `Next (${nextUnifiedTopic.order}): ${nextUnifiedTopic.titleEn}`
                          : isArabic
                          ? 'نهاية الفهرس'
                          : 'Final Topic'}
                      </span>
                      {isArabic ? (
                        <ChevronLeft className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* MODE B: SINGLE SOURCE VIEW */
            <div className="space-y-4" data-testid={`nahw-single-view-${singleSource}`}>
              {/* Group Filter Bar */}
              <div className={`p-3.5 rounded-2xl ${cardBg} shadow-sm flex flex-wrap gap-2`}>
                <button
                  type="button"
                  onClick={() => setActiveGroup('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    activeGroup === 'all'
                      ? 'bg-amber-500 text-emerald-950 shadow'
                      : darkMode
                      ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:border-amber-500/50'
                      : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  {isArabic
                    ? `جميع الأبواب (${singleAllChapters.length})`
                    : `All Chapters (${singleAllChapters.length})`}
                </button>
                {(singleSource === 'alfiyyah'
                  ? ALFIYYAH_GROUPS
                  : singleSource === 'imriti'
                  ? IMRITI_GROUPS
                  : NAHW_GROUPS
                ).map((grp) => {
                  const isSelected = activeGroup === grp.id;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setActiveGroup(grp.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-amber-500 text-emerald-950 shadow'
                          : darkMode
                          ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:border-amber-500/50'
                          : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      <span>{isArabic ? grp.titleAr : grp.titleEn}</span>
                      <span
                        className={`text-[10px] font-semibold opacity-80 ${
                          isSelected ? 'text-emerald-950' : 'text-amber-500'
                        }`}
                      >
                        ({isArabic ? grp.rangeAr : grp.rangeEn})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Chapter Index Sidebar */}
                <aside
                  className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2 lg:max-h-[780px] lg:overflow-y-auto`}
                >
                  <div className="flex items-center justify-between px-2 pb-2 border-b border-emerald-500/20">
                    <h3 className={`text-sm font-bold ${headingText}`}>
                      {singleSource === 'ajurrumiyyah'
                        ? isArabic
                          ? 'فهرس أبواب الآجرومية'
                          : 'Al-Ajurrumiyyah Index'
                        : singleSource === 'imriti'
                        ? isArabic
                          ? 'فهرس أبواب نظم العمريطي'
                          : "Al-'Imriti Index"
                        : isArabic
                        ? 'فهرس أبواب ألفية ابن مالك'
                        : 'Alfiyyah Index'}
                    </h3>
                    <span className="text-[11px] font-bold text-amber-500">
                      {singleSource === 'ajurrumiyyah'
                        ? `${filteredAjurrumiyyah.length} / ${NAHW_AJURRUMIYYAH_CHAPTERS.length}`
                        : `${filteredPoemChapters.length} / ${activePoemWork?.chapters.length ?? 0}`}
                    </span>
                  </div>

                  {singleSource === 'ajurrumiyyah' ? (
                    filteredAjurrumiyyah.length === 0 ? (
                      <p className={`text-xs p-3 ${mutedText}`}>
                        {isArabic ? 'لا توجد أبواب مطابقة لبحثك.' : 'No chapters match your search.'}
                      </p>
                    ) : (
                      filteredAjurrumiyyah.map((ch) => {
                        const isSelected = activeAjurrumiyyahChapter.id === ch.id;
                        const isDone = completedChapters.includes(ch.id);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => setActiveChapterId(ch.id)}
                            className={`w-full text-start p-3 rounded-xl border transition flex items-start gap-2.5 ${
                              isSelected
                                ? 'bg-amber-500 text-emerald-950 border-amber-400 font-bold shadow'
                                : darkMode
                                ? 'bg-emerald-950/60 border-emerald-800 text-amber-100 hover:border-amber-500/50'
                                : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                                isSelected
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
                            </div>
                            {isDone && (
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isSelected ? 'text-emerald-950' : 'text-emerald-500'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })
                    )
                  ) : filteredPoemChapters.length === 0 ? (
                    <p className={`text-xs p-3 ${mutedText}`}>
                      {isArabic ? 'لا توجد أبواب مطابقة لبحثك.' : 'No chapters match your search.'}
                    </p>
                  ) : (
                    filteredPoemChapters.map((ch) => {
                      const isSelected = activePoemChapter?.id === ch.id;
                      const isDone = completedChapters.includes(ch.id);
                      const vStart = ch.verses[0]?.number;
                      const vEnd = ch.verses[ch.verses.length - 1]?.number;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setActiveChapterId(ch.id)}
                          className={`w-full text-start p-3 rounded-xl border transition flex items-start gap-2.5 ${
                            isSelected
                              ? 'bg-amber-500 text-emerald-950 border-amber-400 font-bold shadow'
                              : darkMode
                              ? 'bg-emerald-950/60 border-emerald-800 text-amber-100 hover:border-amber-500/50'
                              : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                              isSelected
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
                            <p
                              className={`text-[10px] mt-0.5 ${
                                isSelected ? 'text-emerald-950/75' : 'text-amber-500/90'
                              }`}
                            >
                              {isArabic
                                ? `الأبيات ${vStart}–${vEnd} (${ch.verses.length})`
                                : `vv. ${vStart}–${vEnd} (${ch.verses.length})`}
                            </p>
                          </div>
                          {isDone && (
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isSelected ? 'text-emerald-950' : 'text-emerald-500'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })
                  )}
                </aside>

                {/* Main Content Pane */}
                <div className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
                  {singleSource === 'ajurrumiyyah' ? (
                    <AjurrumiyyahChapterContent
                      chapter={activeAjurrumiyyahChapter}
                      isArabic={isArabic}
                      darkMode={darkMode}
                      isDone={completedChapters.includes(activeAjurrumiyyahChapter.id)}
                      onToggleDone={toggleChapterDone}
                    />
                  ) : activePoemChapter ? (
                    <NahwPoemReader
                      chapters={[activePoemChapter]}
                      sourceLabelAr={
                        singleSource === 'imriti'
                          ? 'الدرة البهية نظم العمريطي'
                          : 'ألفية ابن مالك (الخلاصة)'
                      }
                      sourceLabelEn={
                        singleSource === 'imriti' ? "Al-'Imriti's Nazm" : 'Alfiyyat Ibn Malik'
                      }
                      accentColor={singleSource === 'imriti' ? 'emerald' : 'amber'}
                      isArabic={isArabic}
                      darkMode={darkMode}
                      showTafsir={showTafsir}
                      maskMode={maskMode}
                      completedChapters={completedChapters}
                      onToggleChapterDone={toggleChapterDone}
                    />
                  ) : null}

                  {/* Prev / Next Chapter Navigation */}
                  {singleAllChapters.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-emerald-500/20">
                      <button
                        type="button"
                        disabled={!prevSingleChapter}
                        onClick={() => {
                          if (!prevSingleChapter) return;
                          if (activeGroup !== 'all' && prevSingleChapter.groupId !== activeGroup) {
                            setActiveGroup('all');
                          }
                          setActiveChapterId(prevSingleChapter.id);
                        }}
                        className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                          prevSingleChapter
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
                          {prevSingleChapter
                            ? isArabic
                              ? `السابق (${prevSingleChapter.order}): ${prevSingleChapter.titleAr}`
                              : `Previous (${prevSingleChapter.order}): ${prevSingleChapter.titleEn}`
                            : isArabic
                            ? 'بداية المتن'
                            : 'First Chapter'}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={!nextSingleChapter}
                        onClick={() => {
                          if (!nextSingleChapter) return;
                          if (activeGroup !== 'all' && nextSingleChapter.groupId !== activeGroup) {
                            setActiveGroup('all');
                          }
                          setActiveChapterId(nextSingleChapter.id);
                        }}
                        className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                          nextSingleChapter
                            ? 'bg-amber-500 text-emerald-950 hover:bg-amber-400 shadow'
                            : 'opacity-40 cursor-not-allowed bg-emerald-950/30 border border-emerald-800/40'
                        }`}
                      >
                        <span>
                          {nextSingleChapter
                            ? isArabic
                              ? `التالي (${nextSingleChapter.order}): ${nextSingleChapter.titleAr}`
                              : `Next (${nextSingleChapter.order}): ${nextSingleChapter.titleEn}`
                            : isArabic
                            ? `نهاية المتن (${singleAllChapters.length}/${singleAllChapters.length})`
                            : `Final Chapter (${singleAllChapters.length}/${singleAllChapters.length})`}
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
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: CASE SIGNS MATRIX */}
      {viewMode === 'signs' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
          <div>
            <h3 className="text-lg font-bold">
              {isArabic
                ? 'خلاصة علامات الإعراب الأصلية والفرعية'
                : 'Complete Chart of Grammatical Case Signs'}
            </h3>
            <p className={`text-xs mt-1 ${mutedText}`}>
              {isArabic
                ? 'الأقسام الأربعة للإعراب: الرفع والنصب (للأسماء والأفعال)، الخفض (للأسماء فقط)، الجزم (للأفعال فقط).'
                : 'Four inflectional states: Raf’ & Nasb (nouns & present verbs), Khafd (nouns only), Jazm (present verbs only).'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {IRAB_SIGNS_ROWS.map((row, idx) => (
              <div key={idx} className={`p-4 sm:p-5 rounded-xl ${innerCardBg} space-y-2.5`}>
                <h4 className="text-base font-bold text-amber-500">
                  {isArabic ? row.stateAr : row.stateEn}
                </h4>
                <p className={`text-xs sm:text-sm font-semibold ${headingText}`}>
                  {isArabic ? row.markerAr : row.markerEn}
                </p>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  {isArabic ? row.appliesToAr : row.appliesToEn}
                </p>
                <p
                  className={`p-2.5 rounded-lg font-arabic text-sm font-bold ${
                    darkMode
                      ? 'bg-emerald-900/60 text-amber-200'
                      : 'bg-white text-emerald-950 border border-emerald-200'
                  }`}
                  dir="rtl"
                >
                  {row.exampleAr}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 3: QUIZ */}
      {viewMode === 'quiz' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-3">
            <div>
              <h3 className="text-lg font-bold">
                {isArabic
                  ? 'اختبار النحو العربي (الآجرومية والعمريطي والألفية)'
                  : 'Arabic Grammar Quiz (Ajurrumiyyah, Imriti & Alfiyyah)'}
              </h3>
              <p className={`text-xs ${mutedText}`}>
                {isArabic
                  ? `النتيجة الحالية: ${quizScore} من ${filteredQuizQuestions.length}`
                  : `Current Score: ${quizScore} / ${filteredQuizQuestions.length}`}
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

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', ar: 'جميع المتون', en: 'All Texts' },
                { id: 'ajurrumiyyah', ar: 'متن الآجرومية', en: 'Al-Ajurrumiyyah' },
                { id: 'imriti', ar: 'نظم العمريطي', en: "Al-'Imriti" },
                { id: 'alfiyyah', ar: 'ألفية ابن مالك', en: 'Alfiyyat Ibn Malik' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setQuizFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  quizFilter === f.id
                    ? 'bg-amber-500 text-emerald-950 shadow'
                    : darkMode
                    ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800'
                    : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                }`}
              >
                {isArabic ? f.ar : f.en}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredQuizQuestions.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              const options = isArabic ? q.optionsAr : q.optionsEn;
              return (
                <div key={q.id} className={`p-4 rounded-xl ${innerCardBg} space-y-3`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-amber-500">
                      {isArabic ? q.sourceLabelAr : q.sourceLabelEn}
                    </span>
                  </div>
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

      <SyncedSectionNotes
        sectionId="nahw"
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
