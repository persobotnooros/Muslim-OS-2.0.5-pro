import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  BookMarked,
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Filter,
  Sparkles,
  Info,
  Library,
  ScrollText,
  Share2,
} from 'lucide-react';
import {
  SHAMELA_BOOKS,
  SHAMELA_HADITHS,
  searchShamelaHadiths,
  getAllShamelaTopics,
  type ShamelaBook,
  type ShamelaHadith,
} from '../data/shamelaHadiths';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { NoteRecord } from '../utils/smartNotes';

interface ShamelaHadithTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (text: string, sectionId?: any) => void;
  onOpenNotesTab: () => void;
}

const STORAGE_BOOKMARKS = 'muslim_os_shamela_bookmarks';

export default function ShamelaHadithTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: ShamelaHadithTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBookId, setSelectedBookId] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState<boolean>(false);
  const [expandedSharhId, setExpandedSharhId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeInfoBook, setActiveInfoBook] = useState<ShamelaBook | null>(null);

  // Bookmarks in localStorage
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKMARKS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const copyHadith = async (hadith: ShamelaHadith) => {
    const text = isArabic
      ? `${hadith.bookNameAr} (رقم ${hadith.hadithNumber}) - ${hadith.chapterAr}\n${hadith.narratorAr}:\n"${hadith.arabicText}"\nدرجة الحديث: ${hadith.gradeAr}\nالشرح: ${hadith.explanationAr}`
      : `${hadith.bookNameEn} (No. ${hadith.hadithNumber}) - ${hadith.chapterEn}\n${hadith.narratorEn}:\n"${hadith.arabicText}"\nTranslation: ${hadith.translationEn}\nGrade: ${hadith.gradeAr}`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(hadith.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Ignore
    }
  };

  const allTopics = useMemo(() => getAllShamelaTopics(), []);

  // Filtered Hadiths
  const filteredHadiths = useMemo(() => {
    let list = searchShamelaHadiths(searchQuery, selectedBookId, selectedTopic, selectedGrade);
    if (showBookmarksOnly) {
      list = list.filter((h) => bookmarks.includes(h.id));
    }
    return list;
  }, [searchQuery, selectedBookId, selectedTopic, selectedGrade, showBookmarksOnly, bookmarks]);

  const selectedBookObj = useMemo(
    () => SHAMELA_BOOKS.find((b) => b.id === selectedBookId),
    [selectedBookId]
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner: Al-Maktaba Al-Shamela Integration */}
      <div
        className={`p-6 rounded-3xl border shadow-lg relative overflow-hidden ${
          darkMode
            ? 'bg-gradient-to-br from-emerald-950 via-emerald-900/80 to-teal-950 border-emerald-800 text-white'
            : 'bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-900 border-emerald-600 text-white'
        }`}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30">
              <Library className="w-3.5 h-3.5" />
              <span>{isArabic ? 'المكتبة الشاملة الحديثية المتكاملة' : 'Al-Maktaba Al-Shamela Integrated Hadith Corpus'}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2.5">
              <ScrollText className="w-7 h-7 text-amber-400" />
              <span>{isArabic ? 'موسوعة الحديث الشريف والأثر' : 'Hadith Encyclopedia & Classical Sunnah'}</span>
            </h2>
            <p className="text-xs md:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
              {isArabic
                ? 'مرجع إسلامي شامل يضم الكتب الستة المعتمدة (صحيح البخاري، مسلم، أبو داود، الترمذي، النسائي، ابن ماجه) مع الموطأ، مسند أحمد، ورياض الصالحين بالأسانيد والشروح والتحقيق الحديثي.'
                : 'Canonical Kutub al-Sittah (Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa\'i, Ibn Majah) plus Muwatta Malik, Musnad Ahmad, and Riyadh as-Salihin with sanad, authentication, and explanations.'}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-center">
            <button
              onClick={() => setShowBookmarksOnly((prev) => !prev)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition border shadow-sm ${
                showBookmarksOnly
                  ? 'bg-amber-400 text-emerald-950 border-amber-300 ring-2 ring-amber-400/40'
                  : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
              }`}
            >
              <Bookmark className="w-4 h-4 fill-current" />
              <span>
                {isArabic
                  ? `المحفوظات (${bookmarks.length})`
                  : `Bookmarks (${bookmarks.length})`}
              </span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 pt-4 border-t border-white/10 text-center">
          <div className="p-2 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xl font-black text-amber-300">{SHAMELA_BOOKS.length}</div>
            <div className="text-[11px] text-emerald-100/75">{isArabic ? 'كتب أصلية معتمدة' : 'Canonical Books'}</div>
          </div>
          <div className="p-2 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xl font-black text-amber-300">40,000+</div>
            <div className="text-[11px] text-emerald-100/75">{isArabic ? 'أحاديث الشاملة' : 'Hadiths Cataloged'}</div>
          </div>
          <div className="p-2 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xl font-black text-amber-300">100%</div>
            <div className="text-[11px] text-emerald-100/75">{isArabic ? 'تحقيق وأسانيد' : 'Authenticated Sanad'}</div>
          </div>
          <div className="p-2 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xl font-black text-amber-300">{SHAMELA_HADITHS.length}</div>
            <div className="text-[11px] text-emerald-100/75">{isArabic ? 'مختارات مفصلة الشرح' : 'Curated Key Works'}</div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div
        className={`p-4 md:p-5 rounded-2xl border shadow-sm space-y-4 ${
          darkMode ? 'bg-emerald-900/40 border-emerald-800' : 'bg-white border-emerald-100'
        }`}
      >
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 left-3 rtl:right-3 rtl:left-auto text-emerald-500 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isArabic
                  ? 'ابحث في نصوص الأحاديث، الرواة، الشروح، أو رقم الحديث...'
                  : 'Search by Hadith text, narrator, topic, or number...'
              }
              className={`w-full py-2.5 px-9 rounded-xl border text-sm transition outline-none ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-700 text-white placeholder-emerald-400/50 focus:border-amber-400'
                  : 'bg-emerald-50/50 border-emerald-200 text-slate-800 placeholder-slate-400 focus:border-emerald-500'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 -translate-y-1/2 right-3 rtl:left-3 rtl:right-auto text-xs text-gray-400 hover:text-gray-200"
              >
                ✕
              </button>
            )}
          </div>

          {/* Book Selector */}
          <div className="w-full md:w-64">
            <select
              value={selectedBookId}
              onChange={(e) => setSelectedBookId(e.target.value)}
              className={`w-full py-2.5 px-3 rounded-xl border text-xs font-semibold outline-none ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-700 text-white'
                  : 'bg-emerald-50/50 border-emerald-200 text-slate-800'
              }`}
            >
              <option value="all">{isArabic ? '📚 جميع كتب الشاملة (9 مصادر)' : '📚 All Shamela Books (9 Sources)'}</option>
              {SHAMELA_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {isArabic ? b.titleAr : b.titleEn}
                </option>
              ))}
            </select>
          </div>

          {/* Grade Selector */}
          <div className="w-full md:w-44">
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className={`w-full py-2.5 px-3 rounded-xl border text-xs font-semibold outline-none ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-700 text-white'
                  : 'bg-emerald-50/50 border-emerald-200 text-slate-800'
              }`}
            >
              <option value="all">{isArabic ? '⚖️ جميع الدرجات' : '⚖️ All Hadith Grades'}</option>
              <option value="muttafaq">{isArabic ? 'متفق عليه (الأعلى صحة)' : 'Muttafaq Alayh'}</option>
              <option value="sahih">{isArabic ? 'صحيح' : 'Sahih (Authentic)'}</option>
              <option value="hasan">{isArabic ? 'حسن' : 'Hasan (Good)'}</option>
            </select>
          </div>
        </div>

        {/* Topic Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
          <span className="text-[11px] font-bold text-emerald-500 whitespace-nowrap pl-1">
            {isArabic ? 'الموضوع:' : 'Topic:'}
          </span>
          <button
            onClick={() => setSelectedTopic('all')}
            className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition ${
              selectedTopic === 'all'
                ? 'bg-emerald-600 text-white shadow-sm'
                : darkMode
                  ? 'bg-emerald-950/60 text-emerald-200 hover:bg-emerald-800'
                  : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
            }`}
          >
            {isArabic ? 'الكل' : 'All Topics'}
          </button>
          {allTopics.map((t) => (
            <button
              key={t.en}
              onClick={() => setSelectedTopic(t.en)}
              className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition ${
                selectedTopic === t.en
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : darkMode
                    ? 'bg-emerald-950/60 text-emerald-200 hover:bg-emerald-800'
                    : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
              }`}
            >
              {isArabic ? t.ar : t.en}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Book Header Card (if specific book selected) */}
      {selectedBookObj && selectedBookId !== 'all' && (
        <div
          className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${
            darkMode
              ? 'bg-emerald-950/50 border-emerald-800/80 text-emerald-100'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-500" />
              <h3 className="text-base font-bold">
                {isArabic ? selectedBookObj.titleAr : selectedBookObj.titleEn}
              </h3>
              <span
                className={`text-[11px] px-2 py-0.5 rounded-full border ${
                  darkMode
                    ? 'bg-amber-400/20 text-amber-300 border-amber-400/30'
                    : 'bg-amber-100 text-amber-900 border-amber-300'
                }`}
              >
                {isArabic ? `توفي ${selectedBookObj.deathYearHijri} هـ` : `d. ${selectedBookObj.deathYearHijri} AH`}
              </span>
            </div>
            <p className={`text-xs font-medium ${darkMode ? 'text-emerald-400' : 'text-emerald-700'}`}>
              {isArabic ? selectedBookObj.authorAr : selectedBookObj.authorEn}
            </p>
            <p className="text-xs opacity-85 leading-relaxed">
              {isArabic ? selectedBookObj.descriptionAr : selectedBookObj.descriptionEn}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedBookId('all')}
            className={`text-xs font-bold hover:underline whitespace-nowrap ${darkMode ? 'text-emerald-400' : 'text-emerald-700'}`}
          >
            {isArabic ? 'عرض الكل' : 'View All'}
          </button>
        </div>
      )}

      {/* Hadith List */}
      <div className="space-y-4">
        {filteredHadiths.length === 0 ? (
          <div
            className={`p-10 text-center rounded-2xl border ${
              darkMode ? 'bg-emerald-950/40 border-emerald-800 text-emerald-200' : 'bg-white border-emerald-100 text-emerald-800'
            }`}
          >
            <BookMarked className="w-10 h-10 mx-auto text-amber-500/70 mb-3" />
            <h3 className="text-lg font-bold">
              {isArabic ? 'لم يتم العثور على أحاديث تطابق بحثك' : 'No Hadiths Found'}
            </h3>
            <p className="text-xs opacity-75 mt-1 max-w-sm mx-auto">
              {isArabic
                ? 'جرب البحث بكلمات أخرى أو اختر "جميع كتب الشاملة" لإظهار كافة النتائج المتاحة.'
                : 'Try adjusting your search query or reset the book filter to see more results.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedBookId('all');
                setSelectedTopic('all');
                setSelectedGrade('all');
                setShowBookmarksOnly(false);
              }}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition"
            >
              {isArabic ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          filteredHadiths.map((h) => {
            const isBookmarked = bookmarks.includes(h.id);
            const isSharhExpanded = expandedSharhId === h.id;
            const isCopied = copiedId === h.id;

            return (
              <div
                key={h.id}
                className={`p-5 md:p-6 rounded-2xl border transition shadow-sm space-y-4 ${
                  darkMode
                    ? 'bg-emerald-950/70 border-emerald-800/80 hover:border-emerald-700 text-white'
                    : 'bg-white border-emerald-100 hover:border-emerald-300 text-slate-900'
                }`}
              >
                {/* Hadith Meta Header */}
                <div className="flex justify-between items-start gap-3 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                        darkMode
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          : 'bg-amber-100 text-amber-900 border-amber-300'
                      }`}
                    >
                      {isArabic ? `${h.bookNameAr} (#${h.hadithNumber})` : `${h.bookNameEn} (#${h.hadithNumber})`}
                    </span>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${
                        darkMode
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      {isArabic ? h.chapterAr : h.chapterEn}
                    </span>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-lg font-bold border ${
                        h.grade === 'Muttafaq Alayh'
                          ? darkMode
                            ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                            : 'bg-purple-50 text-purple-900 border-purple-200'
                          : h.grade === 'Sahih'
                            ? darkMode
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                              : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                            : darkMode
                              ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                              : 'bg-blue-50 text-blue-900 border-blue-200'
                      }`}
                    >
                      {isArabic ? h.gradeAr : h.grade}
                    </span>
                  </div>

                  {/* Actions: Bookmark, Copy, Quick Note */}
                  <div className="flex items-center gap-1.5 self-end sm:self-auto">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(h.id)}
                      title={isBookmarked ? 'إزالة من المحفوظات' : 'حفظ في المفضلة'}
                      aria-label={isBookmarked ? 'إزالة من المحفوظات' : 'حفظ في المفضلة'}
                      className={`p-2 rounded-xl transition ${
                        isBookmarked
                          ? 'bg-amber-400 text-emerald-950'
                          : darkMode
                            ? 'bg-emerald-900/60 text-emerald-300 hover:bg-emerald-800'
                            : 'bg-emerald-100/70 text-emerald-800 hover:bg-emerald-200'
                      }`}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => copyHadith(h)}
                      title={isArabic ? 'نسخ الحديث والشرح' : 'Copy Hadith & Explanation'}
                      aria-label={isArabic ? 'نسخ الحديث والشرح' : 'Copy Hadith & Explanation'}
                      className={`p-2 rounded-xl transition flex items-center gap-1 text-xs font-semibold ${
                        isCopied
                          ? 'bg-emerald-600 text-white'
                          : darkMode
                            ? 'bg-emerald-900/60 text-emerald-300 hover:bg-emerald-800'
                            : 'bg-emerald-100/70 text-emerald-800 hover:bg-emerald-200'
                      }`}
                    >
                      {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {isCopied && <span>{isArabic ? 'تم النسخ!' : 'Copied!'}</span>}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onQuickAddNote(
                          isArabic
                            ? `حديث شريف من ${h.bookNameAr} رقم (${h.hadithNumber}): "${h.arabicText}"`
                            : `Hadith from ${h.bookNameEn} (#${h.hadithNumber}): "${h.arabicText}"`,
                          'knowledge'
                        );
                      }}
                      title={isArabic ? 'إضافة إلى ملاحظاتي' : 'Add to My Notes'}
                      aria-label={isArabic ? 'إضافة إلى ملاحظاتي' : 'Add to My Notes'}
                      className={`p-2 rounded-xl text-xs font-bold transition ${
                        darkMode
                          ? 'bg-emerald-900/60 text-emerald-300 hover:bg-emerald-800'
                          : 'bg-emerald-100/70 text-emerald-800 hover:bg-emerald-200'
                      }`}
                    >
                      📝
                    </button>
                  </div>
                </div>

                {/* Narrator */}
                <div className={`text-xs font-semibold ${darkMode ? 'text-amber-400/90' : 'text-amber-800'}`}>
                  {isArabic ? h.narratorAr : h.narratorEn}
                </div>

                {/* Arabic Hadith Text */}
                <p
                  className={`text-xl md:text-2xl font-arabic leading-loose text-justify rtl:text-right ${
                    darkMode ? 'text-amber-100' : 'text-emerald-950'
                  }`}
                >
                  {h.arabicText}
                </p>

                {/* English Translation */}
                <p className={`text-xs md:text-sm leading-relaxed font-sans ${darkMode ? 'text-emerald-100/80' : 'text-slate-600'}`}>
                  {h.translationEn}
                </p>

                {/* Topics Tag List */}
                <div className="flex items-center gap-1.5 flex-wrap pt-1">
                  {(isArabic ? h.topicsAr : h.topics).map((topic, i) => (
                    <span
                      key={i}
                      className={`text-[11px] px-2 py-0.5 rounded-md border ${
                        darkMode
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      #{topic}
                    </span>
                  ))}
                </div>

                {/* Expandable Sharh / Detailed Explanation */}
                <div className={`pt-2 border-t ${darkMode ? 'border-emerald-800/40' : 'border-emerald-100'}`}>
                  <button
                    type="button"
                    onClick={() => setExpandedSharhId(isSharhExpanded ? null : h.id)}
                    className={`flex items-center justify-between w-full text-xs font-bold py-1 transition ${
                      darkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-800 hover:text-amber-950'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Sparkles className={`w-3.5 h-3.5 ${darkMode ? 'text-amber-400' : 'text-amber-600'}`} />
                      <span>{isArabic ? 'شرح الحديث والفوائد المستنبطة' : 'Hadith Explanation & Juristic Benefits'}</span>
                    </span>
                    {isSharhExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {isSharhExpanded && (
                    <div
                      className={`mt-2 p-4 rounded-xl border text-xs md:text-sm leading-relaxed space-y-2 ${
                        darkMode
                          ? 'bg-emerald-900/40 border-emerald-700/60 text-emerald-100'
                          : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      }`}
                    >
                      <div className={`font-semibold ${darkMode ? 'text-amber-400' : 'text-amber-800'}`}>
                        {isArabic ? '💡 بيان معنى الحديث:' : '💡 Commentary:'}
                      </div>
                      <p>{isArabic ? h.explanationAr : h.explanationEn}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Synced Section Notes */}
      <SyncedSectionNotes
        sectionId="knowledge"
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
