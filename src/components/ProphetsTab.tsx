import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  ChevronDown,
  ChevronUp,
  Info,
  PlusCircle,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  PROPHET_GROUPS,
  PROPHET_STORIES,
  filterProphetStories,
  type ProphetGroupId,
} from '../data/prophetsData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface ProphetsTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

export default function ProphetsTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: ProphetsTabProps) {
  const [groupFilter, setGroupFilter] = useState<ProphetGroupId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>(PROPHET_STORIES[0].id);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';
  const amberText = darkMode ? 'text-amber-300' : 'text-amber-800';

  const filtered = useMemo(
    () => filterProphetStories(PROPHET_STORIES, groupFilter, searchQuery),
    [groupFilter, searchQuery]
  );

  return (
    <div className="space-y-6" data-testid="prophets-tab">
      {/* Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-2.5`}>
        <div className="flex items-center gap-2.5">
          <Star className={`w-6 h-6 ${amberText} shrink-0`} />
          <h2 className="text-xl sm:text-2xl font-bold">
            {isArabic
              ? 'موسوعة قصص الأنبياء والمرسلين والعِبَر والحِكَم'
              : 'Stories of the Prophets, Lessons & Wisdom'}
          </h2>
        </div>
        <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
          {isArabic
            ? 'قصص أنبياء الله ورسله مرتّبة ومبوّبة بدقة زمنية وموضوعية، مأخوذة حصرياً من القرآن الكريم وأصح التفاسير (الطبري، ابن كثير، القرطبي، السعدي) والسنة الصحيحة وكتاب «قصص الأنبياء» للحافظ ابن كثير مع إبراز العبر التربوية والإيمانية.'
            : 'Chronologically structured stories of the Prophets drawn exclusively from the Quran, major tafsirs (Tabari, Ibn Kathir, Qurtubi, Sa’di), Sahih hadith, and Ibn Kathir’s Qasas al-Anbiya.'}
        </p>
      </div>

      {/* Integrity Notice */}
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
            {isArabic ? 'التنقية من الإسرائيليات والاختلاق: ' : 'Authenticity Standard: '}
          </strong>
          {isArabic
            ? 'اقتُصر في هذا القسم على ما صحّ في كتاب الله وسنة رسوله ﷺ وقرره المحققون كالحافظ ابن كثير، مع تجنب الروايات الإسرائيلية الواهية والقصص المختلقة.'
            : 'Strictly grounded in verified Quranic and authentic Sunnah reports while avoiding unverified folklore or fabricated tales.'}
        </p>
      </div>

      {/* Search & Group Filters */}
      <div className={`p-4 rounded-2xl ${cardBg} space-y-3`}>
        <div className="relative">
          <Search className={`w-4 h-4 ${amberText} absolute top-3 ${isArabic ? 'right-3' : 'left-3'}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isArabic
                ? 'ابحث عن نبي أو عبرة (إبراهيم، موسى، يوسف، يونس، الصبر...)'
                : 'Search prophets or lessons...'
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
            onClick={() => setGroupFilter('all')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
              groupFilter === 'all'
                ? 'bg-emerald-700 text-amber-200'
                : darkMode
                ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            }`}
          >
            {isArabic ? 'جميع المجموعات' : 'All Groups'}
          </button>
          {PROPHET_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupFilter(g.id)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                groupFilter === g.id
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
      </div>

      {/* Stories List */}
      <div className="space-y-4">
        {filtered.map((p) => {
          const isOpen = expandedId === p.id;
          const groupMeta = PROPHET_GROUPS.find((g) => g.id === p.groupId);
          return (
            <div key={p.id} className={`rounded-2xl border overflow-hidden ${cardBg}`}>
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : p.id)}
                aria-expanded={isOpen}
                className="w-full p-4 sm:p-5 text-start flex items-start justify-between gap-3 hover:bg-emerald-500/5 transition"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2 py-0.5 rounded bg-amber-500/20 ${amberText} text-[11px] font-bold`}>
                      {isArabic ? groupMeta?.titleAr : groupMeta?.titleEn}
                    </span>
                    <span className={`text-[11px] font-semibold ${mutedText}`}>{p.peopleAr}</span>
                  </div>
                  <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                    {isArabic ? `${p.nameAr} — ${p.titleAr}` : `${p.nameEn} — ${p.nameAr}`}
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{p.storySummaryAr}</p>
                </div>
                <span className={`shrink-0 mt-1 ${amberText}`}>
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </button>

              {isOpen && (
                <div className={`p-4 sm:p-5 border-t border-emerald-500/20 space-y-4 ${innerCardBg}`}>
                  <div className="space-y-1.5">
                    <div className={`text-xs font-bold ${amberText}`}>
                      {isArabic ? 'الآية القرآنية وتفسيرها المعتمد:' : 'Key Quranic Verse & Tafsir:'}
                    </div>
                    <p className="text-base font-bold leading-relaxed">{p.quranVerseAr}</p>
                    <p className="text-xs sm:text-sm leading-relaxed">{p.tafsirAr}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <h4 className={`text-xs font-bold ${amberText}`}>
                        {isArabic ? 'المعجزات والآيات الثابتة:' : 'Verified Miracles:'}
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed">{p.miraclesAr}</p>
                      {p.hadithRefAr && (
                        <p className={`text-xs pt-1 ${mutedText}`}>
                          <strong>{isArabic ? 'من السنة: ' : 'Hadith: '}</strong>
                          {p.hadithRefAr}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <h4 className={`text-xs font-bold ${amberText} flex items-center gap-1`}>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{isArabic ? 'العِبَر والحِكَم الإيمانية والتربوية:' : 'Core Lessons & Wisdom:'}</span>
                      </h4>
                      <ul className="list-disc list-inside text-xs sm:text-sm space-y-1 leading-relaxed">
                        {p.lessonsAr.map((lesson, i) => (
                          <li key={i}>{lesson}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-500/15">
                    <div className={`text-[11px] font-semibold ${mutedText}`}>
                      <BookMarked className={`w-3.5 h-3.5 inline me-1 ${amberText}`} />
                      {isArabic ? 'المصادر المعتمدة: ' : 'Sources: '}
                      {p.sourcesAr.join(' • ')}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onQuickAddNote(
                          isArabic
                            ? `مراجعة عبر قصة ${p.nameAr}`
                            : `Reflect on lessons of ${p.nameEn}`,
                          'prophets'
                        )
                      }
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/20 ${amberText} border border-amber-500/30`}
                    >
                      <PlusCircle className="w-3 h-3" />
                      <span>{isArabic ? 'احفظ عبرةً في الملاحظات' : 'Save Lesson'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <SyncedSectionNotes
        sectionId="prophets"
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
