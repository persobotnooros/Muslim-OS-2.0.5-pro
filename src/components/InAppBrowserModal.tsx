// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useEffect, useState } from 'react';
import { ExternalLink, Globe, Info, Loader2, RefreshCw, ShieldCheck, X } from 'lucide-react';

interface InAppBrowserModalProps {
  url: string | null;
  title: string;
  isArabic: boolean;
  darkMode: boolean;
  onClose: () => void;
}

function isSafeExternalHttpsUrl(raw: string | null): raw is string {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export default function InAppBrowserModal({
  url,
  title,
  isArabic,
  darkMode,
  onClose,
}: InAppBrowserModalProps) {
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (url) {
      setLoading(true);
      setReloadKey((k) => k + 1);
    }
  }, [url]);

  useEffect(() => {
    if (!url) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [url, onClose]);

  if (!url || !isSafeExternalHttpsUrl(url)) return null;

  return (
    <div
      className="fixed inset-0 z-[92] bg-black/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      data-testid="in-app-browser-modal"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-6xl h-[92vh] rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden flex flex-col ${
          darkMode
            ? 'bg-[#04231c] border-emerald-700 text-amber-50'
            : 'bg-white border-emerald-200 text-emerald-950'
        }`}
      >
        {/* Top In-App Browser Chrome */}
        <div
          className={`px-3 sm:px-4 py-2.5 border-b flex items-center justify-between gap-2 shrink-0 ${
            darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-emerald-50 border-emerald-200'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="p-1.5 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-500 shrink-0">
              <Globe className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-bold truncate">{title}</div>
              <div
                className={`text-[11px] font-mono truncate flex items-center gap-1 ${
                  darkMode ? 'text-emerald-300/80' : 'text-emerald-800/80'
                }`}
                dir="ltr"
              >
                <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                <span className="truncate">{url}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setReloadKey((k) => k + 1);
              }}
              aria-label={isArabic ? 'إعادة التحميل' : 'Reload'}
              className={`p-2 rounded-xl border text-xs font-bold transition ${
                darkMode
                  ? 'border-emerald-700 hover:bg-emerald-800 text-amber-300'
                  : 'border-emerald-200 hover:bg-emerald-100 text-emerald-900'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 sm:px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs inline-flex items-center gap-1 whitespace-nowrap transition"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">
                {isArabic ? 'فتح خارجياً' : 'Open Externally'}
              </span>
            </a>

            <button
              type="button"
              data-testid="in-app-browser-close"
              onClick={onClose}
              aria-label={isArabic ? 'إغلاق العارض' : 'Close viewer'}
              className="px-2.5 sm:px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/40 text-rose-300 font-bold text-xs inline-flex items-center gap-1 transition"
            >
              <X className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{isArabic ? 'إغلاق' : 'Close'}</span>
            </button>
          </div>
        </div>

        {/* Helpful Frame-Blocking Notice */}
        <div
          className={`px-3 sm:px-4 py-1.5 text-[11px] border-b flex items-center gap-1.5 shrink-0 ${
            darkMode
              ? 'bg-emerald-950/70 border-emerald-800/70 text-emerald-200/80'
              : 'bg-amber-50/70 border-amber-200/70 text-emerald-900'
          }`}
        >
          <Info className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>
            {isArabic
              ? 'يُفتح الرابط داخل التطبيق. إن رفض أحد المواقع العرض الداخلي لأسباب أمنية، اضغط «فتح خارجياً» بالأعلى.'
              : 'Opened inside the app. If a website blocks embedded display for security, click “Open Externally” above.'}
          </span>
        </div>

        {/* Embedded Viewer Surface */}
        <div className="relative flex-1 bg-white">
          {loading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-emerald-950/10 text-emerald-900">
              <Loader2 className="w-7 h-7 animate-spin text-amber-500" />
              <span className="text-xs font-bold">
                {isArabic ? 'جارٍ فتح المصدر داخل التطبيق...' : 'Loading source inside the app...'}
              </span>
            </div>
          )}
          <iframe
            key={reloadKey}
            src={url}
            title={title}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            onLoad={() => setLoading(false)}
            className="w-full h-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
