import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  HelpCircle,
  Info,
  PenTool,
  RotateCcw,
  Search,
  Table2,
} from 'lucide-react';
import {
  NAHW_AJURRUMIYYAH_CHAPTERS,
  NAHW_GROUPS,
  NAHW_QUIZ_QUESTIONS,
  type NahwGroupId,
} from '../data/nahwData';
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

type NahwViewMode = 'matn' | 'signs' | 'quiz';

const IRAB_SIGNS_ROWS = [
  {
    stateAr: 'الرفع (4 علامات)',
    stateEn: 'Raf’ (Nominative — 4 Signs)',
    markerAr: 'الضمة (أصلية) • الواو • الألف • ثبوت النون',
    markerEn: 'Damma (Primary), Waw, Alif, Keeping Nun',
    appliesToAr:
      'الضمة: المفرد، جمع التكسير، جمع المؤنث السالم، المضارع الصحيح. الواو: جمع المذكر السالم والأسماء الخمسة. الألف: المثنى. النون: الأفعال الخمسة.',
    appliesToEn:
      'Damma: singular, broken plural, fem. plural, sound present verb. Waw: masc. plural & Five Nouns. Alif: dual. Nun: Five Verbs.',
    exampleAr: 'جاءَ الطالبُ • جاءَ المسلمونَ • جاءَ الطالبانِ • يكتبونَ',
  },
  {
    stateAr: 'النصب (5 علامات)',
    stateEn: 'Nasb (Accusative — 5 Signs)',
    markerAr: 'الفتحة (أصلية) • الألف • الكسرة • الياء • حذف النون',
    markerEn: 'Fatha (Primary), Alif, Kasra, Ya, Dropping Nun',
    appliesToAr:
      'الفتحة: المفرد وجمع التكسير والمضارع. الألف: الأسماء الخمسة (رأيتُ أباك). الكسرة: جمع المؤنث السالم (خلق الله السماواتِ). الياء: المثنى وجمع المذكر السالم.',
    appliesToEn:
      'Fatha: singular/broken plural/present verb. Alif: Five Nouns. Kasra: sound fem. plural. Ya: dual & sound masc. plural. Drop Nun: Five Verbs.',
    exampleAr: 'رأيتُ أخاكَ • أكرمتُ المسلماتِ • لن تنالوا البرَّ',
  },
  {
    stateAr: 'الخفض / الجر (3 علامات)',
    stateEn: 'Khafd / Jarr (Genitive — 3 Signs)',
    markerAr: 'الكسرة (أصلية) • الياء • الفتحة (للممنوع من الصرف)',
    markerEn: 'Kasra (Primary), Ya, Fatha (Diptotes)',
    appliesToAr:
      'الكسرة: المفرد المنصرف وجمع التكسير وجمع المؤنث السالم. الياء: الأسماء الخمسة والمثنى وجمع المذكر السالم. الفتحة: الاسم الذي لا ينصرف بشرط تجرده من (أل) والإضافة.',
    appliesToEn:
      'Kasra: triptotes. Ya: Five Nouns, dual, and sound masc. plural. Fatha: diptotes without Al- or Idafah.',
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
  const [activeGroup, setActiveGroup] = useState<NahwGroupId | 'all'>('all');
  const [activeChapterId, setActiveChapterId] = useState<string>(NAHW_AJURRUMIYYAH_CHAPTERS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NAHW_PROGRESS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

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

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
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

  const activeChapter = useMemo(() => {
    const found = filteredChapters.find((c) => c.id === activeChapterId);
    return found || filteredChapters[0] || NAHW_AJURRUMIYYAH_CHAPTERS[0];
  }, [filteredChapters, activeChapterId]);

  const globalChapterIndex = useMemo(
    () => NAHW_AJURRUMIYYAH_CHAPTERS.findIndex((c) => c.id === activeChapter.id),
    [activeChapter.id]
  );

  const prevChapter =
    globalChapterIndex > 0 ? NAHW_AJURRUMIYYAH_CHAPTERS[globalChapterIndex - 1] : null;
  const nextChapter =
    globalChapterIndex >= 0 && globalChapterIndex < NAHW_AJURRUMIYYAH_CHAPTERS.length - 1
      ? NAHW_AJURRUMIYYAH_CHAPTERS[globalChapterIndex + 1]
      : null;

  const goToChapter = (chapterId: string) => {
    const target = NAHW_AJURRUMIYYAH_CHAPTERS.find((c) => c.id === chapterId);
    if (!target) return;
    if (activeGroup !== 'all' && target.groupId !== activeGroup) {
      setActiveGroup('all');
    }
    setActiveChapterId(chapterId);
  };

  const quizScore = useMemo(() => {
    return NAHW_QUIZ_QUESTIONS.reduce(
      (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
  }, [quizAnswers]);

  const completionPct = Math.round(
    (completedChapters.length / NAHW_AJURRUMIYYAH_CHAPTERS.length) * 100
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
                ? 'النحو العربي المفصل (متن الآجرومية)'
                : 'Arabic Grammar (Al-Ajurrumiyyah Commentary)'}
            </h2>
          </div>
          <p className={`text-xs sm:text-sm ${mutedText}`}>
            {isArabic
              ? `متن المقدمة الآجرومية كاملاً (${NAHW_AJURRUMIYYAH_CHAPTERS.length} باباً) للإمام محمد بن داود الصنهاجي (ابن آجروم) · نص المتن الأصلي المعتمد مبوّباً في ٦ محاور مع الشرح والإعراب التطبيقي`
              : `Complete Matn Al-Ajurrumiyyah (${NAHW_AJURRUMIYYAH_CHAPTERS.length} chapters) by Ibn Ajurrum · Organized into 6 classical divisions with verbatim core text & applied I’rab`}
          </p>
        </div>

        <div className={`p-3.5 rounded-xl min-w-[230px] ${innerCardBg}`}>
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className={headingText}>
              {isArabic ? 'تقدم دراسة المتن' : 'Matn Progress'}
            </span>
            <span className="text-amber-500">
              {completedChapters.length} / {NAHW_AJURRUMIYYAH_CHAPTERS.length} ({completionPct}%)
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
              يعرض هذا القسم <strong>متن المقدمة الآجرومية كاملاً (٢٦ باباً نثرياً)</strong> بنصّه
              الأصلي المعتمد دون أي أبيات مختلقة. وتجدر الإشارة إلى أن{' '}
              <strong>الآجرومية</strong> متن نثري مستقل لابن آجروم (ت ٧٢٣ هـ)، وليست هي{' '}
              <strong>ألفية ابن مالك</strong> (منظومة الألف بيت لابن مالك ت ٦٧٢ هـ)، كما تختلف عن{' '}
              <strong>نظم الآجرومية</strong> للعمريطي (ت ٩٨٩ هـ).
            </>
          ) : (
            <>
              <strong className="text-amber-500">Scholarly Note: </strong>
              This section presents the <strong>complete 26 prose chapters of Matn Al-Ajurrumiyyah</strong>{' '}
              by Ibn Ajurrum (d. 723 AH) with authentic core text and no invented verses. It is
              distinct from <strong>Alfiyyat Ibn Malik</strong> (the 1,000-verse poem, d. 672 AH) and
              al-Imriti’s poetic adaptation of Al-Ajurrumiyyah.
            </>
          )}
        </p>
      </div>

      {/* Navigation Tabs + Search */}
      <div className={`p-4 rounded-2xl ${cardBg} shadow-sm flex flex-col md:flex-row gap-3 md:items-center md:justify-between`}>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={isArabic ? 'أقسام النحو العربي' : 'Grammar Sections'}>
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
            <span>{isArabic ? 'المتن والشرح والإعراب' : 'Matn & I’rab Lessons'}</span>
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
            <span>{isArabic ? 'اختبار الإعراب' : 'I’rab Quiz'}</span>
          </button>
        </div>

        {viewMode === 'matn' && (
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={isArabic ? 'بحث في أبواب الآجرومية' : 'Search grammar chapters'}
              placeholder={
                isArabic
                  ? 'ابحث (الكلام، إنّ، الفاعل، المنصوبات...)'
                  : 'Search (Kalam, Inna, I’rab...)'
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

      {/* VIEW 1: MATN & COMMENTARY */}
      {viewMode === 'matn' && (
        <div className="space-y-4">
          {/* 6 Classical Group Filter Tabs */}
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
                ? `جميع الأبواب (${NAHW_AJURRUMIYYAH_CHAPTERS.length})`
                : `All Chapters (${NAHW_AJURRUMIYYAH_CHAPTERS.length})`}
            </button>
            {NAHW_GROUPS.map((grp) => {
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
          <aside className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2 lg:max-h-[760px] lg:overflow-y-auto`}>
            <div className="flex items-center justify-between px-2 pb-2 border-b border-emerald-500/20">
              <h3 className={`text-sm font-bold ${headingText}`}>
                {isArabic ? 'فهرس أبواب الآجرومية' : 'Al-Ajurrumiyyah Index'}
              </h3>
              <span className="text-[11px] font-bold text-amber-500">
                {filteredChapters.length} / {NAHW_AJURRUMIYYAH_CHAPTERS.length}
              </span>
            </div>
            {filteredChapters.length === 0 ? (
              <p className={`text-xs p-3 ${mutedText}`}>
                {isArabic ? 'لا توجد أبواب مطابقة لبحثك.' : 'No chapters match your search.'}
              </p>
            ) : (
              filteredChapters.map((ch) => {
                const isSelected = activeChapter.id === ch.id;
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
            )}
          </aside>

          <div className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-500/20 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-amber-500">
                  {isArabic ? activeChapter.ajurrumiyyahChapterAr : activeChapter.ajurrumiyyahChapterEn}
                </p>
                <h3 className="text-lg sm:text-xl font-bold">
                  {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
                </h3>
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
                      ? 'تمت دراسة الباب'
                      : 'Studied'
                    : isArabic
                    ? 'تحديد الباب كمكتمل'
                    : 'Mark as Studied'}
                </span>
              </button>
            </div>

            <div className="space-y-5">
              {activeChapter.sections.map((sec) => (
                <article key={sec.id} className={`p-4 sm:p-5 rounded-xl ${innerCardBg} space-y-4`}>
                  <h4 className={`text-base font-bold ${headingText}`}>
                    {isArabic ? sec.subtitleAr : sec.subtitleEn}
                  </h4>

                  {/* Verbatim Matn Al-Ajurrumiyyah Block */}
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

                  {/* Applied I'rab Breakdown */}
                  <div className="space-y-2.5 pt-1">
                    {sec.examples.map((ex, i) => (
                      <div
                        key={i}
                        className={`p-3.5 rounded-xl border ${
                          darkMode
                            ? 'bg-emerald-900/50 border-emerald-800'
                            : 'bg-white border-emerald-200'
                        }`}
                      >
                        <p className="font-arabic text-base sm:text-lg font-bold text-amber-500 leading-loose" dir="rtl">
                          {ex.sentenceAr}
                        </p>
                        <p className={`text-xs mt-1.5 leading-relaxed ${mutedText}`}>
                          <strong className={headingText}>
                            {isArabic ? 'الإعراب: ' : 'I’rab: '}
                          </strong>
                          {isArabic ? ex.irabBreakdownAr : ex.irabBreakdownEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Sequential Prev / Next Chapter Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-emerald-500/20">
              <button
                type="button"
                disabled={!prevChapter}
                onClick={() => prevChapter && goToChapter(prevChapter.id)}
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
                onClick={() => nextChapter && goToChapter(nextChapter.id)}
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
                    ? 'نهاية المتن (٢٦/٢٦)'
                    : 'Final Chapter (26/26)'}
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
      )}

      {/* VIEW 2: CASE SIGNS MATRIX */}
      {viewMode === 'signs' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
          <div>
            <h3 className="text-lg font-bold">
              {isArabic
                ? 'خلاصة علامات الإعراب الأصلية والفرعية في الآجرومية'
                : 'Complete Chart of Grammatical Case Signs (Al-Ajurrumiyyah)'}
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
                    darkMode ? 'bg-emerald-900/60 text-amber-200' : 'bg-white text-emerald-950 border border-emerald-200'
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
                {isArabic ? 'اختبار تطبيقي في متن الآجرومية والإعراب' : 'Al-Ajurrumiyyah I’rab Quiz'}
              </h3>
              <p className={`text-xs ${mutedText}`}>
                {isArabic
                  ? `النتيجة الحالية: ${quizScore} من ${NAHW_QUIZ_QUESTIONS.length}`
                  : `Current Score: ${quizScore} / ${NAHW_QUIZ_QUESTIONS.length}`}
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
            {NAHW_QUIZ_QUESTIONS.map((q, qIdx) => {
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
                    <p className={`text-xs leading-relaxed pt-1 ${darkMode ? 'text-amber-200' : 'text-emerald-900'}`}>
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
