import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Clock,
  ExternalLink,
  Globe,
  GraduationCap,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  GOOGLE_SEARCH_SCOPES,
  SEARCH_HISTORY_STORAGE_KEY,
  SUGGESTED_TOPICS,
  addSearchHistoryItem,
  buildGoogleScholarUrl,
  buildGoogleSearchUrl,
  getScopeById,
  type SearchScopeId,
} from '../utils/googleSearchUtils';

interface GoogleSearchTabProps {
  isArabic: boolean;
  darkMode: boolean;
  lang: string;
}

export default function GoogleSearchTab({ isArabic, darkMode, lang }: GoogleSearchTabProps) {
  const [query, setQuery] = useState<string>('');
  const [scope, setScope] = useState<SearchScopeId>('all');
  const [lastSubmitted, setLastSubmitted] = useState<string>('');
  const [history, setHistory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SEARCH_HISTORY_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SEARCH_HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }, [history]);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const amberText = darkMode ? 'text-amber-300' : 'text-amber-800';

  const trimmedQuery = query.trim();
  const activeScope = getScopeById(scope);

  const primaryUrl = useMemo(
    () => buildGoogleSearchUrl(trimmedQuery, scope, lang),
    [trimmedQuery, scope, lang]
  );

  const scholarUrl = useMemo(
    () => buildGoogleScholarUrl(trimmedQuery, lang),
    [trimmedQuery, lang]
  );

  const handleSaveSearch = (value: string) => {
    const clean = value.trim();
    if (!clean) return;
    setLastSubmitted(clean);
    setHistory((prev) => addSearchHistoryItem(prev, clean));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) return;
    handleSaveSearch(trimmedQuery);
  };

  const removeHistoryItem = (item: string) => {
    setHistory((prev) => prev.filter((x) => x !== item));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6" data-testid="google-search-tab">
      {/* Main Search Card */}
      <div className={`p-6 sm:p-8 rounded-3xl ${cardBg} shadow-xl space-y-6`}>
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-emerald-950 flex items-center justify-center shadow-md shrink-0">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold">
              {isArabic ? 'ابحث هنا عن موضوع' : 'Search Any Topic Here'}
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
              {isArabic
                ? 'مرتبط مباشرةً بمحرك بحث قوقل (Google Search) مع إمكانية حصر البحث داخل المصادر الإسلامية والموسوعات العلمية الموثوقة.'
                : 'Directly connected to Google Search with optional filters for trusted Islamic libraries and encyclopedias.'}
            </p>
          </div>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleFormSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                className={`w-5 h-5 ${amberText} absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  isArabic ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isArabic
                    ? 'اكتب الموضوع هنا للبحث في قوقل (مثال: تفسير سورة الكهف، أحكام الزكاة...)'
                    : 'Type a topic to search on Google (e.g., Tafsir Surah Al-Kahf, Zakat rules...)'
                }
                aria-label={isArabic ? 'ابحث هنا عن موضوع' : 'Search topic on Google'}
                className={`w-full py-3.5 rounded-2xl border text-sm focus:outline-none focus:border-amber-500 transition ${
                  isArabic ? 'pr-11 pl-10' : 'pl-11 pr-10'
                } ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-50 placeholder:text-emerald-200/45'
                    : 'bg-emerald-50/40 border-emerald-200 text-emerald-950 placeholder:text-emerald-900/45'
                }`}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={isArabic ? 'مسح البحث' : 'Clear search'}
                  className={`p-1 rounded-full hover:bg-emerald-500/15 absolute top-1/2 -translate-y-1/2 ${
                    isArabic ? 'left-2.5' : 'right-2.5'
                  }`}
                >
                  <X className="w-4 h-4 opacity-70" />
                </button>
              )}
            </div>

            {trimmedQuery ? (
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleSaveSearch(trimmedQuery)}
                className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-sm shadow-md transition inline-flex items-center justify-center gap-2 shrink-0"
              >
                <Globe className="w-4 h-4 shrink-0" />
                <span>{isArabic ? 'ابحث في قوقل' : 'Search on Google'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="px-6 py-3.5 rounded-2xl bg-amber-500/40 text-emerald-950/60 font-bold text-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-not-allowed"
              >
                <Globe className="w-4 h-4 shrink-0" />
                <span>{isArabic ? 'ابحث في قوقل' : 'Search on Google'}</span>
              </button>
            )}
          </div>

          {lastSubmitted && (
            <p className={`text-xs ${mutedText}`}>
              {isArabic
                ? `تم حفظ «${lastSubmitted}» في سجل البحث — اضغط على «ابحث في قوقل» أو اختر أحد المصادر أدناه لفتح النتائج.`
                : `Saved "${lastSubmitted}" to your history — click "Search on Google" or pick a source below to open results.`}
            </p>
          )}
        </form>

        {/* Scope Selector Chips */}
        <div className="space-y-2.5">
          <p className={`text-xs font-bold ${amberText}`}>
            {isArabic ? 'نطاق البحث المرتبط بقوقل:' : 'Google Search Scope:'}
          </p>
          <div className="flex flex-wrap gap-2">
            {GOOGLE_SEARCH_SCOPES.map((s) => {
              const active = scope === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScope(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    active
                      ? 'bg-emerald-800 text-amber-200 border-amber-400 shadow-sm'
                      : darkMode
                      ? 'bg-emerald-950/60 text-emerald-100/85 border-emerald-800 hover:border-amber-500/50'
                      : 'bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {isArabic ? s.labelAr : s.labelEn}
                </button>
              );
            })}
          </div>
          <p className={`text-xs ${mutedText}`}>
            {isArabic ? activeScope.descriptionAr : activeScope.descriptionEn}
          </p>
        </div>

        {/* Direct Links Preview when Query is Present */}
        {trimmedQuery && (
          <div className={`p-4 rounded-2xl ${innerBg} space-y-3`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${amberText}`}>
              <Sparkles className="w-4 h-4" />
              <span>
                {isArabic
                  ? `روابط بحث قوقل المباشرة عن: «${trimmedQuery}»`
                  : `Direct Google Search Links for: "${trimmedQuery}"`}
              </span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {GOOGLE_SEARCH_SCOPES.filter((s) => s.id !== 'wikipedia_ar').map((s) => (
                <a
                  key={s.id}
                  href={buildGoogleSearchUrl(trimmedQuery, s.id, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleSaveSearch(trimmedQuery)}
                  className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition ${
                    darkMode
                      ? 'bg-emerald-900/70 border-emerald-700 hover:border-amber-400 text-amber-100'
                      : 'bg-white border-emerald-200 hover:border-amber-500 text-emerald-950 shadow-xs'
                  }`}
                >
                  <span className="truncate">{isArabic ? s.labelAr : s.labelEn}</span>
                  <ExternalLink className={`w-3.5 h-3.5 shrink-0 ${amberText}`} />
                </a>
              ))}
              <a
                href={scholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleSaveSearch(trimmedQuery)}
                className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition ${
                  darkMode
                    ? 'bg-emerald-900/70 border-emerald-700 hover:border-amber-400 text-amber-100'
                    : 'bg-white border-emerald-200 hover:border-amber-500 text-emerald-950 shadow-xs'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 truncate">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>{isArabic ? 'باحث قوقل العلمي' : 'Google Scholar'}</span>
                </span>
                <ExternalLink className={`w-3.5 h-3.5 shrink-0 ${amberText}`} />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Research Topics */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
        <h3 className={`text-base font-bold flex items-center gap-2 ${amberText}`}>
          <BookOpen className="w-5 h-5" />
          <span>{isArabic ? 'مواضيع مقترحة للبحث السريع' : 'Suggested Quick Research Topics'}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SUGGESTED_TOPICS.map((topic) => {
            const topicQuery = isArabic ? topic.queryAr : topic.queryEn;
            const topicUrl = buildGoogleSearchUrl(topicQuery, topic.defaultScope, lang);
            return (
              <div
                key={topic.id}
                className={`p-3.5 rounded-2xl border flex flex-col justify-between gap-3 ${innerBg}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setQuery(topicQuery);
                    setScope(topic.defaultScope);
                  }}
                  className="text-start font-bold text-sm leading-snug hover:underline"
                >
                  {isArabic ? topic.labelAr : topic.labelEn}
                </button>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className={mutedText}>
                    {isArabic
                      ? getScopeById(topic.defaultScope).labelAr
                      : getScopeById(topic.defaultScope).labelEn}
                  </span>
                  <a
                    href={topicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleSaveSearch(topicQuery)}
                    className={`inline-flex items-center gap-1 font-bold hover:underline ${amberText}`}
                  >
                    <span>{isArabic ? 'فتح في قوقل' : 'Open'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Searches */}
      {history.length > 0 && (
        <div className={`p-5 rounded-2xl ${cardBg} shadow-md space-y-3`}>
          <div className="flex items-center justify-between gap-2">
            <h3 className={`text-sm font-bold flex items-center gap-2 ${amberText}`}>
              <Clock className="w-4 h-4" />
              <span>{isArabic ? 'سجل عمليات البحث الأخيرة' : 'Recent Searches'}</span>
            </h3>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-xs font-semibold inline-flex items-center gap-1 text-red-600 dark:text-red-400 hover:underline"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isArabic ? 'مسح السجل' : 'Clear'}</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {history.map((item) => (
              <div
                key={item}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs ${innerBg}`}
              >
                <button
                  type="button"
                  onClick={() => setQuery(item)}
                  className="font-semibold hover:underline"
                >
                  {item}
                </button>
                <a
                  href={buildGoogleSearchUrl(item, scope, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isArabic ? `فتح بحث قوقل لـ ${item}` : `Open Google search for ${item}`}
                  className={amberText}
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => removeHistoryItem(item)}
                  aria-label={isArabic ? `حذف ${item}` : `Remove ${item}`}
                  className="opacity-60 hover:opacity-100"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
