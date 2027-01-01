import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import { SURAHS } from '../data/islamicData';
import {
  TUNISIAN_QALUN_EDITIONS,
  buildArchiveDetailsUrl,
  buildArchiveEmbedUrl,
  buildArchivePdfUrl,
  buildQaloonSurahApiUrl,
} from '../data/tajweedBooksData';
import {
  TajweedColoredText,
  TajweedColorLegend,
  type TajweedRuleKind,
} from '../utils/tajweedColorizer';
import { recordRealDownload } from '../utils/appStatsService';

interface MushafQalunTabProps {
  isArabic: boolean;
  darkMode: boolean;
}

interface QaloonVerse {
  chapter: number;
  verse: number;
  text: string;
}

const STORAGE_BOOKMARK_SURAH = 'muslim_os_qalun_last_surah_v1';
const STORAGE_EDITION_ID = 'muslim_os_qalun_edition_v2';

export default function MushafQalunTab({ isArabic, darkMode }: MushafQalunTabProps) {
  const [mode, setMode] = useState<'mushaf' | 'text'>('mushaf');
  const [selectedEditionId, setSelectedEditionId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_EDITION_ID) || TUNISIAN_QALUN_EDITIONS[0].id;
    } catch {
      return TUNISIAN_QALUN_EDITIONS[0].id;
    }
  });
  const [expandedReader, setExpandedReader] = useState<boolean>(false);
  const [fullScreenInApp, setFullScreenInApp] = useState<boolean>(false);

  // Digital text reader state
  const [surahNumber, setSurahNumber] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_BOOKMARK_SURAH));
      return saved >= 1 && saved <= 114 ? saved : 1;
    } catch {
      return 1;
    }
  });
  const [surahFilter, setSurahFilter] = useState<string>('');
  const [verses, setVerses] = useState<QaloonVerse[]>([]);
  const [loadingText, setLoadingText] = useState<boolean>(false);
  const [textError, setTextError] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState<number>(28);
  const [tajweedEnabled, setTajweedEnabled] = useState<boolean>(true);
  const [tajweedFilter, setTajweedFilter] = useState<'all' | TajweedRuleKind>('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EDITION_ID, selectedEditionId);
    } catch {
      // Ignore
    }
  }, [selectedEditionId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARK_SURAH, String(surahNumber));
    } catch {
      // Ignore
    }
  }, [surahNumber]);

  useEffect(() => {
    if (mode !== 'text') return;
    let cancelled = false;
    setLoadingText(true);
    setTextError(null);
    fetch(buildQaloonSurahApiUrl(surahNumber))
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data?.chapter) ? (data.chapter as QaloonVerse[]) : [];
        setVerses(list);
      })
      .catch(() => {
        if (cancelled) return;
        setTextError(
          isArabic
            ? 'تعذّر تحميل النص الرقمي حالياً. يمكنك متابعة القراءة عبر المصحف المصوّر (الطبعة التونسية) أعلاه.'
            : 'Could not load digital Qalun text right now. You can continue reading via the scanned Tunisian Mushaf view.'
        );
      })
      .finally(() => {
        if (!cancelled) setLoadingText(false);
      });
    return () => {
      cancelled = true;
    };
  }, [mode, surahNumber, isArabic]);

  const edition =
    TUNISIAN_QALUN_EDITIONS.find((e) => e.id === selectedEditionId) || TUNISIAN_QALUN_EDITIONS[0];
  const activeSurah = SURAHS.find((s) => s.number === surahNumber) || SURAHS[0];

  const filteredSurahs = useMemo(() => {
    const q = surahFilter.trim().toLowerCase();
    if (!q) return SURAHS;
    return SURAHS.filter(
      (s) =>
        s.arabic.includes(q) ||
        s.name.toLowerCase().includes(q) ||
        String(s.number) === q
    );
  }, [surahFilter]);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const amberText = darkMode ? 'text-amber-300' : 'text-amber-800';

  return (
    <div className="space-y-6" data-testid="qalun-mushaf-tab">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <BookOpen className={`w-6 h-6 shrink-0 ${amberText}`} />
              <h2 className="text-xl sm:text-2xl font-bold">
                {isArabic
                  ? 'مصحف قالون التونسي مع أحكام التجويد (برواية قالون عن نافع)'
                  : 'Qalun Mushaf (Tunisia) With Tajweed Rules'}
              </h2>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
              {isArabic
                ? 'مصحف التجويد الملوّن برواية قالون عن نافع مع الطبعات التونسية المعتمدة للتصفح الكامل صفحةً بصفحة، إضافةً إلى قراءة نصية سريعة للسور الـ ١١٤ مع تلوين أحكام التجويد ودليل الألوان.'
                : 'Color-coded Tajweed Qalun Mushaf alongside the authorized Tunisian editions for full page-by-page reading, plus a 114-surah digital text reader with interactive Tajweed rule coloring.'}
            </p>
          </div>
          <div className={`px-3 py-2 rounded-xl border text-xs font-bold shrink-0 ${innerBg}`}>
            <span className={amberText}>
              {isArabic ? 'الرواية: قالون عن نافع' : 'Narration: Qalun ‘an Nafi’'}
            </span>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('mushaf')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition ${
              mode === 'mushaf'
                ? 'bg-amber-500 text-emerald-950 shadow-md'
                : darkMode
                ? 'bg-emerald-950/70 text-emerald-100 border border-emerald-800 hover:border-amber-400'
                : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            <span>
              {isArabic
                ? 'المصحف المصوّر الكامل (الطبعة التونسية)'
                : 'Full Scanned Tunisian Mushaf'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMode('text')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition ${
              mode === 'text'
                ? 'bg-amber-500 text-emerald-950 shadow-md'
                : darkMode
                ? 'bg-emerald-950/70 text-emerald-100 border border-emerald-800 hover:border-amber-400'
                : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {isArabic
                ? 'القراءة النصية السريعة (١١٤ سورة)'
                : 'Fast Digital Text Reader (114 Surahs)'}
            </span>
          </button>
        </div>
      </div>

      {/* Mode 1: Embedded Tunisian Qalun Mushaf PDF Reader */}
      {mode === 'mushaf' && (
        <div className={`p-4 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
          <div className="space-y-2.5">
            <p className={`text-xs font-bold ${amberText}`}>
              {isArabic ? 'اختر نسخة الطبعة التونسية:' : 'Select Tunisian Print Edition:'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {TUNISIAN_QALUN_EDITIONS.map((ed) => {
                const active = ed.id === edition.id;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => setSelectedEditionId(ed.id)}
                    className={`p-3 rounded-xl border text-start transition space-y-1 ${
                      active
                        ? 'bg-emerald-800 text-amber-100 border-amber-400 shadow-sm'
                        : darkMode
                        ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100 hover:border-amber-500/40'
                        : 'bg-white border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                    }`}
                  >
                    <div className="text-xs font-bold leading-snug">
                      {isArabic ? ed.labelAr : ed.labelEn}
                    </div>
                    <div className={`text-[11px] flex items-center justify-between gap-2 ${active ? 'text-amber-200/90' : mutedText}`}>
                      <span className="truncate">{isArabic ? ed.editorOrDetailAr : ed.editorOrDetailEn}</span>
                      <span className="font-mono shrink-0" dir="ltr">{ed.sizeLabel}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reader Toolbar */}
          <div className={`p-3 rounded-xl flex flex-wrap items-center justify-between gap-2.5 ${innerBg}`}>
            <span className="text-xs font-bold">
              {isArabic ? edition.labelAr : edition.labelEn}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setExpandedReader((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  darkMode
                    ? 'bg-emerald-900 border-emerald-700 text-amber-200 hover:bg-emerald-800'
                    : 'bg-white border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                }`}
              >
                {expandedReader ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                <span>{expandedReader ? (isArabic ? 'حجم عادي' : 'Normal Height') : (isArabic ? 'توسيع القارئ' : 'Expand Reader')}</span>
              </button>
              <button
                type="button"
                onClick={() => setFullScreenInApp(true)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  darkMode
                    ? 'bg-emerald-900 border-emerald-700 text-amber-200 hover:bg-emerald-800'
                    : 'bg-white border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{isArabic ? 'عرض بملء الشاشة داخل التطبيق' : 'In-App Full Screen'}</span>
              </button>
              <a
                href={buildArchivePdfUrl(edition.identifier, edition.pdfFileName)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void recordRealDownload()}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold inline-flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isArabic ? 'تحميل PDF' : 'Download PDF'}</span>
              </a>
            </div>
          </div>

          {/* Embedded Archive.org Interactive Page Reader */}
          <div className="w-full rounded-2xl overflow-hidden border border-emerald-500/30 bg-emerald-950 shadow-inner">
            <iframe
              key={edition.identifier}
              src={buildArchiveEmbedUrl(edition.identifier)}
              title={isArabic ? edition.labelAr : edition.labelEn}
              className={`w-full ${expandedReader ? 'h-[900px]' : 'h-[680px]'}`}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* In-App Full Screen Modal Reader */}
      {fullScreenInApp && (
        <div className="fixed inset-0 z-50 bg-emerald-950/95 backdrop-blur-md p-4 flex flex-col gap-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between max-w-7xl mx-auto w-full px-2">
            <h3 className="text-amber-300 font-bold text-base sm:text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span>{isArabic ? edition.labelAr : edition.labelEn}</span>
            </h3>
            <button
              type="button"
              onClick={() => setFullScreenInApp(false)}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition"
            >
              <Minimize2 className="w-4 h-4" />
              <span>{isArabic ? 'إغلاق الشاشة الكاملة' : 'Close Full Screen'}</span>
            </button>
          </div>
          <div className="max-w-7xl mx-auto w-full flex-1 rounded-2xl overflow-hidden border border-amber-400/50 bg-emerald-900 shadow-2xl">
            <iframe
              src={buildArchiveEmbedUrl(edition.identifier)}
              title={isArabic ? edition.labelAr : edition.labelEn}
              className="w-full h-full min-h-[80vh]"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Mode 2: Fast Digital Qalun Text Reader */}
      {mode === 'text' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          {/* Surah Sidebar */}
          <div className={`p-4 rounded-2xl ${cardBg} shadow-md space-y-3 lg:max-h-[760px] flex flex-col`}>
            <div className="relative">
              <Search
                className={`w-4 h-4 ${amberText} absolute top-1/2 -translate-y-1/2 ${
                  isArabic ? 'right-3' : 'left-3'
                }`}
              />
              <input
                type="search"
                value={surahFilter}
                onChange={(e) => setSurahFilter(e.target.value)}
                placeholder={isArabic ? 'ابحث باسم أو رقم السورة...' : 'Search surah...'}
                className={`w-full py-2 rounded-xl border text-xs focus:outline-none focus:border-amber-500 ${
                  isArabic ? 'pr-9 pl-3' : 'pl-9 pr-3'
                } ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-amber-50'
                    : 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                }`}
              />
            </div>
            <div className="overflow-y-auto space-y-1.5 flex-1 max-h-[300px] lg:max-h-none pe-1">
              {filteredSurahs.map((s) => {
                const active = s.number === surahNumber;
                return (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => setSurahNumber(s.number)}
                    className={`w-full px-3 py-2 rounded-xl text-start text-xs flex items-center justify-between gap-2 transition ${
                      active
                        ? 'bg-amber-500 text-emerald-950 font-bold'
                        : darkMode
                        ? 'bg-emerald-950/60 text-emerald-100 hover:bg-emerald-800/70'
                        : 'bg-emerald-50/70 text-emerald-950 hover:bg-emerald-100'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="font-mono text-[11px] opacity-80">{s.number}</span>
                      <span>{isArabic ? `سورة ${s.arabic}` : s.name}</span>
                    </span>
                    <span className="text-[11px] opacity-75">{s.ayat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reading Pane */}
          <div className={`lg:col-span-3 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
            <div className={`p-3.5 rounded-xl flex flex-wrap items-center justify-between gap-3 ${innerBg}`}>
              <div>
                <h3 className="font-bold text-base sm:text-lg">
                  {isArabic ? `سورة ${activeSurah.arabic}` : `Surah ${activeSurah.name}`}
                </h3>
                <p className={`text-[11px] ${mutedText}`}>
                  {isArabic
                    ? `المصدر النصي: مجمع الملك فهد لطباعة المصحف الشريف (رواية قالون)`
                    : 'Source: King Fahd Glorious Quran Complex (Qalun narration)'}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFontSize((f) => Math.max(20, f - 2))}
                  aria-label={isArabic ? 'تصغير الخط' : 'Decrease font size'}
                  className={`p-2 rounded-lg border ${
                    darkMode ? 'bg-emerald-900 border-emerald-700' : 'bg-white border-emerald-200'
                  }`}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-mono w-8 text-center">{fontSize}</span>
                <button
                  type="button"
                  onClick={() => setFontSize((f) => Math.min(44, f + 2))}
                  aria-label={isArabic ? 'تكبير الخط' : 'Increase font size'}
                  className={`p-2 rounded-lg border ${
                    darkMode ? 'bg-emerald-900 border-emerald-700' : 'bg-white border-emerald-200'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {loadingText ? (
              <div className="py-16 flex flex-col items-center justify-center gap-2 text-sm opacity-80">
                <Loader2 className={`w-7 h-7 animate-spin ${amberText}`} />
                <span>{isArabic ? 'جارٍ تحميل نص السورة برواية قالون...' : 'Loading Qalun verses...'}</span>
              </div>
            ) : textError ? (
              <div className="p-5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-sm text-center space-y-2">
                <p>{textError}</p>
                <button
                  type="button"
                  onClick={() => setMode('mushaf')}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs"
                >
                  {isArabic ? 'الانتقال إلى المصحف المصوّر' : 'Open Scanned Mushaf'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <TajweedColorLegend
                  isArabic={isArabic}
                  darkMode={darkMode}
                  activeFilter={tajweedFilter}
                  onSelectFilter={setTajweedFilter}
                  enabled={tajweedEnabled}
                  onToggleEnabled={() => setTajweedEnabled((v) => !v)}
                />
                <div
                  dir="rtl"
                  className={`p-5 sm:p-7 rounded-2xl border font-arabic text-justify leading-[2.45] ${
                    darkMode
                      ? 'bg-emerald-950/85 border-amber-500/30 text-amber-50'
                      : 'bg-[#fffdf6] border-amber-300/70 text-emerald-950'
                  }`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {verses.map((v) => (
                    <span key={v.verse} className="inline">
                      <TajweedColoredText
                        text={v.text}
                        enabled={tajweedEnabled}
                        darkMode={darkMode}
                        filterRule={tajweedFilter}
                        isArabic={isArabic}
                      />{' '}
                      <span className={`inline-flex items-center justify-center text-[0.65em] font-sans font-bold mx-1 px-1.5 py-0.5 rounded-full border ${
                        darkMode ? 'border-amber-400/50 text-amber-300' : 'border-amber-600/50 text-amber-800'
                      }`}>
                        {v.verse}
                      </span>{' '}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-emerald-500/15">
              <button
                type="button"
                disabled={surahNumber <= 1}
                onClick={() => setSurahNumber((n) => Math.max(1, n - 1))}
                className={`px-4 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 ${
                  darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-200' : 'bg-white border-emerald-200 text-emerald-950'
                }`}
              >
                {isArabic ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                <span>{isArabic ? 'السورة السابقة' : 'Previous Surah'}</span>
              </button>
              <span className={`text-xs font-semibold ${mutedText}`}>
                {surahNumber} / 114
              </span>
              <button
                type="button"
                disabled={surahNumber >= 114}
                onClick={() => setSurahNumber((n) => Math.min(114, n + 1))}
                className={`px-4 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 ${
                  darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-200' : 'bg-white border-emerald-200 text-emerald-950'
                }`}
              >
                <span>{isArabic ? 'السورة التالية' : 'Next Surah'}</span>
                {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
