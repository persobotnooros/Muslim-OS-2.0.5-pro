import React, { useMemo, useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { ARABIC_LETTERS_LAB } from '../data/arabicLettersLab';
import { MAKHARIJ_DIAGRAMS } from './MakharijVisualAtlas';
import { RecitationRecorder } from './RecitationRecorder';

interface TajweedLetterLabProps {
  isArabic: boolean;
  darkMode: boolean;
}

export function TajweedLetterLab({ isArabic, darkMode }: TajweedLetterLabProps) {
  const [selectedLetter, setSelectedLetter] = useState<string>(ARABIC_LETTERS_LAB[14].letter); // الضاد default showcase!
  const [areaFilter, setAreaFilter] = useState<string>('all');

  const filteredLetters = useMemo(() => {
    if (areaFilter === 'all') return ARABIC_LETTERS_LAB;
    return ARABIC_LETTERS_LAB.filter((l) => l.areaId === areaFilter);
  }, [areaFilter]);

  const activeEntry = useMemo(
    () =>
      filteredLetters.find((l) => l.letter === selectedLetter) ||
      ARABIC_LETTERS_LAB.find((l) => l.letter === selectedLetter) ||
      ARABIC_LETTERS_LAB[0],
    [filteredLetters, selectedLetter]
  );

  const matchingDiagram = useMemo(
    () =>
      MAKHARIJ_DIAGRAMS.find((d) => d.id === activeEntry.areaId) || MAKHARIJ_DIAGRAMS[0],
    [activeEntry.areaId]
  );

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const filterTabs = [
    { id: 'all', ar: 'جميع الحروف (28)', en: 'All (28)' },
    { id: 'halq', ar: 'الحلق (6)', en: 'Throat' },
    { id: 'lisan', ar: 'اللسان (18)', en: 'Tongue' },
    { id: 'shafatan', ar: 'الشفتان (4)', en: 'Lips' },
  ];

  return (
    <div className="space-y-5" data-testid="tajweed-letter-lab">
      {/* Header & Filter */}
      <div className={`p-4 sm:p-5 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className={`text-base sm:text-lg font-extrabold ${headingText}`}>
              {isArabic
                ? 'مختبر مخارج الحروف والصفات التفاعلي'
                : 'Interactive Letter Articulation & Attributes Lab'}
            </h3>
            <p className={`text-xs sm:text-sm ${mutedText}`}>
              {isArabic
                ? 'اختر أي حرف هجائي لعرض مخرجه التشريحي، وصفته المتضادة وغير المتضادة، ومثال قرآني، مع مسجّل صوتي للتدرب والمقارنة.'
                : 'Select any Arabic letter to explore its anatomical exit, opposing and unique attributes, Quranic example, and local voice recorder.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setAreaFilter(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  areaFilter === t.id
                    ? 'bg-amber-500 text-emerald-950 border-amber-400'
                    : darkMode
                    ? 'bg-emerald-950/70 text-emerald-200 border-emerald-800 hover:border-amber-400/50'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                {isArabic ? t.ar : t.en}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive 28-Letter Tile Grid */}
        <div className="grid grid-cols-7 sm:grid-cols-7 lg:grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5 sm:gap-2" dir="rtl">
          {filteredLetters.map((item) => {
            const active = item.letter === activeEntry.letter;
            return (
              <button
                key={item.letter}
                type="button"
                onClick={() => setSelectedLetter(item.letter)}
                className={`h-11 sm:h-12 rounded-xl font-arabic text-xl sm:text-2xl font-bold border-2 transition flex items-center justify-center ${
                  active
                    ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-md scale-105'
                    : darkMode
                    ? 'bg-emerald-950/75 text-amber-100 border-emerald-800 hover:border-amber-500/60'
                    : 'bg-white text-emerald-950 border-emerald-200 hover:border-amber-400 hover:bg-amber-50/60'
                }`}
                aria-label={`${item.nameAr} (${item.letter})`}
              >
                {item.letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Letter Detailed Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className={`lg:col-span-7 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-4">
            <div className="flex items-center gap-3.5">
              <div
                className="w-16 h-16 rounded-2xl bg-amber-500 text-emerald-950 font-arabic text-4xl font-extrabold flex items-center justify-center shadow"
                dir="rtl"
              >
                {activeEntry.letter}
              </div>
              <div>
                <h4 className={`text-xl font-extrabold ${headingText}`}>
                  {isArabic ? `حرف ${activeEntry.nameAr}` : `${activeEntry.nameEn} (${activeEntry.letter})`}
                </h4>
                <p className="text-xs sm:text-sm font-bold text-amber-500">
                  {isArabic ? activeEntry.makhrajAr : activeEntry.makhrajEn}
                </p>
              </div>
            </div>
            <span
              className={`px-3.5 py-2 rounded-xl font-arabic text-xl font-bold ${
                darkMode
                  ? 'bg-emerald-950 border border-amber-500/40 text-amber-300'
                  : 'bg-amber-50 border border-amber-300 text-emerald-950'
              }`}
              dir="rtl"
            >
              {activeEntry.exampleAr}
            </span>
          </div>

          {/* Attributes (Sifaat) */}
          <div className="space-y-3">
            <div className={`p-3.5 rounded-xl ${innerCardBg} space-y-2`}>
              <p className="text-xs font-bold text-amber-500">
                {isArabic
                  ? 'الصفات الخمس التي لها ضد (تحليل الحرف)'
                  : 'Five Opposing Attributes'}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeEntry.sifaatOppositesAr.map((sf, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
                      darkMode
                        ? 'bg-emerald-900 border border-emerald-700 text-emerald-100'
                        : 'bg-white border border-emerald-200 text-emerald-900'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>{sf}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className={`p-3.5 rounded-xl ${innerCardBg} space-y-2`}>
              <p className="text-xs font-bold text-amber-500">
                {isArabic ? 'الصفات التي لا ضد لها' : 'Unique Non-Opposing Attributes'}
              </p>
              {activeEntry.sifaatSpecialAr.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {activeEntry.sifaatSpecialAr.map((sf, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-500/20 text-amber-500 border border-amber-500/35"
                    >
                      {sf}
                    </span>
                  ))}
                </div>
              ) : (
                <p className={`text-xs ${mutedText}`}>
                  {isArabic
                    ? 'لا توجد صفة إضافية غير متضادة لهذا الحرف (يكتفي بصفاته الخمس المتضادة).'
                    : 'No extra non-opposing attribute for this letter.'}
                </p>
              )}
            </div>
          </div>

          {/* Practical Articulation Tip */}
          <div
            className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
              darkMode
                ? 'bg-amber-950/35 border-amber-500/40 text-amber-100'
                : 'bg-amber-50 border-amber-300 text-emerald-950'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p>
              <strong>{isArabic ? 'تنبيه نطقي عملي: ' : 'Practical Tip: '}</strong>
              {isArabic ? activeEntry.tipAr : activeEntry.tipEn}
            </p>
          </div>

          {/* Voice Recorder inside Letter Lab */}
          <RecitationRecorder
            isArabic={isArabic}
            darkMode={darkMode}
            compact
            titleAr={`سجّل نطق حرف (${activeEntry.nameAr}) والمثال`}
            titleEn={`Record & Check ${activeEntry.nameEn}`}
          />
        </div>

        {/* Side Anatomical Diagram matching letter's area */}
        <div className={`lg:col-span-5 p-4 sm:p-5 rounded-2xl ${cardBg} shadow-md space-y-3`}>
          <div className="space-y-0.5">
            <p className="text-[11px] font-bold text-amber-500">
              {isArabic ? 'الموضع التشريحي للعضو النطقي' : 'Matching Anatomical Region'}
            </p>
            <h4 className={`text-sm sm:text-base font-extrabold ${headingText}`}>
              {isArabic ? matchingDiagram.titleAr : matchingDiagram.titleEn}
            </h4>
          </div>
          <div className="rounded-xl overflow-hidden bg-[#fdfbf7] border border-emerald-200">
            <img
              src={matchingDiagram.image}
              alt={isArabic ? matchingDiagram.altAr : matchingDiagram.altEn}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain aspect-[4/3] block"
            />
          </div>
          <p className={`text-xs leading-relaxed ${mutedText}`}>
            {isArabic ? matchingDiagram.bookNoteAr : matchingDiagram.bookNoteEn}
          </p>
        </div>
      </div>
    </div>
  );
}
