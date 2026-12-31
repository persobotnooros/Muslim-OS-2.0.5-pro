import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  FIQH_CATEGORIES,
  FIQH_SCHOOLS,
  FIQH_TOPICS,
  filterFiqhTopics,
  type FiqhCategory,
  type FiqhSchoolId,
} from '../data/fiqhData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface FiqhTabProps {
  isArabic: boolean;
  darkMode: boolean;
  madhhab: string;
  onChangeMadhhab: (nextMadhhab: string) => void;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

const VALID_SCHOOL_IDS = new Set<FiqhSchoolId>([
  'hanafi',
  'maliki',
  'shafii',
  'hanbali',
  'jafari',
]);

function normalizeSchoolFilter(m: string): FiqhSchoolId | 'all' {
  return VALID_SCHOOL_IDS.has(m as FiqhSchoolId) ? (m as FiqhSchoolId) : 'all';
}

export default function FiqhTab({
  isArabic,
  darkMode,
  madhhab,
  onChangeMadhhab,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: FiqhTabProps) {
  const [schoolView, setSchoolView] = useState<FiqhSchoolId | 'all'>(() =>
    normalizeSchoolFilter(madhhab)
  );
  const [category, setCategory] = useState<FiqhCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllOtherSchools, setShowAllOtherSchools] = useState<boolean>(true);
  const [compactView, setCompactView] = useState<boolean>(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleTopicExpanded = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? !compactView),
    }));
  };

  useEffect(() => {
    setSchoolView(normalizeSchoolFilter(madhhab));
  }, [madhhab]);

  const activeSchoolMeta = useMemo(
    () => FIQH_SCHOOLS.find((s) => s.id === schoolView) || null,
    [schoolView]
  );

  const filteredTopics = useMemo(
    () => filterFiqhTopics(FIQH_TOPICS, category, searchQuery),
    [category, searchQuery]
  );

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const handleSelectSchool = (target: FiqhSchoolId | 'all') => {
    setSchoolView(target);
    if (target === 'all') {
      onChangeMadhhab('general');
    } else {
      onChangeMadhhab(target);
    }
  };

  return (
    <div className="space-y-6" data-testid="fiqh-tab">
      {/* Header */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <Scale className="w-6 h-6 text-amber-500 shrink-0" />
              <h2 className="text-xl sm:text-2xl font-bold">
                {isArabic
                  ? 'الفقه الإسلامي المفصل حسب كل مذهب'
                  : 'Comparative Fiqh by Madhhab'}
              </h2>
            </div>
            <p className={`text-xs sm:text-sm ${mutedText}`}>
              {isArabic
                ? `مرجع مقارن موثّق (${FIQH_TOPICS.length} مسألة أساسية) في الطهارة والصلاة والزكاة والصيام والحج والمعاملات والأسرة وفق المذاهب الخمسة المعتمدة`
                : `Documented comparative guide (${FIQH_TOPICS.length} core issues) across Purification, Prayer, Zakat, Fasting, Hajj, Contracts & Family across 5 classical schools`}
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={isArabic ? 'بحث في المسائل الفقهية' : 'Search Fiqh issues'}
              placeholder={
                isArabic
                  ? 'ابحث (الوضوء، الوتر، القنوت، الحلي...)'
                  : 'Search (Wudu, Witr, Qunut, Jewelry...)'
              }
              className={`w-full ps-9 pe-3 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-amber-500 ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                  : 'bg-white border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45'
              }`}
            />
          </div>
        </div>

        {/* Madhhab Selector Buttons */}
        <div className="space-y-2">
          <p className={`text-xs font-bold ${headingText}`}>
            {isArabic ? 'اختر المذهب الفقهي (أو اعرض المقارنة الشاملة):' : 'Select Madhhab or Comparative Matrix:'}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectSchool('all')}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                schoolView === 'all'
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-950 border border-emerald-800 text-amber-100 hover:border-amber-500/60'
                  : 'bg-emerald-50 border border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              {schoolView === 'all' && <Check className="w-3.5 h-3.5" />}
              <span>{isArabic ? 'مقارنة المذاهب الخمسة' : 'Compare All 5 Madhhabs'}</span>
            </button>

            {FIQH_SCHOOLS.map((school) => {
              const active = schoolView === school.id;
              return (
                <button
                  key={school.id}
                  type="button"
                  onClick={() => handleSelectSchool(school.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    active
                      ? 'bg-amber-500 text-emerald-950 shadow'
                      : darkMode
                      ? 'bg-emerald-950 border border-emerald-800 text-amber-100 hover:border-amber-500/60'
                      : 'bg-emerald-50 border border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5" />}
                  <span>{isArabic ? school.nameAr : school.nameEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-500/20">
          <div className="flex flex-wrap gap-2">
            {FIQH_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
                    active
                      ? darkMode
                        ? 'bg-emerald-700 text-amber-200 border border-amber-400/50'
                        : 'bg-emerald-900 text-amber-100'
                      : darkMode
                      ? 'bg-emerald-950/60 text-emerald-200 border border-emerald-800 hover:border-emerald-600'
                      : 'bg-emerald-50/70 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  {isArabic ? cat.labelAr : cat.labelEn}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold text-amber-500">
              {isArabic
                ? `${filteredTopics.length} مسألة مطابقة`
                : `${filteredTopics.length} matching`}
            </span>

            <button
              type="button"
              onClick={() => {
                setCompactView((prev) => !prev);
                setExpandedIds({});
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-700 text-amber-200 hover:border-amber-400'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              {compactView
                ? isArabic
                  ? 'عرض مفصل للكل'
                  : 'Expand All'
                : isArabic
                ? 'عرض مختصر للفهرسة'
                : 'Compact View'}
            </button>

            {schoolView !== 'all' && (
              <label className={`flex items-center gap-2 text-xs cursor-pointer ${mutedText}`}>
                <input
                  type="checkbox"
                  checked={showAllOtherSchools}
                  onChange={(e) => setShowAllOtherSchools(e.target.checked)}
                  className="accent-amber-500"
                />
                <span>
                  {isArabic
                    ? 'إظهار أقوال باقي المذاهب للمقارنة'
                    : 'Show other schools for comparison'}
                </span>
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Scholarly Source Integrity Banner */}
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
              <strong className="text-amber-500">أمانة النقل العلمي: </strong>
              تعرض هذه المسائل <strong>ملخصات موثّقة للأقوال المعتمدة والمشهورة</strong> من أمهات كتب
              المذاهب الخمسة مع ذكر المصدر لكل قول، دون اجتهاد شخصي أو ترجيح أو اختلاق، وتُنصح
              في النوازل الخاصة والفتوى الفردية بمراجعة أهل العلم المعتمدين في مذهبك.
            </>
          ) : (
            <>
              <strong className="text-amber-500">Source Integrity Notice: </strong>
              Each entry summarizes established <strong>mu’tamad / prevailing rulings</strong> cited
              directly from classical reference manuals across all five schools, with no personal
              ijtihad or invented rulings. Consult qualified scholars for specific personal fatwas.
            </>
          )}
        </p>
      </div>

      {/* Focused Madhhab Profile Banner */}
      {activeSchoolMeta && (
        <div className={`p-5 rounded-2xl ${innerCardBg} shadow-sm space-y-2`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" />
              <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                {isArabic ? activeSchoolMeta.nameAr : activeSchoolMeta.nameEn}
              </h3>
            </div>
            <span className="text-xs font-semibold text-amber-500">
              {isArabic ? activeSchoolMeta.founderAr : activeSchoolMeta.founderEn}
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">
            <strong>{isArabic ? 'المنهج الأصولي: ' : 'Methodology: '}</strong>
            {isArabic ? activeSchoolMeta.methodologyAr : activeSchoolMeta.methodologyEn}
          </p>
          <p className={`text-xs ${mutedText}`}>
            <strong>{isArabic ? 'أمهات المصادر المعتمدة: ' : 'Authoritative Texts: '}</strong>
            {isArabic ? activeSchoolMeta.keyBooksAr : activeSchoolMeta.keyBooksEn}
          </p>
        </div>
      )}

      {/* Topics List */}
      {filteredTopics.length === 0 ? (
        <div className={`p-8 rounded-2xl ${cardBg} text-center text-sm ${mutedText}`}>
          {isArabic
            ? 'لم يتم العثور على مسائل فقهية مطابقة لبحثك.'
            : 'No juristic issues match your filter.'}
        </div>
      ) : (
        <div className="space-y-5">
          {filteredTopics.map((topic) => {
            const orderedSchools =
              schoolView === 'all'
                ? FIQH_SCHOOLS
                : showAllOtherSchools
                ? [
                    ...FIQH_SCHOOLS.filter((s) => s.id === schoolView),
                    ...FIQH_SCHOOLS.filter((s) => s.id !== schoolView),
                  ]
                : FIQH_SCHOOLS.filter((s) => s.id === schoolView);
            const isExpanded = expandedIds[topic.id] ?? !compactView;
            const catMeta = FIQH_CATEGORIES.find((c) => c.id === topic.category);

            return (
              <article key={topic.id} className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
                <div className="space-y-1.5 border-b border-emerald-500/20 pb-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      {catMeta && (
                        <span className="text-[11px] font-bold text-amber-500">
                          {isArabic ? catMeta.labelAr : catMeta.labelEn}
                        </span>
                      )}
                      <h3 className="text-lg font-bold">
                        {isArabic ? topic.titleAr : topic.titleEn}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleTopicExpanded(topic.id)}
                      aria-expanded={isExpanded}
                      className={`p-2 rounded-xl border shrink-0 transition ${
                        darkMode
                          ? 'bg-emerald-950/70 border-emerald-800 text-amber-300 hover:border-amber-500'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                      }`}
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <p className={`text-xs sm:text-sm ${mutedText}`}>
                    {isArabic ? topic.questionSummaryAr : topic.questionSummaryEn}
                  </p>
                  {isExpanded && (
                    <p
                      className={`text-xs leading-relaxed pt-1 ${
                        darkMode ? 'text-amber-300/90' : 'text-emerald-900'
                      }`}
                    >
                      <strong>{isArabic ? 'مأخذ المسألة والدليل: ' : 'Evidence Basis: '}</strong>
                      {isArabic ? topic.evidenceAr : topic.evidenceEn}
                    </p>
                  )}
                </div>

                {isExpanded && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {orderedSchools.map((school) => {
                      const ruling = topic.rulings[school.id];
                      const isFocused = schoolView === school.id;
                      return (
                        <div
                          key={school.id}
                          className={`p-4 rounded-xl border space-y-2 ${
                            isFocused
                              ? darkMode
                                ? 'bg-amber-500/15 border-amber-400/70 md:col-span-2'
                                : 'bg-amber-50 border-amber-400 md:col-span-2'
                              : innerCardBg
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-xs sm:text-sm font-bold text-amber-500 flex items-center gap-1.5">
                              <BookMarked className="w-3.5 h-3.5 shrink-0" />
                              <span>{isArabic ? school.nameAr : school.nameEn}</span>
                            </h4>
                            <span className={`text-[11px] font-medium ${mutedText}`}>
                              {isArabic ? ruling.sourceBookAr : ruling.sourceBookEn}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm leading-relaxed">
                            {isArabic ? ruling.rulingAr : ruling.rulingEn}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      <SyncedSectionNotes
        sectionId="fiqh"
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
