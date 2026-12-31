import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Info,
  Library,
  Scale,
  ScrollText,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  MAWARITH_CHAPTERS,
  ZAKAT_CHAPTERS,
  ZAKAT_MAWARITH_HADITHS,
  ZAKAT_MAWARITH_REFERENCES,
  ZAKAT_MAWARITH_VERSES,
  type ScholarlyChapter,
  type ZakatMawarithDomain,
} from '../data/zakatMawarithData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface ZakatMawarithTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

type ViewTab = 'zakat' | 'mawarith' | 'verses' | 'hadiths' | 'references';
type DomainFilter = 'all' | ZakatMawarithDomain;

export default function ZakatMawarithTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: ZakatMawarithTabProps) {
  const [view, setView] = useState<ViewTab>('zakat');
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeZakatId, setActiveZakatId] = useState<string>(ZAKAT_CHAPTERS[0].id);
  const [activeMawarithId, setActiveMawarithId] = useState<string>(MAWARITH_CHAPTERS[0].id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const currentChapters: ScholarlyChapter[] = view === 'zakat' ? ZAKAT_CHAPTERS : MAWARITH_CHAPTERS;
  const currentActiveId = view === 'zakat' ? activeZakatId : activeMawarithId;
  const setCurrentActiveId = view === 'zakat' ? setActiveZakatId : setActiveMawarithId;

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return currentChapters;
    return currentChapters.filter((ch) => {
      const tableText = ch.table
        ? [
            ch.table.titleAr,
            ch.table.titleEn,
            ...ch.table.rows.map(
              (r) => `${r.col1Ar} ${r.col2Ar} ${r.col3Ar} ${r.col1En} ${r.col2En} ${r.col3En}`
            ),
          ].join(' ')
        : '';
      const hay = [
        ch.titleAr,
        ch.titleEn,
        ch.summaryAr,
        ch.summaryEn,
        ...ch.pointsAr,
        ...ch.pointsEn,
        ch.sourceNoteAr,
        tableText,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [currentChapters, normalizedQuery]);

  const activeChapter = useMemo(
    () =>
      filteredChapters.find((c) => c.id === currentActiveId) ||
      filteredChapters[0] ||
      currentChapters[0],
    [filteredChapters, currentActiveId, currentChapters]
  );

  const chapterIndex = currentChapters.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = chapterIndex > 0 ? currentChapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex >= 0 && chapterIndex < currentChapters.length - 1
      ? currentChapters[chapterIndex + 1]
      : null;

  const filteredVerses = useMemo(
    () =>
      ZAKAT_MAWARITH_VERSES.filter((v) => {
        if (domainFilter !== 'all' && v.domain !== domainFilter) return false;
        if (!normalizedQuery) return true;
        const hay = [
          v.surahRefAr,
          v.surahRefEn,
          v.topicAr,
          v.topicEn,
          v.ayahTextAr,
          ...v.tafsirs.map((t) => `${t.scholarAr} ${t.bookAr} ${t.summaryAr} ${t.summaryEn}`),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(normalizedQuery);
      }),
    [domainFilter, normalizedQuery]
  );

  const filteredHadiths = useMemo(
    () =>
      ZAKAT_MAWARITH_HADITHS.filter((h) => {
        if (domainFilter !== 'all' && h.domain !== domainFilter) return false;
        if (!normalizedQuery) return true;
        const hay = [
          h.topicAr,
          h.topicEn,
          h.hadithTextAr,
          h.narratorAr,
          h.sourceAr,
          h.rulingSummaryAr,
          h.rulingSummaryEn,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(normalizedQuery);
      }),
    [domainFilter, normalizedQuery]
  );

  const filteredRefs = useMemo(
    () =>
      ZAKAT_MAWARITH_REFERENCES.filter((r) => {
        if (!normalizedQuery) return true;
        return `${r.titleAr} ${r.titleEn} ${r.authorAr} ${r.authorEn} ${r.roleAr} ${r.roleEn}`
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    [normalizedQuery]
  );

  const tabs: Array<{ id: ViewTab; labelAr: string; labelEn: string; icon: any }> = [
    { id: 'zakat', labelAr: 'أبواب الزكاة المفصلة', labelEn: 'Zakat Chapters', icon: Sparkles },
    { id: 'mawarith', labelAr: 'أبواب المواريث والفرائض', labelEn: 'Inheritance Chapters', icon: Scale },
    { id: 'verses', labelAr: 'الآيات وتفاسيرها', labelEn: 'Verses & Tafsirs', icon: BookOpen },
    { id: 'hadiths', labelAr: 'الأحاديث الصحيحة', labelEn: 'Authentic Hadiths', icon: ScrollText },
    { id: 'references', labelAr: 'المراجع المعتمدة', labelEn: 'Verified References', icon: Library },
  ];

  const refCategoryLabel = (cat: (typeof ZAKAT_MAWARITH_REFERENCES)[number]['category']) => {
    switch (cat) {
      case 'tafsir':
        return isArabic ? 'أمهات كتب التفسير' : 'Classical Tafsir';
      case 'hadith':
        return isArabic ? 'أمهات كتب الحديث' : 'Authentic Hadith';
      case 'fiqh_zakat':
        return isArabic ? 'الفقه والزكاة المقارنة' : 'Comparative Fiqh & Zakat';
      case 'mawarith':
        return isArabic ? 'متون ومراجع الفرائض' : 'Inheritance References';
    }
  };

  return (
    <div className="space-y-6" data-testid="zakat-mawarith-tab">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-2`}>
        <div className="flex items-center gap-2.5">
          <BookMarked className="w-6 h-6 text-amber-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold">
            {isArabic
              ? 'موسوعة الزكاة والمواريث والفرائض'
              : 'Encyclopedia of Zakat & Inheritance (Fara’id)'}
          </h2>
        </div>
        <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
          {isArabic
            ? 'مرجع علمي مبوّب ومفصل يضم الآيات القرآنية وتفسيرها حسب أشهر التفاسير (الطبري، ابن كثير، القرطبي، السعدي)، والأحاديث الصحيحة بأرقامها، وجداول الأنصبة والفروض المقدرة، دون اختلاق ودون حاسبة آلية.'
            : 'Structured scholarly reference featuring exact Quranic verses with major tafsirs (Tabari, Ibn Kathir, Qurtubi, Sa’di), verified hadiths, Nisab & fixed-share tables, and primary classical books — no automated calculator.'}
        </p>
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
          {isArabic
            ? 'جُمعت الآيات والأحاديث والنقولات من أمهات الكتب المعتمدة مع ذكر أرقام الأحاديث ومراجعها، وعرض مسائل الخلاف المشهور بأمانة. وفي قسمة التركات الواقعية وقضايا الزكاة المركّبة يُرجع دائماً إلى عالم متخصص أو المحكمة الشرعية.'
            : 'All verses, hadiths, and rulings are sourced from verified classical works with explicit citations and honest reporting of disagreements. For real estate disputes or complex Zakat cases, consult a qualified scholar or court.'}
        </p>
      </div>

      {/* Navigation & Search */}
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

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={isArabic ? 'بحث في الزكاة والمواريث' : 'Search Zakat and Inheritance'}
              placeholder={
                isArabic
                  ? 'ابحث (النصاب، الكلالة، العول، الإبل...)'
                  : 'Search (Nisab, Kalalah, Awl, camels...)'
              }
              className={`w-full ps-9 pe-3 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-amber-500 ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                  : 'bg-white border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45'
              }`}
            />
          </div>
        </div>

        {(view === 'verses' || view === 'hadiths') && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-emerald-500/20">
            {([
              { id: 'all', ar: 'الكل (الزكاة + المواريث)', en: 'All' },
              { id: 'zakat', ar: 'الزكاة فقط', en: 'Zakat Only' },
              { id: 'mawarith', ar: 'المواريث فقط', en: 'Inheritance Only' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDomainFilter(opt.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  domainFilter === opt.id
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

      {/* VIEW 1 & 2: DETAILED CHAPTERS (ZAKAT / MAWARITH) */}
      {(view === 'zakat' || view === 'mawarith') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2`}>
            <div className="flex items-center justify-between px-2 pb-2 border-b border-emerald-500/20">
              <h3 className={`text-sm font-bold ${headingText}`}>
                {view === 'zakat'
                  ? isArabic
                    ? 'أبواب الزكاة'
                    : 'Zakat Chapters'
                  : isArabic
                  ? 'أبواب المواريث والفرائض'
                  : 'Inheritance Chapters'}
              </h3>
              <span className="text-[11px] font-bold text-amber-500">
                {filteredChapters.length} / {currentChapters.length}
              </span>
            </div>

            {filteredChapters.length === 0 ? (
              <p className={`text-xs p-3 ${mutedText}`}>
                {isArabic ? 'لا توجد أبواب مطابقة لبحثك.' : 'No matching chapters found.'}
              </p>
            ) : (
              filteredChapters.map((ch) => {
                const selected = ch.id === activeChapter.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setCurrentActiveId(ch.id)}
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
                      <p className={`text-[11px] mt-0.5 leading-snug ${selected ? 'text-emerald-950/75' : mutedText}`}>
                        {isArabic ? ch.summaryAr : ch.summaryEn}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </aside>

          <article className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
            <div className="space-y-1 border-b border-emerald-500/20 pb-4">
              <p className="text-xs font-bold text-amber-500">
                {view === 'zakat'
                  ? isArabic
                    ? 'قسم الزكاة'
                    : 'Zakat Section'
                  : isArabic
                  ? 'قسم المواريث والفرائض'
                  : 'Inheritance Section'}
              </p>
              <h3 className="text-lg sm:text-xl font-bold">
                {activeChapter.order}. {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
              </h3>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                {isArabic ? activeChapter.summaryAr : activeChapter.summaryEn}
              </p>
            </div>

            <div className="space-y-3">
              {(isArabic ? activeChapter.pointsAr : activeChapter.pointsEn).map((pt, idx) => (
                <div key={idx} className={`p-4 rounded-xl ${innerCardBg} text-xs sm:text-sm leading-relaxed`}>
                  {pt}
                </div>
              ))}
            </div>

            {activeChapter.table && (
              <div className="space-y-3 pt-2">
                <h4 className={`text-sm sm:text-base font-bold ${headingText}`}>
                  {isArabic ? activeChapter.table.titleAr : activeChapter.table.titleEn}
                </h4>
                <div className="overflow-x-auto rounded-xl border border-emerald-500/25">
                  <table className="w-full text-xs sm:text-sm text-start border-collapse">
                    <thead>
                      <tr className={darkMode ? 'bg-emerald-950 text-amber-300' : 'bg-emerald-100 text-emerald-950'}>
                        {(isArabic ? activeChapter.table.headersAr : activeChapter.table.headersEn).map(
                          (h, i) => (
                            <th key={i} className="p-3 font-bold text-start border-b border-emerald-500/25">
                              {h}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {activeChapter.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={
                            rIdx % 2 === 0
                              ? darkMode
                                ? 'bg-emerald-950/40'
                                : 'bg-white'
                              : darkMode
                              ? 'bg-emerald-900/40'
                              : 'bg-emerald-50/50'
                          }
                        >
                          <td className="p-3 font-bold border-b border-emerald-500/15 align-top">
                            {isArabic ? row.col1Ar : row.col1En}
                          </td>
                          <td className="p-3 border-b border-emerald-500/15 align-top leading-relaxed">
                            {isArabic ? row.col2Ar : row.col2En}
                          </td>
                          <td className={`p-3 border-b border-emerald-500/15 align-top text-xs ${mutedText}`}>
                            {isArabic ? row.col3Ar : row.col3En}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <p className={`text-xs font-semibold pt-2 border-t border-emerald-500/20 ${mutedText}`}>
              {isArabic ? activeChapter.sourceNoteAr : activeChapter.sourceNoteEn}
            </p>

            {/* Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={!prevChapter}
                onClick={() => prevChapter && setCurrentActiveId(prevChapter.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                  prevChapter
                    ? darkMode
                      ? 'bg-emerald-950 border border-emerald-700 text-amber-200 hover:border-amber-400'
                      : 'bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    : 'opacity-40 cursor-not-allowed bg-emerald-950/30 border border-emerald-800/40'
                }`}
              >
                {isArabic ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                <span>
                  {prevChapter
                    ? isArabic
                      ? `السابق: ${prevChapter.titleAr}`
                      : `Previous: ${prevChapter.titleEn}`
                    : isArabic
                    ? 'الباب الأول'
                    : 'First Chapter'}
                </span>
              </button>

              <button
                type="button"
                disabled={!nextChapter}
                onClick={() => nextChapter && setCurrentActiveId(nextChapter.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                  nextChapter
                    ? 'bg-amber-500 text-emerald-950 hover:bg-amber-400 shadow'
                    : 'opacity-40 cursor-not-allowed bg-emerald-950/30 border border-emerald-800/40'
                }`}
              >
                <span>
                  {nextChapter
                    ? isArabic
                      ? `التالي: ${nextChapter.titleAr}`
                      : `Next: ${nextChapter.titleEn}`
                    : isArabic
                    ? 'آخر باب'
                    : 'Last Chapter'}
                </span>
                {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </article>
        </div>
      )}

      {/* VIEW 3: VERSES & MULTI-TAFSIR */}
      {view === 'verses' && (
        <div className="space-y-5">
          {filteredVerses.length === 0 ? (
            <p className={`text-sm p-8 text-center rounded-2xl ${cardBg} ${mutedText}`}>
              {isArabic ? 'لا توجد آيات مطابقة لبحثك.' : 'No verses match your search.'}
            </p>
          ) : (
            filteredVerses.map((v) => (
              <section key={v.id} className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20 pb-3">
                  <div>
                    <p className="text-xs font-bold text-amber-500">
                      {v.domain === 'zakat'
                        ? isArabic
                          ? 'آيات الزكاة'
                          : 'Zakat Verse'
                        : isArabic
                        ? 'آيات المواريث'
                        : 'Inheritance Verse'}{' '}
                      · {isArabic ? v.surahRefAr : v.surahRefEn}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold">
                      {isArabic ? v.topicAr : v.topicEn}
                    </h3>
                  </div>
                </div>

                <div
                  className={`p-4 sm:p-5 rounded-xl border text-center ${
                    darkMode
                      ? 'bg-amber-500/10 border-amber-500/35 text-amber-100'
                      : 'bg-amber-50 border-amber-300 text-emerald-950'
                  }`}
                  dir="rtl"
                >
                  <p className="font-arabic text-base sm:text-xl font-bold leading-loose">
                    {v.ayahTextAr}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {v.tafsirs.map((tf, i) => (
                    <div key={i} className={`p-4 rounded-xl ${innerCardBg} space-y-1.5`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-bold text-amber-500">
                          {isArabic ? tf.scholarAr : tf.scholarEn}
                        </span>
                        <span className={`text-[11px] font-medium ${mutedText}`}>
                          {tf.bookAr}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        {isArabic ? tf.summaryAr : tf.summaryEn}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      )}

      {/* VIEW 4: AUTHENTIC HADITHS */}
      {view === 'hadiths' && (
        <div className="space-y-4">
          {filteredHadiths.length === 0 ? (
            <p className={`text-sm p-8 text-center rounded-2xl ${cardBg} ${mutedText}`}>
              {isArabic ? 'لا توجد أحاديث مطابقة لبحثك.' : 'No hadiths match your search.'}
            </p>
          ) : (
            filteredHadiths.map((h) => (
              <article key={h.id} className={`p-5 rounded-2xl ${cardBg} shadow-md space-y-3`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
                    {isArabic ? h.topicAr : h.topicEn}
                  </h3>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-500">
                    {h.domain === 'zakat'
                      ? isArabic
                        ? 'الزكاة'
                        : 'Zakat'
                      : isArabic
                      ? 'المواريث'
                      : 'Inheritance'}
                  </span>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    darkMode
                      ? 'bg-amber-500/10 border-amber-500/35 text-amber-100'
                      : 'bg-amber-50 border-amber-300 text-emerald-950'
                  }`}
                  dir="rtl"
                >
                  <p className="font-arabic text-base sm:text-lg font-bold leading-loose">
                    {h.hadithTextAr}
                  </p>
                </div>

                <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
                  <p>
                    <strong className={headingText}>{isArabic ? 'الراوي: ' : 'Narrator: '}</strong>
                    {h.narratorAr}
                  </p>
                  <p>
                    <strong className={headingText}>{isArabic ? 'التخريج والمصدر: ' : 'Source: '}</strong>
                    <span className="text-amber-500 font-semibold">
                      {isArabic ? h.sourceAr : h.sourceEn}
                    </span>
                  </p>
                  <p className={mutedText}>
                    <strong className={headingText}>{isArabic ? 'الفائدة والحكم: ' : 'Takeaway: '}</strong>
                    {isArabic ? h.rulingSummaryAr : h.rulingSummaryEn}
                  </p>
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {/* VIEW 5: VERIFIED REFERENCES */}
      {view === 'references' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRefs.map((ref) => (
            <div key={ref.id} className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-2`}>
              <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-500">
                {refCategoryLabel(ref.category)}
              </span>
              <h3 className="text-base font-bold">{isArabic ? ref.titleAr : ref.titleEn}</h3>
              <p className={`text-xs font-semibold ${headingText}`}>
                {isArabic ? ref.authorAr : ref.authorEn}
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                {isArabic ? ref.roleAr : ref.roleEn}
              </p>
            </div>
          ))}
        </div>
      )}

      <SyncedSectionNotes
        sectionId="finance"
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
