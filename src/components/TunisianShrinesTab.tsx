import React, { useState } from 'react';
import { Landmark, Search, MapPin, BookOpen, ShieldCheck, Compass, Sparkles, Filter, ExternalLink } from 'lucide-react';
import { TUNISIAN_RELIGIOUS_SITES, TunisianReligiousSite } from '../data/tunisianReligousSitesData';
import { SyncedSectionNotes } from './SyncedSectionNotes';

interface TunisianShrinesTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: any[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (section: string, text: string) => void;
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
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSite, setSelectedSite] = useState<TunisianReligiousSite | null>(null);

  const cities = Array.from(new Set(TUNISIAN_RELIGIOUS_SITES.map(s => s.cityAr)));
  const categories = Array.from(new Set(TUNISIAN_RELIGIOUS_SITES.map(s => s.category)));

  const filteredSites = TUNISIAN_RELIGIOUS_SITES.filter(site => {
    const matchesSearch = 
      site.nameAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      site.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      site.cityAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      site.descriptionAr.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCity = selectedCity === 'all' || site.cityAr === selectedCity;
    const matchesCategory = selectedCategory === 'all' || site.category === selectedCategory;

    return matchesSearch && matchesCity && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl bg-gradient-to-r ${darkMode ? 'from-emerald-950 to-teal-950 border border-emerald-800' : 'from-emerald-900 to-teal-900 text-amber-50'} shadow-xl relative overflow-hidden`}>
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <Landmark className="w-72 h-72 text-amber-400" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
            {isArabic ? 'التراث الروحي والمعماري التونسي' : 'Tunisian Spiritual Heritage'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 text-amber-100">
            {isArabic ? 'المقامات، الزوايا، والأماكن الدينية في تونس' : 'Shrines, Zawiyas & Religious Sites in Tunisia'}
          </h2>
          <p className="text-sm text-emerald-100/90 mt-2 leading-relaxed">
            {isArabic
              ? 'دليل موثق ومبوب لأبرز المعالم الإسلامية، المساجد التاريخية، رباطات الساحل، ومقامات الأولياء الصالحين والزوايا الصوفية في الجمهورية التونسية، مأخوذة من أمهات المصادر والمراجع الموثوقة.'
              : 'Verified directory of major Islamic landmarks, historical mosques, coastal ribats, and saint shrines in Tunisia.'}
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className={`p-4 rounded-2xl ${darkMode ? 'bg-emerald-900/40 border border-emerald-800' : 'bg-white border border-emerald-100'} shadow-sm space-y-4`}>
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute right-3.5 top-3 w-4 h-4 text-emerald-500" />
            <input
              type="text"
              placeholder={isArabic ? 'بحث في المعالم، المدن، أو الأولياء...' : 'Search sites, cities, or saints...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pr-10 pl-4 py-2 rounded-xl text-sm border ${
                darkMode
                  ? 'bg-emerald-950/80 border-emerald-800 text-amber-100 placeholder-emerald-400/50'
                  : 'bg-slate-50 border-emerald-200 text-emerald-950 placeholder-slate-400'
              } focus:outline-none focus:border-amber-500`}
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border ${
                darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-200' : 'bg-slate-50 border-emerald-200 text-emerald-950'
              }`}
            >
              <option value="all">{isArabic ? 'كل المدن التونسية' : 'All Cities'}</option>
              {cities.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border ${
                darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-200' : 'bg-slate-50 border-emerald-200 text-emerald-950'
              }`}
            >
              <option value="all">{isArabic ? 'جميع التصنيفات' : 'All Categories'}</option>
              <option value="mosque">{isArabic ? 'مساجد تاريخية' : 'Mosques'}</option>
              <option value="shrine">{isArabic ? 'مقامات وأضرحة' : 'Shrines'}</option>
              <option value="zawiya">{isArabic ? 'زوايا صوفية' : 'Zawiyas'}</option>
              <option value="ribat">{isArabic ? 'رباطات إسلامية' : 'Ribats'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSites.map(site => (
          <div
            key={site.id}
            onClick={() => setSelectedSite(site)}
            className={`p-5 rounded-2xl cursor-pointer transition hover:-translate-y-1 ${
              darkMode
                ? 'bg-emerald-900/50 border border-emerald-800 hover:border-amber-500/50'
                : 'bg-white border border-emerald-100 hover:border-amber-500/50'
            } shadow-md flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-500 dark:text-amber-300 text-xs font-bold border border-amber-500/30">
                  {site.categoryAr}
                </span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{site.cityAr}</span>
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {isArabic ? site.nameAr : site.nameEn}
              </h3>
              <p className={`text-xs leading-relaxed mb-4 line-clamp-3 ${darkMode ? 'text-emerald-100/80' : 'text-slate-600'}`}>
                {isArabic ? site.descriptionAr : site.descriptionEn}
              </p>
            </div>

            <div className="pt-3 border-t border-emerald-500/10 flex items-center justify-between text-xs text-amber-600 dark:text-amber-400 font-semibold">
              <span className="truncate max-w-[200px]" title={site.established}>
                {site.established}
              </span>
              <span className="inline-flex items-center gap-1">
                <span>{isArabic ? 'التفاصيل والمصادر' : 'Details & Sources'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredSites.length === 0 && (
        <div className="text-center py-12 text-slate-500 dark:text-slate-400">
          <p>{isArabic ? 'لا توجد نتائج مطابقة لبحثك.' : 'No matching religious sites found.'}</p>
        </div>
      )}

      {/* Detail Modal */}
      {selectedSite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className={`rounded-2xl shadow-2xl max-w-2xl w-full border overflow-hidden max-h-[90vh] flex flex-col ${
            darkMode ? 'bg-slate-900 border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
          }`}>
            <div className="bg-gradient-to-r from-emerald-700 to-teal-800 p-6 text-white relative">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded bg-amber-500/25 text-amber-300 text-xs font-bold border border-amber-400/30">
                  {selectedSite.categoryAr}
                </span>
                <span className="text-xs text-emerald-200 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedSite.cityAr}</span>
                </span>
              </div>
              <h3 className="text-2xl font-bold">{selectedSite.nameAr}</h3>
              <p className="text-xs text-emerald-200 mt-1 font-mono">{selectedSite.established}</p>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{isArabic ? 'نبذة تاريخية وتعريفية' : 'Historical Overview'}</span>
                </h4>
                <p className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                  {selectedSite.descriptionAr}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isArabic ? 'الأهمية التاريخية والروحية' : 'Historical & Spiritual Significance'}</span>
                </h4>
                <p className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                  {selectedSite.historicalSignificanceAr}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800">
                <h4 className="font-bold text-emerald-800 dark:text-emerald-300 text-xs mb-2 uppercase tracking-wide">
                  {isArabic ? 'المصادر والمراجع المعتمدة (أمهات الكتب)' : 'Verified References'}
                </h4>
                <ul className="list-disc list-inside space-y-1 text-xs text-emerald-700 dark:text-emerald-300">
                  {selectedSite.scholarlyReferences.map((ref, i) => (
                    <li key={i}>{ref}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-center bg-slate-50 dark:bg-slate-900/80">
              <button
                onClick={() => setSelectedSite(null)}
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition"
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
