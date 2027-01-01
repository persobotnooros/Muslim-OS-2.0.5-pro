import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  ChevronDown,
  ChevronUp,
  History,
  Info,
  Library,
  PlusCircle,
  Search,
  Users,
} from 'lucide-react';
import {
  ISLAMIC_SECTS,
  SECT_CATEGORIES,
  SECTS_REFERENCE_BOOKS,
  filterIslamicSects,
  type SectCategoryId,
  type SectStatus,
} from '../data/islamicSectsData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface IslamicSectsTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

export default function IslamicSectsTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: IslamicSectsTabProps) {
  const [view, setView] = useState<'sects' | 'references'>('sects');
  const [categoryFilter, setCategoryFilter] = useState<SectCategoryId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<SectStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>(ISLAMIC_SECTS[0].id);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const filteredSects = useMemo(
    () => filterIslamicSects(ISLAMIC_SECTS, categoryFilter, statusFilter, searchQuery),
    [categoryFilter, statusFilter, searchQuery]
  );

  const counts = useMemo(
    () => ({
      total: ISLAMIC_SECTS.length,
      active: ISLAMIC_SECTS.filter((s) => s.status === 'active').length,
      extinct: ISLAMIC_SECTS.filter((s) => s.status === 'extinct').length,
    }),
    []
  );

  return (
    <div className="space-y-6" data-testid="islamic-sects-tab">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-2.5`}>
        <div className="flex items-center gap-2.5">
          <History className="w-6 h-6 text-amber-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold">
            {isArabic
              ? 'موسوعة الفرق الإسلامية والمذاهب والطرق الصوفية'
              : 'Encyclopedia of Islamic Sects, Madhhabs & Sufi Orders'}
          </h2>
        </div>
        <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
          {isArabic
            ? 'عرض علمي مبوّب وموثّق من أمهات كتب المقالات والتاريخ (الأشعري، البغدادي، ابن حزم، الشهرستاني، ابن خلدون، محمد أبو زهرة) يضم المدارس الباقية والفرق المنقرضة مع بيان نشأتها وأفكارها وخصائصها وأعلامها ومؤلفاتها.'
            : 'Objective, classically sourced taxonomy covering surviving and extinct Islamic theological schools, Sufi orders, and juristic madhhabs with origins, doctrines, scholars, books, and primary citations.'}
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap gap-2 pt-2">
          <span className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-500 text-xs font-bold">
            {isArabic ? `الإجمالي الموثق: ${counts.total}` : `Total Documented: ${counts.total}`}
          </span>
          <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-500 text-xs font-bold">
            {isArabic ? `باقية / حاضرة: ${counts.active}` : `Active: ${counts.active}`}
          </span>
          <span
            className={`px-3 py-1 rounded-lg bg-stone-500/20 text-xs font-bold ${
              darkMode ? 'text-stone-300' : 'text-stone-700'
            }`}
          >
            {isArabic ? `مندثرة / منقرضة: ${counts.extinct}` : `Extinct / Historical: ${counts.extinct}`}
          </span>
        </div>
      </div>

      {/* Scholarly Notice */}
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
            {isArabic ? 'منهج التحقيق والتدقيق: ' : 'Verification Methodology: '}
          </strong>
          {isArabic
            ? 'هذا القسم توثيقي تاريخي وعلمي خالص؛ لم يُختلق فيه رأي أو كتاب، وقد نُسب كل قول ومصنف إلى مصادره الكلاسيكية المعتمدة دون خلط بين الآراء العقدية المقررة والمقالات التاريخية المنقرضة.'
            : 'Purely documentary and historical reference; no books or doctrines are fabricated, and every entry is traced directly to established classical sources.'}
        </p>
      </div>

      {/* View Toggle */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setView('sects')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
            view === 'sects'
              ? 'bg-amber-500 text-emerald-950 shadow'
              : darkMode
              ? 'bg-emerald-900/70 text-emerald-100 border border-emerald-800'
              : 'bg-white text-emerald-900 border border-emerald-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{isArabic ? 'الفرق والمذاهب والطرق' : 'Sects, Schools & Orders'}</span>
        </button>
        <button
          type="button"
          onClick={() => setView('references')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
            view === 'references'
              ? 'bg-amber-500 text-emerald-950 shadow'
              : darkMode
              ? 'bg-emerald-900/70 text-emerald-100 border border-emerald-800'
              : 'bg-white text-emerald-900 border border-emerald-200'
          }`}
        >
          <Library className="w-4 h-4" />
          <span>{isArabic ? 'أمهات كتب المقالات والملل والنحل' : 'Classical Reference Works'}</span>
        </button>
      </div>

      {view === 'sects' ? (
        <>
          {/* Filters */}
          <div className={`p-4 rounded-2xl ${cardBg} space-y-3`}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-8 relative">
                <Search
                  className={`w-4 h-4 text-amber-500 absolute top-3 ${
                    isArabic ? 'right-3' : 'left-3'
                  }`}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isArabic
                      ? 'ابحث عن فرقة، مذهب، عَلَم، أو كتاب (المعتزلة، الأشاعرة، الأزارقة، الشاذلية، الأوزاعي...)'
                      : 'Search sects, madhhabs, figures, or books...'
                  }
                  className={`w-full py-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none focus:border-amber-500 ${
                    isArabic ? 'pr-9 pl-3' : 'pl-9 pr-3'
                  } ${
                    darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-amber-100 placeholder:text-emerald-200/40'
                      : 'bg-emerald-50/40 border-emerald-200 text-emerald-950 placeholder:text-emerald-800/50'
                  }`}
                />
              </div>

              <div className="md:col-span-4">
                <select
                  aria-label={isArabic ? 'تصفية حسب الحالة' : 'Filter by status'}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as SectStatus | 'all')}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs sm:text-sm border font-semibold focus:outline-none focus:border-amber-500 ${
                    darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-amber-100'
                      : 'bg-emerald-50/40 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <option value="all">{isArabic ? 'الكل (باقية ومندثرة)' : 'All Statuses'}</option>
                  <option value="active">{isArabic ? 'باقية / حاضرة اليوم' : 'Active / Surviving'}</option>
                  <option value="extinct">{isArabic ? 'مندثرة / منقرضة تاريخياً' : 'Extinct / Historical'}</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  categoryFilter === 'all'
                    ? 'bg-emerald-700 text-amber-200'
                    : darkMode
                    ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                {isArabic ? 'جميع التصنيفات' : 'All Categories'}
              </button>
              {SECT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    categoryFilter === cat.id
                      ? 'bg-emerald-700 text-amber-200'
                      : darkMode
                      ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {isArabic ? cat.titleAr : cat.titleEn}
                </button>
              ))}
            </div>
          </div>

          {/* Sects Cards */}
          <div className="space-y-4">
            {filteredSects.map((sect) => {
              const catMeta = SECT_CATEGORIES.find((c) => c.id === sect.categoryId);
              const isOpen = expandedId === sect.id;
              return (
                <div key={sect.id} className={`rounded-2xl border overflow-hidden transition ${cardBg}`}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : sect.id)}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 text-start flex items-start justify-between gap-3 hover:bg-emerald-500/5 transition"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded font-bold ${
                            sect.status === 'active'
                              ? 'bg-emerald-500/20 text-emerald-500'
                              : darkMode
                              ? 'bg-stone-500/25 text-stone-300'
                              : 'bg-stone-500/20 text-stone-700'
                          }`}
                        >
                          {sect.status === 'active'
                            ? isArabic
                              ? 'باقية / حاضرة'
                              : 'Active'
                            : isArabic
                            ? 'مندثرة / منقرضة'
                            : 'Extinct'}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-500 font-semibold">
                          {isArabic ? catMeta?.titleAr : catMeta?.titleEn}
                        </span>
                        <span className={`text-[11px] ${mutedText}`}>
                          {isArabic ? sect.eraAr : sect.eraEn}
                        </span>
                      </div>
                      <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                        {isArabic ? sect.nameAr : sect.nameEn}
                      </h3>
                      <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                        {isArabic ? sect.originAr : sect.originEn}
                      </p>
                    </div>
                    <span className="shrink-0 mt-1 text-amber-500">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className={`p-4 sm:p-5 border-t border-emerald-500/20 space-y-4 ${innerCardBg}`}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <h4 className="text-xs sm:text-sm font-bold text-amber-500">
                            {isArabic ? 'أبرز الأفكار والعقائد والأصول:' : 'Core Doctrines & Principles:'}
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm list-disc list-inside leading-relaxed">
                            {(isArabic ? sect.coreIdeasAr : sect.coreIdeasEn).map((idea, i) => (
                              <li key={i}>{idea}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2">
                          <h4 className="text-xs sm:text-sm font-bold text-amber-500">
                            {isArabic ? 'الخصائص والسمات المميزة:' : 'Distinctive Characteristics:'}
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm list-disc list-inside leading-relaxed">
                            {(isArabic ? sect.characteristicsAr : sect.characteristicsEn).map((ch, i) => (
                              <li key={i}>{ch}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {sect.subGroupsAr && sect.subGroupsAr.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-bold text-amber-500 me-1">
                            {isArabic ? 'أبرز الفروع التاريخية:' : 'Sub-groups:'}
                          </span>
                          {sect.subGroupsAr.map((sg) => (
                            <span
                              key={sg}
                              className={`text-[11px] px-2 py-0.5 rounded border ${
                                darkMode
                                  ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                                  : 'bg-white border-emerald-200 text-emerald-900'
                              }`}
                            >
                              {sg}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-emerald-500/15">
                        <div className="space-y-1.5">
                          <h4 className="text-xs font-bold text-amber-500">
                            {isArabic ? 'أبرز الأعلام والمؤسسين:' : 'Prominent Figures:'}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {(isArabic ? sect.prominentFiguresAr : sect.prominentFiguresEn).map((fig) => (
                              <span
                                key={fig}
                                className={`text-[11px] px-2.5 py-1 rounded-lg border font-medium ${
                                  darkMode
                                    ? 'bg-emerald-950 border-emerald-800 text-amber-100'
                                    : 'bg-white border-emerald-200 text-emerald-950'
                                }`}
                              >
                                {fig}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <h4 className="text-xs font-bold text-amber-500">
                            {isArabic ? 'أشهر المؤلفات والمصنفات:' : 'Notable Works:'}
                          </h4>
                          <ul className="space-y-1 text-xs list-disc list-inside leading-relaxed">
                            {(isArabic ? sect.keyBooksAr : sect.keyBooksEn).map((bk, i) => (
                              <li key={i}>{bk}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-500/15">
                        <div className={`text-[11px] font-semibold ${mutedText}`}>
                          <BookMarked className="w-3.5 h-3.5 inline me-1 text-amber-500" />
                          {isArabic ? 'المصادر المعتمدة: ' : 'Verified Sources: '}
                          {(isArabic ? sect.sourcesAr : sect.sourcesEn).join(' • ')}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onQuickAddNote(
                              isArabic
                                ? `مراجعة تاريخ وخصائص: ${sect.nameAr}`
                                : `Review historical entry: ${sect.nameEn}`,
                              'sects'
                            )
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-500 border border-amber-500/30 hover:bg-amber-500/30 transition"
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>{isArabic ? 'حفظ كملاحظة' : 'Save Note'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredSects.length === 0 && (
              <div className={`p-8 rounded-2xl text-center text-sm ${cardBg} ${mutedText}`}>
                {isArabic
                  ? 'لم يتم العثور على فرق مطابقة للبحث أو التصفية الحالية.'
                  : 'No entries match your current filter or query.'}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SECTS_REFERENCE_BOOKS.map((book) => (
            <div key={book.id} className={`p-5 rounded-2xl ${cardBg} space-y-2`}>
              <div className="flex items-start justify-between gap-2">
                <h3 className={`text-base font-bold ${headingText}`}>
                  {isArabic ? book.titleAr : book.titleEn}
                </h3>
                <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-500 font-bold shrink-0">
                  {isArabic ? `ت ${book.deathHijri}` : book.deathHijri}
                </span>
              </div>
              <div className={`text-xs font-semibold ${mutedText}`}>
                {isArabic ? book.authorAr : book.authorEn}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">
                {isArabic ? book.noteAr : book.noteEn}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Synced Notes */}
      <SyncedSectionNotes
        sectionId="sects"
        isArabic={isArabic}
        darkMode={darkMode}
        notes={notes}
        onToggleComplete={onToggleNoteComplete}
        onDeleteNote={onDeleteNote}
        onQuickAdd={onQuickAddNote}
        onOpenNotesTab={onOpenNotesTab}
      />
    </div>
  );
}
