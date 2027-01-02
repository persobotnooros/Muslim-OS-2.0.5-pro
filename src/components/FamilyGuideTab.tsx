// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, HeartHandshake, Scale, Search, Sparkles, Users } from 'lucide-react';
import {
  FAMILY_CHAPTERS,
  FAMILY_GUIDE_TOPICS,
  FIVE_SCHOOL_META,
  FamilyChapterId,
  FiveSchoolId,
  filterFamilyTopics,
} from '../data/familyGuideData';
import { ISLAMIC_SCHOLARS } from '../data/islamicScholarsData';

interface FamilyGuideTabProps {
  isArabic: boolean;
  darkMode: boolean;
  activeMadhhab: string;
  focusTopicId?: string | null;
  onNavigateTab?: (tab: string, focusId?: string) => void;
}

export default function FamilyGuideTab({
  isArabic,
  darkMode,
  activeMadhhab,
  focusTopicId,
  onNavigateTab,
}: FamilyGuideTabProps) {
  const [selectedChapter, setSelectedChapter] = useState<FamilyChapterId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSchoolFilter, setSelectedSchoolFilter] = useState<FiveSchoolId | 'all'>(() => {
    if (
      activeMadhhab === 'hanafi' ||
      activeMadhhab === 'maliki' ||
      activeMadhhab === 'shafii' ||
      activeMadhhab === 'hanbali'
    ) {
      return activeMadhhab;
    }
    return 'all';
  });

  const filteredTopics = useMemo(
    () => filterFamilyTopics(FAMILY_GUIDE_TOPICS, selectedChapter, searchQuery),
    [selectedChapter, searchQuery]
  );

  const [selectedTopicId, setSelectedTopicId] = useState<string>(FAMILY_GUIDE_TOPICS[0].id);

  useEffect(() => {
    if (focusTopicId && FAMILY_GUIDE_TOPICS.some((t) => t.id === focusTopicId)) {
      setSelectedTopicId(focusTopicId);
      setSelectedChapter('all');
    }
  }, [focusTopicId]);

  const activeTopic =
    filteredTopics.find((t) => t.id === selectedTopicId) ||
    filteredTopics[0] ||
    FAMILY_GUIDE_TOPICS[0];

  const cardBg = darkMode
    ? 'bg-emerald-900/40 border-emerald-800/80 text-amber-50'
    : 'bg-white border-emerald-100 text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const scholarMap = useMemo(() => new Map(ISLAMIC_SCHOLARS.map((s) => [s.id, s])), []);

  return (
    <div className="space-y-6" data-testid="family-guide-tab">
      {/* Header Banner */}
      <div className={`rounded-2xl border p-6 shadow-md ${cardBg}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">
                  {isArabic ? 'دليل الأسرة المسلمة — موسوعة فقه الأسرة في المذاهب الخمسة' : 'Muslim Family Guide — 5-Madhhab Encyclopedia'}
                </h2>
                <p className={`text-xs sm:text-sm ${mutedText}`}>
                  {isArabic
                    ? '12 باباً شاملاً للخطبة والزواج والحقوق والحمل والرضاعة والتربية والشقاق والطلاق والعدة والحضانة والنفقة والوصية، مع أدلة الكتاب والسنة ومواضع الاتفاق والاختلاف.'
                    : '12 documented chapters across Hanafi, Maliki, Shafi’i, Hanbali, and Dhahiri jurisprudence with Quranic & Hadith evidence.'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
              {isArabic ? `${FAMILY_GUIDE_TOPICS.length} باباً فقهياً × 5 مذاهب` : `${FAMILY_GUIDE_TOPICS.length} Chapters × 5 Schools`}
            </span>
          </div>
        </div>

        {/* Search & School Filter */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3.5 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isArabic
                  ? 'ابحث في أحكام الأسرة (الصداق، الخلع، الرضاعة، الحضانة، النفقة، الوصية...)'
                  : 'Search family topics (dowry, divorce, nursing, custody, maintenance, wills...)'
              }
              className={`w-full ps-10 pe-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-800 text-amber-50 placeholder:text-emerald-300/50'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950 placeholder:text-emerald-600/60'
              }`}
            />
          </div>

          <select
            value={selectedSchoolFilter}
            onChange={(e) => setSelectedSchoolFilter(e.target.value as FiveSchoolId | 'all')}
            aria-label={isArabic ? 'تصفية حسب المذهب الفقهي' : 'Filter by Fiqh school'}
            className={`px-3.5 py-2.5 rounded-xl border text-sm font-medium focus:outline-none ${
              darkMode
                ? 'bg-emerald-950/70 border-emerald-800 text-amber-100'
                : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
            }`}
          >
            <option value="all">{isArabic ? 'عرض مقارنة المذاهب الخمسة معاً' : 'Compare All 5 Schools'}</option>
            {FIVE_SCHOOL_META.map((s) => (
              <option key={s.id} value={s.id}>
                {isArabic ? s.nameAr : s.nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Chapters Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {FAMILY_CHAPTERS.map((ch) => {
            const active = selectedChapter === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChapter(ch.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                  active
                    ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                    : darkMode
                    ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100 hover:border-amber-500/40'
                    : 'bg-emerald-50/70 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                {isArabic ? ch.labelAr : ch.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left List of Topics */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredTopics.length === 0 ? (
            <div className={`rounded-2xl border p-6 text-center text-sm ${cardBg}`}>
              {isArabic ? 'لم يتم العثور على مسائل مطابقة لبحثك.' : 'No matching family topics found.'}
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const isSelected = activeTopic?.id === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  data-testid={`family-topic-${topic.id}`}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`w-full text-start p-4 rounded-2xl border transition ${
                    isSelected
                      ? darkMode
                        ? 'bg-emerald-800/80 border-amber-400 text-amber-50 shadow-md'
                        : 'bg-emerald-900 border-amber-400 text-amber-50 shadow-md'
                      : `${cardBg} hover:border-amber-500/50`
                  }`}
                >
                  <div className="text-xs font-bold text-amber-400 mb-1">
                    {FAMILY_CHAPTERS.find((c) => c.id === topic.chapter)?.[isArabic ? 'labelAr' : 'labelEn']}
                  </div>
                  <div className="font-bold text-sm leading-snug">
                    {isArabic ? topic.titleAr : topic.titleEn}
                  </div>
                  <div className={`text-xs mt-1.5 line-clamp-2 ${isSelected ? 'text-emerald-100/90' : mutedText}`}>
                    {isArabic ? topic.summaryAr : topic.summaryEn}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detailed Comparative View */}
        {activeTopic && (
          <div className="lg:col-span-8 space-y-4">
            <div className={`rounded-2xl border p-6 shadow-sm space-y-5 ${cardBg}`}>
              <div>
                <span className="text-xs font-bold text-amber-500 uppercase">
                  {FAMILY_CHAPTERS.find((c) => c.id === activeTopic.chapter)?.[isArabic ? 'labelAr' : 'labelEn']}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold mt-1">
                  {isArabic ? activeTopic.titleAr : activeTopic.titleEn}
                </h3>
                <p className={`text-sm mt-2 leading-relaxed ${mutedText}`}>
                  {isArabic ? activeTopic.summaryAr : activeTopic.summaryEn}
                </p>
              </div>

              {/* Primary Quran & Hadith Evidence */}
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/70 border-amber-500/30' : 'bg-amber-50/70 border-amber-200'}`}>
                <div className="flex items-center gap-2 text-xs font-bold text-amber-500 mb-1.5">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{isArabic ? 'الأدلة من الكتاب والسنة' : 'Quran & Sunnah Evidence'}</span>
                </div>
                <p className="text-sm leading-loose font-medium">
                  {isArabic ? activeTopic.evidenceQuranHadithAr : activeTopic.evidenceQuranHadithEn}
                </p>
              </div>

              {/* Agreement vs Disagreement */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/50 border-emerald-700' : 'bg-emerald-50/70 border-emerald-200'}`}>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-500 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{isArabic ? 'مواضع الاتفاق' : 'Points of Agreement'}</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">{activeTopic.agreementAr}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/50 border-amber-500/30' : 'bg-amber-50/50 border-amber-200'}`}>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-500 mb-1.5">
                    <Scale className="w-4 h-4 shrink-0" />
                    <span>{isArabic ? 'محور الخلاف الفقهي' : 'Scope of Disagreement'}</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">{activeTopic.disagreementAr}</p>
                </div>
              </div>

              {/* 5 Madhhab Comparative Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>{isArabic ? 'أقوال المذاهب الخمسة ومصادرها المعتمدة' : 'Rulings of the 5 Schools & Primary Sources'}</span>
                  </h4>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {FIVE_SCHOOL_META.filter(
                    (s) => selectedSchoolFilter === 'all' || s.id === selectedSchoolFilter
                  ).map((schoolMeta) => {
                    const op = activeTopic.opinions[schoolMeta.id];
                    const isUserPreferred = activeMadhhab === schoolMeta.id;
                    return (
                      <div
                        key={schoolMeta.id}
                        className={`p-4 rounded-xl border transition ${
                          isUserPreferred
                            ? darkMode
                              ? 'bg-emerald-800/60 border-amber-400/80'
                              : 'bg-amber-50/90 border-amber-400'
                            : darkMode
                            ? 'bg-emerald-950/55 border-emerald-800'
                            : 'bg-[#fdfbf7] border-emerald-100'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                          <span className="font-bold text-sm text-amber-500">
                            {isArabic ? op.schoolNameAr : op.schoolNameEn}
                          </span>
                          <span className={`text-[11px] font-semibold ${mutedText}`}>
                            {isArabic ? `المصدر: ${op.sourceBookAr}` : `Source: ${op.sourceBookEn}`}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed">
                          {isArabic ? op.rulingAr : op.rulingEn}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Linked Scholars */}
              {activeTopic.relatedScholarIds.length > 0 && (
                <div className={`pt-4 border-t ${darkMode ? 'border-emerald-800' : 'border-emerald-100'} flex items-center justify-between flex-wrap gap-2`}>
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span>{isArabic ? 'أعلام ومصادر ذات صلة:' : 'Related Scholars:'}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeTopic.relatedScholarIds.map((sid) => {
                      const sc = scholarMap.get(sid);
                      if (!sc) return null;
                      return (
                        <button
                          key={sid}
                          type="button"
                          onClick={() => onNavigateTab?.('scholars', sid)}
                          className={`px-3 py-1 rounded-lg border text-xs font-bold transition ${
                            darkMode
                              ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:border-amber-400'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                          }`}
                        >
                          {isArabic ? sc.nameAr : sc.nameEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
