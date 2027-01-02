// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ExternalLink,
  Library,
  Loader2,
  Quote,
  Scale,
  Search,
  Sparkles,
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

interface SmartIslamicSearchTabProps {
  isArabic: boolean;
  darkMode: boolean;
  lang: string;
  madhhab: string;
  initialQuery?: string | null;
  onNavigateTab?: (tab: string, focusId?: string) => void;
}

export default function SmartIslamicSearchTab({
  isArabic,
  darkMode,
  lang,
  madhhab,
  initialQuery,
  onNavigateTab,
}: SmartIslamicSearchTabProps) {
  const [query, setQuery] = useState(initialQuery || '');
  const [domain, setDomain] = useState<SearchDomain>('all');

  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      setQuery(initialQuery.trim());
    }
  }, [initialQuery]);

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
          ? 'يرجى ضبط عنوان الخادم من الإعدادات للوصول إلى مساعد البحث المتصل بالإنترنت.'
          : 'Configure a server URL in Settings to query the online research assistant.'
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
        setAiError(data?.error || (isArabic ? 'تعذر إتمام البحث العلمي الذكي حالياً.' : 'Research request failed.'));
      } else if (data?.research) {
        setAiResult(data.research);
      } else {
        setAiError(isArabic ? 'لم تُرجع بيانات مهيكلة صالحة.' : 'No structured result returned.');
      }
    } catch {
      setAiError(isArabic ? 'تعذر الاتصال بخادم البحث العلمي.' : 'Network error connecting to research server.');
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
                  ? `يبحث دلالياً ولغوياً بالمرادفات داخل ${totalIndexed}+ نصاً ومادةً موثقة في القرآن والتفسير والحديث والفقه (5 مذاهب) والعقيدة وعلوم القرآن والعربية والأعلام والأطلس.`
                  : `Semantic Arabic & synonym search across ${totalIndexed}+ curated entries from Quran, Hadith, Fiqh, Family, Aqidah, Quran Sciences, Scholars & Atlas.`}
              </p>
            </div>
          </div>

          <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border self-start md:self-auto ${darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
            {isArabic ? `${results.length} نتيجة مطابقة` : `${results.length} Matches`}
          </span>
        </div>

        {/* Unified Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 absolute top-1/2 -translate-y-1/2 start-4 text-amber-400" />
          <input
            type="text"
            data-testid="smart-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isArabic
                ? 'ابحث بكلمة أو جذر أو مسألة (مثال: الزواج، الصداق، الوحي، القيروان، سحنون، الناسخ والمنسوخ)...'
                : 'Search topics, terms, verses, scholars, or books...'
            }
            className={`w-full ps-12 pe-4 py-3.5 rounded-2xl border text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
              darkMode
                ? 'bg-emerald-950/80 border-emerald-700 text-amber-50 placeholder:text-emerald-300/50'
                : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
            }`}
          />
        </div>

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

      {/* Main Split: Verified Local Corpus Results + Structured Scholarly AI Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Verified Local Corpus Results */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold flex items-center gap-2">
              <Library className="w-4 h-4 text-amber-400" />
              <span>{isArabic ? 'النتائج الموثقة من نصوص وموسوعات التطبيق' : 'Verified Primary Corpus Results'}</span>
            </h3>
          </div>

          {results.length === 0 ? (
            <div className={`rounded-2xl border p-8 text-center text-sm ${cardBg}`}>
              {isArabic
                ? 'لم تظهر نتائج مطابقة تماماً في القاعدة المحلية؛ جرّب تعديل الكلمة أو استعن بمساعد البحث التوثيقي الذكي في العمود المقابل.'
                : 'No local matches found. Try simplifying terms or using the Scholarly Research Assistant.'}
            </div>
          ) : (
            results.map((item) => (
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
                    <span>{isArabic ? 'عرض في المصدر' : 'Open Source'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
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
            ))
          )}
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
                {/* Commentary / Synthesis */}
                <div className={`p-3.5 rounded-xl border ${darkMode ? 'bg-emerald-950/65 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-100'}`}>
                  <div className="text-xs font-bold text-amber-500 mb-1">
                    {isArabic ? '1. الشرح والبيان المنهجي:' : '1. Explanatory Synthesis:'}
                  </div>
                  <p className="text-xs sm:text-sm leading-loose whitespace-pre-line">{aiResult.directAnswer}</p>
                </div>

                {/* Verified Literal Quotes */}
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

                {/* Scholarly Disagreement */}
                {aiResult.scholarlyDisagreement && (
                  <div className={`p-3.5 rounded-xl border text-xs ${darkMode ? 'bg-amber-950/25 border-amber-500/30' : 'bg-amber-50 border-amber-200'}`}>
                    <div className="font-bold text-amber-500 mb-1 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5" />
                      <span>{isArabic ? '3. بيان الخلاف العلمي المعتبر:' : '3. Scholarly Disagreement:'}</span>
                    </div>
                    <p className="leading-relaxed whitespace-pre-line">{aiResult.scholarlyDisagreement}</p>
                  </div>
                )}

                {/* References */}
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

                {/* Verification Caution */}
                <div className={`p-2.5 rounded-xl border text-[11px] ${mutedText} ${darkMode ? 'border-emerald-800/70' : 'border-emerald-200'}`}>
                  <strong>{isArabic ? 'تنبيه علمي: ' : 'Verification Note: '}</strong>
                  {aiResult.verificationCaveat}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
