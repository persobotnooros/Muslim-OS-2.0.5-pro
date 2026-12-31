import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Feather,
  HelpCircle,
  Info,
  Library,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  BALAGHAH_CHAPTERS,
  BALAGHAH_DOMAIN_META,
  BALAGHAH_HADITHS,
  BALAGHAH_QUIZ_QUESTIONS,
  BALAGHAH_REFERENCES,
  BALAGHAH_VERSES,
  filterBalaghahChapters,
  filterBalaghahHadiths,
  filterBalaghahReferences,
  filterBalaghahVerses,
  type BalaghahDomain,
  type BalaghahEvidenceDomain,
} from '../data/balaghahData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface BalaghahTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

type ViewTab = 'chapters' | 'verses' | 'hadiths' | 'references' | 'quiz';
const STORAGE_BALAGHAH_DONE = 'muslim_os_balaghah_done';

export default function BalaghahTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: BalaghahTabProps) {
  const [view, setView] = useState<ViewTab>('chapters');
  const [chapterDomainFilter, setChapterDomainFilter] = useState<'all' | BalaghahDomain>('all');
  const [evidenceFilter, setEvidenceFilter] = useState<'all' | BalaghahEvidenceDomain>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeChapterId, setActiveChapterId] = useState<string>(BALAGHAH_CHAPTERS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BALAGHAH_DONE);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleChapterDone = (id: string) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_BALAGHAH_DONE, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const filteredChapters = useMemo(
    () => filterBalaghahChapters(BALAGHAH_CHAPTERS, chapterDomainFilter, searchQuery),
    [chapterDomainFilter, searchQuery]
  );

  const activeChapter = useMemo(
    () =>
      filteredChapters.find((c) => c.id === activeChapterId) ||
      filteredChapters[0] ||
      BALAGHAH_CHAPTERS[0],
    [filteredChapters, activeChapterId]
  );

  const globalChapterIndex = BALAGHAH_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = globalChapterIndex > 0 ? BALAGHAH_CHAPTERS[globalChapterIndex - 1] : null;
  const nextChapter =
    globalChapterIndex >= 0 && globalChapterIndex < BALAGHAH_CHAPTERS.length - 1
      ? BALAGHAH_CHAPTERS[globalChapterIndex + 1]
      : null;

  const filteredVerses = useMemo(
    () => filterBalaghahVerses(BALAGHAH_VERSES, evidenceFilter, searchQuery),
    [evidenceFilter, searchQuery]
  );

  const filteredHadiths = useMemo(
    () => filterBalaghahHadiths(BALAGHAH_HADITHS, evidenceFilter, searchQuery),
    [evidenceFilter, searchQuery]
  );

  const filteredRefs = useMemo(
    () => filterBalaghahReferences(BALAGHAH_REFERENCES, searchQuery),
    [searchQuery]
  );

  const completionPct = Math.round((completedChapters.length / BALAGHAH_CHAPTERS.length) * 100);

  const quizScore = useMemo(
    () =>
      BALAGHAH_QUIZ_QUESTIONS.reduce(
        (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      ),
    [quizAnswers]
  );

  const domainBadgeLabel = (domain: BalaghahDomain) => {
    const found = BALAGHAH_DOMAIN_META.find((d) => d.id === domain);
    return found ? (isArabic ? found.titleAr : found.titleEn) : '';
  };

  const refCategoryLabel = (cat: (typeof BALAGHAH_REFERENCES)[number]['category']) => {
    switch (cat) {
      case 'balaghah_books':
        return isArabic ? 'أمهات كتب البلاغة' : 'Classical Rhetoric Treatises';
      case 'tafsir':
        return isArabic ? 'أمهات كتب التفسير البياني' : 'Rhetorical & Classical Tafsirs';
      case 'hadith':
        return isArabic ? 'الصحيحان وشروح البيان النبوي' : 'Sahih Hadith & Rhetorical Commentaries';
      case 'balaghah_mutun':
        return isArabic ? 'متون البلاغة المنظومة' : 'Didactic Rhetoric Poems';
    }
  };

  const tabs: Array<{ id: ViewTab; labelAr: string; labelEn: string; icon: any }> = [
    { id: 'chapters', labelAr: 'أبواب البلاغة المفصلة', labelEn: 'Rhetoric Chapters', icon: Sparkles },
    { id: 'verses', labelAr: 'الآيات وتفاسيرها', labelEn: 'Verses & Tafsirs', icon: BookOpen },
    { id: 'hadiths', labelAr: 'الأحاديث النبوية', labelEn: 'Prophetic Hadiths', icon: ScrollText },
    { id: 'references', labelAr: 'المراجع المعتمدة', labelEn: 'Verified Sources', icon: Library },
    { id: 'quiz', labelAr: 'اختبار البلاغة', labelEn: 'Balaghah Quiz', icon: HelpCircle },
  ];

  return (
    <div className="space-y-6" data-testid="balaghah-tab">
      {/* Header Banner */}
      <div
        className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`}
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <Feather className="w-6 h-6 text-amber-500 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {isArabic
                ? 'موسوعة علم البلاغة العربية (المعاني والبيان والبديع)'
                : 'Encyclopedia of Arabic Rhetoric (Al-Balaghah)'}
            </h2>
          </div>
          <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
            {isArabic
              ? 'مرجع علمي مبوّب يشمل الفصاحة والبلاغة وعلوم المعاني والبيان والبديع، مع الشواهد القرآنية وتفسيرها عند الزمخشري والطبري وابن كثير والقرطبي، والأحاديث النبوية الصحيحة بأرقامها، وأمهات كتب البلاغة.'
              : 'Structured classical reference covering Fasahah, Ma’ani, Bayan, and Badi’, Quranic verses with four major tafsirs, authenticated Sahihain hadiths, and primary rhetorical works.'}
          </p>
        </div>

        <div className={`p-3.5 rounded-xl min-w-[230px] shrink-0 ${innerCardBg}`}>
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className={headingText}>
              {isArabic ? 'تقدم دراسة البلاغة' : 'Study Progress'}
            </span>
            <span className="text-amber-500">
              {completedChapters.length} / {BALAGHAH_CHAPTERS.length} ({completionPct}%)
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
            {isArabic ? 'توثيق علمي وأمانة نقل: ' : 'Scholarly Verification: '}
          </strong>
          {isArabic
            ? 'جُمعت المادة العلمية والشواهد والضوابط من أمهات كتب البلاغة والتفسير المعتمدة («دلائل الإعجاز» و«أسرار البلاغة» للجرجاني، «مفتاح العلوم» للسكاكي، «الإيضاح» للقزويني، و«الكشاف» والطبري وابن كثير والقرطبي، والصحيحين بأرقام الأحاديث الدقيقة) دون اختلاق.'
            : 'All principles, Quranic tafsirs, Sahihain hadiths, and poetic citations are verified directly against canonical classical authorities without fabrication.'}
        </p>
      </div>

      {/* Navigation Tabs & Search */}
      <div className={`p-4 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  data-testid={`balaghah-view-${tab.id}`}
                  aria-selected={active}
                  onClick={() => setView(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                    active
                      ? 'bg-amber-500 text-emerald-950 shadow'
                      : darkMode
                      ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:bg-emerald-800/70'
                      : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{isArabic ? tab.labelAr : tab.labelEn}</span>
                </button>
              );
            })}
          </div>

          {view !== 'quiz' && (
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={isArabic ? 'بحث في علم البلاغة' : 'Search Arabic rhetoric'}
                placeholder={
                  isArabic
                    ? 'ابحث (الاستعارة، القصر، الطباق، الجناس...)'
                    : 'Search (Metaphor, Qasr, Antithesis...)'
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

        {/* Sub-filters */}
        {view === 'chapters' && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-emerald-500/20">
            <button
              type="button"
              onClick={() => setChapterDomainFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                chapterDomainFilter === 'all'
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : darkMode
                  ? 'bg-emerald-950/70 text-emerald-200 border-emerald-800 hover:border-amber-400/50'
                  : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {isArabic ? `جميع الأبواب (${BALAGHAH_CHAPTERS.length})` : `All (${BALAGHAH_CHAPTERS.length})`}
            </button>
            {BALAGHAH_DOMAIN_META.map((dom) => (
              <button
                key={dom.id}
                type="button"
                data-testid={`balaghah-domain-${dom.id}`}
                onClick={() => setChapterDomainFilter(dom.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  chapterDomainFilter === dom.id
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : darkMode
                    ? 'bg-emerald-950/70 text-emerald-200 border-emerald-800 hover:border-amber-400/50'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                {isArabic ? dom.titleAr : dom.titleEn}
              </button>
            ))}
          </div>
        )}

        {(view === 'verses' || view === 'hadiths') && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-emerald-500/20">
            {(
              [
                { id: 'all', ar: 'الكل (المعاني + البيان + البديع)', en: 'All Sciences' },
                { id: 'maani', ar: 'علم المعاني', en: 'Ilm al-Ma’ani' },
                { id: 'bayan', ar: 'علم البيان', en: 'Ilm al-Bayan' },
                { id: 'badi', ar: 'علم البديع', en: 'Ilm al-Badi’' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-testid={`balaghah-evidence-filter-${opt.id}`}
                onClick={() => setEvidenceFilter(opt.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  evidenceFilter === opt.id
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : darkMode
                    ? 'bg-emerald-950/70 text-emerald-200 border-emerald-800 hover:border-amber-400/50'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                {isArabic ? opt.ar : opt.en}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* VIEW 1: DETAILED RHETORIC CHAPTERS */}
      {view === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside
            className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2 lg:max-h-[760px] lg:overflow-y-auto`}
          >
            <div className="flex items-center justify-between px-2 pb-2 border-b border-emerald-500/20">
              <h3 className={`text-sm font-bold ${headingText}`}>
                {isArabic ? 'فهرس أبواب البلاغة' : 'Balaghah Chapter Index'}
              </h3>
              <span className="text-[11px] font-bold text-amber-500">
                {filteredChapters.length} / {BALAGHAH_CHAPTERS.length}
              </span>
            </div>

            {filteredChapters.length === 0 ? (
              <p className={`text-xs p-3 ${mutedText}`}>
                {isArabic ? 'لا توجد أبواب مطابقة لبحثك.' : 'No matching chapters found.'}
              </p>
            ) : (
              filteredChapters.map((ch) => {
                const selected = ch.id === activeChapter.id;
                const isDone = completedChapters.includes(ch.id);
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
                        selected ? 'bg-emerald-950 text-amber-300' : 'bg-amber-500/20 text-amber-500'
                      }`}
                    >
                      {ch.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm leading-snug">
                        {isArabic ? ch.titleAr : ch.titleEn}
                      </p>
                      <p
                        className={`text-[10px] mt-1 font-semibold ${
                          selected ? 'text-emerald-950/75' : 'text-amber-500'
                        }`}
                      >
                        {domainBadgeLabel(ch.domain)}
                      </p>
                    </div>
                    {isDone && (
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

          <article className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-500/20 pb-4">
              <div className="space-y-1.5 flex-1 min-w-0">
                <span className="text-[11px] font-bold text-amber-500 uppercase tracking-wide">
                  {isArabic
                    ? `الباب ${activeChapter.order} • ${domainBadgeLabel(activeChapter.domain)}`
                    : `Chapter ${activeChapter.order} • ${domainBadgeLabel(activeChapter.domain)}`}
                </span>
                <h3 className={`text-lg sm:text-xl font-bold ${headingText}`}>
                  {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                  {isArabic ? activeChapter.summaryAr : activeChapter.summaryEn}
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
                    : 'bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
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
                    : 'Mark Studied'}
                </span>
              </button>
            </div>

            <ul className="space-y-3">
              {(isArabic ? activeChapter.pointsAr : activeChapter.pointsEn).map((pt, idx) => (
                <li
                  key={idx}
                  className={`p-3.5 sm:p-4 rounded-xl ${innerCardBg} flex items-start gap-3 text-xs sm:text-sm leading-relaxed`}
                >
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-500 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {activeChapter.table && (
              <div className="space-y-2.5 pt-2">
                <h4 className={`text-sm sm:text-base font-bold ${headingText}`}>
                  {isArabic ? activeChapter.table.titleAr : activeChapter.table.titleEn}
                </h4>
                <div className="overflow-x-auto rounded-xl border border-emerald-500/25">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <thead
                      className={
                        darkMode ? 'bg-emerald-950 text-amber-300' : 'bg-emerald-100 text-emerald-950'
                      }
                    >
                      <tr>
                        {(isArabic
                          ? activeChapter.table.headersAr
                          : activeChapter.table.headersEn
                        ).map((head, i) => (
                          <th key={i} className="p-3 text-start font-bold border-b border-emerald-500/20">
                            {head}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activeChapter.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={
                            darkMode
                              ? 'odd:bg-emerald-900/40 even:bg-emerald-950/40 border-b border-emerald-800/60'
                              : 'odd:bg-white even:bg-emerald-50/50 border-b border-emerald-100'
                          }
                        >
                          <td className="p-3 font-bold text-amber-500 align-top">
                            {isArabic ? row.col1Ar : row.col1En}
                          </td>
                          <td className="p-3 leading-relaxed align-top">
                            {isArabic ? row.col2Ar : row.col2En}
                          </td>
                          <td className={`p-3 leading-relaxed align-top ${mutedText}`}>
                            {isArabic ? row.col3Ar : row.col3En}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div
              className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}
            >
              <strong className="text-amber-500">
                {isArabic ? 'المراجع المعتمدة في هذا الباب: ' : 'Primary Sources: '}
              </strong>
              {isArabic ? activeChapter.sourceNoteAr : activeChapter.sourceNoteEn}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-emerald-500/20">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => setActiveChapterId(prevChapter.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                    darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-amber-200 hover:border-amber-400'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950 hover:bg-emerald-100'
                  }`}
                >
                  {isArabic ? <ChevronRight className="w-4 h-4 shrink-0" /> : <ChevronLeft className="w-4 h-4 shrink-0" />}
                  <span>{isArabic ? prevChapter.titleAr : prevChapter.titleEn}</span>
                </button>
              ) : (
                <span />
              )}

              {nextChapter && (
                <button
                  type="button"
                  onClick={() => setActiveChapterId(nextChapter.id)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-amber-500 text-emerald-950 hover:bg-amber-400 transition"
                >
                  <span>{isArabic ? nextChapter.titleAr : nextChapter.titleEn}</span>
                  {isArabic ? <ChevronLeft className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
                </button>
              )}
            </div>
          </article>
        </div>
      )}

      {/* VIEW 2: VERSES & MULTI-TAFSIR */}
      {view === 'verses' && (
        <div className="space-y-5" data-testid="balaghah-verses-view">
          {filteredVerses.length === 0 ? (
            <div className={`p-6 rounded-2xl ${cardBg} text-center text-sm ${mutedText}`}>
              {isArabic ? 'لا توجد آيات مطابقة لبحثك.' : 'No verses match your search.'}
            </div>
          ) : (
            filteredVerses.map((v) => (
              <article key={v.id} className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20 pb-3">
                  <div>
                    <p className="text-xs font-bold text-amber-500">
                      {isArabic ? v.surahRefAr : v.surahRefEn}
                    </p>
                    <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                      {isArabic ? v.rhetoricTopicAr : v.rhetoricTopicEn}
                    </h3>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-xl text-[11px] font-bold ${
                      darkMode ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {domainBadgeLabel(v.domain)}
                  </span>
                </div>

                <p
                  className={`p-4 rounded-xl font-arabic text-lg sm:text-2xl font-bold leading-loose text-center ${
                    darkMode
                      ? 'bg-emerald-950/80 text-amber-300 border border-amber-500/30'
                      : 'bg-amber-50/70 text-emerald-950 border border-amber-200'
                  }`}
                  dir="rtl"
                >
                  {v.ayahTextAr}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {v.tafsirs.map((tf, idx) => (
                    <div key={idx} className={`p-4 rounded-xl ${innerCardBg} space-y-1.5`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-bold text-amber-500">
                          {isArabic ? tf.scholarAr : tf.scholarEn}
                        </h4>
                        <span className={`text-[11px] ${mutedText}`}>{tf.bookAr}</span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        {isArabic ? tf.summaryAr : tf.summaryEn}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {/* VIEW 3: PROPHETIC HADITHS IN BALAGHAH */}
      {view === 'hadiths' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="balaghah-hadiths-view">
          {filteredHadiths.length === 0 ? (
            <div className={`md:col-span-2 p-6 rounded-2xl ${cardBg} text-center text-sm ${mutedText}`}>
              {isArabic ? 'لا توجد أحاديث مطابقة لبحثك.' : 'No hadiths match your search.'}
            </div>
          ) : (
            filteredHadiths.map((h) => (
              <article key={h.id} className={`p-5 rounded-2xl ${cardBg} shadow-sm flex flex-col gap-3`}>
                <div className="flex items-start justify-between gap-2">
                  <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
                    {isArabic ? h.topicAr : h.topicEn}
                  </h3>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold shrink-0 ${
                      darkMode ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {domainBadgeLabel(h.domain)}
                  </span>
                </div>

                <p
                  className={`p-3.5 rounded-xl font-arabic text-base sm:text-lg leading-loose ${
                    darkMode
                      ? 'bg-emerald-950/80 text-amber-200 border border-emerald-800'
                      : 'bg-emerald-50/70 text-emerald-950 border border-emerald-200'
                  }`}
                  dir="rtl"
                >
                  {h.hadithTextAr}
                </p>

                <div className={`text-xs space-y-1 ${mutedText}`}>
                  <p>
                    <strong className="text-amber-500">{isArabic ? 'الراوي: ' : 'Narrator: '}</strong>
                    {h.narratorAr}
                  </p>
                  <p>
                    <strong className="text-amber-500">{isArabic ? 'التخريج: ' : 'Source: '}</strong>
                    {isArabic ? h.sourceAr : h.sourceEn}
                  </p>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed pt-2 border-t border-emerald-500/20 mt-auto">
                  <strong className={headingText}>
                    {isArabic ? 'التحليل البلاغي: ' : 'Rhetorical Analysis: '}
                  </strong>
                  {isArabic ? h.rhetoricAnalysisAr : h.rhetoricAnalysisEn}
                </p>
              </article>
            ))
          )}
        </div>
      )}

      {/* VIEW 4: VERIFIED REFERENCES */}
      {view === 'references' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="balaghah-references-view">
          {filteredRefs.length === 0 ? (
            <div className={`md:col-span-2 p-6 rounded-2xl ${cardBg} text-center text-sm ${mutedText}`}>
              {isArabic ? 'لا توجد مراجع مطابقة لبحثك.' : 'No references match your search.'}
            </div>
          ) : (
            filteredRefs.map((ref) => (
              <article key={ref.id} className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-2`}>
                <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-500 text-[11px] font-bold">
                  {refCategoryLabel(ref.category)}
                </span>
                <h3 className={`text-base font-bold ${headingText}`}>
                  {isArabic ? ref.titleAr : ref.titleEn}
                </h3>
                <p className="text-xs font-semibold text-amber-500">
                  {isArabic ? ref.authorAr : ref.authorEn}
                </p>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                  {isArabic ? ref.roleAr : ref.roleEn}
                </p>
              </article>
            ))
          )}
        </div>
      )}

      {/* VIEW 5: QUIZ */}
      {view === 'quiz' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`} data-testid="balaghah-quiz-view">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-3.5">
            <div>
              <h3 className={`text-lg font-bold ${headingText}`}>
                {isArabic
                  ? 'اختبار استيعاب علم البلاغة (المعاني والبيان والبديع)'
                  : 'Balaghah Mastery Quiz'}
              </h3>
              <p className={`text-xs ${mutedText}`}>
                {isArabic
                  ? 'أسئلة تطبيقية من الشواهد القرآنية والنبوية وأمهات كتب البلاغة'
                  : 'Applied questions from Quranic, Prophetic, and classical rhetoric texts'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-500 text-xs font-bold">
                {isArabic
                  ? `النتيجة: ${quizScore} / ${BALAGHAH_QUIZ_QUESTIONS.length}`
                  : `Score: ${quizScore} / ${BALAGHAH_QUIZ_QUESTIONS.length}`}
              </span>
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="px-3 py-1.5 rounded-xl border border-emerald-600/50 text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-800/30"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isArabic ? 'إعادة الاختبار' : 'Reset'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {BALAGHAH_QUIZ_QUESTIONS.map((q, idx) => {
              const chosen = quizAnswers[q.id];
              const isAnswered = chosen !== undefined;
              return (
                <div key={q.id} className={`p-4 sm:p-5 rounded-xl ${innerCardBg} space-y-3`}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm sm:text-base font-bold">
                      {idx + 1}. {isArabic ? q.questionAr : q.questionEn}
                    </p>
                    <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-500 text-[10px] font-bold shrink-0">
                      {domainBadgeLabel(q.domain)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(isArabic ? q.optionsAr : q.optionsEn).map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const isPicked = chosen === optIdx;
                      let btnClass = darkMode
                        ? 'bg-emerald-900/50 border-emerald-800 hover:border-amber-500/60'
                        : 'bg-white border-emerald-200 hover:bg-emerald-50';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnClass = 'bg-emerald-600 text-white border-emerald-500 font-bold';
                        } else if (isPicked) {
                          btnClass = 'bg-red-600 text-white border-red-500';
                        } else {
                          btnClass = darkMode
                            ? 'bg-emerald-950/40 border-emerald-800/50 opacity-65'
                            : 'bg-white/60 border-emerald-100 opacity-65';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`p-3 rounded-xl border text-start text-xs sm:text-sm transition ${btnClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p
                      className={`text-xs sm:text-sm p-3 rounded-xl border ${
                        darkMode
                          ? 'bg-emerald-900/40 border-emerald-700 text-emerald-100'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      }`}
                    >
                      <strong className="text-amber-500">
                        {isArabic ? 'التوضيح البلاغي: ' : 'Explanation: '}
                      </strong>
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
        sectionId="balaghah"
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
