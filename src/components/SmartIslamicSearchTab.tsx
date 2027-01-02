// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ExternalLink,
  Globe,
  Library,
  Loader2,
  Quote,
  Scale,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  SEARCH_DOMAIN_OPTIONS,
  SearchDomain,
  UnifiedSearchResult,
  expandSemanticTerms,
  getUnifiedCorpusCount,
  searchUnifiedCorpus,
} from '../utils/unifiedSearchEngine';
import { getIslamicResearchEndpoint, isNativePlatform } from '../utils/apiConfig';
import InAppBrowserModal from './InAppBrowserModal';

interface StructuredResearchResponse {
  directAnswer: string;
  verifiedQuotes: Array<{
    quoteText: string;
    sourceType: string;
    citation: string;
  }>;
  scholarlyDisagreement: string;
  references: Array<{
    bookTitle: string;
    author: string;
    chapterOrNote: string;
  }>;
  verificationCaveat: string;
}

interface ExternalIslamicSource {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  badgeAr: string;
  badgeEn: string;
  buildUrl: (encodedQuery: string) => string;
}

const EXTERNAL_ISLAMIC_SOURCES: ExternalIslamicSource[] = [
  {
    id: 'dorar',
    nameAr: 'الدرر السنية',
    nameEn: 'Al-Dorar Al-Saniyyah',
    descAr: 'تخريج الأحاديث النبوية، الموسوعة الفقهية، والعقدية والتفسيرية.',
    descEn: 'Hadith verification, jurisprudence, creed, and Tafsir encyclopedias.',
    badgeAr: 'حديث وفقه',
    badgeEn: 'Hadith & Fiqh',
    buildUrl: (q) => `https://dorar.net/hadith/search?q=${q}`,
  },
  {
    id: 'shamela',
    nameAr: 'المكتبة الشاملة',
    nameEn: 'Al-Maktaba Al-Shamela',
    descAr: 'أكبر مكتبة رقمية مجانية لكتب التراث والتفسير والفقه واللغة.',
    descEn: 'Leading classical Islamic library for Tafsir, Fiqh, Hadith, and Arabic.',
    badgeAr: 'كتب التراث',
    badgeEn: 'Classical Books',
    buildUrl: (q) => `https://shamela.ws/search?q=${q}`,
  },
  {
    id: 'islamqa',
    nameAr: 'الإسلام سؤال وجواب',
    nameEn: 'IslamQA',
    descAr: 'إجابات وفتاوى وبحوث علمية موثقة بالأدلة الشرعية.',
    descEn: 'Evidenced Q&A and academic Islamic answers.',
    badgeAr: 'فتاوى وبحوث',
    badgeEn: 'Fatawa & Q&A',
    buildUrl: (q) => `https://islamqa.info/ar/search?q=${q}`,
  },
  {
    id: 'binbaz',
    nameAr: 'موقع الإمام ابن باز',
    nameEn: 'Imam Bin Baz Official Site',
    descAr: 'فتاوى ونور على الدرب وشروح الكتب والحديث والعقيدة.',
    descEn: 'Fatawa, lessons, and commentaries on creed, Hadith, and Fiqh.',
    badgeAr: 'فتاوى وشروح',
    badgeEn: 'Fatawa & Lessons',
    buildUrl: (q) => `https://binbaz.org.sa/search?q=${q}`,
  },
  {
    id: 'sunnah',
    nameAr: 'موسوعة السنة (Sunnah.com)',
    nameEn: 'Sunnah.com',
    descAr: 'البحث في الكتب الستة والموطأ ومسند أحمد مع التخريج والترجمة.',
    descEn: 'Search the Six Books, Muwatta, and Musnad Ahmad with grades.',
    badgeAr: 'كتب السنة',
    badgeEn: 'Hadith Books',
    buildUrl: (q) => `https://sunnah.com/search?q=${q}`,
  },
  {
    id: 'islamweb',
    nameAr: 'إسلام ويب',
    nameEn: 'IslamWeb',
    descAr: 'المكتبة الإسلامية ومركز الفتوى والمقالات الشرعية.',
    descEn: 'Islamic library, fatwa archive, and scholarly articles.',
    badgeAr: 'مكتبة وفتوى',
    badgeEn: 'Library & Fatwa',
    buildUrl: (q) => `https://www.islamweb.net/ar/search/?q=${q}`,
  },
  {
    id: 'qurancomplex',
    nameAr: 'مجمع الملك فهد لطباعة المصحف',
    nameEn: 'King Fahd Quran Complex',
    descAr: 'المصاحف المعتمدة والتفاسير والترجمات والبحوث القرآنية.',
    descEn: 'Official Mushafs, Tafsir, translations, and Quranic research.',
    badgeAr: 'علوم القرآن',
    badgeEn: 'Quran Studies',
    buildUrl: (q) => `https://qurancomplex.gov.sa/?s=${q}`,
  },
  {
    id: 'google-islamic',
    nameAr: 'بحث الويب الإسلامي الموثّق',
    nameEn: 'Focused Islamic Web Search',
    descAr: 'بحث سريع مقيّد داخل أبرز المواقع العلمية الإسلامية الموثوقة.',
    descEn: 'Targeted search across verified Islamic scholarly portals.',
    badgeAr: 'بحث خارجي',
    badgeEn: 'Web Search',
    buildUrl: (q) =>
      `https://www.google.com/search?q=${q}+site%3Ashamela.ws+OR+site%3Adorar.net+OR+site%3Aislamqa.info+OR+site%3Aislamweb.net+OR+site%3Asunnah.com`,
  },
];

interface SmartIslamicSearchTabProps {
  isArabic: boolean;
  darkMode: boolean;
  lang: string;
  madhhab: string;
  initialQuery?: string | null;
  searchNonce?: number;
  onNavigateTab?: (tab: string, focusId?: string) => void;
}

export default function SmartIslamicSearchTab({
  isArabic,
  darkMode,
  lang,
  madhhab,
  initialQuery,
  searchNonce = 0,
  onNavigateTab,
}: SmartIslamicSearchTabProps) {
  const [query, setQuery] = useState(initialQuery || '');
  const [domain, setDomain] = useState<SearchDomain>('all');
  const [activeViewer, setActiveViewer] = useState<{ url: string; title: string } | null>(null);
  const resultsSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof initialQuery === 'string' && initialQuery.trim()) {
      setQuery(initialQuery.trim());
      setDomain('all');
      window.setTimeout(() => {
        resultsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }, [initialQuery, searchNonce]);

  // AI Research Assistant state
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<StructuredResearchResponse | null>(null);

  const totalIndexed = useMemo(() => getUnifiedCorpusCount(), []);
  const semanticPreview = useMemo(() => expandSemanticTerms(query), [query]);
  const results: UnifiedSearchResult[] = useMemo(
    () => searchUnifiedCorpus(query, domain, 45),
    [query, domain]
  );

  const effectiveQuery = query.trim();
  const encodedQuery = encodeURIComponent(effectiveQuery || 'أركان الإسلام');

  const handleOpenExternalInApp = (src: ExternalIslamicSource) => {
    const url = src.buildUrl(encodedQuery);
    const title = isArabic
      ? `${src.nameAr}${effectiveQuery ? ` — ${effectiveQuery}` : ''}`
      : `${src.nameEn}${effectiveQuery ? ` — ${effectiveQuery}` : ''}`;
    setActiveViewer({ url, title });
  };

  const handleRunAiResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = (aiQuery || query).trim();
    if (!trimmed || aiLoading) return;

    setAiLoading(true);
    setAiError(null);
    const endpoint = getIslamicResearchEndpoint();
    if (isNativePlatform() && endpoint.startsWith('/')) {
      setAiError(
        isArabic
          ? 'يرجى ضبط عنوان الخادم من الإعدادات للوصول إلى مساعد الذكاء الاصطناعي، ويمكنك الآن التصفح المباشر لنتائج التطبيق والمصادر الخارجية داخل التطبيق.'
          : 'Configure a server URL in Settings for the AI assistant; you can still search local content and trusted external sources inside the app.'
      );
      setAiLoading(false);
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: trimmed,
          madhhab,
          domainFocus: domain,
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(
          data?.error ||
            (isArabic
              ? 'تعذر تشغيل المساعد الذكي حالياً؛ اعتمد على نتائج التطبيق المباشرة والمصادر الخارجية الموثوقة بالأسفل.'
              : 'AI assistant is currently unavailable; use the instant in-app and external sources below.')
        );
      } else if (data?.research) {
        setAiResult(data.research);
      } else {
        setAiError(isArabic ? 'لم تُرجع بيانات مهيكلة صالحة.' : 'No structured result returned.');
      }
    } catch {
      setAiError(
        isArabic
          ? 'تعذر الاتصال بخادم الذكاء الاصطناعي؛ يمكنك متابعة البحث الداخلي وفتح المصادر الخارجية مباشرةً داخل التطبيق.'
          : 'Unable to reach AI server; you can continue searching locally and opening external sources inside the app.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/40 border-emerald-800/80 text-amber-50'
    : 'bg-white border-emerald-100 text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';

  const quickQueries = [
    'أسباب النزول',
    'الحضانة والنفقة',
    'القيروان والزيتونة',
    'الناسخ والمنسوخ',
    'شروط الصلاة والوضوء',
    'الأحرف السبعة والقراءات',
  ];

  const externalSearchCard = (
    <div
      data-testid="external-search-section"
      className={`rounded-2xl border p-5 shadow-sm space-y-3.5 ${
        results.length === 0 && effectiveQuery
          ? darkMode
            ? 'bg-sky-950/35 border-sky-400/50 text-sky-50'
            : 'bg-sky-50/70 border-sky-300 text-emerald-950'
          : cardBg
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-sky-500/15 border border-sky-400/35 text-sky-400">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold">
              {isArabic
                ? 'ثانياً: البحث الخارجي في المصادر الإسلامية الموثوقة'
                : 'Step 2: External Search in Trusted Islamic Sources'}
            </h3>
            <p className={`text-[11px] sm:text-xs ${mutedText}`}>
              {isArabic
                ? effectiveQuery
                  ? `ابحث عن «${effectiveQuery}» في أمهات المواقع العلمية — وتُفتح جميع الروابط داخل التطبيق.`
                  : 'اختر أي مصدر علمي للبحث فيه وفتحه مباشرةً داخل التطبيق.'
                : effectiveQuery
                ? `Search “${effectiveQuery}” across trusted Islamic sites — links open inside the app.`
                : 'Select any trusted Islamic source to open it directly inside the app.'}
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-400/35 text-sky-400 text-[11px] font-bold">
          {isArabic ? 'يُفتح داخل التطبيق' : 'Opens In-App'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {EXTERNAL_ISLAMIC_SOURCES.map((src) => (
          <button
            key={src.id}
            type="button"
            data-testid={`external-source-${src.id}`}
            onClick={() => handleOpenExternalInApp(src)}
            className={`text-start p-3.5 rounded-xl border transition flex items-start justify-between gap-2 group ${
              darkMode
                ? 'bg-emerald-950/65 border-emerald-800 hover:border-sky-400/60 hover:bg-emerald-900/70'
                : 'bg-[#fdfbf7] border-emerald-100 hover:border-sky-400 hover:bg-sky-50/40'
            }`}
          >
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-xs sm:text-sm text-amber-500">
                  {isArabic ? src.nameAr : src.nameEn}
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    darkMode ? 'bg-sky-900/60 text-sky-200' : 'bg-sky-100 text-sky-900'
                  }`}
                >
                  {isArabic ? src.badgeAr : src.badgeEn}
                </span>
              </div>
              <p className={`text-[11px] leading-relaxed ${mutedText}`}>
                {isArabic ? src.descAr : src.descEn}
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-sky-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6" data-testid="smart-search-tab">
      {/* Unified Search Header */}
      <div className={`rounded-2xl border p-6 shadow-md space-y-4 ${cardBg}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                {isArabic ? 'محرك البحث الإسلامي الذكي الشامل' : 'Unified Smart Islamic Search Engine'}
              </h2>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                {isArabic
                  ? `يبحث أولاً داخل ${totalIndexed}+ نصاً وموسوعةً في التطبيق، ثم في المصادر الإسلامية الخارجية الموثوقة مع فتحها داخل التطبيق.`
                  : `Searches ${totalIndexed}+ verified in-app entries first, then trusted external Islamic sources opened right inside the app.`}
              </p>
            </div>
          </div>

          <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border self-start md:self-auto ${darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
            {isArabic ? `${results.length} نتيجة داخل التطبيق` : `${results.length} In-App Matches`}
          </span>
        </div>

        {/* Unified Search Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            resultsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute top-1/2 -translate-y-1/2 start-4 text-amber-400 pointer-events-none" />
            <input
              type="text"
              data-testid="smart-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onInput={(e) => setQuery(e.currentTarget.value)}
              placeholder={
                isArabic
                  ? 'ابحث بكلمة أو جذر أو مسألة (مثال: الزواج، الصداق، الوحي، القيروان، سحنون)...'
                  : 'Search topics, terms, verses, scholars, or books...'
              }
              className={`w-full ps-12 pe-10 py-3.5 rounded-2xl border text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                darkMode
                  ? 'bg-emerald-950/80 border-emerald-700 text-amber-50 placeholder:text-emerald-300/50'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
              }`}
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={isArabic ? 'مسح البحث' : 'Clear search'}
                className="absolute top-1/2 -translate-y-1/2 end-3 text-amber-500 hover:text-amber-400 p-1 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-4 sm:px-5 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs sm:text-sm shrink-0 transition"
          >
            {isArabic ? 'بحث' : 'Search'}
          </button>
        </form>

        {/* Quick suggestions & semantic term expansion indicator */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`font-bold ${mutedText}`}>{isArabic ? 'استعلامات شائعة:' : 'Quick queries:'}</span>
          {quickQueries.map((qq) => (
            <button
              key={qq}
              type="button"
              onClick={() => setQuery(qq)}
              className={`px-2.5 py-1 rounded-lg border font-semibold transition ${
                darkMode ? 'bg-emerald-950/60 border-emerald-800 text-amber-300 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              {qq}
            </button>
          ))}
        </div>

        {query.trim().length >= 2 && semanticPreview.expandedTerms.length > semanticPreview.tokens.length && (
          <div className={`p-3 rounded-xl border text-xs flex flex-wrap items-center gap-2 ${darkMode ? 'bg-emerald-950/55 border-emerald-800' : 'bg-amber-50/70 border-amber-200'}`}>
            <span className="font-bold text-amber-500">
              {isArabic ? 'توسيع البحث الدلالي والمرادفات:' : 'Expanded semantic terms:'}
            </span>
            {semanticPreview.expandedTerms.slice(0, 8).map((term) => (
              <span key={term} className={`px-2 py-0.5 rounded border ${darkMode ? 'border-emerald-700 bg-emerald-900/50' : 'border-amber-300 bg-white'}`}>
                {term}
              </span>
            ))}
          </div>
        )}

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {SEARCH_DOMAIN_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDomain(opt.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
                domain === opt.id
                  ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                  : darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-900'
              }`}
            >
              {isArabic ? opt.labelAr : opt.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Step 1 (In-App Results First) -> Step 2 (External Trusted Sources In-App) + AI Assistant */}
      <div ref={resultsSectionRef} className="grid grid-cols-1 lg:grid-cols-12 gap-5 scroll-mt-24">
        <div className="lg:col-span-7 space-y-4">
          {/* If local results are empty, promote external search straight to top */}
          {results.length === 0 && effectiveQuery && (
            <>
              <div className={`rounded-2xl border p-4 text-xs sm:text-sm flex items-start gap-2.5 ${darkMode ? 'bg-amber-950/30 border-amber-500/40 text-amber-100' : 'bg-amber-50 border-amber-300 text-emerald-950'}`}>
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  {isArabic
                    ? `لم تظهر نتائج مطابقة لـ «${effectiveQuery}» داخل التطبيق — انتقلنا تلقائياً لعرض البحث الخارجي في المصادر الإسلامية الموثوقة (وتُفتح الروابط داخل التطبيق).`
                    : `No exact local matches for “${effectiveQuery}” — displaying trusted external Islamic sources below (they open right inside the app).`}
                </span>
              </div>
              {externalSearchCard}
            </>
          )}

          {/* Step 1: Verified Local Corpus Results */}
          {(results.length > 0 || !effectiveQuery) && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold flex items-center gap-2">
                  <Library className="w-4 h-4 text-amber-400" />
                  <span>
                    {isArabic
                      ? 'أولاً: النتائج الموثقة من داخل التطبيق'
                      : 'Step 1: Verified In-App Results'}
                  </span>
                </h3>
                <span className={`text-xs font-mono ${mutedText}`}>{results.length}</span>
              </div>

              {results.map((item) => (
                <div key={item.id} className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 shadow-sm ${cardBg}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-amber-500">
                        {isArabic ? item.domainLabelAr : item.domainLabelEn}
                      </span>
                      <h4 className="text-base font-bold mt-0.5">{item.titleAr}</h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigateTab?.(item.targetTab, item.focusId)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold flex items-center gap-1 shrink-0 whitespace-nowrap"
                    >
                      <span>{isArabic ? 'عرض في المصدر' : 'Open In App'}</span>
                      <BookOpen className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Primary Original Quote / Text */}
                  <div className={`p-3 rounded-xl border text-xs sm:text-sm leading-relaxed ${darkMode ? 'bg-emerald-950/70 border-emerald-800 text-amber-50' : 'bg-emerald-50/60 border-emerald-200 text-emerald-950'}`}>
                    <strong className="text-amber-500">{isArabic ? 'النص والأصل: ' : 'Text: '}</strong>
                    {item.primaryTextAr}
                  </div>

                  {/* Commentary / Notes */}
                  <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                    <strong className={darkMode ? 'text-emerald-100' : 'text-emerald-900'}>
                      {isArabic ? 'البيان والشرح: ' : 'Explanation: '}
                    </strong>
                    {item.commentaryAr}
                  </p>

                  {/* Exact Attribution */}
                  <div className={`pt-2 border-t border-emerald-500/15 text-[11px] flex flex-wrap gap-x-4 gap-y-1 ${mutedText}`}>
                    <span><strong className="text-amber-500">{isArabic ? 'المرجع: ' : 'Book: '}</strong>{item.bookTitleAr}</span>
                    <span><strong className="text-amber-500">{isArabic ? 'المؤلف: ' : 'Author: '}</strong>{item.authorAr}</span>
                    <span><strong className="text-amber-500">{isArabic ? 'التوثيق: ' : 'Citation: '}</strong>{item.citationNoteAr}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 2: External Trusted Islamic Sources (after local results) */}
          {(results.length > 0 || !effectiveQuery) && externalSearchCard}
        </div>

        {/* Structured AI Scholarly Research Assistant */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`rounded-2xl border p-5 shadow-sm space-y-4 ${cardBg}`}>
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold">
                  {isArabic ? 'مساعد البحث الإسلامي التوثيقي' : 'Scholarly Research Assistant'}
                </h3>
                <p className={`text-[11px] ${mutedText}`}>
                  {isArabic
                    ? 'يفصل الاقتباس النصي الموثق عن الشرح، ويعرض الخلاف المعتبر، ولا يختلق أرقام صفحات.'
                    : 'Separates verified textual quotes from commentary, lists scholarly disagreements, never invents citations.'}
                </p>
              </div>
            </div>

            <form onSubmit={handleRunAiResearch} className="space-y-2.5">
              <textarea
                rows={3}
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder={
                  isArabic
                    ? 'اكتب سؤالك العلمي أو الفقهي الدقيق هنا (أو اتركه فارغاً لاستخدام عبارة البحث بالأعلى)...'
                    : 'Enter a scholarly, Quranic, Hadith, or comparative Fiqh question...'
                }
                className={`w-full p-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                  darkMode
                    ? 'bg-emerald-950/70 border-emerald-800 text-amber-50 placeholder:text-emerald-300/50'
                    : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
                }`}
              />
              <button
                type="submit"
                disabled={aiLoading || (!aiQuery.trim() && !query.trim())}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-emerald-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
              >
                {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BookOpen className="w-4 h-4" />}
                <span>{aiLoading ? (isArabic ? 'جاري التحقيق والتخريج...' : 'Researching...') : (isArabic ? 'بحث علمي موثّق بالذكاء الاصطناعي' : 'Run Verified Research')}</span>
              </button>
            </form>

            {aiError && (
              <div className="p-3 rounded-xl border border-rose-500/40 bg-rose-500/10 text-xs flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{aiError}</span>
              </div>
            )}

            {aiResult && (
              <div className="space-y-3.5 pt-2 border-t border-emerald-500/15">
                <div className={`p-3.5 rounded-xl border ${darkMode ? 'bg-emerald-950/65 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-100'}`}>
                  <div className="text-xs font-bold text-amber-500 mb-1">
                    {isArabic ? '1. الشرح والبيان المنهجي:' : '1. Explanatory Synthesis:'}
                  </div>
                  <p className="text-xs sm:text-sm leading-loose whitespace-pre-line">{aiResult.directAnswer}</p>
                </div>

                {aiResult.verifiedQuotes?.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <Quote className="w-3.5 h-3.5" />
                      <span>{isArabic ? '2. النصوص والاقتباسات المباشرة المميزة:' : '2. Verified Primary Quotes:'}</span>
                    </div>
                    {aiResult.verifiedQuotes.map((vq, idx) => (
                      <div key={idx} className={`p-3 rounded-xl border text-xs ${darkMode ? 'bg-emerald-950/75 border-emerald-700' : 'bg-emerald-50 border-emerald-200'}`}>
                        <p className="font-semibold leading-relaxed">«{vq.quoteText}»</p>
                        <div className={`mt-1 text-[11px] ${mutedText}`}>
                          {vq.sourceType} — {vq.citation}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {aiResult.scholarlyDisagreement && (
                  <div className={`p-3.5 rounded-xl border text-xs ${darkMode ? 'bg-amber-950/25 border-amber-500/30' : 'bg-amber-50 border-amber-200'}`}>
                    <div className="font-bold text-amber-500 mb-1 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5" />
                      <span>{isArabic ? '3. بيان الخلاف العلمي المعتبر:' : '3. Scholarly Disagreement:'}</span>
                    </div>
                    <p className="leading-relaxed whitespace-pre-line">{aiResult.scholarlyDisagreement}</p>
                  </div>
                )}

                {aiResult.references?.length > 0 && (
                  <div className="space-y-1.5 text-xs">
                    <div className="font-bold text-amber-500">{isArabic ? '4. المصادر والمراجع الموصى بمراجعتها:' : '4. Verified References:'}</div>
                    {aiResult.references.map((r, i) => (
                      <div key={i} className={`p-2 rounded-lg border ${darkMode ? 'bg-emerald-950/50 border-emerald-800' : 'bg-white border-emerald-100'}`}>
                        <span className="font-bold">{r.bookTitle}</span> — {r.author}
                        <div className={`text-[11px] ${mutedText}`}>{r.chapterOrNote}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div className={`p-2.5 rounded-xl border text-[11px] ${mutedText} ${darkMode ? 'border-emerald-800/70' : 'border-emerald-200'}`}>
                  <strong>{isArabic ? 'تنبيه علمي: ' : 'Verification Note: '}</strong>
                  {aiResult.verificationCaveat}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* In-App External Link Viewer Modal */}
      <InAppBrowserModal
        url={activeViewer?.url || null}
        title={activeViewer?.title || ''}
        isArabic={isArabic}
        darkMode={darkMode}
        onClose={() => setActiveViewer(null)}
      />
    </div>
  );
}
