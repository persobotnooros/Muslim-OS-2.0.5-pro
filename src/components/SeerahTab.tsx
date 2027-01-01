import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Compass,
  GraduationCap,
  HelpCircle,
  Info,
  Library,
  PlusCircle,
  Search,
  Shield,
  XCircle,
} from 'lucide-react';
import {
  SEERAH_BATTLES,
  SEERAH_BOOKS,
  SEERAH_CHAPTERS,
  SEERAH_ERAS,
  SEERAH_QUIZ,
  SEERAH_TIMELINE,
  filterSeerahChapters,
  type SeerahEraId,
} from '../data/seerahData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface SeerahTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

type SeerahView = 'chapters' | 'timeline' | 'battles' | 'books' | 'quiz';

export default function SeerahTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: SeerahTabProps) {
  const [view, setView] = useState<SeerahView>('chapters');
  const [eraFilter, setEraFilter] = useState<SeerahEraId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';
  const amberText = darkMode ? 'text-amber-300' : 'text-amber-800';

  const filteredChapters = useMemo(
    () => filterSeerahChapters(SEERAH_CHAPTERS, eraFilter, searchQuery),
    [eraFilter, searchQuery]
  );

  const correctQuizCount = SEERAH_QUIZ.filter(
    (item) => quizAnswers[item.id] === item.correctIndex
  ).length;

  return (
    <div className="space-y-6" data-testid="seerah-tab">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-2.5`}>
        <div className="flex items-center gap-2.5">
          <Compass className={`w-6 h-6 ${amberText} shrink-0`} />
          <h2 className="text-xl sm:text-2xl font-bold">
            {isArabic
              ? 'موسوعة السيرة النبوية الشريفة ﷺ'
              : 'Encyclopedia of the Prophetic Seerah ﷺ'}
          </h2>
        </div>
        <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
          {isArabic
            ? 'دراسة زمنية وموضوعية مفصّلة لسيرة خير الأنام ﷺ من ما قبل البعثة إلى الوفاة والشمائل المحمدية، موثّقة من أمهات الكتب (ابن هشام، ابن سعد، الطبري، الصحيحين، الشفا للقاضي عياض، زاد المعاد، البداية والنهاية لابن كثير، والرحيق المختوم).'
            : 'Chronological and thematic biography of Prophet Muhammad ﷺ grounded strictly in classical sources: Ibn Hisham, Ibn Sa’d, al-Tabari, Sahihayn, al-Shifa (Qadi Iyad), Zad al-Ma’ad, Ibn Kathir, and al-Rahiq al-Makhtum.'}
        </p>
      </div>

      {/* Verification Note */}
      <div
        className={`p-4 rounded-2xl border flex items-start gap-3 ${
          darkMode
            ? 'bg-amber-500/10 border-amber-500/35 text-amber-100'
            : 'bg-amber-50 border-amber-300 text-emerald-950'
        }`}
      >
        <Info className={`w-5 h-5 ${amberText} shrink-0 mt-0.5`} />
        <p className="text-xs sm:text-sm leading-relaxed">
          <strong className={`${amberText}`}>
            {isArabic ? 'ضابط التوثيق التاريخي: ' : 'Historical Verification: '}
          </strong>
          {isArabic
            ? 'اعتُمد على الروايات الصحيحة والمشهورة في كتب السيرة والحديث مع الإشارة إلى مواطن الخلاف اليسير في التواريخ (مثل ٩ أو ١٢ ربيع الأول) دون جزم بلا برهان أو اختلاق أي واقعة.'
            : 'Relies on authentic and established Seerah reports, transparently noting minor classical date variations without fabricating details.'}
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'chapters', labelAr: 'فصول السيرة المفصلة (٨)', labelEn: 'Chapters (8)', icon: BookOpen },
          { id: 'timeline', labelAr: 'الخط الزمني (١٥ محطة)', labelEn: 'Timeline', icon: CalendarDays },
          { id: 'battles', labelAr: 'جدول الغزوات والعهود', labelEn: 'Campaigns & Treaties', icon: Shield },
          { id: 'books', labelAr: 'أمهات كتب السيرة', labelEn: 'Classical Books', icon: Library },
          { id: 'quiz', labelAr: 'اختبار ذاتي', labelEn: 'Quiz', icon: HelpCircle },
        ].map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id as SeerahView)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                active
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-900/70 text-emerald-100 border border-emerald-800'
                  : 'bg-white text-emerald-900 border border-emerald-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{isArabic ? item.labelAr : item.labelEn}</span>
            </button>
          );
        })}
      </div>

      {view === 'chapters' && (
        <>
          <div className={`p-4 rounded-2xl ${cardBg} space-y-3`}>
            <div className="relative">
              <Search className={`w-4 h-4 ${amberText} absolute top-3 ${isArabic ? 'right-3' : 'left-3'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isArabic
                    ? 'ابحث في أحداث السيرة (الوحي، الحبشة، الإسراء، الهجرة، بدر، فتح مكة...)'
                    : 'Search Seerah events...'
                }
                className={`w-full py-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none focus:border-amber-500 ${
                  isArabic ? 'pr-9 pl-3' : 'pl-9 pr-3'
                } ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-amber-100'
                    : 'bg-emerald-50/40 border-emerald-200 text-emerald-950'
                }`}
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setEraFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  eraFilter === 'all'
                    ? 'bg-emerald-700 text-amber-200'
                    : darkMode
                    ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                {isArabic ? 'جميع المراحل' : 'All Eras'}
              </button>
              {SEERAH_ERAS.map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setEraFilter(era.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    eraFilter === era.id
                      ? 'bg-emerald-700 text-amber-200'
                      : darkMode
                      ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {isArabic ? era.titleAr : era.titleEn}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredChapters.map((ch) => {
              const era = SEERAH_ERAS.find((e) => e.id === ch.eraId);
              return (
                <article key={ch.id} className={`p-5 sm:p-6 rounded-2xl ${cardBg} space-y-4`}>
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-emerald-500/20 pb-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className={`px-2.5 py-0.5 rounded bg-amber-500/20 ${amberText} text-xs font-bold`}>
                          {isArabic ? era?.titleAr : era?.titleEn}
                        </span>
                        <span className={`text-xs font-semibold ${mutedText}`}>{ch.dateLabelAr}</span>
                      </div>
                      <h3 className={`text-lg sm:text-xl font-bold ${headingText}`}>
                        {isArabic ? ch.titleAr : ch.titleEn}
                      </h3>
                      <p className={`text-xs sm:text-sm ${mutedText}`}>{ch.summaryAr}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onQuickAddNote(
                          isArabic ? `مراجعة السيرة النبوية: ${ch.titleAr}` : `Review Seerah: ${ch.titleEn}`,
                          'seerah'
                        )
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/20 ${amberText} border border-amber-500/30 text-xs font-bold shrink-0`}
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>{isArabic ? 'حفظ للمراجعة' : 'Save Note'}</span>
                    </button>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm leading-relaxed list-disc list-inside">
                    {ch.detailsAr.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>

                  {(ch.quranRefAr || ch.hadithRefAr) && (
                    <div className={`p-4 rounded-xl ${innerCardBg} space-y-2 text-xs sm:text-sm`}>
                      {ch.quranRefAr && (
                        <div>
                          <div className={`font-bold ${amberText}`}>{ch.quranRefAr}</div>
                          {ch.quranTafsirAr && <p className="mt-1 leading-relaxed">{ch.quranTafsirAr}</p>}
                        </div>
                      )}
                      {ch.hadithRefAr && (
                        <div className={`pt-2 ${ch.quranRefAr ? 'border-t border-emerald-500/15' : ''}`}>
                          <strong className={`${amberText}`}>{isArabic ? 'الدليل من السنة: ' : 'Hadith: '}</strong>
                          {ch.hadithRefAr}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="space-y-1">
                    <h4 className={`text-xs font-bold ${amberText}`}>
                      {isArabic ? 'الدروس والعبر التربوية:' : 'Key Lessons:'}
                    </h4>
                    <ul className="list-disc list-inside text-xs sm:text-sm space-y-1">
                      {ch.lessonsAr.map((l, i) => (
                        <li key={i}>{l}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={`text-[11px] font-semibold pt-2 border-t border-emerald-500/15 ${mutedText}`}>
                    <BookMarked className={`w-3.5 h-3.5 inline me-1 ${amberText}`} />
                    {isArabic ? 'المصادر المعتمدة: ' : 'Sources: '}
                    {ch.sourcesAr.join(' • ')}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {view === 'timeline' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} space-y-3`}>
          {SEERAH_TIMELINE.map((item, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-3 ${innerCardBg}`}
            >
              <span className={`px-3 py-1 rounded-lg bg-amber-500/20 ${amberText} text-xs font-extrabold whitespace-nowrap w-fit`}>
                {item.yearAr}
              </span>
              <div className="flex-1 space-y-0.5">
                <div className="font-bold text-sm">{item.eventAr}</div>
                <div className={`text-xs ${mutedText}`}>{item.significanceAr}</div>
              </div>
              <span className={`text-[11px] font-semibold whitespace-nowrap ${mutedText}`}>
                {item.sourceAr}
              </span>
            </div>
          ))}
        </div>
      )}

      {view === 'battles' && (
        <div className={`rounded-2xl overflow-hidden border ${cardBg}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-start">
              <thead className={darkMode ? 'bg-emerald-950 text-amber-300' : 'bg-emerald-900 text-amber-200'}>
                <tr>
                  <th className="p-3 text-start">{isArabic ? 'الغزوة / العهد' : 'Event'}</th>
                  <th className="p-3 text-start">{isArabic ? 'التاريخ' : 'Year'}</th>
                  <th className="p-3 text-start">{isArabic ? 'الموقع' : 'Location'}</th>
                  <th className="p-3 text-start">{isArabic ? 'السورة الموافقة' : 'Surah'}</th>
                  <th className="p-3 text-start">{isArabic ? 'النتيجة والدرس الخالد' : 'Outcome & Lesson'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-500/20">
                {SEERAH_BATTLES.map((b) => (
                  <tr key={b.nameAr} className={darkMode ? 'hover:bg-emerald-900/40' : 'hover:bg-emerald-50/70'}>
                    <td className={`p-3 font-bold ${amberText} whitespace-nowrap`}>{b.nameAr}</td>
                    <td className="p-3 whitespace-nowrap">{b.yearHijri}</td>
                    <td className="p-3 whitespace-nowrap">{b.locationAr}</td>
                    <td className="p-3 whitespace-nowrap">{b.surahAr}</td>
                    <td className="p-3 space-y-0.5 min-w-[220px]">
                      <div className="font-semibold">{b.outcomeAr}</div>
                      <div className={`text-xs ${mutedText}`}>{b.lessonAr}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'books' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SEERAH_BOOKS.map((book) => (
            <div key={book.titleAr} className={`p-5 rounded-2xl ${cardBg} space-y-2`}>
              <div className="flex items-start justify-between gap-2">
                <h3 className={`text-base font-bold ${headingText}`}>{book.titleAr}</h3>
                <span className={`text-[11px] px-2 py-0.5 rounded bg-amber-500/20 ${amberText} font-bold shrink-0`}>
                  ت {book.deathHijri}
                </span>
              </div>
              <div className={`text-xs font-semibold ${mutedText}`}>{book.authorAr}</div>
              <p className="text-xs sm:text-sm leading-relaxed">{book.noteAr}</p>
            </div>
          ))}
        </div>
      )}

      {view === 'quiz' && (
        <div className="space-y-4">
          <div className={`p-4 rounded-2xl ${cardBg} flex items-center justify-between`}>
            <div className="flex items-center gap-2 font-bold text-sm">
              <GraduationCap className={`w-5 h-5 ${amberText}`} />
              <span>
                {isArabic
                  ? `النتيجة: ${correctQuizCount} من ${SEERAH_QUIZ.length}`
                  : `Score: ${correctQuizCount} / ${SEERAH_QUIZ.length}`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-500/20 ${amberText} border border-amber-500/30`}
            >
              {isArabic ? 'إعادة الاختبار' : 'Reset'}
            </button>
          </div>

          {SEERAH_QUIZ.map((item, idx) => {
            const picked = quizAnswers[item.id];
            const answered = picked !== undefined;
            const correct = picked === item.correctIndex;
            return (
              <div key={item.id} className={`p-5 rounded-2xl ${cardBg} space-y-3`}>
                <h4 className="font-bold text-sm sm:text-base">
                  {idx + 1}. {item.questionAr}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.optionsAr.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setQuizAnswers((prev) => ({ ...prev, [item.id]: oIdx }))}
                      className={`text-start p-3 rounded-xl border text-xs sm:text-sm font-medium transition ${
                        answered && oIdx === item.correctIndex
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500 font-bold'
                          : answered && picked === oIdx && oIdx !== item.correctIndex
                          ? 'bg-red-500/20 border-red-500 text-red-400'
                          : darkMode
                          ? 'bg-emerald-950/70 border-emerald-800 hover:border-amber-400'
                          : 'bg-emerald-50/40 border-emerald-200 hover:border-amber-500'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {answered && (
                  <div
                    className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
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
                      <p className="leading-relaxed">{item.explanationAr}</p>
                      <p className={`text-[11px] mt-1 ${mutedText}`}>المصدر: {item.sourceAr}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <SyncedSectionNotes
        sectionId="seerah"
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
