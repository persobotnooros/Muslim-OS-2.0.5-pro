/**
 * Dual Hijri & Gregorian Calendar component with fasting days and Islamic occasion highlights.
 */
import React, { useState, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
  Clock,
  ArrowRightLeft,
  CheckCircle2,
  Bell,
  X,
} from 'lucide-react';
import {
  CalendarDayCell,
  buildMonthCalendarGrid,
  convertGregorianToHijri,
  HIJRI_MONTHS,
} from '../utils/calendarUtils';

interface DualHijriCalendarProps {
  isArabic: boolean;
  darkMode: boolean;
  onOpenConverter?: () => void;
  onSyncReminder?: (title: string, dateIso: string) => void;
}

export default function DualHijriCalendar({
  isArabic,
  darkMode,
  onOpenConverter,
  onSyncReminder,
}: DualHijriCalendarProps) {
  const today = useMemo(() => new Date(), []);

  // View state: current displayed year and month (0..11)
  const [viewDate, setViewDate] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedCell, setSelectedCell] = useState<CalendarDayCell | null>(null);
  const [reminderToast, setReminderToast] = useState<string | null>(null);

  const gridCells = useMemo(() => {
    return buildMonthCalendarGrid(viewDate.getFullYear(), viewDate.getMonth(), today);
  }, [viewDate, today]);

  // Find the prominent Hijri month spanning this Gregorian month
  const prominentHijriInfo = useMemo(() => {
    const mid = new Date(viewDate.getFullYear(), viewDate.getMonth(), 15);
    return convertGregorianToHijri(mid);
  }, [viewDate]);

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleToday = () => {
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
    const todayCell = gridCells.find((c) => c.significance.isToday);
    if (todayCell) setSelectedCell(todayCell);
  };

  const gregorianMonthTitle = useMemo(() => {
    return new Intl.DateTimeFormat(isArabic ? 'ar-TN' : 'en-US', {
      month: 'long',
      year: 'numeric',
    }).format(viewDate);
  }, [viewDate, isArabic]);

  const weekdays = useMemo(() => {
    return isArabic
      ? ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  }, [isArabic]);

  const handleAddDayReminder = (cell: CalendarDayCell) => {
    if (!onSyncReminder) return;
    const title = isArabic
      ? `تذكير يوم ${cell.significance.fastingTypes[0] || cell.significance.occasions[0] || 'المناسبة'} (${cell.iso})`
      : `Reminder for ${cell.significance.fastingTypesEn[0] || cell.significance.occasionsEn[0] || 'Day'} (${cell.iso})`;
    onSyncReminder(title, cell.iso);
    setReminderToast(
      isArabic
        ? `✓ تم تفعيل تذكير لهذا اليوم (${cell.iso}) وتزامن مع الملاحظات!`
        : `✓ Reminder activated for this day (${cell.iso})!`
    );
    setTimeout(() => setReminderToast(null), 4000);
  };

  const cardSurface = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800 text-amber-50'
    : 'bg-white border border-emerald-100 text-emerald-950';

  return (
    <div className={`p-5 sm:p-6 rounded-3xl shadow-md space-y-4 ${cardSurface}`}>
      {/* Calendar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/15 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center border border-amber-500/30">
              <CalendarIcon className="w-4 h-4" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
              <span>{isArabic ? 'التقويم الهجري والميلادي المزدوج' : 'Dual Hijri & Gregorian Calendar'}</span>
            </h3>
          </div>
          <p className={`text-xs mt-1.5 ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
            {isArabic
              ? `عرض متزامن لشهري ${prominentHijriInfo.monthNameAr} ${prominentHijriInfo.year} هـ و ${gregorianMonthTitle} مع تمييز صيام التطوع والمناسبات الإسلامية`
              : `Synced view for ${prominentHijriInfo.monthNameEn} ${prominentHijriInfo.year} AH & ${gregorianMonthTitle} with Sunnah fasting & holidays`}
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-2 flex-wrap">
          {onOpenConverter && (
            <button
              type="button"
              onClick={onOpenConverter}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-700 text-amber-300 hover:border-amber-400'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <ArrowRightLeft className="w-3.5 h-3.5 text-amber-400" />
              <span>{isArabic ? 'تحويل التاريخ' : 'Date Converter'}</span>
            </button>
          )}

          <div className="flex items-center rounded-xl overflow-hidden border border-emerald-700 bg-emerald-950 text-amber-200">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="p-1.5 hover:bg-emerald-800 transition"
              aria-label={isArabic ? 'الشهر السابق' : 'Previous Month'}
              title={isArabic ? 'الشهر السابق' : 'Previous Month'}
            >
              {isArabic ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleToday}
              className="px-2.5 py-1 text-xs font-bold border-x border-emerald-800 hover:bg-emerald-800 transition text-amber-300"
            >
              {isArabic ? 'اليوم' : 'Today'}
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1.5 hover:bg-emerald-800 transition"
              aria-label={isArabic ? 'الشهر التالي' : 'Next Month'}
              title={isArabic ? 'الشهر التالي' : 'Next Month'}
            >
              {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {reminderToast && (
        <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-400 text-xs text-amber-200 font-semibold flex items-center justify-between gap-2">
          <span>{reminderToast}</span>
          <button type="button" onClick={() => setReminderToast(null)}>✕</button>
        </div>
      )}

      {/* Color Legend */}
      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold py-1">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-md bg-amber-500/25 border border-amber-400"></span>
          <span className="text-amber-400">{isArabic ? 'صيام تطوع (إثنين / خميس / بيض)' : 'Voluntary Fasting'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-md bg-emerald-500/25 border border-emerald-400"></span>
          <span className="text-emerald-400">{isArabic ? 'مناسبات دينية وأعياد' : 'Islamic Occasions'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-md bg-blue-500/30 border border-blue-400"></span>
          <span className="text-blue-300">{isArabic ? 'اليوم الحالي' : 'Today'}</span>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[340px]">
          {/* Weekday Names */}
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-bold text-emerald-400 pb-2 border-b border-emerald-500/20">
            {weekdays.map((w, idx) => (
              <div key={idx} className={idx === 5 ? 'text-amber-400 font-extrabold' : ''}>
                {w}
              </div>
            ))}
          </div>

          {/* 42 Day Cells */}
          <div className="grid grid-cols-7 gap-1.5 pt-2">
            {gridCells.map((cell) => {
              const sig = cell.significance;
              const isSelected = selectedCell?.iso === cell.iso;

              // Color classes
              let cellClass = '';
              if (sig.isToday) {
                cellClass = 'ring-2 ring-blue-400 bg-blue-950/70 border-blue-400/80 shadow-md';
              } else if (sig.badgeColor === 'emerald') {
                cellClass = 'bg-emerald-950 border-emerald-500/80 shadow-sm';
              } else if (sig.badgeColor === 'amber') {
                cellClass = 'bg-amber-950/40 border-amber-500/80 shadow-sm';
              } else if (sig.badgeColor === 'purple') {
                cellClass = 'bg-purple-950/40 border-purple-500/70';
              } else {
                cellClass = cell.isCurrentMonth
                  ? darkMode
                    ? 'bg-emerald-950/40 border-emerald-800/80 hover:border-emerald-600'
                    : 'bg-emerald-950/90 border-emerald-900 hover:border-amber-400/70 text-amber-50'
                  : 'opacity-35 bg-black/10 border-transparent';
              }

              return (
                <button
                  type="button"
                  key={cell.iso}
                  onClick={() => setSelectedCell(cell)}
                  className={`p-1.5 sm:p-2 rounded-xl border text-center transition-all flex flex-col justify-between items-center min-h-[58px] sm:min-h-[66px] cursor-pointer ${cellClass} ${
                    isSelected ? 'scale-[1.03] ring-2 ring-amber-400 z-10' : ''
                  }`}
                >
                  {/* Top: Gregorian Day */}
                  <span
                    className={`text-sm sm:text-base font-bold leading-none ${
                      sig.isToday
                        ? 'text-blue-300 font-extrabold'
                        : sig.isFasting
                          ? 'text-amber-300 font-extrabold'
                          : sig.isOccasion
                            ? 'text-emerald-300 font-extrabold'
                            : 'text-amber-100'
                    }`}
                  >
                    {cell.gregorianDay}
                  </span>

                  {/* Middle: Hijri Day Number + Mini Indicator */}
                  <div className="flex items-center gap-0.5 my-0.5">
                    <span className="text-[11px] font-arabic font-semibold opacity-85 leading-none">
                      {cell.hijriDay}
                    </span>
                    {sig.isFasting && <Flame className="w-2.5 h-2.5 text-amber-400 shrink-0" />}
                    {sig.isOccasion && !sig.isFasting && <Sparkles className="w-2.5 h-2.5 text-emerald-400 shrink-0" />}
                  </div>

                  {/* Bottom: Sub-badge indicator */}
                  <span className="text-[9px] truncate max-w-full leading-none opacity-80">
                    {sig.isToday
                      ? isArabic
                        ? 'اليوم'
                        : 'Today'
                      : sig.isThursday
                        ? isArabic
                          ? 'خميس'
                          : 'Thu'
                        : sig.isMonday
                          ? isArabic
                            ? 'إثنين'
                            : 'Mon'
                          : sig.isWhiteDay
                            ? isArabic
                              ? 'بيض'
                              : 'White'
                            : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Day Details Drawer / Card */}
      {selectedCell && (
        <div
          className={`p-4 rounded-2xl border space-y-2.5 transition-all ${
            darkMode
              ? 'bg-emerald-950 border-amber-500/50 text-amber-50'
              : 'bg-emerald-950 border-amber-400 text-amber-50'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-amber-400">
                {selectedCell.significance.isToday
                  ? isArabic
                    ? '★ اليوم الحالي'
                    : '★ Current Day'
                  : ''}
              </span>
              <h4 className="font-bold text-base sm:text-lg">
                {isArabic
                  ? `${selectedCell.date.getDate()} ${new Intl.DateTimeFormat('ar-TN', { month: 'long', year: 'numeric' }).format(selectedCell.date)}`
                  : `${new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(selectedCell.date)}`}
              </h4>
              <p className="text-xs text-amber-300 font-arabic mt-0.5">
                {isArabic
                  ? `${selectedCell.hijriDay} ${selectedCell.hijriMonthNameAr} ${selectedCell.hijriYear} هـ`
                  : `${selectedCell.hijriDay} ${selectedCell.hijriMonthNameEn} ${selectedCell.hijriYear} AH`}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCell(null)}
              className="p-1 rounded-lg text-emerald-300 hover:text-white"
              aria-label={isArabic ? 'إغلاق' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-1 border-t border-emerald-800">
            {selectedCell.significance.fastingTypes.map((f, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold"
              >
                <Flame className="w-3 h-3" />
                <span>{isArabic ? f : selectedCell.significance.fastingTypesEn[i] || f}</span>
              </span>
            ))}

            {selectedCell.significance.occasions.map((occ, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold"
              >
                <Sparkles className="w-3 h-3" />
                <span>{isArabic ? occ : selectedCell.significance.occasionsEn[i] || occ}</span>
              </span>
            ))}

            {!selectedCell.significance.isFasting && !selectedCell.significance.isOccasion && (
              <span className="text-xs text-emerald-300/80">
                {isArabic ? 'يوم مبارك كبقية أيام السنة.' : 'A blessed regular day.'}
              </span>
            )}
          </div>

          {/* Action to set reminder */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => handleAddDayReminder(selectedCell)}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1.5"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{isArabic ? 'تفعيل تذكير لهذا اليوم' : 'Set Day Reminder'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
