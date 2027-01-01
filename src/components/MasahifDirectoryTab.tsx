import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  HelpCircle,
  Loader2,
  MapPin,
  Minimize2,
  RefreshCw,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  HOW_TO_CHOOSE_GUIDES,
  MASAHIF_DIRECTORY,
  MushafBestUseGoal,
  MushafCategory,
  MushafDirectoryItem,
  buildMushafDirectPdfUrl,
  buildMushafEmbedUrl,
  filterMasahifDirectory,
  loadMasahifBookmarks,
  saveMasahifBookmarks,
} from '../data/masahifDirectoryData';
import { verifyArchiveIdentifier } from '../utils/studentLibraryService';
import { recordRealDownload } from '../utils/appStatsService';

interface MasahifDirectoryTabProps {
  isArabic: boolean;
  darkMode: boolean;
}

export default function MasahifDirectoryTab({
  isArabic,
  darkMode,
}: MasahifDirectoryTabProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | MushafCategory>('all');
  const [bookmarkedOnly, setBookmarkedOnly] = useState<boolean>(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => loadMasahifBookmarks());

  const [selectedGoal, setSelectedGoal] = useState<MushafBestUseGoal>('memorization');
  const [showHelper, setShowHelper] = useState<boolean>(true);

  // In-app reader state
  const [activeMushaf, setActiveMushaf] = useState<MushafDirectoryItem | null>(null);
  const [readerMode, setReaderMode] = useState<'embed' | 'pdf'>('embed');

  // Live link stability verification state (removes broken links if detected)
  const [hiddenBrokenIds, setHiddenBrokenIds] = useState<string[]>([]);
  const [verifyingLinks, setVerifyingLinks] = useState<boolean>(false);
  const [verifyReport, setVerifyReport] = useState<{
    checked: number;
    valid: number;
    removed: number;
  } | null>(null);

  useEffect(() => {
    saveMasahifBookmarks(bookmarkedIds);
  }, [bookmarkedIds]);

  const bookmarkSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const activeCatalog = useMemo(() => {
    if (hiddenBrokenIds.length === 0) return MASAHIF_DIRECTORY;
    const broken = new Set(hiddenBrokenIds);
    return MASAHIF_DIRECTORY.filter((item) => !broken.has(item.id));
  }, [hiddenBrokenIds]);

  const filteredMasahif = useMemo(
    () =>
      filterMasahifDirectory(
        activeCatalog,
        searchTerm,
        categoryFilter,
        bookmarkedOnly,
        bookmarkSet
      ),
    [activeCatalog, searchTerm, categoryFilter, bookmarkedOnly, bookmarkSet]
  );

  const singleCount = useMemo(
    () => activeCatalog.filter((m) => m.category === 'single_narration').length,
    [activeCatalog]
  );
  const comparativeCount = useMemo(
    () => activeCatalog.filter((m) => m.category === 'comparative_qiraat').length,
    [activeCatalog]
  );

  const activeGuide = useMemo(
    () =>
      HOW_TO_CHOOSE_GUIDES.find((g) => g.goal === selectedGoal) ||
      HOW_TO_CHOOSE_GUIDES[0],
    [selectedGoal]
  );

  const recommendedItems = useMemo(() => {
    const idSet = new Set(activeGuide.recommendedIds);
    return activeCatalog.filter((item) => idSet.has(item.id));
  }, [activeGuide, activeCatalog]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const openInAppReader = (item: MushafDirectoryItem) => {
    setActiveMushaf(item);
    setReaderMode('embed');
  };

  const handleVerifyStableLinks = async () => {
    setVerifyingLinks(true);
    setVerifyReport(null);
    const newlyBroken: string[] = [];
    let validCount = 0;

    // Verify in small parallel batches so UI stays fast and responsive
    const batchSize = 6;
    for (let i = 0; i < MASAHIF_DIRECTORY.length; i += batchSize) {
      const batch = MASAHIF_DIRECTORY.slice(i, i + batchSize);
      const results = await Promise.all(
        batch.map(async (item) => {
          const check = await verifyArchiveIdentifier(item.archiveIdentifier);
          return { id: item.id, valid: check.valid && check.hasPdf !== false };
        })
      );
      for (const r of results) {
        if (r.valid) validCount++;
        else newlyBroken.push(r.id);
      }
    }

    setHiddenBrokenIds(newlyBroken);
    setVerifyReport({
      checked: MASAHIF_DIRECTORY.length,
      valid: validCount,
      removed: newlyBroken.length,
    });
    setVerifyingLinks(false);
  };

  const surfaceBg = darkMode
    ? 'bg-emerald-900/55 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/75';
  const headingColor = darkMode ? 'text-amber-300' : 'text-emerald-950';
  const bodyColor = darkMode ? 'text-emerald-100/85' : 'text-slate-700';
  const mutedColor = darkMode ? 'text-emerald-200/70' : 'text-slate-500';

  return (
    <div className="space-y-6 max-w-7xl mx-auto" data-testid="masahif-directory-tab">
      {/* Hero Banner */}
      <div
        className={`p-6 rounded-3xl shadow-xl relative overflow-hidden ${
          darkMode
            ? 'bg-gradient-to-r from-emerald-900 to-emerald-950 border border-emerald-800 text-amber-50'
            : 'bg-gradient-to-r from-emerald-900 to-emerald-800 text-amber-50'
        }`}
      >
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <BookOpen className="w-64 h-64 text-amber-400" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-300">
              {isArabic
                ? 'دليل المصاحف المطبوعة والقراءات'
                : 'Directory of Printed Masahif & Qira’at'}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {isArabic
                ? 'مرجع علمي منظّم لطلبة العلم يجمع مصاحف الروايات المفردة ومصاحف القراءات المجمّعة والمعلّمة بالهامش، مع إمكانية التصفح المباشر داخل التطبيق وحفظ اختياراتك لاقتناء الطبعات المعتمدة.'
                : 'A structured academic guide for students covering individual Quranic narrations and comparative multi-Qira’at editions, complete with built-in in-app browsing and local favorites.'}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-amber-200/90 tabular-nums pt-1">
              <span>
                {isArabic
                  ? `${activeCatalog.length} طبعة موثقة ومتاحة للتصفح`
                  : `${activeCatalog.length} verified readable editions`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isArabic
                  ? `${singleCount} للروايات المفردة`
                  : `${singleCount} single narrations`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isArabic
                  ? `${comparativeCount} للقراءات المجمّعة`
                  : `${comparativeCount} comparative Qira’at`}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowHelper((v) => !v)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs inline-flex items-center gap-2 shadow-sm transition whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>{isArabic ? 'كيف أختار مصحفي؟' : 'How to Choose My Mushaf?'}</span>
            </button>

            <button
              type="button"
              onClick={handleVerifyStableLinks}
              disabled={verifyingLinks}
              className="px-3.5 py-2.5 rounded-xl bg-emerald-800/90 hover:bg-emerald-700 text-amber-200 border border-amber-400/35 text-xs font-bold inline-flex items-center gap-1.5 transition disabled:opacity-60 whitespace-nowrap"
            >
              {verifyingLinks ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              <span>
                {verifyingLinks
                  ? isArabic
                    ? 'جاري فحص الروابط...'
                    : 'Verifying...'
                  : isArabic
                  ? 'التأكد من استقرار الروابط'
                  : 'Verify Link Stability'}
              </span>
            </button>
          </div>
        </div>

        {verifyReport && (
          <div className="relative z-10 mt-4 pt-3 border-t border-emerald-700/60 text-xs text-emerald-100 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {isArabic
                ? `تم فحص ${verifyReport.checked} رابطاً خارجياً: ${verifyReport.valid} رابطاً مستقراً ويعمل داخل التطبيق${
                    verifyReport.removed > 0
                      ? `، وتم استبعاد ${verifyReport.removed} رابطاً غير مستجيب تلقائياً.`
                      : ' دون أي روابط معطلة.'
                  }`
                : `Checked ${verifyReport.checked} links: ${verifyReport.valid} stable and working (${verifyReport.removed} removed).`}
            </span>
          </div>
        )}
      </div>

      {/* Helper Widget: "كيف أختار مصحفي؟" */}
      {showHelper && (
        <section
          aria-labelledby="how-to-choose-heading"
          data-testid="how-to-choose-widget"
          className={`p-5 rounded-2xl ${surfaceBg} shadow-sm space-y-4`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <h3 id="how-to-choose-heading" className={`font-bold text-base ${headingColor}`}>
                  {isArabic ? 'أداة: كيف أختار مصحفي؟' : 'Helper: How Do I Choose My Mushaf?'}
                </h3>
                <p className={`text-xs ${mutedColor}`}>
                  {isArabic
                    ? 'حدّد هدفك القرائي ليظهر لك التوجيه العلمي والطبعات الأنسب له:'
                    : 'Select your reading goal for tailored scholarly guidance and edition picks:'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {HOW_TO_CHOOSE_GUIDES.map((guide) => {
              const active = guide.goal === selectedGoal;
              return (
                <button
                  key={guide.goal}
                  type="button"
                  onClick={() => setSelectedGoal(guide.goal)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
                    active
                      ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                      : darkMode
                      ? 'bg-emerald-950/60 text-emerald-100 border-emerald-800 hover:border-amber-500/40'
                      : 'bg-slate-50 text-emerald-900 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {isArabic ? guide.titleAr : guide.titleEn}
                </button>
              );
            })}
          </div>

          <div className={`p-4 rounded-xl ${innerBg} space-y-3`}>
            <p className={`text-xs sm:text-sm leading-relaxed ${bodyColor}`}>
              {isArabic ? activeGuide.adviceAr : activeGuide.adviceEn}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className={`text-[11px] font-bold ${mutedColor}`}>
                {isArabic ? 'مصاحف مرشحة لهذا الهدف:' : 'Recommended editions:'}
              </span>
              {recommendedItems.map((rec) => (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => openInAppReader(rec)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition inline-flex items-center gap-1.5 ${
                    darkMode
                      ? 'bg-emerald-900/70 border-amber-400/35 text-amber-200 hover:bg-emerald-800'
                      : 'bg-white border-emerald-300 text-emerald-900 hover:bg-amber-50'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                  <span>{isArabic ? rec.titleAr : rec.titleEn}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search Bar & Category Filter Tabs */}
      <div className={`p-4 sm:p-5 rounded-2xl ${surfaceBg} shadow-sm space-y-4`}>
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-amber-500 absolute right-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                isArabic
                  ? 'ابحث باسم المصحف أو الرواية (حفص، ورش، قالون، الدوري، السوسي، ضمرة...) أو دار النشر...'
                  : 'Search by Mushaf title, narration, publisher, or availability...'
              }
              className={`w-full pr-10 pl-4 py-2.5 rounded-xl text-xs sm:text-sm border transition focus:outline-none focus:border-amber-500 ${
                darkMode
                  ? 'bg-emerald-950/80 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                  : 'bg-slate-50 border-emerald-200 text-emerald-950 placeholder:text-slate-400'
              }`}
            />
          </div>

          <button
            type="button"
            data-testid="masahif-bookmarks-filter-btn"
            onClick={() => setBookmarkedOnly((v) => !v)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
              bookmarkedOnly
                ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                : darkMode
                ? 'bg-emerald-950/75 text-amber-200 border-emerald-800 hover:border-amber-500/50'
                : 'bg-amber-50 text-emerald-950 border-amber-300 hover:bg-amber-100'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${bookmarkedOnly ? 'fill-current' : ''}`} />
            <span className="tabular-nums">
              {isArabic
                ? `قائمتي / مفضلتي (${bookmarkedIds.length})`
                : `My List (${bookmarkedIds.length})`}
            </span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pt-3 border-t border-emerald-500/15"
          role="tablist"
          aria-label={isArabic ? 'تصنيف المصاحف' : 'Mushaf Categories'}
        >
          {[
            {
              id: 'all' as const,
              ar: `الكل (${activeCatalog.length})`,
              en: `All (${activeCatalog.length})`,
            },
            {
              id: 'single_narration' as const,
              ar: `الروايات المفردة (${singleCount})`,
              en: `Single Narrations (${singleCount})`,
            },
            {
              id: 'comparative_qiraat' as const,
              ar: `القراءات المجمّعة (${comparativeCount})`,
              en: `Comparative Qira’at (${comparativeCount})`,
            },
          ].map((tab) => {
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`masahif-filter-${tab.id}`}
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition whitespace-nowrap tabular-nums ${
                  active
                    ? darkMode
                      ? 'bg-emerald-800 text-amber-300 border-amber-400/50'
                      : 'bg-emerald-900 text-amber-200 border-emerald-800'
                    : darkMode
                    ? 'bg-emerald-950/50 text-emerald-100 border-emerald-800 hover:bg-emerald-800/40'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {isArabic ? tab.ar : tab.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredMasahif.length === 0 ? (
        <div className={`p-8 rounded-2xl ${surfaceBg} text-center space-y-2`}>
          <p className={`text-sm font-bold ${headingColor}`}>
            {bookmarkedOnly
              ? isArabic
                ? 'قائمتك المفضلة فارغة حالياً.'
                : 'Your saved Mushaf list is currently empty.'
              : isArabic
              ? 'لا توجد طبعات مطابقة لعبارة البحث الحالية.'
              : 'No editions match your current search query.'}
          </p>
          <p className={`text-xs ${mutedColor}`}>
            {bookmarkedOnly
              ? isArabic
                ? 'اضغط على زر «إضافة إلى قائمتي» في أي مصحف لحفظه هنا للرجوع إليه عند الاقتناء.'
                : 'Use the Bookmark button on any card to save editions to your personal list.'
              : isArabic
              ? 'جرّب مسح مربع البحث أو التبديل إلى تبويب «الكل».'
              : 'Try clearing the search bar or switching back to "All".'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMasahif.map((item) => {
            const isSaved = bookmarkSet.has(item.id);
            const categoryText =
              item.category === 'single_narration'
                ? isArabic
                  ? 'الروايات المفردة'
                  : 'Single Narration'
                : isArabic
                ? 'القراءات المجمّعة'
                : 'Comparative Qira’at';

            return (
              <article
                key={item.id}
                data-testid={`mushaf-card-${item.id}`}
                className={`p-5 rounded-2xl ${surfaceBg} shadow-sm flex flex-col justify-between gap-4 transition hover:border-amber-500/50`}
              >
                <div className="space-y-3">
                  {/* Quiet Unboxed Metadata Line */}
                  <div className="flex items-start justify-between gap-2">
                    <div className={`text-[11px] font-semibold ${mutedColor}`}>
                      <span>{categoryText}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-amber-600 dark:text-amber-400">
                        {isArabic ? item.narrationAr : item.narrationEn}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(item.id)}
                      aria-label={
                        isSaved
                          ? isArabic
                            ? 'إزالة من قائمتي'
                            : 'Remove from my list'
                          : isArabic
                          ? 'إضافة إلى قائمتي'
                          : 'Add to my list'
                      }
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                        isSaved
                          ? 'bg-amber-500 text-emerald-950 border-amber-400'
                          : darkMode
                          ? 'bg-emerald-950/60 text-emerald-200 border-emerald-800 hover:border-amber-400/50'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      <span>
                        {isSaved
                          ? isArabic
                            ? 'في قائمتي'
                            : 'Saved'
                          : isArabic
                          ? 'إضافة لقائمتي'
                          : 'Save'}
                      </span>
                    </button>
                  </div>

                  {/* Mushaf Title */}
                  <div>
                    <h3 className={`text-base font-bold leading-snug ${headingColor}`}>
                      {isArabic ? item.titleAr : item.titleEn}
                    </h3>
                    <p
                      className={`text-xs font-medium mt-1 ${
                        darkMode ? 'text-emerald-300/90' : 'text-emerald-800'
                      }`}
                    >
                      {isArabic
                        ? `دار النشر / الإصدار: ${item.publisherAr}`
                        : `Publisher: ${item.publisherEn}`}
                    </p>
                  </div>

                  {/* Features & Best Use */}
                  <div className={`p-3.5 rounded-xl ${innerBg} space-y-2`}>
                    <p className={`text-xs leading-relaxed ${bodyColor}`}>
                      {isArabic ? item.featuresAr : item.featuresEn}
                    </p>
                    <p className="text-xs font-bold text-amber-600 dark:text-amber-300">
                      {isArabic
                        ? `الاستخدام الأنسب: ${item.bestUseAr}`
                        : `Best Use: ${item.bestUseEn}`}
                    </p>
                  </div>

                  {/* Availability */}
                  <div className={`flex items-start gap-1.5 text-xs ${mutedColor}`}>
                    <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>
                      {isArabic
                        ? `الانتشار والتوفر: ${item.availabilityAr}`
                        : `Availability: ${item.availabilityEn}`}
                    </span>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-3 border-t border-emerald-500/15 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid={`open-mushaf-${item.id}`}
                    onClick={() => openInAppReader(item)}
                    className="flex-1 min-h-[40px] px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm transition whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>
                      {isArabic ? 'تصفح داخل التطبيق' : 'Browse In-App'}
                    </span>
                  </button>

                  <a
                    href={buildMushafDirectPdfUrl(item.archiveIdentifier, item.pdfFileName)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => void recordRealDownload()}
                    className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
                      darkMode
                        ? 'bg-emerald-950/75 border-emerald-700 text-amber-200 hover:bg-emerald-800'
                        : 'bg-slate-50 border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>PDF</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full-Screen In-App Mushaf Reader Modal */}
      {activeMushaf && (
        <div
          className="fixed inset-0 z-50 bg-emerald-950/95 backdrop-blur-md p-3 sm:p-5 flex flex-col gap-3"
          data-testid="masahif-inapp-reader"
        >
          <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-amber-300 font-bold text-sm sm:text-lg truncate">
                {isArabic ? activeMushaf.titleAr : activeMushaf.titleEn}
              </h3>
              <p className="text-[11px] sm:text-xs text-emerald-200/80 truncate">
                {isArabic
                  ? `${activeMushaf.narrationAr} · ${activeMushaf.publisherAr}`
                  : `${activeMushaf.narrationEn} · ${activeMushaf.publisherEn}`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Toggle between Fast BookReader Embed & Direct PDF View inside app */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-emerald-900/90 border border-emerald-700">
                <button
                  type="button"
                  onClick={() => setReaderMode('embed')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                    readerMode === 'embed'
                      ? 'bg-amber-500 text-emerald-950'
                      : 'text-emerald-100 hover:text-amber-200'
                  }`}
                >
                  {isArabic ? 'المتصفح التفاعلي' : 'Interactive Reader'}
                </button>
                <button
                  type="button"
                  onClick={() => setReaderMode('pdf')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                    readerMode === 'pdf'
                      ? 'bg-amber-500 text-emerald-950'
                      : 'text-emerald-100 hover:text-amber-200'
                  }`}
                >
                  {isArabic ? 'عارض PDF المباشر' : 'Direct PDF View'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleBookmark(activeMushaf.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 transition ${
                  bookmarkSet.has(activeMushaf.id)
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400/60'
                    : 'bg-emerald-900 text-emerald-100 border-emerald-700'
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${bookmarkSet.has(activeMushaf.id) ? 'fill-current' : ''}`}
                />
                <span>
                  {bookmarkSet.has(activeMushaf.id)
                    ? isArabic
                      ? 'في قائمتي'
                      : 'Saved'
                    : isArabic
                    ? 'حفظ'
                    : 'Save'}
                </span>
              </button>

              <a
                href={buildMushafDirectPdfUrl(
                  activeMushaf.archiveIdentifier,
                  activeMushaf.pdfFileName
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void recordRealDownload()}
                className="px-3 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-amber-200 border border-emerald-600 text-xs font-bold inline-flex items-center gap-1.5 transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{isArabic ? 'تحميل PDF' : 'Download PDF'}</span>
              </a>

              <button
                type="button"
                onClick={() => setActiveMushaf(null)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs inline-flex items-center gap-1.5 shadow transition"
              >
                <Minimize2 className="w-4 h-4" />
                <span>{isArabic ? 'إغلاق القارئ' : 'Close Reader'}</span>
              </button>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full flex-1 rounded-2xl overflow-hidden border border-amber-400/40 bg-emerald-900 shadow-2xl">
            <iframe
              key={`${activeMushaf.id}-${readerMode}`}
              src={
                readerMode === 'embed'
                  ? buildMushafEmbedUrl(activeMushaf.archiveIdentifier)
                  : buildMushafDirectPdfUrl(
                      activeMushaf.archiveIdentifier,
                      activeMushaf.pdfFileName
                    )
              }
              title={isArabic ? activeMushaf.titleAr : activeMushaf.titleEn}
              className="w-full h-full min-h-[78vh] bg-white"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
