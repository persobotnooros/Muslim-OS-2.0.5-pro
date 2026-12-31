import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Info,
  Library,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AQIDAH_CHAPTERS,
  AQIDAH_HADITHS,
  AQIDAH_REFERENCES,
  AQIDAH_VERSES,
  type AqidahChapter,
  type AqidahDomain,
} from '../data/aqidahData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface AqidahTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

type ViewTab = 'tawheed' | 'arkan' | 'verses' | 'hadiths' | 'references';
type DomainFilter = 'all' | AqidahDomain;

const TAWHEED_CHAPTERS = AQIDAH_CHAPTERS.filter((c) => c.domain === 'tawheed');
const ARKAN_CHAPTERS = AQIDAH_CHAPTERS.filter((c) => c.domain === 'arkan');

export default function AqidahTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: AqidahTabProps) {
  const [view, setView] = useState<ViewTab>('tawheed');
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTawheedId, setActiveTawheedId] = useState<string>(TAWHEED_CHAPTERS[0].id);
  const [activeArkanId, setActiveArkanId] = useState<string>(ARKAN_CHAPTERS[0].id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const currentChapters: AqidahChapter[] =
    view === 'tawheed' ? TAWHEED_CHAPTERS : ARKAN_CHAPTERS;
  const currentActiveId = view === 'tawheed' ? activeTawheedId : activeArkanId;
  const setCurrentActiveId =
    view === 'tawheed' ? setActiveTawheedId : setActiveArkanId;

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
      AQIDAH_VERSES.filter((v) => {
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
      AQIDAH_HADITHS.filter((h) => {
        if (domainFilter !== 'all' && h.domain !== domainFilter) return false;
        if (!normalizedQuery) return true;
        const hay = [
          h.topicAr,
          h.topicEn,
          h.hadithTextAr,
          h.narratorAr,
          h.sourceAr,
          h.benefitSummaryAr,
          h.benefitSummaryEn,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(normalizedQuery);
      }),
    [domainFilter, normalizedQuery]
  );

  const filteredRefs = useMemo(
    () =>
      AQIDAH_REFERENCES.filter((r) => {
        if (!normalizedQuery) return true;
        return `${r.titleAr} ${r.titleEn} ${r.authorAr} ${r.authorEn} ${r.roleAr} ${r.roleEn}`
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    [normalizedQuery]
  );

  const tabs: Array<{ id: ViewTab; labelAr: string; labelEn: string; icon: any }> = [
    { id: 'tawheed', labelAr: 'أبواب التوحيد والأسماء', labelEn: 'Tawheed & Names', icon: Sparkles },
    { id: 'arkan', labelAr: 'أركان الإيمان والسمعيات', labelEn: 'Pillars of Iman', icon: Compass },
    { id: 'verses', labelAr: 'الآيات وتفاسيرها', labelEn: 'Verses & Tafsirs', icon: BookOpen },
    { id: 'hadiths', labelAr: 'الأحاديث الصحيحة', labelEn: 'Authentic Hadiths', icon: ScrollText },
    { id: 'references', labelAr: 'المراجع المعتمدة', labelEn: 'Verified References', icon: Library },
  ];

  const refCategoryLabel = (cat: (typeof AQIDAH_REFERENCES)[number]['category']) => {
    switch (cat) {
      case 'tafsir':
        return isArabic ? 'أمهات كتب التفسير' : 'Classical Tafsir';
      case 'hadith':
        return isArabic ? 'أمهات كتب الحديث' : 'Authentic Hadith';
      case 'aqidah_mutun':
        return isArabic ? 'متون العقيدة الجامعة' : 'Foundational Creed Texts';
      case 'aqidah_books':
        return isArabic ? 'أمهات كتب العقيدة' : 'Classical Aqidah Works';
    }
  };

  return (
    <div className="space-y-6" data-testid="aqidah-tab">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-2`}>
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 text-amber-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold">
            {isArabic
              ? 'موسوعة علم العقيدة الإسلامية وأصول الإيمان'
              : 'Encyclopedia of Islamic Creed (Aqidah)'}
          </h2>
        </div>
        <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
          {isArabic
            ? 'مرجع علمي مبوّب ومفصل يضم أقسام التوحيد وأركان الإيمان الستة والآيات القرآنية مع تفسيرها حسب أشهر التفاسير (الطبري، ابن كثير، القرطبي، السعدي)، والأحاديث الصحيحة بأرقامها الدقيقة، والمراجع الموثوقة من أمهات كتب العقيدة.'
            : 'Structured scholarly reference covering Tawheed, the six pillars of Iman, Quranic verses with four major tafsirs (Tabari, Ibn Kathir, Qurtubi, Sa’di), verified Sahih hadiths with exact numbers, and classical Aqidah references.'}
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
            ? 'نُقلت الآيات والأحاديث والنقولات من أمهات الكتب المعتمدة مع ذكر أرقام الأحاديث ومراجعها بدقة، وتوضيح مسائل الخلاف المعتبر بين المدارس السنية بإنصاف وأمانة علمية دون اختلاق أو تعصب.'
            : 'All verses, hadiths, and theological notes are grounded in verified classical sources with exact citations and balanced, respectful reporting of classical Sunni nuances.'}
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
              aria-label={isArabic ? 'بحث في علم العقيدة' : 'Search Aqidah encyclopedia'}
              placeholder={
                isArabic
                  ? 'ابحث (التوحيد، القدر، الشرك، الملائكة...)'
                  : 'Search (Tawheed, Qadar, Shirk, angels...)'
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
              { id: 'all', ar: 'الكل (التوحيد + أركان الإيمان)', en: 'All' },
              { id: 'tawheed', ar: 'التوحيد والأسماء والصفات', en: 'Tawheed & Names' },
              { id: 'arkan', ar: 'أركان الإيمان والسمعيات', en: 'Pillars of Iman' },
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

      {/* VIEW 1 & 2: DETAILED CHAPTERS (TAWHEED / ARKAN) */}
      {(view === 'tawheed' || view === 'arkan') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2`}>
            <div className="flex items-center justify-between px-2 pb-2 border-b border-emerald-500/20">
              <h3 className={`text-sm font-bold ${headingText}`}>
                {view === 'tawheed'
                  ? isArabic
                    ? 'أبواب التوحيد والأسماء'
                    : 'Tawheed Chapters'
                  : isArabic
                  ? 'أركان الإيمان والسمعيات'
                  : 'Pillars of Iman'}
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
                      <p
                        className={`text-[11px] mt-0.5 leading-snug ${
                          selected ? 'text-emerald-950/75' : mutedText
                        }`}
                      >
                        {isArabic ? ch.summaryAr : ch.summaryEn}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </aside>

          <article className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
            <div className="space-y-1.5 border-b border-emerald-500/20 pb-4">
              <span className="text-[11px] font-bold text-amber-500 uppercase tracking-wide">
                {view === 'tawheed'
                  ? isArabic
                    ? `الباب ${activeChapter.order} • التوحيد والأسماء والصفات`
                    : `Chapter ${activeChapter.order} • Tawheed & Divine Names`
                  : isArabic
                  ? `الباب ${activeChapter.order} • أركان الإيمان والسمعيات`
                  : `Chapter ${activeChapter.order} • Pillars of Iman`}
              </span>
              <h3 className={`text-lg sm:text-xl font-bold ${headingText}`}>
                {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                {isArabic ? activeChapter.summaryAr : activeChapter.summaryEn}
              </p>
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
                          <td className="p-3 font-bold text-amber-500 whitespace-nowrap align-top">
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

            {/* Previous / Next Chapter Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-emerald-500/20">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => setCurrentActiveId(prevChapter.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                    darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-amber-200 hover:border-amber-400'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950 hover:bg-emerald-100'
                  }`}
                >
                  {isArabic ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                  <span>{isArabic ? prevChapter.titleAr : prevChapter.titleEn}</span>
                </button>
              ) : (
                <span />
              )}

              {nextChapter && (
                <button
                  type="button"
                  onClick={() => setCurrentActiveId(nextChapter.id)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-amber-500 text-emerald-950 hover:bg-amber-400 transition"
                >
                  <span>{isArabic ? nextChapter.titleAr : nextChapter.titleEn}</span>
                  {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              )}
            </div>
          </article>
        </div>
      )}

      {/* VIEW 3: VERSES & MULTI-TAFSIR */}
      {view === 'verses' && (
        <div className="space-y-5">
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
                      {isArabic ? v.topicAr : v.topicEn}
                    </h3>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-xl text-[11px] font-bold ${
                      v.domain === 'tawheed'
                        ? darkMode
                          ? 'bg-emerald-800 text-amber-200'
                          : 'bg-emerald-100 text-emerald-900'
                        : darkMode
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {v.domain === 'tawheed'
                      ? isArabic
                        ? 'التوحيد والأسماء'
                        : 'Tawheed'
                      : isArabic
                      ? 'أركان الإيمان'
                      : 'Iman Pillars'}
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
                  {v.tafsirs.map((t, idx) => (
                    <div key={idx} className={`p-4 rounded-xl ${innerCardBg} space-y-1.5`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-bold text-amber-500">
                          {isArabic ? t.scholarAr : t.scholarEn}
                        </h4>
                        <span className={`text-[11px] ${mutedText}`}>{t.bookAr}</span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        {isArabic ? t.summaryAr : t.summaryEn}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {/* VIEW 4: AUTHENTIC HADITHS */}
      {view === 'hadiths' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    {h.domain === 'tawheed'
                      ? isArabic
                        ? 'توحيد'
                        : 'Tawheed'
                      : isArabic
                      ? 'إيمان'
                      : 'Iman'}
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
                  <strong className={headingText}>{isArabic ? 'الفائدة العقدية: ' : 'Takeaway: '}</strong>
                  {isArabic ? h.benefitSummaryAr : h.benefitSummaryEn}
                </p>
              </article>
            ))
          )}
        </div>
      )}

      {/* VIEW 5: VERIFIED REFERENCES */}
      {view === 'references' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRefs.map((ref) => (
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
          ))}
        </div>
      )}

      <SyncedSectionNotes
        sectionId="aqidah"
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
