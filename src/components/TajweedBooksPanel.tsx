import React, { useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Download,
  Info,
  Library,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  TAJWEED_CLASSICAL_BOOKS,
  buildArchiveEmbedUrl,
  buildArchivePdfUrl,
  type ClassicalTajweedBook,
} from '../data/tajweedBooksData';
import { recordRealDownload } from '../utils/appStatsService';

interface TajweedBooksPanelProps {
  isArabic: boolean;
  darkMode: boolean;
}

export default function TajweedBooksPanel({ isArabic, darkMode }: TajweedBooksPanelProps) {
  const [selectedBookId, setSelectedBookId] = useState<ClassicalTajweedBook['id']>('muktafa-dani');
  const [selectedEditionIdx, setSelectedEditionIdx] = useState<number>(0);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [fullScreenInApp, setFullScreenInApp] = useState<boolean>(false);

  const activeBook =
    TAJWEED_CLASSICAL_BOOKS.find((b) => b.id === selectedBookId) || TAJWEED_CLASSICAL_BOOKS[0];
  const activeEdition = activeBook.editions[selectedEditionIdx] || activeBook.editions[0];

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const amberText = darkMode ? 'text-amber-300' : 'text-amber-800';

  const handleSelectBook = (id: ClassicalTajweedBook['id']) => {
    setSelectedBookId(id);
    setSelectedEditionIdx(0);
  };

  return (
    <div className="space-y-6" data-testid="tajweed-books-panel">
      {/* Intro Note */}
      <div className={`p-4 rounded-2xl border flex items-start gap-3 ${
        darkMode ? 'bg-amber-500/10 border-amber-500/30 text-amber-100' : 'bg-amber-50 border-amber-300 text-emerald-950'
      }`}>
        <Info className={`w-5 h-5 shrink-0 mt-0.5 ${amberText}`} />
        <p className="text-xs sm:text-sm leading-relaxed">
          <strong className={amberText}>
            {isArabic ? 'مكتبة كتب التجويد الكاملة:' : 'Full Classical Books Library:'}
          </strong>{' '}
          {isArabic
            ? 'اختر أحد الكتب الثلاثة لتصفّحه كاملاً داخل التطبيق صفحةً بصفحة دون اختصار أو تحريف، مع إمكانية التحميل المباشر بصيغة PDF.'
            : 'Choose any of the three classical books to browse it in full page-by-page inside the app, or download the complete PDF directly.'}
        </p>
      </div>

      {/* 3 Book Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TAJWEED_CLASSICAL_BOOKS.map((book) => {
          const active = book.id === activeBook.id;
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => handleSelectBook(book.id)}
              className={`p-4 rounded-2xl border text-start transition flex flex-col justify-between gap-3 ${
                active
                  ? darkMode
                    ? 'bg-emerald-800 border-amber-400 shadow-lg text-amber-50'
                    : 'bg-emerald-900 border-amber-500 shadow-lg text-amber-50'
                  : `${cardBg} hover:border-amber-400`
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-lg ${
                      active
                        ? 'bg-amber-500 text-emerald-950'
                        : darkMode
                        ? 'bg-emerald-950 text-amber-300'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {isArabic ? book.categoryAr : book.categoryEn}
                  </span>
                  <BookMarked className={`w-4 h-4 shrink-0 ${active ? 'text-amber-300' : amberText}`} />
                </div>
                <h3 className="font-bold text-sm sm:text-base leading-snug">
                  {isArabic ? book.titleAr : book.titleEn}
                </h3>
                <p className={`text-xs ${active ? 'text-amber-200/90' : mutedText}`}>
                  {isArabic ? `${book.authorAr} (${book.deathYearAr})` : `${book.authorEn} (${book.deathYearEn})`}
                </p>
              </div>
              <div className={`text-[11px] font-bold ${active ? 'text-amber-300' : amberText}`}>
                {isArabic ? 'اضغط لتصفّح الكتاب كاملاً ←' : 'Click to browse full book →'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Book Details & Embedded Full-Book Reader */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-emerald-500/20 pb-4">
          <div className="space-y-2 max-w-3xl">
            <h3 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
              <Library className={`w-5 h-5 shrink-0 ${amberText}`} />
              <span>{isArabic ? activeBook.titleAr : activeBook.titleEn}</span>
            </h3>
            <p className={`text-xs font-semibold ${amberText}`}>
              {isArabic
                ? `${activeBook.authorAr} — ${activeBook.deathYearAr}`
                : `${activeBook.authorEn} — ${activeBook.deathYearEn}`}
            </p>
            <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
              {isArabic ? activeBook.descriptionAr : activeBook.descriptionEn}
            </p>
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              <strong>{isArabic ? 'توثيق الطبعة: ' : 'Bibliographic note: '}</strong>
              {isArabic ? activeBook.bibliographicNoteAr : activeBook.bibliographicNoteEn}
            </p>
          </div>
        </div>

        {/* Key Topics Covered */}
        <div className={`p-4 rounded-xl ${innerBg} space-y-2`}>
          <h4 className={`text-xs font-bold flex items-center gap-1.5 ${amberText}`}>
            <BookOpen className="w-4 h-4" />
            <span>{isArabic ? 'أبرز أبواب وموضوعات الكتاب:' : 'Key Chapters & Topics:'}</span>
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs leading-relaxed list-disc list-inside">
            {(isArabic ? activeBook.keyTopicsAr : activeBook.keyTopicsEn).map((topic, idx) => (
              <li key={idx}>{topic}</li>
            ))}
          </ul>
        </div>

        {/* Edition Switcher (when multiple verified editions exist) */}
        {activeBook.editions.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-bold ${amberText}`}>
              {isArabic ? 'اختر التحقيق / الطبعة:' : 'Select Edition:'}
            </span>
            {activeBook.editions.map((ed, idx) => (
              <button
                key={ed.id}
                type="button"
                onClick={() => setSelectedEditionIdx(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  idx === selectedEditionIdx
                    ? 'bg-emerald-800 text-amber-200 border-amber-400'
                    : darkMode
                    ? 'bg-emerald-950/60 border-emerald-800 text-emerald-100 hover:border-amber-400/50'
                    : 'bg-white border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                }`}
              >
                {isArabic ? ed.labelAr : ed.labelEn} ({ed.sizeLabel})
              </button>
            ))}
          </div>
        )}

        {/* Toolbar */}
        <div className={`p-3 rounded-xl flex flex-wrap items-center justify-between gap-2.5 ${innerBg}`}>
          <span className="text-xs font-bold">
            {isArabic ? activeEdition.labelAr : activeEdition.labelEn}{' '}
            <span className="font-mono opacity-75" dir="ltr">({activeEdition.sizeLabel})</span>
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                darkMode
                  ? 'bg-emerald-900 border-emerald-700 text-amber-200 hover:bg-emerald-800'
                  : 'bg-white border-emerald-300 text-emerald-950 hover:bg-emerald-50'
              }`}
            >
              {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{expanded ? (isArabic ? 'حجم عادي' : 'Normal') : (isArabic ? 'توسيع القارئ' : 'Expand')}</span>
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
            {activeBook.shamelaUrl && (
              <a
                href={activeBook.shamelaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  darkMode
                    ? 'bg-emerald-900 border-emerald-700 text-amber-200 hover:bg-emerald-800'
                    : 'bg-white border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isArabic ? 'بحث النص في الشاملة' : 'Find in Shamela'}</span>
              </a>
            )}
            <a
              href={buildArchivePdfUrl(activeEdition.identifier, activeEdition.pdfFileName)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void recordRealDownload()}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold inline-flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isArabic ? 'تحميل PDF كامل' : 'Download Full PDF'}</span>
            </a>
          </div>
        </div>

        {/* Embedded Archive.org Full Book Reader */}
        <div className="w-full rounded-2xl overflow-hidden border border-emerald-500/30 bg-emerald-950 shadow-inner">
          <iframe
            key={activeEdition.identifier}
            src={buildArchiveEmbedUrl(activeEdition.identifier)}
            title={isArabic ? activeBook.titleAr : activeBook.titleEn}
            className={`w-full ${expanded ? 'h-[900px]' : 'h-[680px]'}`}
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>

      {/* In-App Full Screen Modal Reader */}
      {fullScreenInApp && (
        <div className="fixed inset-0 z-50 bg-emerald-950/95 backdrop-blur-md p-4 flex flex-col gap-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between max-w-7xl mx-auto w-full px-2">
            <h3 className="text-amber-300 font-bold text-base sm:text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span>{isArabic ? activeBook.titleAr : activeBook.titleEn} — {isArabic ? activeEdition.labelAr : activeEdition.labelEn}</span>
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
              src={buildArchiveEmbedUrl(activeEdition.identifier)}
              title={isArabic ? activeBook.titleAr : activeBook.titleEn}
              className="w-full h-full min-h-[80vh]"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      )}
    </div>
  );
}
