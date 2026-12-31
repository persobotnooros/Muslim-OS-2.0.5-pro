import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  Volume2,
  Square,
  Repeat,
} from 'lucide-react';
import type { MatnChapter, MatnId, MatnVerse } from '../data/mutunData';

interface MutunMemorizerPanelProps {
  matnId: MatnId;
  matnTitleAr: string;
  matnTitleEn: string;
  chapters: MatnChapter[];
  isArabic: boolean;
  darkMode: boolean;
}

const STORAGE_MEMO_PREFIX = 'muslim_os_matn_memo_v1_';

interface MemoState {
  batchSize: number;
  dayIndex: number;
  completedDays: number[];
}

export function MutunMemorizerPanel({
  matnId,
  matnTitleAr,
  matnTitleEn,
  chapters,
  isArabic,
  darkMode,
}: MutunMemorizerPanelProps) {
  const allVerses = useMemo<MatnVerse[]>(() => {
    const list: MatnVerse[] = [];
    for (const ch of chapters) {
      for (const v of ch.verses) list.push(v);
    }
    return list;
  }, [chapters]);

  const [state, setState] = useState<MemoState>(() => {
    try {
      const raw = localStorage.getItem(`${STORAGE_MEMO_PREFIX}${matnId}`);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { batchSize: 5, dayIndex: 0, completedDays: [] };
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`${STORAGE_MEMO_PREFIX}${matnId}`);
      if (raw) {
        setState(JSON.parse(raw));
      } else {
        setState({ batchSize: 5, dayIndex: 0, completedDays: [] });
      }
    } catch {
      setState({ batchSize: 5, dayIndex: 0, completedDays: [] });
    }
  }, [matnId]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_MEMO_PREFIX}${matnId}`, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [matnId, state]);

  const [targetReps, setTargetReps] = useState<number>(5);
  const [currentReps, setCurrentReps] = useState<number>(0);
  const [hideText, setHideText] = useState<boolean>(false);
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [ttsRate, setTtsRate] = useState<number>(0.85);

  const totalDays = Math.max(1, Math.ceil(allVerses.length / state.batchSize));
  const safeDayIndex = Math.min(state.dayIndex, totalDays - 1);
  const dayStart = safeDayIndex * state.batchSize;
  const dayVerses = allVerses.slice(dayStart, dayStart + state.batchSize);
  const isDayDone = state.completedDays.includes(safeDayIndex);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const speakBatch = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    stopSpeech();
    const combined = dayVerses
      .map((v) => v.fullTextAr || `${v.sadrAr} ... ${v.ajuzAr}`)
      .join(' . ');
    if (!combined.trim()) return;
    const utter = new SpeechSynthesisUtterance(combined);
    utter.lang = 'ar-SA';
    utter.rate = ttsRate;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const toggleDayDone = () => {
    setState((prev) => ({
      ...prev,
      completedDays: prev.completedDays.includes(safeDayIndex)
        ? prev.completedDays.filter((d) => d !== safeDayIndex)
        : [...prev.completedDays, safeDayIndex],
    }));
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const progressPct = Math.round((state.completedDays.length / totalDays) * 100);

  return (
    <div className="space-y-4" data-testid="mutun-memorizer-panel">
      {/* Control Banner */}
      <div className={`p-4 sm:p-5 rounded-2xl ${cardBg} shadow-md space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-3">
          <div>
            <p className="text-[11px] font-bold text-amber-500">
              {isArabic ? 'مُحفّظ المتون اليومي بالتكرار' : 'Daily Verse Memorizer'}
            </p>
            <h3 className={`text-base sm:text-lg font-extrabold ${headingText}`}>
              {isArabic ? matnTitleAr : matnTitleEn} —{' '}
              {isArabic
                ? `ورد اليوم ${safeDayIndex + 1} من ${totalDays}`
                : `Day ${safeDayIndex + 1} of ${totalDays}`}
            </h3>
          </div>

          <div className="text-xs font-bold text-amber-500">
            {isArabic
              ? `الإنجاز: ${state.completedDays.length} / ${totalDays} يوم (${progressPct}%)`
              : `Done: ${state.completedDays.length} / ${totalDays} (${progressPct}%)`}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Batch Size */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className={mutedText}>{isArabic ? 'عدد الأبيات يومياً:' : 'Verses/day:'}</span>
            {[3, 5, 7, 10].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => {
                  stopSpeech();
                  setCurrentReps(0);
                  setState((prev) => ({ ...prev, batchSize: sz, dayIndex: 0 }));
                }}
                className={`px-2.5 py-1 rounded-lg font-bold border transition ${
                  state.batchSize === sz
                    ? 'bg-amber-500 text-emerald-950 border-amber-400'
                    : darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          {/* Speech Read Aloud */}
          {typeof window !== 'undefined' && 'speechSynthesis' in window && (
            <div className="flex items-center gap-1.5">
              {!speaking ? (
                <button
                  type="button"
                  onClick={speakBatch}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isArabic ? 'استمع للورد' : 'Listen'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopSpeech}
                  className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{isArabic ? 'إيقاف القراءة' : 'Stop'}</span>
                </button>
              )}
              {[0.7, 0.85, 1.0].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setTtsRate(r)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${
                    ttsRate === r
                      ? 'bg-amber-500/25 border-amber-400 text-amber-500'
                      : darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-emerald-200'
                      : 'bg-white border-emerald-200 text-emerald-900'
                  }`}
                >
                  {r}x
                </button>
              ))}
            </div>
          )}

          {/* Blind Recall Toggle */}
          <button
            type="button"
            onClick={() => setHideText((h) => !h)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
              hideText
                ? 'bg-amber-500 text-emerald-950 border-amber-400'
                : darkMode
                ? 'bg-emerald-950 border-emerald-800 text-amber-200'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            {hideText ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{hideText ? (isArabic ? 'إظهار الأبيات' : 'Show Verses') : (isArabic ? 'إخفاء للاختبار' : 'Hide to Test')}</span>
          </button>
        </div>

        {/* Daily Verses List */}
        <div className="space-y-2.5">
          {dayVerses.map((v) => (
            <div key={v.number} className={`p-4 rounded-xl ${innerCardBg} space-y-1.5`}>
              <div className="flex items-center justify-between text-[11px] font-bold text-amber-500">
                <span>{isArabic ? `البيت ${v.number}` : `Verse ${v.number}`}</span>
              </div>
              {hideText ? (
                <p className={`text-sm italic text-center py-2 ${mutedText}`}>
                  {isArabic ? '• • • • • (سمّع البيت غيباً ثم أظهره للتأكد) • • • • •' : '• • • Recall from memory • • •'}
                </p>
              ) : v.fullTextAr ? (
                <p className="font-arabic text-lg sm:text-xl font-bold leading-loose text-center" dir="rtl">
                  {v.fullTextAr}
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-arabic text-lg sm:text-xl font-bold leading-loose text-center" dir="rtl">
                  <span>{v.sadrAr}</span>
                  <span>{v.ajuzAr}</span>
                </div>
              )}
              {!hideText && v.tafsirAr && (
                <p className={`text-xs leading-relaxed pt-1 border-t border-emerald-500/15 ${mutedText}`}>
                  {isArabic ? v.tafsirAr : v.tafsirEn}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Repetition Counter & Complete Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-500/20">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentReps((r) => r + 1)}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition"
            >
              <Repeat className="w-4 h-4" />
              <span>
                {isArabic
                  ? `تكرار (${currentReps} / ${targetReps})`
                  : `Rep (${currentReps} / ${targetReps})`}
              </span>
            </button>
            <select
              value={targetReps}
              onChange={(e) => setTargetReps(Number(e.target.value))}
              aria-label={isArabic ? 'الهدف اليومي للتكرار' : 'Target repetitions'}
              className={`px-2.5 py-2 rounded-xl border text-xs font-bold ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-amber-200'
                  : 'bg-white border-emerald-200 text-emerald-950'
              }`}
            >
              {[3, 5, 7, 10, 20].map((n) => (
                <option key={n} value={n}>
                  {isArabic ? `الهدف: ${n} مرات` : `Goal: ${n}x`}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setCurrentReps(0)}
              className={`p-2 rounded-xl border transition ${
                darkMode
                  ? 'bg-emerald-950 border-emerald-800 text-emerald-200 hover:border-amber-400'
                  : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
              }`}
              aria-label={isArabic ? 'تصفير العداد' : 'Reset counter'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleDayDone}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              isDayDone
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : darkMode
                ? 'bg-emerald-950 border border-emerald-700 text-amber-300 hover:border-amber-400'
                : 'bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isDayDone
                ? isArabic
                  ? 'تم حفظ ورد اليوم'
                  : 'Day Completed'
                : isArabic
                ? 'تحديد الورد كمحفوظ'
                : 'Mark Day Memorized'}
            </span>
          </button>
        </div>

        {/* Day Prev / Next */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            disabled={safeDayIndex === 0}
            onClick={() => {
              stopSpeech();
              setCurrentReps(0);
              setState((prev) => ({ ...prev, dayIndex: Math.max(0, safeDayIndex - 1) }));
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 border disabled:opacity-40 transition ${
              darkMode
                ? 'bg-emerald-950 border-emerald-800 text-amber-200'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            {isArabic ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>{isArabic ? 'اليوم السابق' : 'Previous Day'}</span>
          </button>

          <button
            type="button"
            disabled={safeDayIndex >= totalDays - 1}
            onClick={() => {
              stopSpeech();
              setCurrentReps(0);
              setState((prev) => ({ ...prev, dayIndex: Math.min(totalDays - 1, safeDayIndex + 1) }));
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 border disabled:opacity-40 transition ${
              darkMode
                ? 'bg-emerald-950 border-emerald-800 text-amber-200'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <span>{isArabic ? 'اليوم التالي' : 'Next Day'}</span>
            {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
