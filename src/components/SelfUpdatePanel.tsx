// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';
import {
  SELF_UPDATE_THRESHOLD_DAYS,
  SelfUpdateState,
  daysSinceLastUpdate,
  runSelfUpdateCheck,
} from '../utils/selfUpdateService';

interface SelfUpdatePanelProps {
  isArabic: boolean;
  darkMode: boolean;
  state: SelfUpdateState;
  onStateChange: (next: SelfUpdateState) => void;
}

export default function SelfUpdatePanel({
  isArabic,
  darkMode,
  state,
  onStateChange,
}: SelfUpdatePanelProps) {
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'offline'; text: string } | null>(null);

  const daysElapsed = useMemo(
    () => daysSinceLastUpdate(state.lastUpdatedAt),
    [state.lastUpdatedAt]
  );
  const daysRemaining = Math.max(0, SELF_UPDATE_THRESHOLD_DAYS - daysElapsed);
  const progressPct = Math.min(100, Math.round((daysElapsed / SELF_UPDATE_THRESHOLD_DAYS) * 100));

  const formattedLastUpdate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(isArabic ? 'ar-TN' : 'en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(new Date(state.lastUpdatedAt));
    } catch {
      return state.lastUpdatedAt.slice(0, 10);
    }
  }, [state.lastUpdatedAt, isArabic]);

  const handleManualUpdate = async () => {
    setChecking(true);
    setFeedback(null);
    try {
      const result = await runSelfUpdateCheck({ force: true });
      onStateChange(result.state);
      if (result.wasUpdated) {
        setFeedback({
          type: 'ok',
          text: isArabic
            ? result.source === 'remote_github'
              ? 'تم تحديث الروابط والمصادر بنجاح من المستودع الرسمي على GitHub.'
              : 'تم تحديث الروابط والمصادر من النسخة الاحتياطية المحلية داخل التطبيق.'
            : result.source === 'remote_github'
            ? 'Links and verified sources were successfully updated from the official GitHub repository.'
            : 'Links and sources were refreshed from the bundled local manifest.',
        });
      } else {
        setFeedback({
          type: 'offline',
          text: isArabic
            ? 'تعذّر الوصول حالياً إلى الإنترنت — يستمر التطبيق بالعمل بأمان بالروابط والمصادر المحفوظة.'
            : 'Unable to reach the update server right now — continuing safely with cached sources.',
        });
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div
      data-testid="self-update-panel"
      className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
        darkMode
          ? 'bg-emerald-950/75 border-emerald-700/70 text-amber-50'
          : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="text-sm sm:text-base font-extrabold flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              {isArabic
                ? 'التحديث الذاتي للروابط والمصادر (كل 700 يوم)'
                : 'Automatic Self-Update (Every 700 Days)'}
            </span>
          </h3>
          <p className={`text-xs leading-relaxed ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
            {isArabic
              ? 'يفحص التطبيق تلقائياً الروابط والمصادر الرسمية ويحدّثها إذا مرّ أكثر من 700 يوم على آخر تحديث.'
              : 'Automatically checks and refreshes official links and sources when more than 700 days pass since the last update.'}
          </p>
        </div>

        <button
          type="button"
          data-testid="self-update-now-btn"
          disabled={checking}
          onClick={handleManualUpdate}
          className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-emerald-950 font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition whitespace-nowrap"
        >
          <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${checking ? 'animate-spin' : ''}`} />
          <span>
            {checking
              ? isArabic
                ? 'جارٍ التحديث...'
                : 'Updating...'
              : isArabic
              ? 'فحص وتحديث الآن'
              : 'Check & Update Now'}
          </span>
        </button>
      </div>

      {/* Cycle Progress */}
      <div className={`p-3.5 rounded-xl border space-y-2 ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-white border-emerald-100'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span>
            <strong className="text-amber-500">{isArabic ? 'آخر تحديث: ' : 'Last update: '}</strong>
            {formattedLastUpdate}
          </span>
          <span className="font-bold text-amber-500">
            {daysRemaining === 0
              ? isArabic
                ? 'حان موعد التحديث التلقائي'
                : 'Automatic update due'
              : isArabic
              ? `متبقي ${daysRemaining} يوم للتحديث التلقائي`
              : `${daysRemaining} days until next auto-update`}
          </span>
        </div>
        <div className={`h-2 w-full rounded-full overflow-hidden ${darkMode ? 'bg-emerald-900' : 'bg-emerald-100'}`}>
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-300"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>
        <div className={`flex justify-between text-[11px] font-mono ${darkMode ? 'text-emerald-300/75' : 'text-emerald-800/75'}`}>
          <span>{isArabic ? `مضى ${daysElapsed} يوم` : `${daysElapsed} days elapsed`}</span>
          <span>{isArabic ? `الدورة: ${SELF_UPDATE_THRESHOLD_DAYS} يوم` : `Cycle: ${SELF_UPDATE_THRESHOLD_DAYS} days`}</span>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
            feedback.type === 'ok'
              ? darkMode
                ? 'bg-emerald-900/60 border-emerald-500/40 text-emerald-200'
                : 'bg-emerald-100 border-emerald-300 text-emerald-900'
              : darkMode
              ? 'bg-amber-900/35 border-amber-500/40 text-amber-200'
              : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Updatable Verified Sources */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-amber-500">
          {isArabic
            ? `المصادر والروابط المحدَّثة (${state.manifest.sources.length}):`
            : `Managed Verified Sources (${state.manifest.sources.length}):`}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {state.manifest.sources.map((src) => (
            <a
              key={src.id}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 transition ${
                darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 hover:border-amber-400/50 text-emerald-100'
                  : 'bg-white border-emerald-100 hover:bg-emerald-50 text-emerald-950'
              }`}
            >
              <span className="truncate font-semibold">{isArabic ? src.labelAr : src.labelEn}</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            </a>
          ))}
        </div>
      </div>

      <p className={`text-[11px] flex items-start gap-1.5 ${darkMode ? 'text-emerald-200/75' : 'text-emerald-800/75'}`}>
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
        <span>
          {isArabic
            ? 'لا يؤثر التحديث الذاتي أبداً على ملاحظاتك أو تقدمك في الختمة أو التسبيح أو إعداداتك الشخصية.'
            : 'Self-updates never overwrite your notes, Quran progress, tasbih, or personal preferences.'}
        </span>
      </p>
    </div>
  );
}
