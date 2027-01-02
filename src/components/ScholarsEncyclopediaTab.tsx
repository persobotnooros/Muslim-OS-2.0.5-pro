// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Compass, GraduationCap, Info, MapPin, Network, Search, UserCheck, Users } from 'lucide-react';
import {
  ISLAMIC_SCHOLARS,
  IslamicScholar,
  SCHOLAR_CLASSIFICATIONS,
  SCHOLAR_ERAS,
  ScholarClassificationId,
  filterIslamicScholars,
  matchesScholarClassification,
} from '../data/islamicScholarsData';
import { ISLAMIC_SCIENCES_NODES } from '../data/islamicSciencesTreeData';
import { ATLAS_LOCATIONS } from '../data/islamicAtlasData';

interface ScholarsEncyclopediaTabProps {
  isArabic: boolean;
  darkMode: boolean;
  focusScholarId?: string | null;
  onNavigateTab?: (tab: string, focusId?: string) => void;
}

export default function ScholarsEncyclopediaTab({
  isArabic,
  darkMode,
  focusScholarId,
  onNavigateTab,
}: ScholarsEncyclopediaTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEra, setSelectedEra] = useState<IslamicScholar['eraId'] | 'all'>('all');
  const [selectedScience, setSelectedScience] = useState<string>('all');
  const [selectedClassification, setSelectedClassification] = useState<ScholarClassificationId>('all');

  const classificationCounts = useMemo(() => {
    const counts: Record<ScholarClassificationId, number> = {
      all: ISLAMIC_SCHOLARS.length,
      tunisia_zaytuna: 0,
      sahaba_tabiun: 0,
      quran_qiraat: 0,
      hadith_sunnah: 0,
      tafsir: 0,
      fiqh_usul: 0,
      aqidah_tazkiyah: 0,
      arabic_language: 0,
      history_science: 0,
    };
    for (const sc of ISLAMIC_SCHOLARS) {
      for (const cls of SCHOLAR_CLASSIFICATIONS) {
        if (cls.id !== 'all' && matchesScholarClassification(sc, cls.id)) {
          counts[cls.id] += 1;
        }
      }
    }
    return counts;
  }, []);

  const filteredScholars = useMemo(
    () =>
      filterIslamicScholars(
        ISLAMIC_SCHOLARS,
        searchQuery,
        selectedEra,
        selectedScience,
        selectedClassification
      ),
    [searchQuery, selectedEra, selectedScience, selectedClassification]
  );

  const [selectedScholarId, setSelectedScholarId] = useState<string>(ISLAMIC_SCHOLARS[0].id);

  useEffect(() => {
    if (focusScholarId && ISLAMIC_SCHOLARS.some((s) => s.id === focusScholarId)) {
      setSelectedScholarId(focusScholarId);
      setSelectedEra('all');
      setSelectedScience('all');
      setSelectedClassification('all');
      setSearchQuery('');
    }
  }, [focusScholarId]);

  const activeScholar =
    filteredScholars.find((s) => s.id === selectedScholarId) ||
    filteredScholars[0] ||
    ISLAMIC_SCHOLARS[0];

  const scienceMap = useMemo(() => new Map(ISLAMIC_SCIENCES_NODES.map((n) => [n.id, n])), []);
  const placeMap = useMemo(() => new Map(ATLAS_LOCATIONS.map((p) => [p.id, p])), []);

  const cardBg = darkMode
    ? 'bg-emerald-900/40 border-emerald-800/80 text-amber-50'
    : 'bg-white border-emerald-100 text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';

  return (
    <div className="space-y-6" data-testid="scholars-encyclopedia-tab">
      {/* Header */}
      <div className={`rounded-2xl border p-6 shadow-md ${cardBg}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                {isArabic ? 'موسوعة أعلام الإسلام والتراجم الموثقة' : 'Encyclopedia of Islamic Scholars'}
              </h2>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                {isArabic
                  ? 'تراجم أئمة الفقه والحديث والتفسير وعلوم القرآن والقراءات واللغة والتاريخ وأعلام القيروان والزيتونة، مصنفة ومبوَّبة مع الشيوخ والتلاميذ والمؤلفات والرحلات.'
                  : 'Categorized biographies, teachers, students, works, scholarly journeys, and primary historical citations.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            {filteredScholars.length !== ISLAMIC_SCHOLARS.length && (
              <span className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border ${darkMode ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
                {isArabic ? `${filteredScholars.length} نتيجة` : `${filteredScholars.length} matched`}
              </span>
            )}
            <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
              {isArabic ? `${ISLAMIC_SCHOLARS.length} عالماً ومُصنِّفاً` : `${ISLAMIC_SCHOLARS.length} Verified Scholars`}
            </span>
          </div>
        </div>

        {/* Scholarly Neutrality Note */}
        <div
          data-testid="scholars-neutrality-note"
          className={`mt-4 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
            darkMode
              ? 'bg-emerald-950/60 border-amber-500/25 text-amber-100/90'
              : 'bg-amber-50/70 border-amber-200 text-emerald-950'
          }`}
        >
          <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>
            {isArabic
              ? 'ملاحظة علمية: ذكر الشخصيات والأعلام في هذه الموسوعة هو لغاية علمية ومعرفية بحتة، دون أي تحيّز مذهبي أو فكري.'
              : 'Scholarly note: The scholars and historical figures listed in this encyclopedia are included strictly for academic and educational purposes, without any sectarian or ideological bias.'}
          </span>
        </div>

        {/* Classification & Discipline Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label={isArabic ? 'تصنيفات الأعلام' : 'Scholar Classifications'}>
          {SCHOLAR_CLASSIFICATIONS.map((cls) => {
            const active = selectedClassification === cls.id;
            const count = classificationCounts[cls.id] ?? 0;
            return (
              <button
                key={cls.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`scholar-class-${cls.id}`}
                onClick={() => setSelectedClassification(cls.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                    : darkMode
                    ? 'bg-emerald-950/65 border-emerald-800 text-emerald-100 hover:border-amber-400/50'
                    : 'bg-[#fdfbf7] border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                }`}
              >
                <span>{isArabic ? cls.labelAr : cls.labelEn}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                    active
                      ? 'bg-emerald-950/20 text-emerald-950'
                      : darkMode
                      ? 'bg-emerald-900 text-amber-300'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3.5 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isArabic ? 'ابحث باسم العالم، الكتاب، الشيخ أو المدينة (الزيتونة، القيروان...)' : 'Search scholar, work, teacher, or city...'
              }
              className={`w-full ps-10 pe-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 ${
                darkMode
                  ? 'bg-emerald-950/70 border-emerald-800 text-amber-50 placeholder:text-emerald-300/50'
                  : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
              }`}
            />
          </div>

          <select
            value={selectedEra}
            onChange={(e) => setSelectedEra(e.target.value as IslamicScholar['eraId'] | 'all')}
            aria-label={isArabic ? 'تصفية حسب العصر' : 'Filter by Era'}
            className={`px-3.5 py-2.5 rounded-xl border text-sm font-medium focus:outline-none ${
              darkMode ? 'bg-emerald-950/70 border-emerald-800 text-amber-100' : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
            }`}
          >
            {SCHOLAR_ERAS.map((e) => (
              <option key={e.id} value={e.id}>
                {isArabic ? e.labelAr : e.labelEn}
              </option>
            ))}
          </select>

          <select
            value={selectedScience}
            onChange={(e) => setSelectedScience(e.target.value)}
            aria-label={isArabic ? 'تصفية حسب التخصص العلمي' : 'Filter by Science'}
            className={`px-3.5 py-2.5 rounded-xl border text-sm font-medium focus:outline-none ${
              darkMode ? 'bg-emerald-950/70 border-emerald-800 text-amber-100' : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
            }`}
          >
            <option value="all">{isArabic ? 'كل التخصصات العلمية' : 'All Disciplines'}</option>
            {ISLAMIC_SCIENCES_NODES.map((sc) => (
              <option key={sc.id} value={sc.id}>
                {isArabic ? sc.nameAr : sc.nameEn}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Directory Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 space-y-2.5 max-h-[680px] overflow-y-auto pe-1">
          {filteredScholars.length === 0 ? (
            <div className={`rounded-2xl border p-6 text-center text-sm ${cardBg}`}>
              {isArabic ? 'لا يوجد أعلام مطابقون للتصفية الحالية.' : 'No scholars match current filters.'}
            </div>
          ) : (
            filteredScholars.map((sc) => {
              const selected = activeScholar?.id === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  data-testid={`scholar-card-${sc.id}`}
                  onClick={() => setSelectedScholarId(sc.id)}
                  className={`w-full text-start p-4 rounded-2xl border transition ${
                    selected
                      ? darkMode
                        ? 'bg-emerald-800/80 border-amber-400 text-amber-50 shadow-md'
                        : 'bg-emerald-900 border-amber-400 text-amber-50 shadow-md'
                      : `${cardBg} hover:border-amber-500/50`
                  }`}
                >
                  <div className="font-bold text-sm leading-snug">
                    {isArabic ? sc.nameAr : sc.nameEn}
                  </div>
                  <div className={`text-xs mt-1 ${selected ? 'text-amber-300' : 'text-amber-500 font-semibold'}`}>
                    {sc.kunyahOrTitleAr}
                  </div>
                  <div className={`text-[11px] mt-1 ${selected ? 'text-emerald-100/90' : mutedText}`}>
                    {sc.regionAr} • {sc.diedAr}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Scholar Dossier */}
        {activeScholar && (
          <div className="lg:col-span-8 space-y-4">
            <div className={`rounded-2xl border p-6 shadow-sm space-y-5 ${cardBg}`}>
              <div className="border-b border-emerald-500/15 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold">
                      {isArabic ? activeScholar.nameAr : activeScholar.nameEn}
                    </h3>
                    <p className="text-sm font-semibold text-amber-500 mt-0.5">
                      {activeScholar.kunyahOrTitleAr}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${darkMode ? 'bg-emerald-950 border-emerald-700 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
                    {isArabic ? activeScholar.madhhabAr : activeScholar.madhhabEn}
                  </span>
                </div>

                <div className={`mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs ${mutedText}`}>
                  <div><strong className="text-amber-500">{isArabic ? 'المولد:' : 'Born:'}</strong> {activeScholar.bornAr}</div>
                  <div><strong className="text-amber-500">{isArabic ? 'الوفاة:' : 'Died:'}</strong> {activeScholar.diedAr}</div>
                  <div><strong className="text-amber-500">{isArabic ? 'الإقليم:' : 'Region:'}</strong> {isArabic ? activeScholar.regionAr : activeScholar.regionEn}</div>
                </div>
              </div>

              {/* Biography */}
              <div>
                <h4 className="text-sm font-bold mb-1.5 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  <span>{isArabic ? 'الترجمة والمنهج العلمي' : 'Biography & Scholarly Profile'}</span>
                </h4>
                <p className="text-sm leading-loose">
                  {isArabic ? activeScholar.biographyAr : activeScholar.biographyEn}
                </p>
              </div>

              {/* Teachers & Students */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-50/60 border-emerald-200'}`}>
                  <div className="text-xs font-bold text-amber-500 mb-2 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" />
                    <span>{isArabic ? 'أبرز الشيوخ' : 'Primary Teachers'}</span>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm list-disc list-inside">
                    {activeScholar.teachersAr.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-50/60 border-emerald-200'}`}>
                  <div className="text-xs font-bold text-amber-500 mb-2 flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    <span>{isArabic ? 'أبرز التلاميذ' : 'Notable Students'}</span>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm list-disc list-inside">
                    {activeScholar.studentsAr.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Works */}
              <div className="space-y-2.5">
                <h4 className="text-sm font-bold flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <span>{isArabic ? 'المؤلفات والآثار المحققة' : 'Verified Works & Authorship'}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeScholar.works.map((w, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border ${darkMode ? 'bg-emerald-950/55 border-emerald-800' : 'bg-[#fdfbf7] border-emerald-100'}`}
                    >
                      <div className="font-bold text-sm text-amber-500">
                        {isArabic ? w.titleAr : w.titleEn}
                      </div>
                      <p className={`text-xs mt-1 leading-relaxed ${mutedText}`}>{w.notesAr}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Journeys */}
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-emerald-950/55 border-emerald-800' : 'bg-amber-50/50 border-amber-200'}`}>
                <div className="text-xs font-bold text-amber-500 mb-1.5 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" />
                  <span>{isArabic ? 'الرحلات العلمية في طلب العلم' : 'Academic Journeys'}</span>
                </div>
                {activeScholar.journeysAr.map((j, i) => (
                  <p key={i} className="text-xs sm:text-sm leading-relaxed">{j}</p>
                ))}
              </div>

              {/* Interactive Links to Atlas & Sciences Tree */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-emerald-500/15">
                <div>
                  <div className="text-xs font-bold mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isArabic ? 'الأماكن التاريخية (عرض في الأطلس):' : 'Historical Places (View in Atlas):'}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeScholar.placeIds.map((pid) => {
                      const pl = placeMap.get(pid);
                      if (!pl) return null;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => onNavigateTab?.('islamic-atlas', pid)}
                          className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition ${
                            darkMode ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                          }`}
                        >
                          {isArabic ? pl.nameAr : pl.nameEn}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold mb-2 flex items-center gap-1.5">
                    <Network className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isArabic ? 'العلوم الشرعية (شجرة العلوم):' : 'Disciplines (Sciences Tree):'}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeScholar.scienceIds.map((scId) => {
                      const scNode = scienceMap.get(scId);
                      if (!scNode) return null;
                      return (
                        <button
                          key={scId}
                          type="button"
                          onClick={() => onNavigateTab?.('sciences-tree', scId)}
                          className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition ${
                            darkMode ? 'bg-emerald-950 border-emerald-700 text-emerald-200 hover:border-amber-400' : 'bg-amber-50 border-amber-200 text-emerald-950 hover:bg-amber-100'
                          }`}
                        >
                          {isArabic ? scNode.nameAr : scNode.nameEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Historical Sources */}
              <div className={`text-xs ${mutedText}`}>
                <strong className="text-amber-500">{isArabic ? 'المصادر التوثيقية للترجمة: ' : 'Primary Biographical Sources: '}</strong>
                {activeScholar.historicalSourcesAr.join(' • ')}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
