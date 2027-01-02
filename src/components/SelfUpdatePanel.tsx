// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';
import {
  SELF_UPDATE_THRESHOLD_DAYS,
  SelfUpdateMode,
  SelfUpdateState,
  daysSinceLastUpdate,
  runSelfUpdateCheck,
  setSelfUpdateMode,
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

  const handleModeSelect = (mode: SelfUpdateMode) => {
    const updated = setSelfUpdateMode(mode);
    onStateChange(updated);
    setFeedback({
      type: 'ok',
      text:
        mode === 'auto'
          ? isArabic
            ? 'تم تفعيل التحديث التلقائي من GitHub عند فتح التطبيق (مع التحديث الآلي الإلزامي بعد 700 يوم).'
            : 'Automatic GitHub updates enabled on startup (with the mandatory 700-day safeguard).'
          : isArabic
          ? 'تم ضبط التحديث على الوضع اليدوي فقط، مع بقاء التحديث الآلي التلقائي بعد مرور 700 يوم فعّالاً دائماً.'
          : 'Manual mode enabled. The mandatory automatic update after 700 days always remains active.',
    });
  };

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
                ? 'التحديث من GitHub (تلقائي / يدوي + ضمان 700 يوم)'
                : 'GitHub Updates (Auto / Manual + 700-Day Safeguard)'}
            </span>
          </h3>
          <p className={`text-xs leading-relaxed ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
            {isArabic
              ? 'اختر بين التحديث التلقائي أو اليدوي من المستودع الرسمي على GitHub، مع بقاء التحديث الآلي الإلزامي مفعّلاً دائماً عند مرور أكثر من 700 يوم على آخر تحديث.'
              : 'Choose automatic or manual updates from the official GitHub repository. The automatic update after 700 days always stays active.'}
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
              ? 'فحص وتحديث من GitHub الآن'
              : 'Check & Update from GitHub'}
          </span>
        </button>
      </div>

      {/* Mode Selector: Automatic vs Manual */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          data-testid="update-mode-auto"
          onClick={() => handleModeSelect('auto')}
          className={`text-start p-3 rounded-xl border text-xs transition ${
            state.updateMode === 'auto'
              ? 'bg-amber-500 text-emerald-950 border-amber-400 font-bold shadow-sm'
              : darkMode
              ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100 hover:border-amber-400/50'
              : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
          }`}
        >
          <div className="font-extrabold">
            {isArabic ? 'تلقائي من GitHub' : 'Automatic (GitHub)'}
          </div>
          <div className={`text-[11px] mt-0.5 ${state.updateMode === 'auto' ? 'text-emerald-950/85' : 'opacity-75'}`}>
            {isArabic
              ? 'يفحص ويحدّث تلقائياً عند توفر إصدار أو روابط أحدث.'
              : 'Automatically checks and updates when newer releases exist.'}
          </div>
        </button>

        <button
          type="button"
          data-testid="update-mode-manual"
          onClick={() => handleModeSelect('manual')}
          className={`text-start p-3 rounded-xl border text-xs transition ${
            state.updateMode === 'manual'
              ? 'bg-amber-500 text-emerald-950 border-amber-400 font-bold shadow-sm'
              : darkMode
              ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100 hover:border-amber-400/50'
              : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50'
          }`}
        >
          <div className="font-extrabold">
            {isArabic ? 'يدوي حسب اختيارك' : 'Manual Only'}
          </div>
          <div className={`text-[11px] mt-0.5 ${state.updateMode === 'manual' ? 'text-emerald-950/85' : 'opacity-75'}`}>
            {isArabic
              ? 'يُحدَّث عند الضغط فقط (مع بقاء التحديث الآلي بعد 700 يوم).'
              : 'Updates on click only (700-day auto-update stays enabled).'}
          </div>
        </button>
      </div>

      {/* 700-Day Safeguard Cycle Progress */}
      <div className={`p-3.5 rounded-xl border space-y-2 ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-white border-emerald-100'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span>
            <strong className="text-amber-500">{isArabic ? 'آخر تحديث: ' : 'Last update: '}</strong>
            {formattedLastUpdate}
          </span>
          <span className="font-bold text-amber-500">
            {daysRemaining === 0
              ? isArabic
                ? 'حان موعد التحديث الآلي (تجاوز 700 يوم)'
                : 'Mandatory 700-day update due'
              : isArabic
              ? `الضمان الآلي بعد ${daysRemaining} يوم`
              : `Auto safeguard in ${daysRemaining} days`}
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
          <span>{isArabic ? `التحديث الآلي الإلزامي: كل ${SELF_UPDATE_THRESHOLD_DAYS} يوم` : `Mandatory cycle: ${SELF_UPDATE_THRESHOLD_DAYS} days`}</span>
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

      {/* Managed Verified Sources */}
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
            ? 'لا يؤثر التحديث أبداً على ملاحظاتك أو تقدمك في الختمة أو التسبيح أو إعداداتك الشخصية.'
            : 'Updates never overwrite your notes, Quran progress, tasbih, or personal preferences.'}
        </span>
      </p>
    </div>
  );
}
