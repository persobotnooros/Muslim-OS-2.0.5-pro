import React, { useState, useMemo } from 'react';
import {
  Landmark,
  Search,
  MapPin,
  BookOpen,
  ShieldCheck,
  ExternalLink,
  Calendar,
  X,
  Sparkles,
  PlusCircle,
  CheckCircle2,
  Camera,
} from 'lucide-react';
import {
  TUNISIAN_RELIGIOUS_SITES,
  TUNISIAN_REGIONS,
  TUNISIAN_SITE_CATEGORIES,
  TunisianReligiousSite,
  TunisianRegionId,
  TunisianSiteCategory,
  filterTunisianSites,
} from '../data/tunisianReligousSitesData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface TunisianShrinesTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

export const TunisianShrinesTab: React.FC<TunisianShrinesTabProps> = ({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedRegion, setSelectedRegion] = useState<TunisianRegionId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<TunisianSiteCategory | 'all'>('all');
  const [selectedSite, setSelectedSite] = useState<TunisianReligiousSite | null>(null);
  const [addedNoteSiteId, setAddedNoteSiteId] = useState<string | null>(null);
  const [brokenImageIds, setBrokenImageIds] = useState<Record<string, boolean>>({});

  const zawiyaCount = useMemo(
    () => TUNISIAN_RELIGIOUS_SITES.filter((s) => s.category === 'zawiya').length,
    []
  );
  const realPhotoCount = useMemo(
    () => TUNISIAN_RELIGIOUS_SITES.filter((s) => s.imageSourceType === 'real').length,
    []
  );

  const filteredSites = useMemo(() => {
    const list = filterTunisianSites(
      TUNISIAN_RELIGIOUS_SITES,
      searchTerm,
      selectedRegion,
      selectedCategory
    );
    if (selectedCategory === 'zawiya') {
      return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return list;
  }, [searchTerm, selectedRegion, selectedCategory]);

  const zawiyaMadaniyaSite = useMemo(
    () => TUNISIAN_RELIGIOUS_SITES.find((s) => s.id === 'ts-zawiya-madaniya') || null,
    []
  );

  const handleQuickAddSiteNote = (site: TunisianReligiousSite) => {
    const text = isArabic
      ? `زيارة وبحث: ${site.nameAr} في ${site.cityAr} (${site.categoryAr})`
      : `Visit & study: ${site.nameEn} in ${site.cityEn} (${site.categoryEn})`;
    onQuickAddNote(text, 'shrines');
    setAddedNoteSiteId(site.id);
    setTimeout(() => setAddedNoteSiteId(null), 2500);
  };

  const renderImageSourceBadge = (site: TunisianReligiousSite) => {
    const isBroken = Boolean(brokenImageIds[site.id]);
    const isAi = site.imageSourceType === 'ai' || isBroken;

    if (isAi) {
      return (
        <span
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-950/90 backdrop-blur-md text-amber-200 text-[11px] font-bold border border-amber-400/60 shadow-md"
          title={isArabic ? site.imageSourceLabelAr : site.imageSourceLabelEn}
        >
          <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
          <span>{isArabic ? 'صورة مولدة بالذكاء الاصطناعي' : 'AI-Generated Image'}</span>
        </span>
      );
    }

    return (
      <span
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/90 backdrop-blur-md text-emerald-200 text-[11px] font-bold border border-emerald-400/50 shadow-md"
        title={isArabic ? site.imageSourceLabelAr : site.imageSourceLabelEn}
      >
        <Camera className="w-3 h-3 text-emerald-300 shrink-0" />
        <span>{isArabic ? 'صورة حقيقية' : 'Real Photo'}</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div
        className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${
          darkMode
            ? 'from-emerald-950 via-teal-950 to-emerald-900 border border-emerald-800'
            : 'from-emerald-900 via-teal-900 to-emerald-800 text-amber-50'
        } shadow-xl relative overflow-hidden`}
      >
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <Landmark className="w-80 h-80 text-amber-400" />
        </div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isArabic ? 'التراث الروحي والمعماري التونسي' : 'Tunisian Spiritual & Architectural Heritage'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-100 leading-tight">
            {isArabic
              ? 'دليل المعالم الإسلامية، المقامات والزوايا الصوفية في تونس'
              : 'Directory of Islamic Landmarks, Shrines & Sufi Zawiyas in Tunisia'}
          </h2>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            {isArabic
              ? 'دليل موثق ومبوّب يجمع أعرق الجوامع التاريخية، والرباطات الساحلية، ومقامات الصحابة والعلماء الزهاد، والزوايا الصوفية في تونس (وفي مقدمتها الزاوية المدنية بقصيبة المديوني، والزوايا الشاذلية والتيجانية والقادرية والعيساوية والسلامية عبر القيروان وتونس الكبرى والساحل والجنوب). جميع الصور المولدة بالذكاء الاصطناعي موسومة بوضوح، والصور الميدانية موثقة من ويكيميديا كومنز.'
              : 'A verified catalog of historical mosques, coastal ribats, Sahabi and saint shrines, and Sufi zawiyas across Tunisia (highlighting Al-Madaniya Zawiya in Ksibet El Mediouni alongside Shadhili, Tijani, Qadiri, Issaouiyya, and Salamiyya centers). Every AI-generated illustration is explicitly labeled on the image alongside real Commons photography.'}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-amber-200/90">
            <span className="font-semibold px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-700">
              {isArabic
                ? `${TUNISIAN_RELIGIOUS_SITES.length} معلماً إسلامياً موثقاً`
                : `${TUNISIAN_RELIGIOUS_SITES.length} Verified Sites`}
            </span>
            <span className="font-semibold px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-700">
              {isArabic ? `${zawiyaCount} زاوية صوفية` : `${zawiyaCount} Sufi Zawiyas`}
            </span>
            <span className="font-semibold px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-700">
              {isArabic ? `${realPhotoCount} صورة حقيقية موثقة` : `${realPhotoCount} Verified Real Photos`}
            </span>
            {zawiyaMadaniyaSite && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('zawiya');
                  setSelectedSite(zawiyaMadaniyaSite);
                }}
                className="font-bold px-3 py-1 rounded-lg bg-amber-500 text-emerald-950 hover:bg-amber-400 transition shadow-sm"
              >
                {isArabic
                  ? 'الزاوية المدنية — قصيبة المديوني'
                  : 'Al-Madaniya Zawiya — Ksibet El Mediouni'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div
        className={`p-5 rounded-2xl ${
          darkMode ? 'bg-emerald-900/40 border border-emerald-800' : 'bg-white border border-emerald-100'
        } shadow-sm space-y-4`}
      >
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute right-3.5 top-3 w-4 h-4 text-emerald-500" />
            <input
              type="text"
              placeholder={
                isArabic
                  ? 'بحث بالاسم أو المدينة (قصيبة المديوني، الشابة، طبلبة، القيروان، توزر...)'
                  : 'Search by site name, city (Ksibet El Mediouni, Chebba, Kairouan...), governorate...'
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pr-10 pl-4 py-2.5 rounded-xl text-xs sm:text-sm border ${
                darkMode
                  ? 'bg-emerald-950/80 border-emerald-800 text-amber-100 placeholder-emerald-400/50'
                  : 'bg-slate-50 border-emerald-200 text-emerald-950 placeholder-slate-400'
              } focus:outline-none focus:border-amber-500 transition`}
            />
          </div>

          {/* Region Dropdown */}
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value as TunisianRegionId | 'all')}
              className={`px-3 py-2.5 rounded-xl text-xs font-semibold border ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-amber-200'
                  : 'bg-slate-50 border-emerald-200 text-emerald-950'
              } focus:outline-none focus:border-amber-500`}
            >
              {TUNISIAN_REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {isArabic ? r.labelAr : r.labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-emerald-500/10">
          {TUNISIAN_SITE_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count =
              cat.id === 'all'
                ? TUNISIAN_RELIGIOUS_SITES.length
                : TUNISIAN_RELIGIOUS_SITES.filter((s) => s.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
                  isActive
                    ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm font-bold'
                    : darkMode
                    ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200 hover:border-amber-500/40'
                    : 'bg-slate-50 border-emerald-100 text-emerald-900 hover:border-amber-400'
                }`}
              >
                {isArabic ? cat.labelAr : cat.labelEn} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-emerald-300/80 px-1">
        <span>
          {isArabic
            ? `عرض ${filteredSites.length} من أصل ${TUNISIAN_RELIGIOUS_SITES.length} معلماً إسلامياً موثقاً`
            : `Showing ${filteredSites.length} of ${TUNISIAN_RELIGIOUS_SITES.length} verified sites`}
        </span>
        {(searchTerm || selectedRegion !== 'all' || selectedCategory !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setSelectedRegion('all');
              setSelectedCategory('all');
            }}
            className="text-amber-500 hover:underline font-semibold"
          >
            {isArabic ? 'إعادة ضبط عوامل التصفية' : 'Reset filters'}
          </button>
        )}
      </div>

      {/* Sites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSites.map((site) => (
          <div
            key={site.id}
            className={`group rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
              site.featured
                ? darkMode
                  ? 'bg-emerald-900/70 border-2 border-amber-500/70 hover:border-amber-400'
                  : 'bg-white border-2 border-amber-400 hover:border-amber-500'
                : darkMode
                ? 'bg-emerald-900/50 border border-emerald-800 hover:border-amber-500/60'
                : 'bg-white border border-emerald-100 hover:border-amber-500/60'
            } shadow-md hover:shadow-xl flex flex-col justify-between`}
            onClick={() => setSelectedSite(site)}
          >
            <div>
              {/* Photo Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden bg-emerald-950">
                <img
                  src={site.imageUrl}
                  alt={isArabic ? site.imageAltAr : site.imageAltEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.endsWith('/icons/icon-512.png')) {
                      setBrokenImageIds((prev) => ({ ...prev, [site.id]: true }));
                      target.src = '/icons/icon-512.png';
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30" />

                {/* Top Badges on Image */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-950/85 backdrop-blur-md text-amber-300 text-[11px] font-bold border border-amber-400/40">
                    {isArabic ? site.categoryAr : site.categoryEn}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md text-white text-[11px] font-medium flex items-center gap-1 max-w-[55%] truncate">
                    <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                    <span className="truncate">{isArabic ? site.cityAr : site.cityEn}</span>
                  </span>
                </div>

                {/* Bottom Overlay: Governorate + Explicit Image Source Badge (Real vs AI-Generated) */}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="text-amber-200 text-[11px] font-medium truncate">
                    {isArabic ? site.governorateAr : site.governorateEn}
                  </span>
                  {renderImageSourceBadge(site)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-amber-500 dark:group-hover:text-amber-400 transition">
                    {isArabic ? site.nameAr : site.nameEn}
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-emerald-400/70 mt-0.5" dir={isArabic ? 'ltr' : 'rtl'}>
                    {isArabic ? site.nameEn : site.nameAr}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-300/90 font-mono bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{isArabic ? site.establishedAr : site.establishedEn}</span>
                </div>

                <p
                  className={`text-xs leading-relaxed line-clamp-3 ${
                    darkMode ? 'text-emerald-100/80' : 'text-slate-600'
                  }`}
                >
                  {isArabic ? site.descriptionAr : site.descriptionEn}
                </p>
              </div>
            </div>

            {/* Footer with Details button */}
            <div className="p-4 pt-3 border-t border-emerald-500/10 flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-400 dark:text-emerald-400 text-[11px]">
                {site.scholarlyReferencesAr.length} {isArabic ? 'مراجع تاريخية' : 'citations'}
              </span>
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 group-hover:underline">
                <span>{isArabic ? 'التفاصيل والمصادر' : 'View Details'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredSites.length === 0 && (
        <div className="text-center py-16 text-slate-500 dark:text-slate-400 space-y-3">
          <Landmark className="w-12 h-12 mx-auto text-emerald-500/40" />
          <p className="text-base font-semibold">
            {isArabic ? 'لا توجد معالم مطابقة لبحثك الحالي.' : 'No matching religious sites found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setSelectedRegion('all');
              setSelectedCategory('all');
            }}
            className="px-4 py-2 bg-amber-500 text-emerald-950 font-bold rounded-xl text-xs hover:bg-amber-400 transition"
          >
            {isArabic ? 'عرض جميع المعالم' : 'Show All Sites'}
          </button>
        </div>
      )}

      {/* Comprehensive Detail Modal */}
      {selectedSite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in overflow-y-auto">
          <div
            className={`rounded-3xl shadow-2xl max-w-2xl w-full border overflow-hidden max-h-[92vh] flex flex-col my-auto ${
              darkMode ? 'bg-slate-900 border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
            }`}
          >
            {/* Modal Image & Header */}
            <div className="relative aspect-[16/9] max-h-72 overflow-hidden bg-emerald-950 shrink-0">
              <img
                src={selectedSite.imageUrl}
                alt={isArabic ? selectedSite.imageAltAr : selectedSite.imageAltEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />

              {/* Image Provenance Label visibly stamped on modal image */}
              <div className="absolute top-4 left-4">
                {renderImageSourceBadge(selectedSite)}
              </div>

              <button
                type="button"
                onClick={() => setSelectedSite(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white transition border border-white/20"
                aria-label={isArabic ? 'إغلاق' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 space-y-1 text-white">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-500 text-emerald-950 text-xs font-extrabold">
                    {isArabic ? selectedSite.categoryAr : selectedSite.categoryEn}
                  </span>
                  <span className="text-xs text-amber-200 flex items-center gap-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {isArabic ? selectedSite.cityAr : selectedSite.cityEn} •{' '}
                      {isArabic ? selectedSite.governorateAr : selectedSite.governorateEn}
                    </span>
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">{isArabic ? selectedSite.nameAr : selectedSite.nameEn}</h3>
                <p className="text-xs text-amber-200/90 font-mono">
                  {isArabic ? selectedSite.establishedAr : selectedSite.establishedEn}
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm leading-relaxed">
              {/* Transparent Image Source Notice */}
              <div
                className={`px-4 py-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 ${
                  selectedSite.imageSourceType === 'ai'
                    ? darkMode
                      ? 'bg-amber-950/50 border-amber-700/60 text-amber-200'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                    : darkMode
                    ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                {selectedSite.imageSourceType === 'ai' ? (
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                ) : (
                  <Camera className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                <span>
                  {isArabic ? selectedSite.imageSourceLabelAr : selectedSite.imageSourceLabelEn}
                </span>
              </div>

              {/* Historical Overview */}
              <div>
                <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1.5 flex items-center gap-2 text-sm sm:text-base">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{isArabic ? 'نبذة تاريخية وتعريفية بالمعلم' : 'Historical & Architectural Overview'}</span>
                </h4>
                <p className={`p-4 rounded-xl ${darkMode ? 'bg-emerald-950/60 text-slate-200' : 'bg-slate-50 text-slate-700'}`}>
                  {isArabic ? selectedSite.descriptionAr : selectedSite.descriptionEn}
                </p>
              </div>

              {/* Spiritual & Historical Significance */}
              <div>
                <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1.5 flex items-center gap-2 text-sm sm:text-base">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{isArabic ? 'الأهمية الدينية والحضارية' : 'Spiritual & Cultural Significance'}</span>
                </h4>
                <p className={`p-4 rounded-xl ${darkMode ? 'bg-emerald-950/60 text-slate-200' : 'bg-slate-50 text-slate-700'}`}>
                  {isArabic ? selectedSite.historicalSignificanceAr : selectedSite.historicalSignificanceEn}
                </p>
              </div>

              {/* Classical Scholarly References */}
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-xs uppercase tracking-wide mb-2 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {isArabic
                      ? 'المصادر التاريخية وأمهات الكتب المعتمدة'
                      : 'Verified Classical Sources & Citations'}
                  </span>
                </h4>
                <ul className="list-disc list-inside space-y-1.5 text-xs text-emerald-800 dark:text-emerald-200 font-medium">
                  {(isArabic ? selectedSite.scholarlyReferencesAr : selectedSite.scholarlyReferencesEn).map((ref, i) => (
                    <li key={i}>{ref}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleQuickAddSiteNote(selectedSite)}
                className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-600 dark:text-amber-300 font-semibold text-xs transition border border-amber-500/40 flex items-center gap-1.5"
              >
                {addedNoteSiteId === selectedSite.id ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{isArabic ? 'تمت إضافة تذكير بالملاحظات' : 'Added to notes'}</span>
                  </>
                ) : (
                  <>
                    <PlusCircle className="w-4 h-4" />
                    <span>{isArabic ? 'إضافة تذكير في الملاحظات' : 'Add to visit notes'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedSite(null)}
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs sm:text-sm transition"
              >
                {isArabic ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Synced Notes */}
      <SyncedSectionNotes
        sectionId="shrines"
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
};
