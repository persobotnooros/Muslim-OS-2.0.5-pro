import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Compass,
  HelpCircle,
  Library,
  Mic,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  TAJWEED_CHAPTERS,
  TAJWEED_MAKHARIJ_17,
  TAJWEED_QUIZ_QUESTIONS,
  type MakhrajEntry,
} from '../data/tajweedData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import { MakharijVisualAtlas } from './MakharijVisualAtlas';
import { TajweedLetterLab } from './TajweedLetterLab';
import TajweedBooksPanel from './TajweedBooksPanel';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface TajweedTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

const STORAGE_TAJWEED_PROGRESS = 'muslim_os_tajweed_done';

type TajweedViewMode = 'lessons' | 'makharij' | 'lab' | 'books' | 'quiz';
type MakhrajAreaFilter = 'all' | MakhrajEntry['areaId'];

export default function TajweedTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: TajweedTabProps) {
  const [viewMode, setViewMode] = useState<TajweedViewMode>('lessons');
  const [activeChapterId, setActiveChapterId] = useState<string>(TAJWEED_CHAPTERS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [areaFilter, setAreaFilter] = useState<MakhrajAreaFilter>('all');
  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TAJWEED_PROGRESS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const toggleChapterDone = (chapterId: string) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      try {
        localStorage.setItem(STORAGE_TAJWEED_PROGRESS, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return TAJWEED_CHAPTERS;
    return TAJWEED_CHAPTERS.filter((ch) => {
      const hay = [
        ch.titleAr,
        ch.titleEn,
        ch.overviewAr,
        ch.overviewEn,
        ...ch.points.map(
          (p) =>
            `${p.titleAr} ${p.titleEn} ${p.summaryAr} ${p.summaryEn} ${p.lettersOrTiming || ''} ${p.examples
              .map((ex) => `${ex.phraseAr} ${ex.explanationAr}`)
              .join(' ')}`
        ),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const activeChapter = useMemo(() => {
    const found = filteredChapters.find((c) => c.id === activeChapterId);
    return found || filteredChapters[0] || TAJWEED_CHAPTERS[0];
  }, [filteredChapters, activeChapterId]);

  const filteredMakharij = useMemo(() => {
    return TAJWEED_MAKHARIJ_17.filter((m) => {
      if (areaFilter !== 'all' && m.areaId !== areaFilter) return false;
      if (!normalizedQuery) return true;
      const hay = `${m.areaAr} ${m.areaEn} ${m.subMakhrajAr} ${m.subMakhrajEn} ${m.letters} ${m.anatomyAr} ${m.anatomyEn}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [areaFilter, normalizedQuery]);

  const quizScore = useMemo(() => {
    return TAJWEED_QUIZ_QUESTIONS.reduce((acc, q) => {
      return quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [quizAnswers]);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const makhrajAreaTabs: Array<{ id: MakhrajAreaFilter; labelAr: string; labelEn: string }> = [
    { id: 'all', labelAr: 'الكل (17)', labelEn: 'All (17)' },
    { id: 'jawf', labelAr: 'الجوف (1)', labelEn: 'Jawf (1)' },
    { id: 'halq', labelAr: 'الحلق (3)', labelEn: 'Halq (3)' },
    { id: 'lisan', labelAr: 'اللسان (10)', labelEn: 'Lisan (10)' },
    { id: 'shafatan', labelAr: 'الشفتان (2)', labelEn: 'Shafatan (2)' },
    { id: 'khayshum', labelAr: 'الخيشوم (1)', labelEn: 'Khayshum (1)' },
  ];

  const completionPct = Math.round((completedChapters.length / TAJWEED_CHAPTERS.length) * 100);

  return (
    <div className="space-y-6" data-testid="tajweed-tab">
      {/* Header Banner */}
      <div
        className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`}
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <Mic className="w-6 h-6 text-amber-500 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {isArabic
                ? 'التجويد المفصل (منهج د. أيمن رشدي سويد)'
                : 'Detailed Tajweed (Dr. Ayman Suwayd Methodology)'}
            </h2>
          </div>
          <p className={`text-xs sm:text-sm ${mutedText}`}>
            {isArabic
              ? 'المرجع: التجويد المصور والمفصل · 17 مخرجاً محققاً ومقدراً · أزمنة الحروف الساكنة ومراتب الغنن والمدود'
              : 'Source: Al-Tajwid Al-Musawwar · All 17 articulation points · Acoustic timing & 4 Ghunnah ranks'}
          </p>
        </div>

        {/* Mastery Progress */}
        <div className={`p-3.5 rounded-xl min-w-[230px] ${innerCardBg}`}>
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className={headingText}>
              {isArabic ? 'تقدم دراسة الأبواب' : 'Chapter Progress'}
            </span>
            <span className="text-amber-500">
              {completedChapters.length} / {TAJWEED_CHAPTERS.length} ({completionPct}%)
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

      {/* Prominent Intellectual Property & Appreciation Notice — Dr. Ayman Rushdi Suwayd */}
      <section
        data-testid="ayman-suwayd-ip-notice"
        aria-label={
          isArabic
            ? 'إقرار حقوق الملكية الفكرية والتقدير العلمي للدكتور أيمن رشدي سويد'
            : 'Intellectual Property & Scholarly Appreciation for Dr. Ayman Rushdi Suwayd'
        }
        className={`rounded-2xl border-2 p-5 sm:p-6 shadow-md transition ${
          darkMode
            ? 'bg-amber-950/45 border-amber-500/80 text-amber-50'
            : 'bg-amber-50 border-amber-400 text-emerald-950'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${
              darkMode
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                : 'bg-amber-100 border-amber-300 text-amber-700'
            }`}
          >
            <Award className="w-6 h-6" />
          </div>

          <div className="space-y-2.5 flex-1">
            <h3
              className={`text-base sm:text-lg font-extrabold leading-snug ${
                darkMode ? 'text-amber-300' : 'text-amber-900'
              }`}
            >
              {isArabic
                ? 'حقوق الملكية الفكرية والتقدير العلمي • الدكتور أيمن رشدي سويد'
                : 'Intellectual Property & Scholarly Appreciation • Dr. Ayman Rushdi Suwayd'}
            </h3>

            <p
              className={`text-sm sm:text-base font-bold leading-relaxed ${
                darkMode ? 'text-amber-50/95' : 'text-emerald-950'
              }`}
            >
              {isArabic
                ? 'نُقرّ بكل وضوح وأمانة أن جميع حقوق الملكية الفكرية للمنهج العلمي والمادة المعرفية في قسم التجويد تعود لفضيلة الدكتور أيمن رشدي سويد (حفظه الله). وإن استعمالنا لهذا العلم المبارك في هذا التطبيق هو فقط لغاية تعليمية خالصة لوجه الله تعالى، خدمةً لكتاب الله الكريم وطلبته وحفظته، ولا يُقصد به أي استغلال تجاري.'
                : 'We clearly and sincerely acknowledge that all intellectual property rights for the Tajweed methodology and scholarly material referenced in this section belong exclusively to Dr. Ayman Rushdi Suwayd. This content is shared strictly for educational purposes for the sake of Allah, serving the Book of Allah and its students, with zero commercial intent.'}
            </p>

            <p
              className={`text-sm sm:text-base font-semibold leading-relaxed ${
                darkMode ? 'text-emerald-100/90' : 'text-emerald-900'
              }`}
            >
              {isArabic
                ? 'وله منّا جزيل الشكر وعظيم الامتنان، سائلين الله أن يجزيه خير الجزاء، ويجعل عمله العلمي المبارك في ميزان حسناته، تعظيماً وتقديراً لما قدّمه من خدمة جليلة لعلوم التجويد والإقراء.'
                : 'We express our deepest gratitude, honor, and highest regard for his monumental scholarly work, praying that Allah rewards him abundantly and places this blessed effort on his scale of good deeds.'}
            </p>

            <div
              className={`pt-2 border-t text-xs sm:text-sm font-semibold ${
                darkMode
                  ? 'border-amber-500/35 text-amber-200/90'
                  : 'border-amber-300/80 text-amber-900/85'
              }`}
            >
              {isArabic
                ? 'المرجع العلمي: التجويد المصور والمفصل — فضيلة الدكتور أيمن رشدي سويد (حفظه الله تعالى)'
                : 'Primary Reference: Al-Tajwid Al-Musawwar — Dr. Ayman Rushdi Suwayd'}
            </div>
          </div>
        </div>
      </section>

      {/* Mode Switch & Search */}
      <div className={`p-4 rounded-2xl ${cardBg} shadow-sm flex flex-col md:flex-row gap-3 md:items-center md:justify-between`}>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={isArabic ? 'أقسام علم التجويد' : 'Tajweed Views'}>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'lessons'}
            onClick={() => setViewMode('lessons')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
              viewMode === 'lessons'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : darkMode
                ? 'bg-emerald-950/70 text-amber-100 hover:bg-emerald-800/70 border border-emerald-800'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <BookOpenCheck className="w-4 h-4 shrink-0" />
            <span>{isArabic ? 'الدروس المفصلة (5 أبواب)' : 'Detailed Lessons (5 Ch.)'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'makharij'}
            onClick={() => setViewMode('makharij')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
              viewMode === 'makharij'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : darkMode
                ? 'bg-emerald-950/70 text-amber-100 hover:bg-emerald-800/70 border border-emerald-800'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>{isArabic ? 'صور ومخارج الحروف الـ 17' : '17 Makharij Illustrated'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'lab'}
            onClick={() => setViewMode('lab')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
              viewMode === 'lab'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : darkMode
                ? 'bg-emerald-950/70 text-amber-100 hover:bg-emerald-800/70 border border-emerald-800'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{isArabic ? 'مختبر الحروف والصفات' : 'Letter & Sifaat Lab'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'books'}
            onClick={() => setViewMode('books')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
              viewMode === 'books'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : darkMode
                ? 'bg-emerald-950/70 text-amber-100 hover:bg-emerald-800/70 border border-emerald-800'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <Library className="w-4 h-4 shrink-0" />
            <span>{isArabic ? 'كتب التجويد الكاملة (3)' : 'Full Tajweed Books (3)'}</span>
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
            <span>{isArabic ? 'اختبار تفاعلي' : 'Interactive Quiz'}</span>
          </button>
        </div>

        {(viewMode === 'lessons' || viewMode === 'makharij') && (
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={isArabic ? 'بحث في التجويد والمخارج' : 'Search Tajweed rules'}
              placeholder={
                isArabic
                  ? 'ابحث (غنة، مد، ضاد، وقف...)'
                  : 'Search (Ghunnah, Qalqalah, Madd...)'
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

      {/* VIEW 1: DETAILED CHAPTERS */}
      {viewMode === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Chapter Sidebar */}
          <aside className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2`}>
            <h3 className={`text-sm font-bold px-2 pb-2 border-b border-emerald-500/20 ${headingText}`}>
              {isArabic ? 'أبواب التجويد المفصل' : 'Tajweed Chapters'}
            </h3>
            {filteredChapters.length === 0 ? (
              <p className={`text-xs p-3 ${mutedText}`}>
                {isArabic ? 'لا توجد دروس مطابقة لبحثك.' : 'No lessons match your search.'}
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
                      <p
                        className={`text-[11px] mt-0.5 ${
                          isSelected ? 'text-emerald-950/80' : mutedText
                        }`}
                      >
                        {ch.points.length} {isArabic ? 'محاور رئيسية' : 'core sections'}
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

          {/* Main Lesson Deck */}
          <div className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-500/20 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-amber-500">
                  {isArabic ? activeChapter.bookRefAr : activeChapter.bookRefEn}
                </p>
                <h3 className="text-lg sm:text-xl font-bold">
                  {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                  {isArabic ? activeChapter.overviewAr : activeChapter.overviewEn}
                </p>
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

            <div className="space-y-4">
              {activeChapter.points.map((point) => (
                <article key={point.id} className={`p-4 sm:p-5 rounded-xl ${innerCardBg} space-y-3`}>
                  <h4 className={`text-base font-bold ${headingText}`}>
                    {isArabic ? point.titleAr : point.titleEn}
                  </h4>

                  {point.lettersOrTiming && (
                    <p className="text-xs font-semibold text-amber-500 leading-relaxed">
                      {point.lettersOrTiming}
                    </p>
                  )}

                  <p className="text-sm leading-relaxed">
                    {isArabic ? point.summaryAr : point.summaryEn}
                  </p>

                  {point.suwaydNoteAr && (
                    <div
                      className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                        darkMode
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                          : 'bg-amber-50 border-amber-300/70 text-amber-950'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>{isArabic ? 'تحقيق د. أيمن سويد: ' : 'Dr. Suwayd Note: '}</strong>
                        {isArabic ? point.suwaydNoteAr : point.suwaydNoteEn}
                      </span>
                    </div>
                  )}

                  <div className="space-y-2 pt-1">
                    {point.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-xl border ${
                          darkMode
                            ? 'bg-emerald-900/50 border-emerald-800'
                            : 'bg-white border-emerald-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-arabic text-lg sm:text-xl font-bold text-amber-500 leading-loose" dir="rtl">
                            {ex.phraseAr}
                          </p>
                          <span className={`text-[11px] font-semibold ${mutedText}`}>
                            {isArabic ? ex.surahRefAr : ex.surahRefEn}
                          </span>
                        </div>
                        <p className={`text-xs mt-1 leading-relaxed ${mutedText}`}>
                          {isArabic ? ex.explanationAr : ex.explanationEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: 17 MAKHARIJ MAP */}
      {viewMode === 'makharij' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {makhrajAreaTabs.map((tab) => {
              const active = areaFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAreaFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    active
                      ? 'bg-amber-500 text-emerald-950 shadow'
                      : darkMode
                      ? 'bg-emerald-900/70 border border-emerald-800 text-amber-100 hover:border-amber-500/50'
                      : 'bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                  }`}
                >
                  {isArabic ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>

          <MakharijVisualAtlas
            areaFilter={areaFilter}
            onSelectArea={setAreaFilter}
            isArabic={isArabic}
            darkMode={darkMode}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMakharij.map((m) => (
              <div key={m.id} className={`p-4 sm:p-5 rounded-2xl ${cardBg} shadow-sm space-y-2.5`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold text-amber-500">
                      {isArabic ? m.areaAr : m.areaEn}
                    </p>
                    <h4 className={`text-sm sm:text-base font-bold mt-0.5 ${headingText}`}>
                      {isArabic ? m.subMakhrajAr : m.subMakhrajEn}
                    </h4>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-xl font-arabic text-base sm:text-lg font-bold shrink-0 ${
                      darkMode
                        ? 'bg-emerald-950 border border-amber-500/40 text-amber-300'
                        : 'bg-amber-50 border border-amber-300 text-emerald-950'
                    }`}
                    dir="rtl"
                  >
                    {m.letters}
                  </span>
                </div>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                  {isArabic ? m.anatomyAr : m.anatomyEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2.5: INTERACTIVE LETTER & SIFAAT LAB */}
      {viewMode === 'lab' && (
        <TajweedLetterLab isArabic={isArabic} darkMode={darkMode} />
      )}

      {/* VIEW 3: QUIZ */}
      {viewMode === 'quiz' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-3">
            <div>
              <h3 className="text-lg font-bold">
                {isArabic ? 'اختبار تطبيقي في علم التجويد' : 'Interactive Tajweed Assessment'}
              </h3>
              <p className={`text-xs ${mutedText}`}>
                {isArabic
                  ? `النتيجة الحالية: ${quizScore} من ${TAJWEED_QUIZ_QUESTIONS.length}`
                  : `Current Score: ${quizScore} / ${TAJWEED_QUIZ_QUESTIONS.length}`}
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
            {TAJWEED_QUIZ_QUESTIONS.map((q, qIdx) => {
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

      {viewMode === 'books' && (
        <TajweedBooksPanel isArabic={isArabic} darkMode={darkMode} />
      )}

      <SyncedSectionNotes
        sectionId="tajweed"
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
