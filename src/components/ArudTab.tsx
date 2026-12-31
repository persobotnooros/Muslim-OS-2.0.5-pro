import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  HelpCircle,
  Info,
  Library,
  Music,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  ARUD_BUHUR,
  ARUD_CHAPTERS,
  ARUD_DOMAIN_META,
  ARUD_QAWAFI,
  ARUD_QUIZ_QUESTIONS,
  ARUD_REFERENCES,
  ARUD_TAFEELAT,
  ARUD_ZIHAF_ILLAH,
  filterArudBuhur,
  filterArudChapters,
  type ArudDomain,
} from '../data/arudData';
import { SyncedSectionNotes } from './SyncedSectionNotes';
import type { AppSectionId, NoteRecord } from '../utils/smartNotes';

interface ArudTabProps {
  isArabic: boolean;
  darkMode: boolean;
  notes: NoteRecord[];
  onToggleNoteComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAddNote: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
}

type ViewTab = 'chapters' | 'buhur' | 'tafeelat' | 'qawafi' | 'references' | 'quiz';
const STORAGE_ARUD_DONE = 'muslim_os_arud_done';

export default function ArudTab({
  isArabic,
  darkMode,
  notes,
  onToggleNoteComplete,
  onDeleteNote,
  onQuickAddNote,
  onOpenNotesTab,
}: ArudTabProps) {
  const [view, setView] = useState<ViewTab>('chapters');
  const [domainFilter, setDomainFilter] = useState<'all' | ArudDomain>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeChapterId, setActiveChapterId] = useState<string>(ARUD_CHAPTERS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ARUD_DONE);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleChapterDone = (id: string) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_ARUD_DONE, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const filteredChapters = useMemo(
    () => filterArudChapters(ARUD_CHAPTERS, domainFilter, searchQuery),
    [domainFilter, searchQuery]
  );

  const activeChapter = useMemo(
    () =>
      filteredChapters.find((c) => c.id === activeChapterId) ||
      filteredChapters[0] ||
      ARUD_CHAPTERS[0],
    [filteredChapters, activeChapterId]
  );

  const globalIndex = ARUD_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = globalIndex > 0 ? ARUD_CHAPTERS[globalIndex - 1] : null;
  const nextChapter =
    globalIndex >= 0 && globalIndex < ARUD_CHAPTERS.length - 1
      ? ARUD_CHAPTERS[globalIndex + 1]
      : null;

  const filteredBuhur = useMemo(() => filterArudBuhur(ARUD_BUHUR, searchQuery), [searchQuery]);

  const completionPct = Math.round((completedChapters.length / ARUD_CHAPTERS.length) * 100);

  const quizScore = useMemo(
    () =>
      ARUD_QUIZ_QUESTIONS.reduce(
        (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      ),
    [quizAnswers]
  );

  const domainBadgeLabel = (dom: ArudDomain) => {
    const found = ARUD_DOMAIN_META.find((d) => d.id === dom);
    return found ? (isArabic ? found.titleAr : found.titleEn) : '';
  };

  const tabs: Array<{ id: ViewTab; labelAr: string; labelEn: string; icon: any }> = [
    { id: 'chapters', labelAr: 'أبواب العروض المفصلة', labelEn: 'Arud Chapters', icon: Sparkles },
    { id: 'buhur', labelAr: 'بحور الشعر الستة عشر', labelEn: 'The 16 Buhur', icon: Music },
    { id: 'tafeelat', labelAr: 'التفاعيل والزحافات والعلل', labelEn: 'Tafilat & Zihaf', icon: BookOpen },
    { id: 'qawafi', labelAr: 'علم القوافي', labelEn: 'Qafiyah Science', icon: ScrollText },
    { id: 'references', labelAr: 'المراجع المعتمدة', labelEn: 'Sources', icon: Library },
    { id: 'quiz', labelAr: 'اختبار العروض', labelEn: 'Arud Quiz', icon: HelpCircle },
  ];

  return (
    <div className="space-y-6" data-testid="arud-tab">
      {/* Header Banner */}
      <div
        className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`}
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <Music className="w-6 h-6 text-amber-500 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {isArabic
                ? 'موسوعة علم العروض والقوافي وميزان الشعر العربي'
                : 'Encyclopedia of Arabic Prosody & Metrics (Al-Arud)'}
            </h2>
          </div>
          <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
            {isArabic
              ? 'موسوعة دقيقة لشرح أوزان الشعر العربي، تفاصيل بحور الشعر الستة عشر ومفاتيحها، قواعد الكتابة العروضية، الزحافات والعلل، وأحكام القوافي.'
              : 'Master reference for Arabic prosody covering all 16 poetic meters, scansion rules, foot alterations, and rhyme science.'}
          </p>
        </div>

        <div className={`p-3.5 rounded-xl min-w-[230px] shrink-0 ${innerCardBg}`}>
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className={headingText}>
              {isArabic ? 'تقدم دراسة العروض' : 'Study Progress'}
            </span>
            <span className="text-amber-500">
              {completedChapters.length} / {ARUD_CHAPTERS.length} ({completionPct}%)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-emerald-950/60 overflow-hidden border border-emerald-700/40">
            <div
              className="h-full bg-amber-500 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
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
            {isArabic ? 'أمانة علمية وتوثيق: ' : 'Scholarly Integrity: '}
          </strong>
          {isArabic
            ? 'أُخذت القواعد والبحور والدوائر والزحافات من أصول علم العروض للخليل بن أحمد الفراهيدي، والخطيب التبريزي («الوافي»)، وشروح الميزان بدقة تامة دون اختلاق.'
            : 'All rules, meters, and scansion principles adhere strictly to Al-Khalil and Al-Tabrizi classical manuals.'}
        </p>
      </div>

      {/* Navigation Tabs & Search */}
      <div className={`p-4 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  data-testid={`arud-view-${tab.id}`}
                  aria-selected={active}
                  onClick={() => setView(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                    active
                      ? 'bg-amber-500 text-emerald-950 shadow'
                      : darkMode
                      ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:bg-emerald-800/70'
                      : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{isArabic ? tab.labelAr : tab.labelEn}</span>
                </button>
              );
            })}
          </div>

          {view !== 'quiz' && (
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={isArabic ? 'بحث في علم العروض' : 'Search Arabic prosody'}
                placeholder={
                  isArabic
                    ? 'ابحث (الطويل، الكامل، الخبن، الروي...)'
                    : 'Search (Tawil, Kamil, Khabn, Rawi...)'
                }
                className={`w-full ps-9 pe-3 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-amber-500 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                    : 'bg-white border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45'
                }`}
              />
            </div>
          )}
        </div>

        {view === 'chapters' && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-emerald-500/20">
            <button
              type="button"
              onClick={() => setDomainFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                domainFilter === 'all'
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : darkMode
                  ? 'bg-emerald-950/70 text-emerald-200 border-emerald-800 hover:border-amber-400/50'
                  : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {isArabic ? `جميع الأبواب (${ARUD_CHAPTERS.length})` : `All (${ARUD_CHAPTERS.length})`}
            </button>
            {ARUD_DOMAIN_META.map((dom) => (
              <button
                key={dom.id}
                type="button"
                data-testid={`arud-domain-${dom.id}`}
                onClick={() => setDomainFilter(dom.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  domainFilter === dom.id
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : darkMode
                    ? 'bg-emerald-950/70 text-emerald-200 border-emerald-800 hover:border-amber-400/50'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                {isArabic ? dom.titleAr : dom.titleEn}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* VIEW 1: CHAPTERS */}
      {view === 'chapters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside
            className={`lg:col-span-4 p-4 rounded-2xl ${cardBg} shadow-sm space-y-2 lg:max-h-[760px] lg:overflow-y-auto`}
          >
            <div className="flex items-center justify-between px-2 pb-2 border-b border-emerald-500/20">
              <h3 className={`text-sm font-bold ${headingText}`}>
                {isArabic ? 'فهرس أبواب العروض' : 'Arud Chapter Index'}
              </h3>
              <span className="text-[11px] font-bold text-amber-500">
                {filteredChapters.length} / {ARUD_CHAPTERS.length}
              </span>
            </div>

            {filteredChapters.length === 0 ? (
              <p className={`text-xs p-3 ${mutedText}`}>
                {isArabic ? 'لا توجد أبواب مطابقة لبحثك.' : 'No matching chapters found.'}
              </p>
            ) : (
              filteredChapters.map((ch) => {
                const selected = ch.id === activeChapter.id;
                const isDone = completedChapters.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChapterId(ch.id)}
                    className={`w-full text-start p-3 rounded-xl border transition flex items-start gap-2.5 ${
                      selected
                        ? 'bg-amber-500 text-emerald-950 border-amber-400 font-bold shadow'
                        : darkMode
                        ? 'bg-emerald-950/60 border-emerald-800 text-amber-100 hover:border-amber-500/50'
                        : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        selected ? 'bg-emerald-950 text-amber-300' : 'bg-amber-500/20 text-amber-500'
                      }`}
                    >
                      {ch.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm leading-snug">
                        {isArabic ? ch.titleAr : ch.titleEn}
                      </p>
                      <p
                        className={`text-[10px] mt-1 font-semibold ${
                          selected ? 'text-emerald-950/75' : 'text-amber-500'
                        }`}
                      >
                        {domainBadgeLabel(ch.domain)}
                      </p>
                    </div>
                    {isDone && (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          selected ? 'text-emerald-950' : 'text-emerald-500'
                        }`}
                      />
                    )}
                  </button>
                );
              })
            )}
          </aside>

          <article className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-500/20 pb-4">
              <div className="space-y-1.5 flex-1 min-w-0">
                <span className="text-[11px] font-bold text-amber-500 uppercase tracking-wide">
                  {isArabic
                    ? `الباب ${activeChapter.order} • ${domainBadgeLabel(activeChapter.domain)}`
                    : `Chapter ${activeChapter.order} • ${domainBadgeLabel(activeChapter.domain)}`}
                </span>
                <h3 className={`text-lg sm:text-xl font-bold ${headingText}`}>
                  {isArabic ? activeChapter.titleAr : activeChapter.titleEn}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                  {isArabic ? activeChapter.summaryAr : activeChapter.summaryEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleChapterDone(activeChapter.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 ${
                  completedChapters.includes(activeChapter.id)
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : darkMode
                    ? 'bg-emerald-950 border border-emerald-700 text-amber-300 hover:border-amber-400'
                    : 'bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                {completedChapters.includes(activeChapter.id) ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Circle className="w-4 h-4" />
                )}
                <span>
                  {completedChapters.includes(activeChapter.id)
                    ? isArabic
                      ? 'تمت دراسة الباب'
                      : 'Studied'
                    : isArabic
                    ? 'تحديد الباب كمكتمل'
                    : 'Mark Studied'}
                </span>
              </button>
            </div>

            <ul className="space-y-3">
              {(isArabic ? activeChapter.pointsAr : activeChapter.pointsEn).map((pt, idx) => (
                <li
                  key={idx}
                  className={`p-3.5 sm:p-4 rounded-xl ${innerCardBg} flex items-start gap-3 text-xs sm:text-sm leading-relaxed`}
                >
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-500 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div
              className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}
            >
              <strong className="text-amber-500">
                {isArabic ? 'المراجع المعتمدة في هذا الباب: ' : 'Primary Sources: '}
              </strong>
              {isArabic ? activeChapter.sourceNoteAr : activeChapter.sourceNoteEn}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-emerald-500/20">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => setActiveChapterId(prevChapter.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                    darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-amber-200 hover:border-amber-400'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950 hover:bg-emerald-100'
                  }`}
                >
                  {isArabic ? <ChevronRight className="w-4 h-4 shrink-0" /> : <ChevronLeft className="w-4 h-4 shrink-0" />}
                  <span>{isArabic ? prevChapter.titleAr : prevChapter.titleEn}</span>
                </button>
              ) : (
                <span />
              )}

              {nextChapter && (
                <button
                  type="button"
                  onClick={() => setActiveChapterId(nextChapter.id)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-amber-500 text-emerald-950 hover:bg-amber-400 transition"
                >
                  <span>{isArabic ? nextChapter.titleAr : nextChapter.titleEn}</span>
                  {isArabic ? <ChevronLeft className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
                </button>
              )}
            </div>
          </article>
        </div>
      )}

      {/* VIEW 2: THE 16 BUHUR */}
      {view === 'buhur' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="arud-buhur-view">
          {filteredBuhur.map((b) => (
            <article key={b.id} className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
              <div className="flex items-start justify-between gap-2 border-b border-emerald-500/20 pb-3">
                <div>
                  <span className="text-[11px] font-bold text-amber-500">
                    {isArabic ? `البحر رقم ${b.order} • ${b.circleAr}` : `Meter #${b.order} • ${b.circleEn}`}
                  </span>
                  <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                    {isArabic ? b.nameAr : b.nameEn}
                  </h3>
                </div>
              </div>

              <div
                className={`p-3.5 rounded-xl font-arabic text-sm sm:text-base font-bold leading-loose text-center ${
                  darkMode
                    ? 'bg-emerald-950/80 text-amber-300 border border-emerald-800'
                    : 'bg-emerald-50/70 text-emerald-950 border border-emerald-200'
                }`}
                dir="rtl"
              >
                <p>{b.keyVerseSadrAr}</p>
                <p>{b.keyVerseAjuzAr}</p>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed">
                {isArabic ? b.summaryAr : b.summaryEn}
              </p>

              <p className="text-xs font-semibold text-amber-500 pt-1 border-t border-emerald-500/15">
                {isArabic ? b.notesAr : b.notesEn}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* VIEW 3: TAFEELAT & ZIHAF */}
      {view === 'tafeelat' && (
        <div className="space-y-6" data-testid="arud-tafeelat-view">
          <div className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
            <h3 className={`text-base font-bold ${headingText}`}>
              {isArabic ? 'التفاعيل العشر الأساسية في الشعر العربي' : 'The Ten Core Prosodic Feet'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {ARUD_TAFEELAT.map((tf, i) => (
                <div key={i} className={`p-3.5 rounded-xl ${innerCardBg} space-y-1`}>
                  <p className="text-sm font-bold text-amber-500 font-arabic">{tf.nameAr}</p>
                  <p className="text-xs font-mono font-bold">{tf.tafeelahEn}</p>
                  <p className={`text-[11px] ${mutedText}`}>{tf.waznAr}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
            <h3 className={`text-base font-bold ${headingText}`}>
              {isArabic ? 'الزحافات والعلل المشهورة' : 'Zihaf & Illah Alterations'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ARUD_ZIHAF_ILLAH.map((item) => (
                <div key={item.id} className={`p-4 rounded-xl ${innerCardBg} space-y-1.5`}>
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-amber-500 font-arabic">{item.nameAr}</h4>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">
                      {item.type === 'zihaf' ? (isArabic ? 'زحاف' : 'Zihaf') : (isArabic ? 'علة' : 'Illah')}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">{item.definitionAr}</p>
                  <p className="text-xs font-mono font-bold text-amber-400">{item.exampleAr}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: QAWAFI */}
      {view === 'qawafi' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-testid="arud-qawafi-view">
          {ARUD_QAWAFI.map((qf) => (
            <article key={qf.id} className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-2.5`}>
              <h3 className={`text-base font-bold ${headingText}`}>{isArabic ? qf.titleAr : qf.titleEn}</h3>
              <p className="text-xs sm:text-sm leading-relaxed">{isArabic ? qf.descriptionAr : qf.descriptionEn}</p>
              <p className={`text-xs p-3 rounded-xl ${innerCardBg} font-arabic font-bold text-amber-500`} dir="rtl">
                {qf.exampleAr}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* VIEW 5: REFERENCES */}
      {view === 'references' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-testid="arud-references-view">
          {ARUD_REFERENCES.map((ref) => (
            <article key={ref.id} className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-2`}>
              <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-500 text-[11px] font-bold">
                {isArabic ? 'مرجع عروضي معتمد' : 'Verified Prosody Source'}
              </span>
              <h3 className={`text-base font-bold ${headingText}`}>{isArabic ? ref.titleAr : ref.titleEn}</h3>
              <p className="text-xs font-semibold text-amber-500">{isArabic ? ref.authorAr : ref.authorEn}</p>
              <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{isArabic ? ref.roleAr : ref.roleEn}</p>
            </article>
          ))}
        </div>
      )}

      {/* VIEW 6: QUIZ */}
      {view === 'quiz' && (
        <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`} data-testid="arud-quiz-view">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-3.5">
            <div>
              <h3 className={`text-lg font-bold ${headingText}`}>
                {isArabic ? 'اختبار علم العروض والقوافي' : 'Arud & Rhyme Mastery Quiz'}
              </h3>
              <p className={`text-xs ${mutedText}`}>
                {isArabic ? 'أسئلة تفاعلية حول البحور والزحافات وأصول العروض' : 'Interactive questions on meters and scansion'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-500 text-xs font-bold">
                {isArabic ? `النتيجة: ${quizScore} / ${ARUD_QUIZ_QUESTIONS.length}` : `Score: ${quizScore} / ${ARUD_QUIZ_QUESTIONS.length}`}
              </span>
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="px-3 py-1.5 rounded-xl border border-emerald-600/50 text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-800/30"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isArabic ? 'إعادة الاختبار' : 'Reset'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {ARUD_QUIZ_QUESTIONS.map((q, idx) => {
              const chosen = quizAnswers[q.id];
              const isAnswered = chosen !== undefined;
              return (
                <div key={q.id} className={`p-4 sm:p-5 rounded-xl ${innerCardBg} space-y-3`}>
                  <p className="text-sm sm:text-base font-bold">
                    {idx + 1}. {isArabic ? q.questionAr : q.questionEn}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(isArabic ? q.optionsAr : q.optionsEn).map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const isPicked = chosen === optIdx;
                      let btnClass = darkMode
                        ? 'bg-emerald-900/50 border-emerald-800 hover:border-amber-500/60'
                        : 'bg-white border-emerald-200 hover:bg-emerald-50';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnClass = 'bg-emerald-600 text-white border-emerald-500 font-bold';
                        } else if (isPicked) {
                          btnClass = 'bg-red-600 text-white border-red-500';
                        } else {
                          btnClass = darkMode
                            ? 'bg-emerald-950/40 border-emerald-800/50 opacity-65'
                            : 'bg-white/60 border-emerald-100 opacity-65';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`p-3 rounded-xl border text-start text-xs sm:text-sm transition ${btnClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p
                      className={`text-xs sm:text-sm p-3 rounded-xl border ${
                        darkMode
                          ? 'bg-emerald-900/40 border-emerald-700 text-emerald-100'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      }`}
                    >
                      <strong className="text-amber-500">
                        {isArabic ? 'التوضيح: ' : 'Explanation: '}
                      </strong>
                      {isArabic ? q.explanationAr : q.explanationEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <SyncedSectionNotes
        sectionId="arud"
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
}
