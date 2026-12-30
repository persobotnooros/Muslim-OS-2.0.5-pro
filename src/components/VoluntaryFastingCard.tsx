import React, { useState, useEffect, useMemo } from 'react';
import {
  Flame,
  Bell,
  BellRing,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Info,
  ExternalLink,
  Volume2,
} from 'lucide-react';
import {
  VoluntaryFastingItem,
  getUpcomingVoluntaryFastingDays,
  loadSavedFastingAlerts,
  persistFastingAlerts,
  requestBrowserNotificationPermission,
  triggerFastingNotification,
} from '../utils/fastingUtils';

interface VoluntaryFastingCardProps {
  isArabic: boolean;
  darkMode: boolean;
  onOpenFastingTab?: () => void;
  onSyncNoteReminder?: (item: VoluntaryFastingItem, active: boolean) => void;
}

export default function VoluntaryFastingCard({
  isArabic,
  darkMode,
  onOpenFastingTab,
  onSyncNoteReminder,
}: VoluntaryFastingCardProps) {
  const [fastingDays, setFastingDays] = useState<VoluntaryFastingItem[]>([]);
  const [activeAlerts, setActiveAlerts] = useState<Record<string, boolean>>(() => loadSavedFastingAlerts());
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [notificationStatus, setNotificationStatus] = useState<string>('default');

  // Compute upcoming fasting days on mount and keep updated
  useEffect(() => {
    const list = getUpcomingVoluntaryFastingDays();
    setFastingDays(list);
  }, []);

  // Sync notification permission state
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotificationStatus(Notification.permission);
    }
  }, []);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const activeAlertCount = useMemo(() => {
    return fastingDays.filter((item) => !!activeAlerts[item.id]).length;
  }, [fastingDays, activeAlerts]);

  const handleToggleAlert = async (item: VoluntaryFastingItem) => {
    const isCurrentlyActive = !!activeAlerts[item.id];
    const willBeActive = !isCurrentlyActive;

    const nextState = {
      ...activeAlerts,
      [item.id]: willBeActive,
    };
    setActiveAlerts(nextState);
    persistFastingAlerts(nextState);

    // Call external synced note handler
    if (onSyncNoteReminder) {
      onSyncNoteReminder(item, willBeActive);
    }

    if (willBeActive) {
      // Request browser notification permission if not yet requested
      const perm = await requestBrowserNotificationPermission();
      setNotificationStatus(perm);

      const title = isArabic
        ? `نظام المسلم — تم تفعيل تذكير ${item.titleAr}`
        : `MUSLIM OS — Alert Enabled for ${item.titleEn}`;
      const body = isArabic
        ? `سنذكرك بمشيئة الله عند حلول ${item.titleAr} (${item.dateLabelAr}) للاستعداد للسحور والصيام.`
        : `We will remind you when ${item.titleEn} (${item.dateLabelEn}) arrives so you can prepare for Suhoor and fasting.`;

      if (perm === 'granted') {
        triggerFastingNotification(title, body);
      }

      setToastMessage(
        isArabic
          ? `✓ تم تفعيل التنبيه لـ ${item.titleAr} (${item.remainingLabelAr})، وتمت المزامنة مع الملاحظات ولوحة التحكم!`
          : `✓ Alert enabled for ${item.titleEn} (${item.remainingLabelEn}) and synced with your reminders!`
      );
    } else {
      setToastMessage(
        isArabic
          ? `تم إلغاء تنبيه ${item.titleAr}`
          : `Alert disabled for ${item.titleEn}`
      );
    }
  };

  const handleTestNotification = async () => {
    const perm = await requestBrowserNotificationPermission();
    setNotificationStatus(perm);

    const title = isArabic
      ? 'نظام المسلم — تجربة تنبيه صيام التطوع'
      : 'MUSLIM OS — Fasting Alert Test';
    const body = isArabic
      ? 'تنبيهات صيام الإثنين والخميس والأيام البيض تعمل بنجاح!'
      : 'Monday, Thursday & White Days fasting reminders are working successfully!';

    if (perm === 'granted') {
      const sent = triggerFastingNotification(title, body);
      if (sent) {
        setToastMessage(
          isArabic
            ? '✓ تم إرسال إشعار تجريبي إلى جهازك بنجاح!'
            : '✓ Test notification sent to your device successfully!'
        );
        return;
      }
    }

    setToastMessage(
      isArabic
        ? 'تم تفعيل التنبيهات داخل التطبيق وفي قائمة الملاحظات المتزامنة بنجاح.'
        : 'In-app reminders are active and synchronized with your notes schedule.'
    );
  };

  const cardContainerClass = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800 text-amber-50'
    : 'bg-white border border-emerald-100 text-emerald-950';

  return (
    <div className={`p-5 sm:p-6 rounded-3xl shadow-md space-y-5 transition-all ${cardContainerClass}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/15 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center border border-amber-500/30">
              <Flame className="w-4 h-4" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
              <span>{isArabic ? 'أيام صيام التطوع ومواعيد السُنّة' : 'Voluntary Fasting & Sunnah Days'}</span>
            </h3>
            {activeAlertCount > 0 && (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold animate-pulse">
                {isArabic ? `${activeAlertCount} تنبيهات مفعّلة` : `${activeAlertCount} Alerts Active`}
              </span>
            )}
          </div>
          <p className={`text-xs mt-1.5 ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
            {isArabic
              ? 'متابعة مواعيد صيام الإثنين والخميس والأيام البيض مع كم تبقى وتفعيل تنبيهات التذكير بالسحور'
              : 'Track upcoming Monday, Thursday, and White Days fasts with arrival countdown and reminders'}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleTestNotification}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
              darkMode
                ? 'bg-emerald-950/70 border-emerald-700 text-amber-300 hover:border-amber-400'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
            }`}
            title={isArabic ? 'تجربة إشعار التذكير' : 'Test notification'}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>{isArabic ? 'تجربة التنبيه' : 'Test Alert'}</span>
          </button>

          {onOpenFastingTab && (
            <button
              type="button"
              onClick={onOpenFastingTab}
              className="px-3 py-1.5 rounded-xl bg-amber-500 text-emerald-950 hover:bg-amber-400 text-xs font-bold transition flex items-center gap-1"
            >
              <span>{isArabic ? 'تقويم الصيام الكامل' : 'Fasting Calendar'}</span>
              <ChevronRight className={`w-3.5 h-3.5 ${isArabic ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Toast Confirmation Feedback */}
      {toastMessage && (
        <div
          className="p-3 rounded-2xl bg-amber-500/15 border border-amber-400/50 text-xs text-amber-200 font-semibold flex items-center justify-between gap-2 animate-fadeIn"
          role="status"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-amber-300 hover:text-white text-xs px-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* 3 Main Fasting Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {fastingDays.map((item) => {
          const isAlertActive = !!activeAlerts[item.id];
          const isUrgent = item.daysRemaining <= 1;

          return (
            <div
              key={item.id}
              className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 relative overflow-hidden ${
                isAlertActive
                  ? darkMode
                    ? 'bg-emerald-950/80 border-amber-500/70 shadow-lg ring-1 ring-amber-400/40'
                    : 'bg-emerald-950 border-amber-400 shadow-md ring-1 ring-amber-400/40 text-amber-50'
                  : darkMode
                    ? 'bg-emerald-950/50 border-emerald-800/80 hover:border-emerald-700'
                    : 'bg-emerald-950 border-emerald-900 text-amber-50 hover:border-amber-500/50'
              }`}
            >
              {/* Top Row: Category Pill + Countdown Badge */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-900/80 text-amber-300 border border-emerald-700 font-semibold">
                    {isArabic ? item.categoryAr : item.categoryEn}
                  </span>

                  {/* Countdown Badge (كم تبقى للوصول) */}
                  <span
                    className={`text-xs px-2.5 py-1 rounded-xl font-bold flex items-center gap-1.5 border shadow-sm ${
                      item.daysRemaining === 0
                        ? 'bg-emerald-500 text-emerald-950 border-emerald-300 animate-pulse'
                        : isUrgent
                          ? 'bg-amber-500 text-emerald-950 border-amber-400'
                          : 'bg-emerald-900/90 text-amber-300 border-emerald-700'
                    }`}
                  >
                    <Clock className="w-3 h-3 shrink-0" />
                    <span>{isArabic ? item.remainingLabelAr : item.remainingLabelEn}</span>
                  </span>
                </div>

                {/* Title & Dates */}
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-amber-100 flex items-center gap-2">
                    <span>{isArabic ? item.titleAr : item.titleEn}</span>
                  </h4>
                  <div className="text-xs text-emerald-200/90 mt-1 flex flex-col gap-0.5">
                    <span className="font-semibold">{isArabic ? item.dateLabelAr : item.dateLabelEn}</span>
                    <span className="text-amber-300/90 text-[11px]">{isArabic ? item.hijriLabelAr : item.hijriLabelEn}</span>
                  </div>
                </div>

                {/* Hadith / Merit */}
                <p className="text-xs text-emerald-100/80 italic leading-relaxed pt-2 border-t border-emerald-800/70">
                  «{isArabic ? item.meritAr : item.meritEn}»
                  <span className="block not-italic text-[10px] text-amber-400/80 mt-0.5">
                    — {isArabic ? item.hadithSourceAr : item.hadithSourceEn}
                  </span>
                </p>
              </div>

              {/* Bottom Row: Reminder Activation Button (مكان لتفعيل تنبيه للتذكير بيها) */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => void handleToggleAlert(item)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer border ${
                    isAlertActive
                      ? 'bg-amber-500 text-emerald-950 border-amber-400 hover:bg-amber-400 shadow'
                      : 'bg-emerald-900/80 text-amber-200 border-emerald-700 hover:bg-emerald-800 hover:border-amber-400/60'
                  }`}
                  aria-pressed={isAlertActive}
                >
                  {isAlertActive ? (
                    <>
                      <BellRing className="w-3.5 h-3.5 animate-bounce text-emerald-950" />
                      <span>{isArabic ? '✓ تم تفعيل التنبيه (انقر للإلغاء)' : '✓ Reminder Active (Click to Off)'}</span>
                    </>
                  ) : (
                    <>
                      <Bell className="w-3.5 h-3.5 text-amber-400" />
                      <span>{isArabic ? 'تفعيل تنبيه للتذكير' : 'Enable Reminder Alert'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
