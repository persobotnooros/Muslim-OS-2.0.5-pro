import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Eye,
  EyeOff,
  Info,
  Library,
  PlusCircle,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  ARBAEEN_CATEGORIES,
  ARBAEEN_COMMENTARIES,
  ARBAEEN_HADITHS,
  filterArbaeenHadiths,
  type ArbaeenCategoryId,
} from '../data/arbaeenData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface ArbaeenTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

type MemorizeState = 'none' | 'learning' | 'memorized';
type DrillMode = 'full' | 'cue' | 'hidden';
type SubView = 'hadiths' | 'plan' | 'commentaries';

const STORAGE_KEY = 'muslim_os_arbaeen_memorized_v1';

export default function ArbaeenTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: ArbaeenTabProps) {
  const [view, setView] = useState<SubView>('hadiths');
  const [categoryFilter, setCategoryFilter] = useState<ArbaeenCategoryId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | MemorizeState>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [drillMode, setDrillMode] = useState<DrillMode>('full');
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [expandedNum, setExpandedNum] = useState<number | null>(1);

  const [progressMap, setProgressMap] = useState<Record<number, MemorizeState>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore storage errors
    }
  }, [progressMap]);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';
  const amberText = darkMode ? 'text-amber-300' : 'text-amber-800';

  const setStatus = (num: number, next: MemorizeState) => {
    setProgressMap((prev) => ({ ...prev, [num]: next }));
  };

  const counts = useMemo(() => {
    let memorized = 0;
    let learning = 0;
    for (const h of ARBAEEN_HADITHS) {
      const st = progressMap[h.number] || 'none';
      if (st === 'memorized') memorized++;
      else if (st === 'learning') learning++;
    }
    return {
      total: ARBAEEN_HADITHS.length,
      memorized,
      learning,
      percent: Math.round((memorized / ARBAEEN_HADITHS.length) * 100),
    };
  }, [progressMap]);

  const filteredHadiths = useMemo(() => {
    return filterArbaeenHadiths(ARBAEEN_HADITHS, categoryFilter, searchQuery).filter((h) => {
      if (statusFilter === 'all') return true;
      return (progressMap[h.number] || 'none') === statusFilter;
    });
  }, [categoryFilter, searchQuery, statusFilter, progressMap]);

  const toggleReveal = (num: number) => {
    setRevealedIds((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const firstWords = (text: string, n = 6) => {
    const words = text.split(/\s+/);
    if (words.length <= n) return text;
    return `${words.slice(0, n).join(' ')} ...`;
  };

  return (
    <div className="space-y-6" data-testid="arbaeen-tab">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <ScrollText className={`w-6 h-6 ${amberText} shrink-0`} />
              <h2 className="text-xl sm:text-2xl font-bold">
                {isArabic
                  ? 'الأربعين النووية الكاملة وشروحها وطريقة حفظها'
                  : 'Complete 40 Hadith Nawawi, Commentaries & Memorization'}
              </h2>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
              {isArabic
                ? 'جميع أحاديث الأربعين النووية (٤٢ حديثاً كاملةً) موثّقة بالتخريج والدرجة مع بيان الآيات القرآنية الموافقة وتفاسيرها المشهورة (الطبري، ابن كثير، القرطبي، السعدي) وخلاصة شروح الإمام النووي وابن رجب الحنبلي في جامع العلوم والحكم.'
                : 'All 42 authenticated Nawawi hadiths with narrator, source numbering, honest grading, connected Quranic verses & tafsirs, classical explanations, and interactive memorization drill tools.'}
            </p>
          </div>
          <div className="text-center px-4 py-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/35">
            <div className={`text-2xl font-extrabold ${amberText}`}>{counts.percent}%</div>
            <div className="text-[11px] font-bold">
              {isArabic
                ? `${counts.memorized} / ${counts.total} محفوظ`
                : `${counts.memorized} / ${counts.total} Memorized`}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="w-full h-3 rounded-full bg-emerald-500/15 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-300"
              style={{ width: `${counts.percent}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-emerald-500">
              {isArabic ? `تم الحفظ: ${counts.memorized}` : `Memorized: ${counts.memorized}`}
            </span>
            <span className={`${amberText}`}>
              {isArabic ? `قيد الحفظ: ${counts.learning}` : `Learning: ${counts.learning}`}
            </span>
            <span className={mutedText}>
              {isArabic
                ? `المتبقي: ${counts.total - counts.memorized - counts.learning}`
                : `Remaining: ${counts.total - counts.memorized - counts.learning}`}
            </span>
          </div>
        </div>
      </div>

      {/* Scholarly Verification Notice */}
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
            {isArabic ? 'أمانة التحقيق الحديثي: ' : 'Hadith Verification Note: '}
          </strong>
          {isArabic
            ? 'رُوِيت الأحاديث بألفاظها وأرقامها من الصحيحين والسنن، مع التنبيه العلمي على كل حديث في سنده مقال (كالحديث ٤١ الذي ضعّفه الحافظ ابن رجب سنداً مع صحة معناه بالقرآن الكريم)، وعدم اختلاق أي لفظ أو شرح.'
            : 'All hadiths carry exact source references and transparent grading notes (including Ibn Rajab’s well-known note on #41’s chain).'}
        </p>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'hadiths', labelAr: 'الأحاديث والشروح والتسميع (٤٢)', labelEn: 'Hadiths & Drill (42)', icon: BookOpen },
          { id: 'plan', labelAr: 'خطة ومنهج الحفظ التفاعلي', labelEn: 'Memorization Plan', icon: Sparkles },
          { id: 'commentaries', labelAr: 'أمهات شروح الأربعين', labelEn: 'Classical Commentaries', icon: Library },
        ].map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id as SubView)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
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

      {view === 'hadiths' && (
        <>
          {/* Controls & Drill Mode */}
          <div className={`p-4 rounded-2xl ${cardBg} space-y-3`}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-6 relative">
                <Search className={`w-4 h-4 ${amberText} absolute top-3 ${isArabic ? 'right-3' : 'left-3'}`} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isArabic
                      ? 'ابحث برقم الحديث، الراوي، المتن، أو الآية...'
                      : 'Search by number, narrator, text, or verse...'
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

              <div className="md:col-span-3">
                <select
                  aria-label={isArabic ? 'تصفية حسب حالة الحفظ' : 'Filter by memorization status'}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | MemorizeState)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs sm:text-sm border font-semibold ${
                    darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-amber-100'
                      : 'bg-emerald-50/40 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <option value="all">{isArabic ? 'كل حالات الحفظ' : 'All Statuses'}</option>
                  <option value="memorized">{isArabic ? 'تم الحفظ' : 'Memorized'}</option>
                  <option value="learning">{isArabic ? 'قيد الحفظ' : 'Learning'}</option>
                  <option value="none">{isArabic ? 'لم يبدأ بعد' : 'Not Started'}</option>
                </select>
              </div>

              <div className="md:col-span-3 flex gap-1.5">
                {[
                  { id: 'full', labelAr: 'النص كامل' },
                  { id: 'cue', labelAr: 'بداية فقط' },
                  { id: 'hidden', labelAr: 'إخفاء للتسميع' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setDrillMode(m.id as DrillMode);
                      setRevealedIds({});
                    }}
                    className={`flex-1 py-2 px-2 rounded-xl text-[11px] font-bold transition ${
                      drillMode === m.id
                        ? 'bg-emerald-700 text-amber-200'
                        : darkMode
                        ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                        : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    }`}
                  >
                    {m.labelAr}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  categoryFilter === 'all'
                    ? 'bg-emerald-700 text-amber-200'
                    : darkMode
                    ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                {isArabic ? 'جميع الأبواب' : 'All Chapters'}
              </button>
              {ARBAEEN_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategoryFilter(c.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    categoryFilter === c.id
                      ? 'bg-emerald-700 text-amber-200'
                      : darkMode
                      ? 'bg-emerald-950 text-emerald-200/80 border border-emerald-800'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {isArabic ? c.titleAr : c.titleEn}
                </button>
              ))}
            </div>
          </div>

          {/* Hadiths List */}
          <div className="space-y-3.5">
            {filteredHadiths.map((h) => {
              const st = progressMap[h.number] || 'none';
              const isExpanded = expandedNum === h.number;
              const isRevealed = drillMode === 'full' || revealedIds[h.number];
              const catMeta = ARBAEEN_CATEGORIES.find((c) => c.id === h.categoryId);

              return (
                <div key={h.number} className={`rounded-2xl border overflow-hidden ${cardBg}`}>
                  <div className="p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-lg bg-amber-500/20 ${amberText} text-xs font-extrabold`}>
                          {isArabic ? `الحديث ${h.number}` : `Hadith #${h.number}`}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-semibold">
                          {isArabic ? catMeta?.titleAr : catMeta?.titleEn}
                        </span>
                        <span className={`text-[11px] font-medium ${mutedText}`}>
                          {h.gradeAr}
                        </span>
                      </div>

                      {/* Memorization buttons */}
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setStatus(h.number, st === 'learning' ? 'none' : 'learning')
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                            st === 'learning'
                              ? 'bg-amber-500 text-emerald-950 border-amber-500'
                              : darkMode
                              ? 'bg-emerald-950 text-amber-200 border-emerald-800'
                              : 'bg-amber-50 text-emerald-900 border-amber-200'
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          <span>{isArabic ? 'قيد الحفظ' : 'Learning'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setStatus(h.number, st === 'memorized' ? 'none' : 'memorized')
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                            st === 'memorized'
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : darkMode
                              ? 'bg-emerald-950 text-emerald-200 border-emerald-800'
                              : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                          }`}
                        >
                          {st === 'memorized' ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <Circle className="w-3 h-3" />
                          )}
                          <span>{isArabic ? 'تم الحفظ' : 'Memorized'}</span>
                        </button>
                      </div>
                    </div>

                    <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                      {isArabic ? h.titleAr : `${h.titleAr} — ${h.titleEn}`}
                    </h3>
                    <div className={`text-xs font-semibold ${mutedText}`}>
                      {isArabic ? `عن ${h.narratorAr} • ${h.sourceAr}` : `${h.narratorEn} • ${h.sourceEn}`}
                    </div>

                    {/* Hadith text with Drill hide/reveal */}
                    <div className={`p-4 rounded-xl border ${innerCardBg} space-y-2`}>
                      {isRevealed ? (
                        <p className="text-base sm:text-lg leading-loose font-semibold">{h.textAr}</p>
                      ) : drillMode === 'cue' ? (
                        <p className="text-base sm:text-lg leading-loose font-semibold opacity-90">
                          {firstWords(h.textAr)}
                        </p>
                      ) : (
                        <p className={`text-sm italic ${mutedText}`}>
                          {isArabic
                            ? 'المتن مخفي للتسميع الذاتي — اضغط زر الإظهار لمراجعة حفظك.'
                            : 'Text hidden for recitation practice — click Reveal to verify.'}
                        </p>
                      )}

                      {drillMode !== 'full' && (
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className={`text-[11px] font-medium ${mutedText}`}>
                            {isArabic ? `مفتاح الحفظ: ${h.memorizationHintAr}` : h.memorizationHintAr}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleReveal(h.number)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 ${amberText} text-xs font-bold border border-amber-500/30`}
                          >
                            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            <span>
                              {isRevealed
                                ? isArabic
                                  ? 'إخفاء المتن'
                                  : 'Hide'
                                : isArabic
                                ? 'إظهار المتن للتأكد'
                                : 'Reveal Text'}
                            </span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Expand Explanation */}
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedNum(isExpanded ? null : h.number)}
                        aria-expanded={isExpanded}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold ${amberText} hover:underline`}
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        <span>
                          {isExpanded
                            ? isArabic
                              ? 'إخفاء الشرح والتفسير'
                              : 'Hide Commentary'
                            : isArabic
                            ? 'عرض الشرح والآيات وتفاسيرها والفوائد'
                            : 'Show Commentary, Verse & Tafsir'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onQuickAddNote(
                            isArabic
                              ? `مراجعة الحديث رقم ${h.number} من الأربعين النووية: ${h.titleAr}`
                              : `Review Nawawi Hadith #${h.number}: ${h.titleEn}`,
                            'arbaeen'
                          )
                        }
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 ${amberText} border border-amber-500/30`}
                      >
                        <PlusCircle className="w-3 h-3" />
                        <span>{isArabic ? 'تذكير بالحفظ' : 'Remind'}</span>
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className={`p-4 sm:p-5 border-t border-emerald-500/20 space-y-3 ${innerCardBg}`}>
                      <div className="space-y-1">
                        <h4 className={`text-xs font-bold ${amberText}`}>
                          {isArabic ? 'الآية الموافقة وتفسيرها:' : 'Connected Quranic Verse & Tafsir:'}
                        </h4>
                        <p className="text-sm font-bold">{h.quranRefAr}</p>
                        <p className="text-xs sm:text-sm leading-relaxed">{h.quranTafsirAr}</p>
                      </div>

                      <div className="space-y-1">
                        <h4 className={`text-xs font-bold ${amberText}`}>
                          {isArabic ? 'الشرح العلمي المحرّر:' : 'Scholarly Commentary:'}
                        </h4>
                        <p className="text-xs sm:text-sm leading-relaxed">{h.explanationAr}</p>
                      </div>

                      <div className="space-y-1">
                        <h4 className={`text-xs font-bold ${amberText}`}>
                          {isArabic ? 'أبرز الفوائد التربوية والفقهية:' : 'Key Benefits:'}
                        </h4>
                        <ul className="list-disc list-inside text-xs sm:text-sm space-y-1 leading-relaxed">
                          {h.benefitsAr.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>

                      <div className={`text-[11px] font-semibold pt-1 border-t border-emerald-500/15 ${mutedText}`}>
                        <BookMarked className={`w-3.5 h-3.5 inline me-1 ${amberText}`} />
                        {isArabic ? `المصدر والشرح: ${h.commentarySourceAr}` : h.commentarySourceAr}
                        {' • '}
                        {isArabic ? `مفتاح الحفظ: ${h.memorizationHintAr}` : h.memorizationHintAr}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {view === 'plan' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className={`text-lg font-bold ${headingText}`}>
              {isArabic ? 'المنهج العملي المتدرّج لحفظ الأربعين النووية في ٤٢ يوماً' : '42-Day Structured Memorization Plan'}
            </h3>
            <button
              type="button"
              onClick={() => setProgressMap({})}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-red-500/15 text-red-500 border border-red-500/30"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isArabic ? 'تصفير التقدم' : 'Reset Progress'}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm leading-relaxed">
            <div className={`p-4 rounded-xl ${innerCardBg}`}>
              <strong className={`${amberText} block mb-1`}>١. تصحيح القراءة والضبط (٥ دقائق):</strong>
              اقرأ الحديث بصوت مسموع متقنٍ للراوي والتشكيل، وتعرّف على معاني الألفاظ الغريبة قبل الحفظ.
            </div>
            <div className={`p-4 rounded-xl ${innerCardBg}`}>
              <strong className={`${amberText} block mb-1`}>٢. ربط المعنى بالتقسيم (٥ دقائق):</strong>
              استعن بـ«مفتاح الحفظ» أسفل كل حديث لتقسيمه إلى محاور ذهنية واضحة يسهل استدعاؤها.
            </div>
            <div className={`p-4 rounded-xl ${innerCardBg}`}>
              <strong className={`${amberText} block mb-1`}>٣. التسميع الذاتي بوضع الإخفاء (٥ دقائق):</strong>
              انتقل إلى وضع «بداية فقط» ثم «إخفاء للتسميع»، وردّد الحديث غيباً ٣ مرات متتالية دون لحن.
            </div>
            <div className={`p-4 rounded-xl ${innerCardBg}`}>
              <strong className={`${amberText} block mb-1`}>٤. المراجعة التراكمية والعمل (يومي):</strong>
              احفظ حديثاً جديداً كل يوم، وراجع آخر ٥ أحاديث في اليوم التالي، وتطبيق كل حديث في سلوكك يُثبّته في قلبك.
            </div>
          </div>
        </div>
      )}

      {view === 'commentaries' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ARBAEEN_COMMENTARIES.map((book) => (
            <div key={book.titleAr} className={`p-5 rounded-2xl ${cardBg} space-y-2`}>
              <div className="flex items-start justify-between gap-2">
                <h3 className={`text-base font-bold ${headingText}`}>{book.titleAr}</h3>
                <span className={`text-[11px] px-2 py-0.5 rounded bg-amber-500/20 ${amberText} font-bold shrink-0`}>
                  ت {book.deathHijri}
                </span>
              </div>
              <div className={`text-xs font-semibold ${mutedText}`}>{book.authorAr}</div>
              <p className="text-xs sm:text-sm leading-relaxed">{book.descriptionAr}</p>
            </div>
          ))}
        </div>
      )}

      <SyncedSectionNotes
        sectionId="arbaeen"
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
