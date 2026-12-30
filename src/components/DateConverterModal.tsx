import React, { useState, useMemo } from 'react';
import {
  ArrowRightLeft,
  Calendar,
  Sparkles,
  CheckCircle2,
  Copy,
  X,
  Flame,
} from 'lucide-react';
import {
  HIJRI_MONTHS,
  convertGregorianToHijri,
  convertHijriToGregorian,
  evaluateDaySignificance,
} from '../utils/calendarUtils';

interface DateConverterModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  darkMode: boolean;
}

export default function DateConverterModal({
  isOpen,
  onClose,
  isArabic,
  darkMode,
}: DateConverterModalProps) {
  const [mode, setMode] = useState<'gregorian_to_hijri' | 'hijri_to_gregorian'>('gregorian_to_hijri');

  // Mode 1: Gregorian input
  const [gregInput, setGregInput] = useState<string>(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });

  // Mode 2: Hijri inputs
  const [hijriDay, setHijriDay] = useState<number>(1);
  const [hijriMonth, setHijriMonth] = useState<number>(9); // Ramadan default
  const [hijriYear, setHijriYear] = useState<number>(1448);

  const [copied, setCopied] = useState(false);

  // Computed results
  const gToHResult = useMemo(() => {
    try {
      const [y, m, d] = gregInput.split('-').map(Number);
      if (!y || !m || !d) return null;
      const dateObj = new Date(y, m - 1, d, 12, 0, 0);
      const hijri = convertGregorianToHijri(dateObj);
      const significance = evaluateDaySignificance(dateObj);
      return { dateObj, hijri, significance };
    } catch {
      return null;
    }
  }, [gregInput]);

  const hToGResult = useMemo(() => {
    try {
      const gDate = convertHijriToGregorian(hijriYear, hijriMonth, hijriDay);
      const hijri = convertGregorianToHijri(gDate);
      const significance = evaluateDaySignificance(gDate);
      return { gDate, hijri, significance };
    } catch {
      return null;
    }
  }, [hijriYear, hijriMonth, hijriDay]);

  if (!isOpen) return null;

  const handleCopy = (text: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSetToday = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    setGregInput(`${y}-${m}-${d}`);

    const h = convertGregorianToHijri(now);
    setHijriDay(h.day);
    setHijriMonth(h.month);
    setHijriYear(h.year);
  };

  const cardSurface = darkMode
    ? 'bg-emerald-950 border border-emerald-800 text-amber-50'
    : 'bg-white border border-emerald-200 text-emerald-950';

  return (
    <div
      className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className={`max-w-xl w-full p-6 rounded-3xl shadow-2xl space-y-5 ${cardSurface}`}>
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3 border-emerald-500/20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <ArrowRightLeft className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold">
                {isArabic ? 'محوّل التاريخ الهجري والميلادي' : 'Hijri & Gregorian Date Converter'}
              </h3>
              <p className={`text-xs ${darkMode ? 'text-emerald-200/70' : 'text-emerald-800/70'}`}>
                {isArabic ? 'تحويل فوري دقيق وفق تقويم أم القرى' : 'Instant two-way conversion based on Umm al-Qura'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-red-500/15 text-red-400 hover:bg-red-500/25 transition text-xs font-bold"
            aria-label={isArabic ? 'إغلاق' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex rounded-xl overflow-hidden border border-emerald-700 bg-emerald-950 p-1 text-xs font-bold gap-1">
          <button
            type="button"
            onClick={() => setMode('gregorian_to_hijri')}
            className={`flex-1 py-2 rounded-lg transition ${
              mode === 'gregorian_to_hijri'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : 'text-amber-200 hover:bg-emerald-900/60'
            }`}
          >
            {isArabic ? 'من ميلادي إلى هجري (G ➔ H)' : 'Gregorian to Hijri (G ➔ H)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('hijri_to_gregorian')}
            className={`flex-1 py-2 rounded-lg transition ${
              mode === 'hijri_to_gregorian'
                ? 'bg-amber-500 text-emerald-950 shadow'
                : 'text-amber-200 hover:bg-emerald-900/60'
            }`}
          >
            {isArabic ? 'من هجري إلى ميلادي (H ➔ G)' : 'Hijri to Gregorian (H ➔ G)'}
          </button>
        </div>

        {/* Quick Today Button */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSetToday}
            className="text-xs font-semibold text-amber-400 hover:underline flex items-center gap-1"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{isArabic ? 'تعيين إلى تاريخ اليوم' : 'Set to Today'}</span>
          </button>
        </div>

        {/* Inputs */}
        {mode === 'gregorian_to_hijri' ? (
          <div className="space-y-3">
            <label
              htmlFor="converter-greg-date"
              className={`text-xs font-semibold block ${darkMode ? 'text-emerald-300' : 'text-emerald-800'}`}
            >
              {isArabic ? 'اختر التاريخ الميلادي:' : 'Select Gregorian Date:'}
            </label>
            <input
              id="converter-greg-date"
              aria-label={isArabic ? 'التاريخ الميلادي' : 'Gregorian Date'}
              type="date"
              value={gregInput}
              onChange={(e) => setGregInput(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-amber-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        ) : (
          <div className="space-y-3">
            <span className={`text-xs font-semibold block ${darkMode ? 'text-emerald-300' : 'text-emerald-800'}`}>
              {isArabic ? 'أدخل التاريخ الهجري:' : 'Enter Hijri Date:'}
            </span>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label htmlFor="converter-hijri-day" className="text-[11px] opacity-75 block mb-1">
                  {isArabic ? 'اليوم' : 'Day'}
                </label>
                <input
                  id="converter-hijri-day"
                  aria-label={isArabic ? 'اليوم الهجري' : 'Hijri Day'}
                  type="number"
                  min={1}
                  max={30}
                  value={hijriDay}
                  onChange={(e) => setHijriDay(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-emerald-900/60 border border-emerald-700 text-amber-100 text-sm text-center"
                />
              </div>
              <div>
                <label htmlFor="converter-hijri-month" className="text-[11px] opacity-75 block mb-1">
                  {isArabic ? 'الشهر' : 'Month'}
                </label>
                <select
                  id="converter-hijri-month"
                  aria-label={isArabic ? 'الشهر الهجري' : 'Hijri Month'}
                  value={hijriMonth}
                  onChange={(e) => setHijriMonth(Number(e.target.value))}
                  className="w-full px-2 py-2 rounded-xl bg-emerald-900 border border-emerald-700 text-amber-100 text-xs cursor-pointer"
                >
                  {HIJRI_MONTHS.map((m) => (
                    <option key={m.number} value={m.number}>
                      {isArabic ? `${m.number}. ${m.nameAr}` : `${m.number}. ${m.nameEn}`}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="converter-hijri-year" className="text-[11px] opacity-75 block mb-1">
                  {isArabic ? 'السنة' : 'Year'}
                </label>
                <input
                  id="converter-hijri-year"
                  aria-label={isArabic ? 'السنة الهجرية' : 'Hijri Year'}
                  type="number"
                  min={1300}
                  max={1600}
                  value={hijriYear}
                  onChange={(e) => setHijriYear(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-emerald-900/60 border border-emerald-700 text-amber-100 text-sm text-center"
                />
              </div>
            </div>
          </div>
        )}

        {/* Conversion Result Box */}
        {mode === 'gregorian_to_hijri' && gToHResult && (
          <div className="p-4 rounded-2xl bg-emerald-900/80 border border-amber-500/50 space-y-3 text-start">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-amber-400 font-semibold">
                {isArabic ? 'التاريخ الهجري المقابل:' : 'Corresponding Hijri Date:'}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(gToHResult.hijri.formattedAr)}
                className="text-xs text-emerald-300 hover:text-amber-300 flex items-center gap-1 font-semibold"
              >
                {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (isArabic ? 'تم النسخ' : 'Copied') : isArabic ? 'نسخ' : 'Copy'}</span>
              </button>
            </div>

            <p className="text-xl sm:text-2xl font-bold font-arabic text-amber-300">
              {isArabic ? gToHResult.hijri.formattedAr : gToHResult.hijri.formattedEn}
            </p>

            {/* Religious Significance */}
            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-emerald-800">
              {gToHResult.significance.fastingTypes.map((f, i) => (
                <span key={i} className="text-xs px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  <span>{isArabic ? f : gToHResult.significance.fastingTypesEn[i] || f}</span>
                </span>
              ))}
              {gToHResult.significance.occasions.map((occ, i) => (
                <span key={i} className="text-xs px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{isArabic ? occ : gToHResult.significance.occasionsEn[i] || occ}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {mode === 'hijri_to_gregorian' && hToGResult && (
          <div className="p-4 rounded-2xl bg-emerald-900/80 border border-amber-500/50 space-y-3 text-start">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-amber-400 font-semibold">
                {isArabic ? 'التاريخ الميلادي المقابل:' : 'Corresponding Gregorian Date:'}
              </span>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    new Intl.DateTimeFormat(isArabic ? 'ar-TN' : 'en-US', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    }).format(hToGResult.gDate)
                  )
                }
                className="text-xs text-emerald-300 hover:text-amber-300 flex items-center gap-1 font-semibold"
              >
                {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (isArabic ? 'تم النسخ' : 'Copied') : isArabic ? 'نسخ' : 'Copy'}</span>
              </button>
            </div>

            <p className="text-xl sm:text-2xl font-bold text-amber-300">
              {new Intl.DateTimeFormat(isArabic ? 'ar-TN' : 'en-US', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              }).format(hToGResult.gDate)}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-emerald-800">
              {hToGResult.significance.fastingTypes.map((f, i) => (
                <span key={i} className="text-xs px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  <span>{isArabic ? f : hToGResult.significance.fastingTypesEn[i] || f}</span>
                </span>
              ))}
              {hToGResult.significance.occasions.map((occ, i) => (
                <span key={i} className="text-xs px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{isArabic ? occ : hToGResult.significance.occasionsEn[i] || occ}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
