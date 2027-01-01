import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  Info,
  Layers,
  Library,
  PlusCircle,
  ScrollText,
  Search,
  Table2,
  XCircle,
} from 'lucide-react';
import {
  SARF_CHAPTERS,
  SARF_CLASSICAL_BOOKS,
  SARF_GROUPS,
  SARF_HADITHS,
  SARF_QUIZ_QUESTIONS,
  SARF_VERBAL_PATTERNS_TABLE,
  SARF_VERSES,
  filterSarfChapters,
  type SarfGroupId,
} from '../data/sarfData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface SarfTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

type SarfView = 'chapters' | 'patterns' | 'verses' | 'hadiths' | 'books' | 'quiz';

export default function SarfTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: SarfTabProps) {
  const [view, setView] = useState<SarfView>('chapters');
  const [selectedGroup, setSelectedGroup] = useState<SarfGroupId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeChapterId, setActiveChapterId] = useState<string>(SARF_CHAPTERS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const q = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(
    () => filterSarfChapters(SARF_CHAPTERS, selectedGroup, searchQuery),
    [selectedGroup, searchQuery]
  );

  const activeChapter =
    filteredChapters.find((c) => c.id === activeChapterId) || filteredChapters[0] || null;

  const filteredVerses = useMemo(() => {
    return SARF_VERSES.filter((v) => {
      if (selectedGroup !== 'all' && v.groupId !== selectedGroup) return false;
      if (!q) return true;
      const hay = [
        v.surahRefAr,
        v.verseAr,
        v.targetWordAr,
        v.patternAr,
        v.morphologicalAnalysisAr,
        ...v.tafsirs.map((t) => `${t.mufassirAr} ${t.bookAr} ${t.explanationAr}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedGroup, q]);

  const filteredHadiths = useMemo(() => {
    return SARF_HADITHS.filter((h) => {
      if (selectedGroup !== 'all' && h.groupId !== selectedGroup) return false;
      if (!q) return true;
      return [
        h.collectionAr,
        h.hadithTextAr,
        h.targetPhraseAr,
        h.morphologicalInsightAr,
        h.commentaryAr,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [selectedGroup, q]);

  const filteredPatterns = useMemo(() => {
    if (!q) return SARF_VERBAL_PATTERNS_TABLE;
    return SARF_VERBAL_PATTERNS_TABLE.filter((r) =>
      [
        r.categoryAr,
        r.babNameAr,
        r.pastAr,
        r.presentAr,
        r.masdarAr,
        r.exampleAr,
        r.significationAr,
        r.quranExampleAr,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [q]);

  const correctQuizCount = SARF_QUIZ_QUESTIONS.filter(
    (item) => quizAnswers[item.id] === item.correctIndex
  ).length;

  return (
    <div className="space-y-6" data-testid="sarf-tab">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-2.5`}>
        <div className="flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-amber-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold">
            {isArabic
              ? 'موسوعة علم الصرف والتصريف العربي'
              : 'Encyclopedia of Arabic Morphology (Ilm al-Sarf)'}
          </h2>
        </div>
        <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
          {isArabic
            ? 'مرجع صرفي مبوّب ومفصّل مستمدّ من أمهات الكتب المعتمدة (الكتاب لسيبويه، المنصف لابن جني، الشافية وشرح الرضي، الممتع لابن عصفور، لامية الأفعال، تصريف العزّي، وشذا العرف)، مع شواهد قرآنية وتفاسيرها المشهورة وأحاديث صحيحة.'
            : 'Structured Arabic morphology reference sourced from authoritative classical texts (Sibawayh, Ibn Jinni, Ibn al-Hajib/Al-Radi, Ibn Usfur, Ibn Malik, Al-Zanjani, and Al-Hamlawi), complete with Quranic verses, major tafsirs, and verified hadiths.'}
        </p>
      </div>

      {/* Scholarly Notice */}
      <div
        className={`p-4 rounded-2xl border flex items-start gap-3 ${
          darkMode
            ? 'bg-amber-500/10 border-amber-500/35 text-amber-100'
            : 'bg-amber-50 border-amber-300 text-emerald-950'
        }`}
      >
        <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm leading-relaxed">
          <strong className="text-amber-500">
            {isArabic ? 'التوثيق والأمانة العلمية: ' : 'Scholarly Verification: '}
          </strong>
          {isArabic
            ? 'نُقلت الأوزان والقواعد والأدلة عن أمهات كتب التصريف والتفسير والحديث بأمانة مع عزو كل مسألة إلى مصدرها، وعرض خلاف البصريين والكوفيين حين وُجد، مع التنبيه عند إيراد نكتة لغوية من كتب مثل الكشاف.'
            : 'Rules, scales, and citations are drawn faithfully from classical morphology, tafsir, and hadith works, explicitly attributing disagreements and linguistic remarks.'}
        </p>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'chapters', labelAr: 'الأبواب والشروح (٧)', labelEn: 'Chapters (7)', icon: BookOpen },
          { id: 'patterns', labelAr: 'جدول الأوزان والأبواب (١٦)', labelEn: 'Verb Patterns (16)', icon: Table2 },
          { id: 'verses', labelAr: 'الآيات والتفاسير', labelEn: 'Verses & Tafsirs', icon: BookMarked },
          { id: 'hadiths', labelAr: 'الأحاديث النبوية', labelEn: 'Hadiths', icon: ScrollText },
          { id: 'books', labelAr: 'أمهات الكتب والمراجع', labelEn: 'Classical Books', icon: Library },
          { id: 'quiz', labelAr: 'اختبار ذاتي', labelEn: 'Self-Test Quiz', icon: HelpCircle },
        ].map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id as SarfView)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                active
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-900/70 text-emerald-100 border border-emerald-800 hover:bg-emerald-800'
                  : 'bg-white text-emerald-900 border border-emerald-200 hover:bg-emerald-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{isArabic ? item.labelAr : item.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Group Filter */}
      {view !== 'books' && view !== 'quiz' && (
        <div className={`p-4 rounded-2xl ${cardBg} space-y-3`}>
          <div className="relative">
            <Search className={`w-4 h-4 text-amber-500 absolute top-3 ${isArabic ? 'right-3' : 'left-3'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isArabic
                  ? 'ابحث في أبواب الصرف، الأوزان، الإعلال، الآيات، أو المراجع...'
                  : 'Search morphology chapters, patterns, I’lal, verses, or books...'
              }
              className={`w-full py-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none focus:border-amber-500 ${
                isArabic ? 'pr-9 pl-3' : 'pl-9 pr-3'
              } ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-amber-100 placeholder:text-emerald-200/40'
                  : 'bg-emerald-50/40 border-emerald-200 text-emerald-950 placeholder:text-emerald-800/50'
              }`}
            />
          </div>

          {view !== 'patterns' && (
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedGroup('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  selectedGroup === 'all'
                    ? 'bg-emerald-700 text-amber-200'
                    : darkMode
                    ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                {isArabic ? 'جميع المحاور' : 'All Topics'}
              </button>
              {SARF_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGroup(g.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    selectedGroup === g.id
                      ? 'bg-emerald-700 text-amber-200'
                      : darkMode
                      ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {isArabic ? g.titleAr : g.titleEn}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CHAPTERS VIEW */}
      {view === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Chapter List */}
          <div className="lg:col-span-4 space-y-2.5">
            {filteredChapters.map((ch) => {
              const selected = activeChapter?.id === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapterId(ch.id)}
                  className={`w-full text-start p-3.5 rounded-2xl border transition ${
                    selected
                      ? darkMode
                        ? 'bg-amber-500/15 border-amber-400 text-amber-100 shadow-sm'
                        : 'bg-amber-50 border-amber-400 text-emerald-950 shadow-sm'
                      : darkMode
                      ? 'bg-emerald-900/40 border-emerald-800 text-emerald-100 hover:bg-emerald-900/70'
                      : 'bg-white border-emerald-100 text-emerald-900 hover:bg-emerald-50/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-500">
                      {isArabic ? `الباب ${ch.order}` : `Chapter ${ch.order}`}
                    </span>
                    <span className={`text-[11px] ${mutedText}`}>
                      {isArabic
                        ? SARF_GROUPS.find((g) => g.id === ch.groupId)?.titleAr
                        : SARF_GROUPS.find((g) => g.id === ch.groupId)?.titleEn}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold mt-2 leading-snug">
                    {isArabic ? ch.titleAr : ch.titleEn}
                  </h3>
                </button>
              );
            })}
            {filteredChapters.length === 0 && (
              <div className={`p-6 rounded-2xl text-center text-xs ${cardBg} ${mutedText}`}>
                {isArabic ? 'لا توجد أبواب مطابقة للبحث.' : 'No chapters match your search.'}
              </div>
            )}
          </div>

          {/* Chapter Detail */}
          <div className="lg:col-span-8 space-y-4">
            {activeChapter && (
              <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} space-y-5`}>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-500/20 pb-4">
                  <div className="space-y-1.5">
                    <h3 className={`text-lg sm:text-xl font-bold ${headingText}`}>
                      {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
                    </h3>
                    <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                      {isArabic ? activeChapter.summaryAr : activeChapter.summaryEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onQuickAddNote(
                        isArabic
                          ? `مراجعة باب الصرف: ${activeChapter.titleAr}`
                          : `Review Sarf chapter: ${activeChapter.titleEn}`,
                        'sarf'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 border border-amber-500/30 text-xs font-bold shrink-0 transition"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'أضف للملاحظات' : 'Add Note'}</span>
                  </button>
                </div>

                {/* Primary Books Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {(isArabic ? activeChapter.primaryBooksAr : activeChapter.primaryBooksEn).map(
                    (book) => (
                      <span
                        key={book}
                        className={`text-[11px] px-2.5 py-1 rounded-lg border font-medium ${
                          darkMode
                            ? 'bg-emerald-950/80 border-emerald-800 text-amber-200'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        }`}
                      >
                        <BookMarked className="w-3 h-3 inline me-1 text-amber-500" />
                        {book}
                      </span>
                    )
                  )}
                </div>

                {/* Chapter Sections */}
                {activeChapter.sections.map((sec, sIdx) => (
                  <div key={sIdx} className={`p-4 rounded-2xl ${innerCardBg} space-y-3`}>
                    <h4 className={`text-sm sm:text-base font-bold ${headingText}`}>
                      {isArabic ? sec.headingAr : sec.headingEn}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      {isArabic ? sec.definitionAr : sec.definitionEn}
                    </p>

                    <ul className="space-y-1.5 text-xs sm:text-sm list-disc list-inside leading-relaxed">
                      {(isArabic ? sec.keyRulesAr : sec.keyRulesEn).map((rule, rIdx) => (
                        <li key={rIdx}>{rule}</li>
                      ))}
                    </ul>

                    {sec.quranNoteAr && (
                      <div
                        className={`p-3 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                          darkMode
                            ? 'bg-emerald-900/50 border-amber-500/30 text-amber-100'
                            : 'bg-amber-50/70 border-amber-300 text-emerald-950'
                        }`}
                      >
                        {isArabic ? sec.quranNoteAr : sec.quranNoteEn || sec.quranNoteAr}
                      </div>
                    )}

                    {/* Examples Table */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {sec.examples.map((ex, eIdx) => (
                        <div
                          key={eIdx}
                          className={`p-3 rounded-xl border text-xs space-y-1 ${
                            darkMode
                              ? 'bg-emerald-950/90 border-emerald-800'
                              : 'bg-white border-emerald-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-bold text-amber-500 text-sm">{ex.wordAr}</span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-[11px] font-semibold">
                              {isArabic ? `الوزن: ${ex.patternAr}` : ex.patternAr}
                            </span>
                          </div>
                          <div className={`text-[11px] ${mutedText}`}>
                            {isArabic ? `الجذر: (${ex.rootAr})` : `Root: (${ex.rootAr})`}
                          </div>
                          <p className="leading-relaxed">
                            {isArabic ? ex.analysisAr : ex.analysisEn}
                          </p>
                          <div className={`text-[10px] pt-1 border-t border-emerald-500/15 ${mutedText}`}>
                            {isArabic ? `المصدر: ${ex.sourceAr}` : ex.sourceAr}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className={`text-[11px] font-semibold pt-1 ${mutedText}`}>
                      {isArabic ? `المرجع المعتمد: ${sec.sourceBookAr}` : `Source: ${sec.sourceBookEn}`}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PATTERNS TABLE VIEW */}
      {view === 'patterns' && (
        <div className={`rounded-2xl overflow-hidden border ${cardBg}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-start">
              <thead
                className={
                  darkMode ? 'bg-emerald-950 text-amber-300' : 'bg-emerald-900 text-amber-200'
                }
              >
                <tr>
                  <th className="p-3 text-start">{isArabic ? 'التصنيف' : 'Class'}</th>
                  <th className="p-3 text-start">{isArabic ? 'الباب والوزن' : 'Pattern'}</th>
                  <th className="p-3 text-start">{isArabic ? 'الماضي / المضارع / المصدر' : 'Past / Present / Masdar'}</th>
                  <th className="p-3 text-start">{isArabic ? 'المثال' : 'Example'}</th>
                  <th className="p-3 text-start">{isArabic ? 'الدلالة والشاهد القرآني' : 'Meaning & Quranic Example'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-500/20">
                {filteredPatterns.map((row, idx) => (
                  <tr
                    key={idx}
                    className={
                      darkMode ? 'hover:bg-emerald-900/40' : 'hover:bg-emerald-50/70'
                    }
                  >
                    <td className="p-3 font-bold text-amber-500 whitespace-nowrap">
                      {isArabic ? row.categoryAr : row.categoryEn}
                    </td>
                    <td className="p-3 font-semibold">{row.babNameAr}</td>
                    <td className="p-3 whitespace-nowrap font-medium">
                      {row.pastAr} / {row.presentAr} / {row.masdarAr}
                    </td>
                    <td className="p-3 whitespace-nowrap">{row.exampleAr}</td>
                    <td className="p-3 space-y-1 min-w-[230px]">
                      <p>{isArabic ? row.significationAr : row.significationEn}</p>
                      <p className={`text-[11px] font-semibold ${mutedText}`}>
                        {row.quranExampleAr}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VERSES & TAFSIRS VIEW */}
      {view === 'verses' && (
        <div className="space-y-4">
          {filteredVerses.map((v) => (
            <div key={v.id} className={`p-5 rounded-2xl ${cardBg} space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-500 text-xs font-bold">
                  {isArabic ? v.surahRefAr : v.surahRefEn}
                </span>
                <span className={`text-xs font-semibold ${mutedText}`}>
                  {isArabic
                    ? `الجذر: (${v.rootAr}) • الوزن: ${v.patternAr}`
                    : `Root: (${v.rootAr}) • ${v.patternAr}`}
                </span>
              </div>
              <p className="text-lg sm:text-xl font-bold leading-loose text-amber-500">
                {v.verseAr}
              </p>
              <div className={`p-3 rounded-xl ${innerCardBg} text-xs sm:text-sm space-y-1`}>
                <div className="font-bold">
                  {isArabic ? `موضع الشاهد: ${v.targetWordAr} — ${v.morphologicalFormAr}` : v.targetWordAr}
                </div>
                <p className="leading-relaxed">
                  {isArabic ? v.morphologicalAnalysisAr : v.morphologicalAnalysisEn}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {v.tafsirs.map((tf, tIdx) => (
                  <div
                    key={tIdx}
                    className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                      darkMode
                        ? 'bg-emerald-950/80 border-emerald-800'
                        : 'bg-emerald-50/40 border-emerald-200'
                    }`}
                  >
                    <div className="font-bold text-amber-500">
                      {isArabic ? `${tf.mufassirAr} — ${tf.bookAr}` : `${tf.mufassirEn} — ${tf.bookEn}`}
                    </div>
                    <p className="leading-relaxed">
                      {isArabic ? tf.explanationAr : tf.explanationEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* HADITHS VIEW */}
      {view === 'hadiths' && (
        <div className="space-y-4">
          {filteredHadiths.map((h) => (
            <div key={h.id} className={`p-5 rounded-2xl ${cardBg} space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-500 text-xs font-bold">
                  {isArabic
                    ? `${h.collectionAr} (رقم ${h.hadithNumber}) • ${h.gradeAr}`
                    : `${h.collectionEn} (#${h.hadithNumber}) • ${h.gradeEn}`}
                </span>
                <span className={`text-xs font-bold ${mutedText}`}>
                  {isArabic ? `الشاهد: ${h.targetPhraseAr}` : h.targetPhraseAr}
                </span>
              </div>
              <p className="text-base sm:text-lg font-bold leading-relaxed">{h.hadithTextAr}</p>
              <div className={`p-3.5 rounded-xl ${innerCardBg} text-xs sm:text-sm space-y-1.5`}>
                <div className="font-bold text-amber-500">
                  {isArabic ? 'اللطيفة الصرفية:' : 'Morphological Insight:'}
                </div>
                <p className="leading-relaxed">
                  {isArabic ? h.morphologicalInsightAr : h.morphologicalInsightEn}
                </p>
              </div>
              <p className={`text-xs leading-relaxed ${mutedText}`}>
                <strong>{isArabic ? `${h.commentarySourceAr}: ` : 'Commentary: '}</strong>
                {isArabic ? h.commentaryAr : h.commentaryEn}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* CLASSICAL BOOKS VIEW */}
      {view === 'books' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SARF_CLASSICAL_BOOKS.map((book) => (
            <div key={book.id} className={`p-5 rounded-2xl ${cardBg} space-y-2.5`}>
              <div className="flex items-start justify-between gap-2">
                <h3 className={`text-base font-bold ${headingText}`}>
                  {isArabic ? book.titleAr : book.titleEn}
                </h3>
                <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-500 font-bold shrink-0">
                  {isArabic ? `ت ${book.deathHijri}` : book.deathHijri}
                </span>
              </div>
              <div className={`text-xs font-semibold ${mutedText}`}>
                {isArabic ? `${book.authorAr} • ${book.levelAr}` : `${book.authorEn} • ${book.levelEn}`}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">
                {isArabic ? book.descriptionAr : book.descriptionEn}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {book.keyTopicsAr.map((topic) => (
                  <span
                    key={topic}
                    className={`text-[11px] px-2 py-0.5 rounded-md border ${
                      darkMode
                        ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    }`}
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QUIZ VIEW */}
      {view === 'quiz' && (
        <div className="space-y-4">
          <div className={`p-4 rounded-2xl ${cardBg} flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-amber-500" />
              <span className="font-bold text-sm">
                {isArabic
                  ? `النتيجة: ${correctQuizCount} من ${SARF_QUIZ_QUESTIONS.length}`
                  : `Score: ${correctQuizCount} / ${SARF_QUIZ_QUESTIONS.length}`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-500 border border-amber-500/30"
            >
              {isArabic ? 'إعادة الاختبار' : 'Reset Quiz'}
            </button>
          </div>
          {SARF_QUIZ_QUESTIONS.map((item, idx) => {
            const picked = quizAnswers[item.id];
            const answered = picked !== undefined;
            const correct = picked === item.correctIndex;
            const options = isArabic ? item.optionsAr : item.optionsEn;
            return (
              <div key={item.id} className={`p-5 rounded-2xl ${cardBg} space-y-3`}>
                <h4 className="font-bold text-sm sm:text-base">
                  {idx + 1}. {isArabic ? item.questionAr : item.questionEn}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {options.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    const isRightOpt = oIdx === item.correctIndex;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [item.id]: oIdx }))
                        }
                        className={`text-start p-3 rounded-xl border text-xs sm:text-sm font-medium transition ${
                          answered && isRightOpt
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500 font-bold'
                            : answered && isPicked && !isRightOpt
                            ? 'bg-red-500/20 border-red-500 text-red-400'
                            : darkMode
                            ? 'bg-emerald-950/70 border-emerald-800 hover:border-amber-400'
                            : 'bg-emerald-50/40 border-emerald-200 hover:border-amber-500'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div
                    className={`p-3 rounded-xl border text-xs space-y-1 flex items-start gap-2 ${
                      correct
                        ? 'bg-emerald-500/10 border-emerald-500/35'
                        : 'bg-amber-500/10 border-amber-500/35'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="leading-relaxed">
                        {isArabic ? item.explanationAr : item.explanationEn}
                      </p>
                      <p className={`text-[11px] mt-1 ${mutedText}`}>
                        {isArabic ? `المرجع: ${item.sourceAr}` : item.sourceAr}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Synced Notes */}
      <SyncedSectionNotes
        sectionId="sarf"
        isArabic={isArabic}
        darkMode={darkMode}
        notes={notes}
        onToggleComplete={onToggleNoteComplete}
        onDeleteNote={onDeleteNote}
        onQuickAdd={onQuickAddNote}
        onOpenNotesTab={onOpenNotesTab}
      />
    </div>
  );
}
