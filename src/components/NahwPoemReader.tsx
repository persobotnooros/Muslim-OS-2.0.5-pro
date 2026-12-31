import React, { useState } from 'react';
import { BookMarked, CheckCircle2, Circle, Eye, EyeOff } from 'lucide-react';
import type { NahwPoemChapter } from '../data/nahwMutunData';

export type PoemMaskMode = 'show' | 'hide_ajuz' | 'hide_all';

interface NahwPoemReaderProps {
  chapters: NahwPoemChapter[];
  sourceLabelAr: string;
  sourceLabelEn: string;
  accentColor?: 'amber' | 'emerald';
  isArabic: boolean;
  darkMode: boolean;
  showTafsir: boolean;
  maskMode: PoemMaskMode;
  completedChapters: string[];
  onToggleChapterDone: (id: string) => void;
  compactHeader?: boolean;
}

export function NahwPoemReader({
  chapters,
  sourceLabelAr,
  sourceLabelEn,
  accentColor = 'amber',
  isArabic,
  darkMode,
  showTafsir,
  maskMode,
  completedChapters,
  onToggleChapterDone,
  compactHeader = false,
}: NahwPoemReaderProps) {
  const [revealedVerses, setRevealedVerses] = useState<Record<string, boolean>>({});

  const toggleReveal = (key: string) => {
    setRevealedVerses((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  return (
    <div className="space-y-5">
      {chapters.map((chapter) => {
        const isDone = completedChapters.includes(chapter.id);
        const firstNum = chapter.verses[0]?.number ?? 0;
        const lastNum = chapter.verses[chapter.verses.length - 1]?.number ?? 0;
        const badgeCls =
          accentColor === 'emerald'
            ? darkMode
              ? 'bg-emerald-700/40 text-emerald-200 border-emerald-500/40'
              : 'bg-emerald-100 text-emerald-900 border-emerald-300'
            : darkMode
            ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
            : 'bg-amber-50 text-amber-900 border-amber-300';

        return (
          <section
            key={chapter.id}
            data-testid={`poem-chapter-${chapter.id}`}
            className={`space-y-4 ${compactHeader ? `p-4 sm:p-5 rounded-2xl ${innerCardBg}` : ''}`}
          >
            {/* Chapter Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-500/20 pb-3.5">
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border text-[11px] font-bold ${badgeCls}`}
                  >
                    <BookMarked className="w-3.5 h-3.5 shrink-0" />
                    <span>{isArabic ? sourceLabelAr : sourceLabelEn}</span>
                  </span>
                  <span className="text-[11px] font-bold text-amber-500">
                    {isArabic
                      ? `الباب ${chapter.order} · الأبيات ${firstNum}–${lastNum} (${chapter.verses.length})`
                      : `Ch. ${chapter.order} · vv. ${firstNum}–${lastNum} (${chapter.verses.length})`}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold leading-snug">
                  {isArabic ? chapter.titleAr : chapter.titleEn}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                  {isArabic ? chapter.summaryAr : chapter.summaryEn}
                </p>
                <p className="text-[11px] text-amber-500/90 font-medium">{chapter.sourceRefAr}</p>
              </div>

              <button
                type="button"
                onClick={() => onToggleChapterDone(chapter.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 ${
                  isDone
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : darkMode
                    ? 'bg-emerald-950 border border-emerald-700 text-amber-300 hover:border-amber-400'
                    : 'bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                <span>
                  {isDone
                    ? isArabic
                      ? 'تمت الدراسة'
                      : 'Studied'
                    : isArabic
                    ? 'تحديد كمكتمل'
                    : 'Mark Studied'}
                </span>
              </button>
            </div>

            {/* Verse Cards */}
            <div className="space-y-3">
              {chapter.verses.map((v) => {
                const revealKey = `${chapter.id}:${v.number}`;
                const isRevealed = Boolean(revealedVerses[revealKey]);
                const hideSadr = maskMode === 'hide_all' && !isRevealed;
                const hideAjuz = (maskMode === 'hide_all' || maskMode === 'hide_ajuz') && !isRevealed;
                const isMasked = hideSadr || hideAjuz;

                return (
                  <article
                    key={v.number}
                    data-testid={`poem-verse-${chapter.id}-${v.number}`}
                    className={`p-3.5 sm:p-4 rounded-xl border transition ${
                      darkMode
                        ? 'bg-emerald-900/45 border-emerald-800/80'
                        : 'bg-white border-emerald-200/90 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 mt-1 ${
                          darkMode
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-amber-100 text-amber-900 border border-amber-300'
                        }`}
                      >
                        {v.number}
                      </span>

                      <div className="flex-1 min-w-0 space-y-2.5">
                        {/* Classical Dual-Hemistich Layout */}
                        <div
                          dir="rtl"
                          className={`grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 p-3 rounded-xl border ${
                            darkMode
                              ? 'bg-emerald-950/75 border-emerald-800/80'
                              : 'bg-amber-50/70 border-amber-200'
                          }`}
                        >
                          <p
                            className={`font-arabic text-base sm:text-lg font-bold leading-loose transition ${
                              hideSadr
                                ? 'blur-sm select-none opacity-45'
                                : darkMode
                                ? 'text-amber-100'
                                : 'text-emerald-950'
                            }`}
                          >
                            {v.sadrAr}
                          </p>
                          <p
                            className={`font-arabic text-base sm:text-lg font-bold leading-loose md:border-s md:border-amber-500/25 md:ps-4 transition ${
                              hideAjuz
                                ? 'blur-sm select-none opacity-45'
                                : darkMode
                                ? 'text-amber-200'
                                : 'text-emerald-900'
                            }`}
                          >
                            {v.ajuzAr}
                          </p>
                        </div>

                        {/* Reveal / Mask Helper Button when Memorization Mask Active */}
                        {maskMode !== 'show' && (
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => toggleReveal(revealKey)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition ${
                                darkMode
                                  ? 'bg-emerald-950 border border-emerald-700 text-amber-300 hover:border-amber-400'
                                  : 'bg-emerald-50 border border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                              }`}
                            >
                              {isMasked ? (
                                <>
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>{isArabic ? 'كشف البيت للتحقق' : 'Reveal Verse'}</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="w-3.5 h-3.5" />
                                  <span>{isArabic ? 'إخفاء' : 'Mask Again'}</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        {/* Verse-by-Verse Explanation (Tafsir) */}
                        {showTafsir && (
                          <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                            <strong className={headingText}>
                              {isArabic ? 'التفسير والشرح: ' : 'Explanation: '}
                            </strong>
                            {isArabic ? v.tafsirAr : v.tafsirEn}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
