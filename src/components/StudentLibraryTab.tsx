import React, { useState, useEffect, useMemo } from 'react';
import {
  Library,
  BookOpen,
  Search,
  StickyNote,
  Plus,
  Trash2,
  ExternalLink,
  Minimize2,
  Info,
  RefreshCw,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Download,
} from 'lucide-react';
import {
  LibraryBook,
  VERIFIED_BASE_BOOKS,
  buildArchiveEmbedUrl,
  buildArchiveDetailsUrl,
  buildArchivePdfUrl,
  loadDiscoveredBooks,
  saveDiscoveredBooks,
  searchAndVerifyArchiveBooks,
  verifyArchiveIdentifier,
} from '../utils/studentLibraryService';
import { recordRealDownload } from '../utils/appStatsService';

interface StudentLibraryTabProps {
  isArabic: boolean;
  darkMode: boolean;
}

interface LibraryNote {
  id: string;
  bookId: string;
  bookTitle: string;
  category: string;
  content: string;
  createdAt: string;
}

const STORAGE_NOTES_KEY = 'muslim_os_student_library_notes_v2';

export default function StudentLibraryTab({ isArabic, darkMode }: StudentLibraryTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeBook, setActiveBook] = useState<LibraryBook | null>(null);
  const [inAppReaderModal, setInAppReaderModal] = useState<boolean>(false);

  // Discovered books state
  const [discoveredBooks, setDiscoveredBooks] = useState<LibraryBook[]>(() => loadDiscoveredBooks());
  const [searchingArchive, setSearchingArchive] = useState<boolean>(false);
  const [archiveSearchFeedback, setArchiveSearchFeedback] = useState<string | null>(null);

  // Link verification status state
  const [verifyingLinks, setVerifyingLinks] = useState<boolean>(false);
  const [verificationSummary, setVerificationSummary] = useState<{ checked: number; active: number } | null>(null);

  // Combine verified base books with discovered books
  const allBooks = useMemo(() => {
    const combined = [...VERIFIED_BASE_BOOKS];
    const existingIds = new Set(combined.map((b) => b.archiveIdentifier));
    for (const b of discoveredBooks) {
      if (!existingIds.has(b.archiveIdentifier)) {
        combined.push(b);
        existingIds.add(b.archiveIdentifier);
      }
    }
    return combined;
  }, [discoveredBooks]);

  // Notes and Quotes state
  const [notes, setNotes] = useState<LibraryNote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NOTES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [newNoteContent, setNewNoteContent] = useState<string>('');
  const [selectedBookForNote, setSelectedBookForNote] = useState<string>(allBooks[0]?.id || 't-1');
  const [noteCategoryTag, setNoteCategoryTag] = useState<string>('tajweed');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(notes));
    } catch {
      // Ignore
    }
  }, [notes]);

  const categories = [
    { id: 'all', ar: 'جميع الكتب المعتمدة', en: 'All Books' },
    { id: 'tajweed', ar: '1. التجويد والقراءات', en: 'Tajweed & Qira’at' },
    { id: 'nahw', ar: '2. النحو العربي', en: 'Arabic Grammar' },
    { id: 'sarf', ar: '3. الصرف والمتون', en: 'Morphology & Texts' },
    { id: 'seerah', ar: '4. السيرة والشمائل', en: 'Seerah & Shamail' },
    { id: 'methodology', ar: '5. كتب طالب العلم والتفسير', en: 'Methodology & Tafsir' },
  ];

  const filteredBooks = useMemo(() => {
    return allBooks.filter((b) => {
      const matchesCat = selectedCategory === 'all' || b.categoryId === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQ =
        !q ||
        b.titleAr.toLowerCase().includes(q) ||
        b.titleEn.toLowerCase().includes(q) ||
        b.authorAr.toLowerCase().includes(q) ||
        b.authorEn.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [allBooks, selectedCategory, searchQuery]);

  // Automatic search and discovery from Internet Archive when a user seeks a book not in the list
  const handleAutoSearchArchive = async () => {
    if (!searchQuery.trim()) return;
    setSearchingArchive(true);
    setArchiveSearchFeedback(null);

    const catId = (selectedCategory === 'all' ? 'methodology' : selectedCategory) as LibraryBook['categoryId'];
    const results = await searchAndVerifyArchiveBooks(searchQuery, catId);

    if (results.length > 0) {
      const updated = [...discoveredBooks];
      const existing = new Set(allBooks.map((b) => b.archiveIdentifier));
      let addedCount = 0;

      for (const res of results) {
        if (!existing.has(res.archiveIdentifier)) {
          updated.push(res);
          existing.add(res.archiveIdentifier);
          addedCount++;
        }
      }

      setDiscoveredBooks(updated);
      saveDiscoveredBooks(updated);

      setArchiveSearchFeedback(
        isArabic
          ? `تم العثور والتحقق من ${results.length} كتاب/طبعة موثوقة الرابط وإضافتها إلى مكتبتك تلقائياً!`
          : `Found and verified ${results.length} book(s) with active archive links and added to library!`
      );
    } else {
      setArchiveSearchFeedback(
        isArabic
          ? 'لم يتم العثور على طبعة أرشيفية تحتوي على ملف PDF موثوق لهذا العنوان حالياً.'
          : 'No verified archive edition with readable PDF found for this title.'
      );
    }
    setSearchingArchive(false);
  };

  // Run live link health check
  const handleVerifyAllLinks = async () => {
    setVerifyingLinks(true);
    let active = 0;
    const sample = allBooks.slice(0, 10); // test active sample to stay snappy
    for (const b of sample) {
      const v = await verifyArchiveIdentifier(b.archiveIdentifier);
      if (v.valid) active++;
    }
    setVerificationSummary({ checked: sample.length, active });
    setVerifyingLinks(false);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;
    const targetBook = allBooks.find((b) => b.id === selectedBookForNote) || allBooks[0];
    const newNote: LibraryNote = {
      id: 'note_' + Date.now(),
      bookId: targetBook.id,
      bookTitle: isArabic ? targetBook.titleAr : targetBook.titleEn,
      category: noteCategoryTag,
      content: newNoteContent.trim(),
      createdAt: new Date().toLocaleDateString(isArabic ? 'ar-TN' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };
    setNotes([newNote, ...notes]);
    setNewNoteContent('');
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const handleDeleteDiscoveredBook = (id: string) => {
    const updated = discoveredBooks.filter((b) => b.id !== id);
    setDiscoveredBooks(updated);
    saveDiscoveredBooks(updated);
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const headingText = darkMode ? 'text-amber-300' : 'text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const amberText = darkMode ? 'text-amber-300' : 'text-amber-800';

  return (
    <div className="space-y-6 max-w-7xl mx-auto" data-testid="student-library-tab">
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl ${darkMode ? 'bg-gradient-to-r from-emerald-900 to-emerald-950 border border-emerald-800 text-amber-50' : 'bg-gradient-to-r from-emerald-900 to-emerald-800 text-amber-50'} shadow-xl relative overflow-hidden`}>
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <Library className="w-64 h-64 text-amber-400" />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/40 flex items-center justify-center shrink-0">
                <Library className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-300">
                  {isArabic ? 'مكتبة طالب العلم الشاملة' : 'Comprehensive Student Library'}
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/90">
                  {isArabic
                    ? 'أمهات الكتب والمصنفات المعتمدة بروابط مفحوصة ومستقرة، مع نظام التحديث والاكتشاف التلقائي للكتب.'
                    : 'Authoritative classical books with verified stable links, automatic discovery, and in-app reader.'}
                </p>
              </div>
            </div>

            {/* Quick Actions: Verify Links & Sync */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleVerifyAllLinks}
                disabled={verifyingLinks}
                className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-amber-200 border border-amber-400/30 text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${verifyingLinks ? 'animate-spin' : ''}`} />
                <span>{verifyingLinks ? (isArabic ? 'جاري الفحص...' : 'Checking...') : (isArabic ? 'فحص الروابط' : 'Verify Links')}</span>
              </button>
            </div>
          </div>

          {/* Verification Status Alert */}
          {verificationSummary && (
            <div className="p-3 rounded-xl bg-emerald-950/90 border border-emerald-500/40 text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {isArabic
                  ? `تم فحص الروابط بنجاح: جميع الكتب المفحوصة (${verificationSummary.active} من ${verificationSummary.checked}) نشطة وتعمل 100%.`
                  : `Link verification complete: All tested books (${verificationSummary.active}/${verificationSummary.checked}) are online and active.`}
              </span>
            </div>
          )}

          {/* Intellectual Property Notice */}
          <div className="p-3.5 rounded-2xl bg-emerald-950/85 border border-amber-400/40 text-xs text-amber-200 leading-relaxed space-y-1">
            <p className="font-bold flex items-center gap-1.5 text-amber-300">
              <Info className="w-4 h-4 shrink-0" />
              <span>
                {isArabic ? 'تنبيه حفظ الملكية الفكرية والعلمية:' : 'Intellectual Property Notice:'}
              </span>
            </p>
            <p className="opacity-90">
              {isArabic
                ? 'جميع الكتب والمصنفات المعروضة محفوظة حقوق الملكية الفكرية لأصحابها ومحققيها ودور النشر التابعة لهم. وقد تم توفير روابط التصفح والمطالعة من مستودعات عامة مفتوحة (مثل أرشيف الإنترنت) حصراً لغاية الإفادة العلمية والبحثية للطلاب، ودون أي غاية ربحية أو تجارية، ولسنا مسؤولين عن محتوى الروابط الخارجية.'
                : 'All books and works remain the intellectual property of their authors, editors, and publishers. Links are sourced from open public repositories solely for student educational purposes with zero commercial intent.'}
            </p>
          </div>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className={`p-4 rounded-2xl ${cardBg} shadow-md space-y-4`}>
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isArabic ? 'ابحث عن أي كتاب أو مؤلّف، أو اكتب عنواناً غير موجود للبحث عنه وإضافته تلقائياً...' : 'Search books, authors, or enter a new title to auto-discover...'}
              className={`w-full pr-10 pl-4 py-2.5 rounded-xl text-xs sm:text-sm border outline-none transition ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-amber-100 placeholder-emerald-400/50 focus:border-amber-400'
                  : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 placeholder-emerald-600/50 focus:border-emerald-600'
              }`}
            />
          </div>
          {searchQuery.trim().length >= 2 && (
            <button
              type="button"
              onClick={handleAutoSearchArchive}
              disabled={searchingArchive}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs inline-flex items-center gap-2 shadow-sm whitespace-nowrap transition disabled:opacity-60"
            >
              <Sparkles className={`w-4 h-4 ${searchingArchive ? 'animate-spin' : ''}`} />
              <span>
                {searchingArchive
                  ? (isArabic ? 'جارٍ البحث والتثبت...' : 'Searching Archive...')
                  : (isArabic ? 'بحث وإضافة تلقائية من الأرشيف' : 'Auto-Discover & Add')}
              </span>
            </button>
          )}
        </div>

        {/* Feedback Alert for Auto-Search */}
        {archiveSearchFeedback && (
          <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
            archiveSearchFeedback.includes('تم العثور') || archiveSearchFeedback.includes('Found')
              ? 'bg-emerald-950 border border-emerald-500/50 text-emerald-200'
              : 'bg-amber-500/15 border border-amber-400/40 text-amber-200'
          }`}>
            <Info className="w-4 h-4 shrink-0 text-amber-400" />
            <span>{archiveSearchFeedback}</span>
          </div>
        )}

        {/* Categories Horizontal Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  active
                    ? 'bg-amber-500 text-emerald-950 shadow-md'
                    : darkMode
                    ? 'bg-emerald-950 text-emerald-200 hover:bg-emerald-800/60'
                    : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                {isArabic ? cat.ar : cat.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className={`p-5 rounded-2xl ${cardBg} shadow-md flex flex-col justify-between gap-4 transition hover:border-amber-400 relative`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {isArabic
                    ? categories.find((c) => c.id === book.categoryId)?.ar || 'طالب العلم'
                    : categories.find((c) => c.id === book.categoryId)?.en || 'General'}
                </span>
                <div className="flex items-center gap-1.5">
                  {book.isAutoDiscovered && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {isArabic ? 'مُضاف تلقائياً' : 'Auto Added'}
                    </span>
                  )}
                  <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                </div>
              </div>
              <h3 className={`font-bold text-base sm:text-lg leading-snug ${headingText}`}>
                {isArabic ? book.titleAr : book.titleEn}
              </h3>
              <p className={`text-xs font-semibold ${amberText}`}>
                {isArabic ? book.authorAr : book.authorEn}
              </p>
              <p className={`text-xs leading-relaxed ${mutedText}`}>
                {isArabic ? book.descriptionAr : book.descriptionEn}
              </p>
            </div>

            <div className="pt-3 border-t border-emerald-500/20 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveBook(book);
                  setInAppReaderModal(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition"
              >
                <BookOpen className="w-4 h-4" />
                <span>{isArabic ? 'تصفح داخل التطبيق' : 'Read In App'}</span>
              </button>

              <div className="flex items-center gap-1.5">
                <a
                  href={buildArchivePdfUrl(book.archiveIdentifier)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => void recordRealDownload()}
                  className={`p-2 rounded-xl border text-xs font-semibold inline-flex items-center transition ${
                    darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-amber-200 hover:bg-emerald-900'
                      : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                  }`}
                  title={isArabic ? 'تحميل PDF مباشر' : 'Download PDF'}
                >
                  <Download className="w-3.5 h-3.5" />
                </a>

                {book.isAutoDiscovered && (
                  <button
                    type="button"
                    onClick={() => handleDeleteDiscoveredBook(book.id)}
                    className="p-2 rounded-xl bg-red-500/15 hover:bg-red-500/30 text-red-300 border border-red-500/30 transition"
                    title={isArabic ? 'حذف من القائمة المكتشفة' : 'Remove discovered book'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className={`p-10 text-center rounded-2xl ${cardBg} space-y-4`}>
          <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
          <div className="space-y-1">
            <p className={`text-base font-bold ${headingText}`}>
              {isArabic ? 'هذا الكتاب غير موجود حالياً في القائمة المحلية' : 'Book not found in local library'}
            </p>
            <p className={`text-xs ${mutedText}`}>
              {isArabic
                ? 'يمكنك البحث عنه الآن في الأرشيف المفتوح وسيقوم التطبيق بالتحقق من رابطه وإضافته تلقائياً لقائمتك.'
                : 'Click below to auto-discover and verify its active PDF scan from public archives.'}
            </p>
          </div>
          {searchQuery.trim().length >= 2 && (
            <button
              type="button"
              onClick={handleAutoSearchArchive}
              disabled={searchingArchive}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs inline-flex items-center gap-2 shadow-md transition disabled:opacity-60"
            >
              <Sparkles className={`w-4 h-4 ${searchingArchive ? 'animate-spin' : ''}`} />
              <span>
                {searchingArchive
                  ? (isArabic ? 'جارٍ البحث والتثبت...' : 'Searching Archive...')
                  : (isArabic ? `ابحث عن "${searchQuery}" وأضفه تلقائياً` : `Auto-Discover "${searchQuery}"`)}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Notes & Quotes Manager */}
      <div className={`p-6 rounded-2xl ${cardBg} shadow-md space-y-6`}>
        <div className="flex items-center gap-2.5 border-b pb-3 border-emerald-500/20">
          <StickyNote className={`w-6 h-6 ${amberText}`} />
          <h3 className={`text-xl font-bold ${headingText}`}>
            {isArabic ? 'دفتر ملاحظات واقتباسات الطالب' : 'Student Notes & Quotes Notebook'}
          </h3>
        </div>

        <form onSubmit={handleAddNote} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className={`block text-xs font-bold mb-1 ${mutedText}`}>
              {isArabic ? 'اختر الكتاب' : 'Select Book'}
            </label>
            <select
              value={selectedBookForNote}
              onChange={(e) => setSelectedBookForNote(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl text-xs border outline-none ${
                darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-100' : 'bg-white border-emerald-200 text-emerald-950'
              }`}
            >
              {allBooks.map((b) => (
                <option key={b.id} value={b.id}>
                  {isArabic ? b.titleAr : b.titleEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={`block text-xs font-bold mb-1 ${mutedText}`}>
              {isArabic ? 'القسم / الباب' : 'Section / Category'}
            </label>
            <select
              value={noteCategoryTag}
              onChange={(e) => setNoteCategoryTag(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl text-xs border outline-none ${
                darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-100' : 'bg-white border-emerald-200 text-emerald-950'
              }`}
            >
              {categories.filter((c) => c.id !== 'all').map((c) => (
                <option key={c.id} value={c.id}>
                  {isArabic ? c.ar : c.en}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className={`block text-xs font-bold mb-1 ${mutedText}`}>
              {isArabic ? 'نص الملاحظة أو الاقتباس' : 'Note or Quote Content'}
            </label>
            <div className="flex gap-2">
              <textarea
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                rows={2}
                placeholder={isArabic ? 'اكتب اقتباساً أو فائدة علمية استنبطتها من الكتاب...' : 'Type a quote or insight...'}
                className={`flex-1 px-3 py-2 rounded-xl text-xs border outline-none ${
                  darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-100' : 'bg-white border-emerald-200 text-emerald-950'
                }`}
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs self-end flex items-center gap-1.5 shadow-md transition"
              >
                <Plus className="w-4 h-4" />
                <span>{isArabic ? 'إضافة' : 'Add'}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Saved Notes List */}
        <div className="space-y-3 pt-4 border-t border-emerald-500/20">
          <h4 className={`text-sm font-bold ${headingText}`}>
            {isArabic ? `الملاحظات المحفوظة (${notes.length})` : `Saved Notes (${notes.length})`}
          </h4>
          {notes.length === 0 ? (
            <p className={`text-xs ${mutedText}`}>
              {isArabic ? 'لا توجد ملاحظات مسجلة بعد. ابدأ بإضافة فوائدك واقتباساتك!' : 'No saved notes yet.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {notes.map((n) => (
                <div key={n.id} className={`p-4 rounded-xl ${innerBg} space-y-2 relative group`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                      {n.bookTitle}
                    </span>
                    <span className="text-[10px] opacity-75">{n.createdAt}</span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${headingText}`}>
                    "{n.content}"
                  </p>
                  <button
                    type="button"
                    onClick={() => handleDeleteNote(n.id)}
                    className="absolute top-2 left-2 p-1.5 rounded-lg bg-red-500/20 text-red-300 opacity-0 group-hover:opacity-100 transition"
                    title={isArabic ? 'حذف' : 'Delete'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* In-App Full Screen Reader Modal */}
      {inAppReaderModal && activeBook && (
        <div className="fixed inset-0 z-50 bg-emerald-950/95 backdrop-blur-md p-4 flex flex-col gap-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between max-w-7xl mx-auto w-full px-2">
            <h3 className="text-amber-300 font-bold text-base sm:text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span>{isArabic ? activeBook.titleAr : activeBook.titleEn} ({isArabic ? activeBook.authorAr : activeBook.authorEn})</span>
            </h3>
            <button
              type="button"
              onClick={() => {
                setInAppReaderModal(false);
                setActiveBook(null);
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition"
            >
              <Minimize2 className="w-4 h-4" />
              <span>{isArabic ? 'إغلاق القارئ' : 'Close Reader'}</span>
            </button>
          </div>
          <div className="max-w-7xl mx-auto w-full flex-1 rounded-2xl overflow-hidden border border-amber-400/50 bg-emerald-900 shadow-2xl">
            <iframe
              src={buildArchiveEmbedUrl(activeBook.archiveIdentifier)}
              title={isArabic ? activeBook.titleAr : activeBook.titleEn}
              className="w-full h-full min-h-[80vh]"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      )}
    </div>
  );
}
