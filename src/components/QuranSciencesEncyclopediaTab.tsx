// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  Scale,
  Search,
  Sparkles,
  Users,
  XCircle,
} from 'lucide-react';
import {
  EncyclopediaLevel,
  QURAN_ENCYCLOPEDIA_GROUPS,
  QURAN_SCIENCES_CHAPTERS,
  QuranScienceChapter,
  filterQuranChapters,
} from '../data/quranSciencesEncyclopediaData';
import { ISLAMIC_SCHOLARS } from '../data/islamicScholarsData';

const QUIZ_STORAGE_KEY = 'muslim_os_quran_enc_quiz_v1';

interface QuranSciencesEncyclopediaTabProps {
  isArabic: boolean;
  darkMode: boolean;
  focusChapterId?: string | null;
  onNavigateTab?: (tab: string, focusId?: string) => void;
}

export default function QuranSciencesEncyclopediaTab({
  isArabic,
  darkMode,
  focusChapterId,
  onNavigateTab,
}: QuranSciencesEncyclopediaTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<QuranScienceChapter['groupAr'] | 'all'>('all');
  const [studyLevel, setStudyLevel] = useState<EncyclopediaLevel>('intermediate');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(QURAN_SCIENCES_CHAPTERS[0].id);

  // Per-question user selections & saved scores
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(QUIZ_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizAnswers));
    } catch {
      // Ignore storage error
    }
  }, [quizAnswers]);

  useEffect(() => {
    if (focusChapterId && QURAN_SCIENCES_CHAPTERS.some((c) => c.id === focusChapterId)) {
      setSelectedChapterId(focusChapterId);
      setSelectedGroup('all');
      setSearchQuery('');
    }
  }, [focusChapterId]);

  const filteredChapters = useMemo(
    () => filterQuranChapters(QURAN_SCIENCES_CHAPTERS, searchQuery, selectedGroup),
    [searchQuery, selectedGroup]
  );

  const activeChapter =
    filteredChapters.find((c) => c.id === selectedChapterId) ||
    filteredChapters[0] ||
    QURAN_SCIENCES_CHAPTERS[0];

  const scholarMap = useMemo(() => new Map(ISLAMIC_SCHOLARS.map((s) => [s.id, s])), []);

  const totalQuizStats = useMemo(() => {
    let total = 0;
    let answered = 0;
    let correct = 0;
    for (const ch of QURAN_SCIENCES_CHAPTERS) {
      for (const q of ch.quiz) {
        total++;
        const choice = quizAnswers[q.id];
        if (typeof choice === 'number') {
          answered++;
          if (choice === q.correctIndex) correct++;
        }
      }
    }
    return { total, answered, correct };
  }, [quizAnswers]);

  const cardBg = darkMode
    ? 'bg-emerald-900/40 border-emerald-800/80 text-amber-50'
    : 'bg-white border-emerald-100 text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';

  return (
    <div className="space-y-6" data-testid="quran-encyclopedia-tab">
      {/* Header & Overview */}
      <div className={`rounded-2xl border p-6 shadow-md ${cardBg}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                {isArabic ? 'موسوعة علوم القرآن الكبرى (18 باباً علمياً)' : 'Grand Encyclopedia of Quranic Sciences'}
              </h2>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                {isArabic
                  ? 'مبنية على أمهات المصادر المحققة: البرهان للزركشي، الإتقان للسيوطي، مواقع العلوم للبلقيني، فنون الأفنان لابن الجوزي، المرشد الوجيز لأبي شامة، مناهل العرفان للزرقاني، ومباحث القطان.'
                  : 'Grounded in Al-Burhan (Zarkashi), Al-Itqan (Suyuti), Mawaqi al-Ulum, Funun al-Afnan, Manahil al-Irfan & Mabahith.'}
              </p>
            </div>
          </div>

          <div className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 shrink-0 ${darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
            <Award className="w-4 h-4 text-amber-500" />
            <span>
              {isArabic
                ? `الاختبار التفاعلي: ${totalQuizStats.correct} / ${totalQuizStats.total} إجابة صحيحة`
                : `Quiz Score: ${totalQuizStats.correct} / ${totalQuizStats.total}`}
            </span>
          </div>
        </div>

        {/* Search + Study Level Switcher */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-7 relative">
            <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3.5 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isArabic
                  ? 'ابحث داخل موسوعة علوم القرآن (الناسخ، المكي، أسباب النزول، الرسم العثماني، غريب القرآن...)'
                  : 'Search Quranic sciences topics, rules, scholars, or books...'
              }
              className={`w-full ps-10 pe-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-800 text-amber-50 placeholder:text-emerald-300/50'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
              }`}
            />
          </div>

          <div className="lg:col-span-5 flex items-center justify-end gap-1.5 flex-wrap">
            <span className={`text-xs font-bold ${mutedText}`}>
              {isArabic ? 'مستوى العرض:' : 'Study Level:'}
            </span>
            {(
              [
                { id: 'beginner', ar: 'مبتدئ', en: 'Beginner' },
                { id: 'intermediate', ar: 'متوسط', en: 'Intermediate' },
                { id: 'specialist', ar: 'متخصص', en: 'Specialist' },
              ] as const
            ).map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                data-testid={`quran-level-${lvl.id}`}
                onClick={() => setStudyLevel(lvl.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
                  studyLevel === lvl.id
                    ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                    : darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                {isArabic ? lvl.ar : lvl.en}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {QURAN_ENCYCLOPEDIA_GROUPS.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setSelectedGroup(grp)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
                selectedGroup === grp
                  ? 'bg-emerald-700 text-amber-100 border-amber-400'
                  : darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-900'
              }`}
            >
              {grp === 'all' ? (isArabic ? 'جميع الأبواب (18)' : 'All 18 Chapters') : grp}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: 18 Chapters Sidebar + Rich Scholarly Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Chapter List */}
        <div className="lg:col-span-4 space-y-2 max-h-[760px] overflow-y-auto pe-1">
          {filteredChapters.map((ch) => {
            const isSelected = activeChapter?.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                data-testid={`quran-chapter-${ch.id}`}
                onClick={() => setSelectedChapterId(ch.id)}
                className={`w-full text-start p-3.5 rounded-2xl border transition ${
                  isSelected
                    ? darkMode
                      ? 'bg-emerald-800/80 border-amber-400 text-amber-50 shadow-md'
                      : 'bg-emerald-900 border-amber-400 text-amber-50 shadow-md'
                    : `${cardBg} hover:border-amber-500/50`
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-amber-400">
                  <span>{isArabic ? `الباب ${ch.chapterNumber}` : `Chapter ${ch.chapterNumber}`}</span>
                  <span>{ch.groupAr}</span>
                </div>
                <div className="font-bold text-sm mt-1 leading-snug">
                  {isArabic ? ch.titleAr : ch.titleEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Chapter Details */}
        {activeChapter && (
          <div className="lg:col-span-8 space-y-5">
            <div className={`rounded-2xl border p-6 shadow-sm space-y-5 ${cardBg}`}>
              <div>
                <div className="text-xs font-bold text-amber-500">
                  {isArabic ? `الباب ${activeChapter.chapterNumber} • ${activeChapter.groupAr}` : `Chapter ${activeChapter.chapterNumber}`}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mt-1">
                  {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
                </h3>
                <p className={`text-sm mt-2 leading-relaxed ${mutedText}`}>{activeChapter.summaryAr}</p>
              </div>

              {/* Adaptive Level Summary */}
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/75 border-amber-500/40' : 'bg-amber-50/70 border-amber-200'}`}>
                <div className="flex items-center gap-2 text-xs font-bold text-amber-500 mb-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>
                    {studyLevel === 'beginner'
                      ? isArabic ? 'خلاصة المبتدئ الميسرة' : 'Beginner Summary'
                      : studyLevel === 'intermediate'
                      ? isArabic ? 'التحرير الوسطي لطالب العلم' : 'Intermediate Analysis'
                      : isArabic ? 'التحقيق العلمي للمتخصص' : 'Specialist التحقيق'}
                  </span>
                </div>
                <p className="text-sm leading-loose font-medium">{activeChapter.levelsContent[studyLevel]}</p>
              </div>

              {/* Definitions & Historical Trajectory */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className={`p-4 rounded-xl border space-y-2 ${darkMode ? 'bg-emerald-950/55 border-emerald-800' : 'bg-emerald-50/60 border-emerald-200'}`}>
                  <div className="text-xs font-bold text-amber-500">{isArabic ? 'التعريف اللغوي والاصطلاحي' : 'Definitions'}</div>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    <strong>{isArabic ? 'لغةً: ' : 'Linguistic: '}</strong>
                    {activeChapter.definitionsAr.linguistic}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    <strong>{isArabic ? 'اصطلاحاً: ' : 'Technical: '}</strong>
                    {activeChapter.definitionsAr.terminological}
                  </p>
                </div>

                <div className={`p-4 rounded-xl border space-y-2 ${darkMode ? 'bg-emerald-950/55 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-100'}`}>
                  <div className="text-xs font-bold text-amber-500">{isArabic ? 'النشأة وتطور التأليف التاريخي' : 'Historical Evolution'}</div>
                  <p className="text-xs sm:text-sm leading-relaxed">{activeChapter.historicalEvolutionAr}</p>
                </div>
              </div>

              {/* Rules & Issues */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-amber-500">
                  {isArabic ? 'الأقسام والضوابط والمسائل العلمية الدقيقة:' : 'Divisions, Rules & Scholarly Issues:'}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm list-disc list-inside">
                  {activeChapter.classificationsAndRulesAr.map((rule, idx) => (
                    <li key={idx} className="leading-relaxed">{rule}</li>
                  ))}
                  {activeChapter.detailedIssuesAr.map((iss, idx) => (
                    <li key={`iss-${idx}`} className="leading-relaxed">{iss}</li>
                  ))}
                </ul>
              </div>

              {/* Quranic Examples */}
              {activeChapter.quranExamples.map((ex, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/70 border-emerald-700' : 'bg-emerald-900 text-amber-50 border-emerald-800'}`}
                >
                  <div className="text-xs font-bold text-amber-400 mb-1">
                    {isArabic ? `الشاهد القرآني (${ex.surahAndAyah})` : ex.surahAndAyah}
                  </div>
                  <div className="text-base sm:text-lg font-arabic leading-loose text-amber-100 mb-1.5">
                    ﴿ {ex.arabicText} ﴾
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">{ex.analysisAr}</p>
                </div>
              ))}

              {/* Scholar Views & Disagreements */}
              <div className="space-y-2.5">
                <h4 className="text-sm font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{isArabic ? 'أقوال المحققين ومواضع الخلاف العلمي' : 'Scholar Views & Debates'}</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeChapter.scholarViews.map((sv, idx) => (
                    <div key={idx} className={`p-3.5 rounded-xl border text-xs sm:text-sm ${darkMode ? 'bg-emerald-950/55 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-100'}`}>
                      <div className="font-bold text-amber-500">{sv.scholarNameAr} — {sv.bookTitleAr}</div>
                      <p className="mt-1 leading-relaxed">{sv.positionAr}</p>
                    </div>
                  ))}
                </div>
                {activeChapter.disagreementsAr.map((dis, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2 ${darkMode ? 'bg-amber-950/25 border-amber-500/30' : 'bg-amber-50/70 border-amber-200'}`}>
                    <Scale className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{dis}</span>
                  </div>
                ))}
              </div>

              {/* Practical Applications & References */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-emerald-500/15 text-xs sm:text-sm">
                <div>
                  <div className="font-bold text-amber-500 mb-1.5">{isArabic ? 'التطبيقات العملية لطالب العلم:' : 'Practical Applications:'}</div>
                  <ul className="space-y-1 list-disc list-inside">
                    {activeChapter.practicalApplicationsAr.map((appItem, idx) => (
                      <li key={idx}>{appItem}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-bold text-amber-500 mb-1.5">{isArabic ? 'المراجع الأصيلة الموثقة:' : 'Canonical References:'}</div>
                  <ul className="space-y-1 list-disc list-inside">
                    {activeChapter.canonicalReferencesAr.map((ref, idx) => (
                      <li key={idx}>{ref}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Linked Scholars */}
              {activeChapter.scholarIds.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="text-xs font-bold flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isArabic ? 'مؤلفو الباب في موسوعة الأعلام:' : 'Authors & Imams:'}</span>
                  </span>
                  {activeChapter.scholarIds.map((sid) => {
                    const sc = scholarMap.get(sid);
                    if (!sc) return null;
                    return (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => onNavigateTab?.('scholars', sid)}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition ${
                          darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                        }`}
                      >
                        {sc.nameAr}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Interactive Chapter Quiz */}
              <div className={`p-5 rounded-2xl border space-y-4 ${darkMode ? 'bg-emerald-950/75 border-emerald-700' : 'bg-emerald-50/70 border-emerald-200'}`}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm sm:text-base flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-amber-500" />
                    <span>{isArabic ? 'اختبر فهمك في هذا الباب' : 'Interactive Chapter Assessment'}</span>
                  </h4>
                </div>

                {activeChapter.quiz.map((q) => {
                  const chosen = quizAnswers[q.id];
                  const answered = typeof chosen === 'number';
                  return (
                    <div key={q.id} className="space-y-2.5">
                      <p className="font-bold text-sm">{q.questionAr}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.optionsAr.map((opt, idx) => {
                          const isSelected = chosen === idx;
                          const isRight = idx === q.correctIndex;
                          let style = darkMode
                            ? 'bg-emerald-900/50 border-emerald-700 text-amber-50 hover:border-amber-400'
                            : 'bg-white border-emerald-200 text-emerald-950 hover:bg-emerald-50';
                          if (answered) {
                            if (isRight) {
                              style = 'bg-emerald-600 text-white border-emerald-400 font-bold';
                            } else if (isSelected) {
                              style = 'bg-rose-700 text-white border-rose-400';
                            }
                          }
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                              className={`text-start px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between gap-2 ${style}`}
                            >
                              <span>{opt}</span>
                              {answered && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                              {answered && isSelected && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className={`p-3 rounded-xl text-xs border ${darkMode ? 'bg-emerald-900/60 border-emerald-700 text-emerald-100' : 'bg-white border-emerald-200 text-emerald-900'}`}>
                          <strong>{isArabic ? 'التوضيح والمصدر: ' : 'Note: '}</strong>
                          {q.explanationAr} ({q.sourceAr})
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
