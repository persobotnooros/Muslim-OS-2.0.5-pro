import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookMarked,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  EyeOff,
  Flame,
  Globe,
  GripVertical,
  HeartHandshake,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Network,
  Plus,
  Search,
  Sparkles,
  StickyNote,
  Trash2,
  Users,
  Wand2,
} from 'lucide-react';
import {
  MY_OS_WIDGET_CATALOG,
  MyMuslimOsState,
  MyOsSavedLayout,
  MyOsWidgetId,
  MyOsWidgetInstance,
  MyOsWidgetSize,
  USER_INTEREST_OPTIONS,
  UserInterestProfileId,
  recommendWidgetsForInterests,
  reorderWidgetList,
  shiftWidgetPosition,
} from '../utils/myMuslimOsLayout';
import { SURAHS } from '../data/islamicData';
import { ISLAMIC_SCHOLARS } from '../data/islamicScholarsData';
import { QURAN_SCIENCES_CHAPTERS } from '../data/quranSciencesEncyclopediaData';

interface MyMuslimOsDashboardProps {
  isArabic: boolean;
  darkMode: boolean;
  state: MyMuslimOsState;
  onUpdateState: (next: MyMuslimOsState) => void;
  completedJuzCount: number;
  tasbihCount: number;
  onIncrementTasbih: () => void;
  nextPrayerLabelAr: string;
  nextPrayerLabelEn: string;
  nextPrayerTime: string;
  qiblaDeg: number;
  selectedCityLabel: string;
  notesCount: number;
  activeReminderCount: number;
  onNavigateTab: (tab: string, focusId?: string) => void;
}

export default function MyMuslimOsDashboard({
  isArabic,
  darkMode,
  state,
  onUpdateState,
  completedJuzCount,
  tasbihCount,
  onIncrementTasbih,
  nextPrayerLabelAr,
  nextPrayerLabelEn,
  nextPrayerTime,
  qiblaDeg,
  selectedCityLabel,
  notesCount,
  activeReminderCount,
  onNavigateTab,
}: MyMuslimOsDashboardProps) {
  const [editMode, setEditMode] = useState(false);
  const [showOnboardingWizard, setShowOnboardingWizard] = useState(false);
  const [wizardInterests, setWizardInterests] = useState<UserInterestProfileId[]>(['daily_worship', 'quran_student']);
  const [newLayoutName, setNewLayoutName] = useState('');
  const [quickSearchQuery, setQuickSearchQuery] = useState('');
  const [draggedWidgetId, setDraggedWidgetId] = useState<MyOsWidgetId | null>(null);

  const activeLayout: MyOsSavedLayout =
    state.layouts.find((l) => l.id === state.activeLayoutId) || state.layouts[0];

  const catalogMap = useMemo(
    () => new Map(MY_OS_WIDGET_CATALOG.map((w) => [w.id, w])),
    []
  );

  const visibleWidgets = useMemo(
    () => activeLayout.widgets.filter((w) => w.visible),
    [activeLayout.widgets]
  );

  const hiddenWidgets = useMemo(
    () => activeLayout.widgets.filter((w) => !w.visible),
    [activeLayout.widgets]
  );

  const spotlightScholar = useMemo(() => {
    const dayIndex = new Date().getDate() % ISLAMIC_SCHOLARS.length;
    return ISLAMIC_SCHOLARS[dayIndex];
  }, []);

  const updateActiveLayoutWidgets = (updater: (prev: MyOsWidgetInstance[]) => MyOsWidgetInstance[]) => {
    const updatedLayouts = state.layouts.map((lay) =>
      lay.id === activeLayout.id
        ? { ...lay, widgets: updater(lay.widgets), updatedAt: new Date().toISOString() }
        : lay
    );
    onUpdateState({ ...state, layouts: updatedLayouts });
  };

  const toggleWidgetVisibility = (widgetId: MyOsWidgetId) => {
    updateActiveLayoutWidgets((prev) =>
      prev.map((w) => (w.widgetId === widgetId ? { ...w, visible: !w.visible } : w))
    );
  };

  const cycleWidgetSize = (widgetId: MyOsWidgetId) => {
    const nextSizeMap: Record<MyOsWidgetSize, MyOsWidgetSize> = {
      compact: 'wide',
      wide: 'full',
      full: 'compact',
    };
    updateActiveLayoutWidgets((prev) =>
      prev.map((w) => (w.widgetId === widgetId ? { ...w, size: nextSizeMap[w.size] } : w))
    );
  };

  const handleApplyWizard = () => {
    const recommended = recommendWidgetsForInterests(wizardInterests);
    const updatedLayouts = state.layouts.map((lay) =>
      lay.id === activeLayout.id
        ? {
            ...lay,
            interests: wizardInterests,
            widgets: recommended,
            updatedAt: new Date().toISOString(),
          }
        : lay
    );
    onUpdateState({
      ...state,
      mode: 'custom',
      onboardingCompleted: true,
      layouts: updatedLayouts,
    });
    setShowOnboardingWizard(false);
    setEditMode(true);
  };

  const handleCreateLayout = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newLayoutName.trim();
    if (!label) return;
    const newId = `layout-${Date.now()}`;
    const newLay: MyOsSavedLayout = {
      id: newId,
      nameAr: label,
      nameEn: label,
      interests: activeLayout.interests,
      widgets: [...activeLayout.widgets],
      updatedAt: new Date().toISOString(),
    };
    onUpdateState({
      ...state,
      mode: 'custom',
      activeLayoutId: newId,
      layouts: [...state.layouts, newLay],
    });
    setNewLayoutName('');
  };

  const handleDeleteLayout = (layoutId: string) => {
    if (state.layouts.length <= 1) return;
    const remaining = state.layouts.filter((l) => l.id !== layoutId);
    onUpdateState({
      ...state,
      activeLayoutId: remaining[0].id,
      layouts: remaining,
    });
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/45 border-emerald-800/80 text-amber-50'
    : 'bg-white border-emerald-100 text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';

  const renderWidgetBody = (widgetId: MyOsWidgetId) => {
    switch (widgetId) {
      case 'smart_search_quick':
        return (
          <div className="space-y-3">
            <p className={`text-xs ${mutedText}`}>
              {isArabic
                ? 'ابحث فوراً في القرآن والحديث والمذاهب الخمسة وعلوم القرآن والأعلام.'
                : 'Search Quran, Hadith, 5 Madhhabs, Quran Sciences & Scholars.'}
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={quickSearchQuery}
                onChange={(e) => setQuickSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onNavigateTab('smart-search', quickSearchQuery.trim() || undefined);
                  }
                }}
                placeholder={isArabic ? 'اكتب كلمة البحث وانتقل لمحرك البحث...' : 'Type search term...'}
                className={`flex-1 px-3 py-2 rounded-xl border text-xs focus:outline-none ${
                  darkMode ? 'bg-emerald-950/70 border-emerald-800 text-amber-50' : 'bg-[#fdfbf7] border-emerald-200'
                }`}
              />
              <button
                type="button"
                onClick={() => onNavigateTab('smart-search', quickSearchQuery.trim() || undefined)}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs whitespace-nowrap"
              >
                {isArabic ? 'بحث شامل' : 'Search'}
              </button>
            </div>
          </div>
        );

      case 'prayer_qibla':
        return (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className={`text-xs ${mutedText}`}>{selectedCityLabel}</span>
              <span className="text-xs font-bold text-amber-500" dir="ltr">
                Qibla {Math.round(qiblaDeg)}°
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-lg font-bold">{isArabic ? nextPrayerLabelAr : nextPrayerLabelEn}</span>
              <span className="text-2xl font-black text-amber-500" dir="ltr">{nextPrayerTime}</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('prayer')}
              className={`w-full py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950/60 border-emerald-700 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'}`}
            >
              {isArabic ? 'فتح المواقيت وبوصلة القبلة' : 'Open Prayer & Qibla'}
            </button>
          </div>
        );

      case 'quran_khatma':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>{isArabic ? 'تقدم الختمة:' : 'Khatma Progress:'}</span>
              <span className="text-amber-500">{completedJuzCount} / 30</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-emerald-950/40 overflow-hidden border border-emerald-700/30">
              <div
                className="h-full bg-amber-500 transition-all"
                style={{ width: `${Math.round((completedJuzCount / 30) * 100)}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('quran')}
              className={`w-full py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950/60 border-emerald-700 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'}`}
            >
              {isArabic ? 'تلاوة وتفسير القرآن' : 'Open Quran & Tafsir'}
            </button>
          </div>
        );

      case 'quran_encyclopedia_card':
        return (
          <div className="space-y-3">
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              {isArabic
                ? `${QURAN_SCIENCES_CHAPTERS.length} باباً من أمهات كتب علوم القرآن (البرهان، الإتقان، مواقع العلوم، مناهل العرفان) بثلاثة مستويات دراسية.`
                : `${QURAN_SCIENCES_CHAPTERS.length} foundational Quranic sciences chapters with quizzes & primary attribution.`}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QURAN_SCIENCES_CHAPTERS.slice(0, 4).map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onNavigateTab('quran-encyclopedia', ch.id)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${darkMode ? 'bg-emerald-950/70 border-emerald-800 hover:border-amber-400' : 'bg-[#fdfbf7] border-emerald-200 hover:bg-emerald-50'}`}
                >
                  {ch.chapterNumber}. {ch.titleAr.split(' ').slice(0, 3).join(' ')}
                </button>
              ))}
            </div>
          </div>
        );

      case 'tasbih_counter':
        return (
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-2xl font-black text-amber-500" dir="ltr">{tasbihCount}</div>
              <div className={`text-xs ${mutedText}`}>{isArabic ? 'سبحان الله وبحمده' : 'SubhanAllah'}</div>
            </div>
            <button
              type="button"
              onClick={onIncrementTasbih}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs shadow-sm"
            >
              {isArabic ? '+ تسبيحة' : '+ Count'}
            </button>
          </div>
        );

      case 'adhkar_daily':
        return (
          <div className="space-y-2.5">
            <p className="text-xs leading-relaxed font-medium">
              «أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له...»
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('adhkar')}
              className={`w-full py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950/60 border-emerald-700 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'}`}
            >
              {isArabic ? 'حصن المسلم والأذكار' : 'Open Daily Adhkar'}
            </button>
          </div>
        );

      case 'family_guide_card':
        return (
          <div className="space-y-2.5">
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              {isArabic
                ? 'مقارنة المذاهب الخمسة في الخِطبة والزواج والحقوق والتربية والطلاق والنفقة والوصية.'
                : '5-school comparative encyclopedia for every stage of Muslim family life.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('family')}
              className="w-full py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-400 font-bold text-xs hover:bg-amber-500/25"
            >
              {isArabic ? 'تصفح دليل الأسرة المسلمة' : 'Open Family Guide'}
            </button>
          </div>
        );

      case 'sciences_tree_card':
        return (
          <div className="space-y-2.5">
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              {isArabic
                ? 'استكشف خريطة الـ14 علماً شرعياً ومسارات المتون والشروح.'
                : 'Interactive knowledge graph spanning 14 Islamic disciplines.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('sciences-tree')}
              className={`w-full py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950/60 border-emerald-700 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'}`}
            >
              {isArabic ? 'افتح شجرة العلوم التفاعلية' : 'Open Sciences Tree'}
            </button>
          </div>
        );

      case 'scholars_spotlight':
        return (
          <div className="space-y-2">
            <div className="font-bold text-sm text-amber-500">{spotlightScholar.nameAr}</div>
            <p className={`text-xs line-clamp-2 leading-relaxed ${mutedText}`}>{spotlightScholar.biographyAr}</p>
            <button
              type="button"
              onClick={() => onNavigateTab('scholars', spotlightScholar.id)}
              className={`w-full py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950/60 border-emerald-700 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'}`}
            >
              {isArabic ? 'قراءة الترجمة الكاملة' : 'Read Scholar Biography'}
            </button>
          </div>
        );

      case 'islamic_atlas_card':
        return (
          <div className="space-y-2.5">
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              {isArabic
                ? 'أطلس العالم الإسلامي وأطلس خاص بتونس والقيروان والزيتونة والمغرب والأندلس.'
                : 'Interactive historical maps featuring Kairouan, Zaytuna, Fez, Cordoba, Baghdad & Makkah.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('islamic-atlas')}
              className={`w-full py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950/60 border-emerald-700 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'}`}
            >
              {isArabic ? 'استكشاف الأطلس الإسلامي' : 'Explore Islamic Atlas'}
            </button>
          </div>
        );

      case 'masahif_mutun_card':
        return (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('masahif')}
              className="flex-1 py-2 px-3 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs whitespace-nowrap"
            >
              {isArabic ? 'دليل المصاحف' : 'Masahif'}
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('mutun')}
              className={`flex-1 py-2 px-3 rounded-xl border font-bold text-xs whitespace-nowrap ${darkMode ? 'bg-emerald-950 border-emerald-700' : 'bg-emerald-50 border-emerald-200'}`}
            >
              {isArabic ? 'المتون العلمية' : 'Classical Mutun'}
            </button>
          </div>
        );

      case 'fasting_sunnah':
        return (
          <div className="space-y-2">
            <p className={`text-xs ${mutedText}`}>
              {isArabic ? 'الأيام الفاضلة: الاثنين والخميس والبيض (13–14–15) وصيام داود.' : 'Mondays, Thursdays & White Days.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('fasting')}
              className={`w-full py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950/60 border-emerald-700' : 'bg-emerald-50 border-emerald-200'}`}
            >
              {isArabic ? 'متابعة الصيام والتنبيهات' : 'Open Fasting Schedule'}
            </button>
          </div>
        );

      case 'hijri_calendar':
        return (
          <div className="space-y-2">
            <div className="text-sm font-bold text-amber-500">
              {new Date().toLocaleDateString(isArabic ? 'ar-TN-u-ca-islamic' : 'en-US-u-ca-islamic', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </div>
            <p className={`text-xs ${mutedText}`}>
              {isArabic ? `عدد السور المفهرسة: ${SURAHS.length} سورة سريعة + المصحف الكامل` : 'Synced Hijri & Gregorian Calendar'}
            </p>
          </div>
        );

      case 'personal_notes_summary':
        return (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span>{isArabic ? 'مجموع الملاحظات والفوائد:' : 'Saved Notes:'}</span>
              <span className="font-bold text-amber-500">{notesCount}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span>{isArabic ? 'تذكيرات نشطة:' : 'Active Reminders:'}</span>
              <span className="font-bold text-emerald-400">{activeReminderCount}</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('notes')}
              className={`w-full py-2 rounded-xl border text-xs font-bold transition ${darkMode ? 'bg-emerald-950/60 border-emerald-700' : 'bg-emerald-50 border-emerald-200'}`}
            >
              {isArabic ? 'فتح مذكرتي الذكية' : 'Open Smart Notes'}
            </button>
          </div>
        );
    }
  };

  return (
    <div className="space-y-5" data-testid="my-muslim-os-dashboard">
      {/* Control Strip */}
      <div className={`rounded-2xl border p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${cardBg}`}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400">
            <LayoutGrid className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2 flex-wrap">
              <span>{isArabic ? 'صفحتي الشخصية — My Muslim OS' : 'My Muslim OS — Custom Home'}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold">
                {isArabic ? activeLayout.nameAr : activeLayout.nameEn}
              </span>
            </h2>
            <p className={`text-xs ${mutedText}`}>
              {isArabic
                ? 'رتّب بطاقاتك بالسحب والإفلات، غيّر الأحجام، واحفظ تخطيطات متعددة لاحتياجاتك اليومية.'
                : 'Drag and drop cards, resize, toggle widgets, and save multiple named workspaces.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="myos-wizard-btn"
            onClick={() => {
              setWizardInterests(activeLayout.interests);
              setShowOnboardingWizard(true);
            }}
            className="px-3 py-2 rounded-xl border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500/25 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
          >
            <Wand2 className="w-4 h-4 text-amber-400" />
            <span>{isArabic ? 'اقتراح ذكي حسب اهتماماتي' : 'Smart Layout Wizard'}</span>
          </button>

          <button
            type="button"
            data-testid="myos-edit-toggle"
            onClick={() => setEditMode((v) => !v)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
              editMode
                ? 'bg-emerald-600 text-white border-emerald-400'
                : 'bg-amber-500 text-emerald-950 border-amber-400'
            }`}
          >
            {editMode
              ? isArabic ? 'إنهاء التعديل' : 'Done Editing'
              : isArabic ? 'تعديل وترتيب البطاقات' : 'Customize Cards'}
          </button>

          <button
            type="button"
            data-testid="myos-back-default-btn"
            onClick={() => onUpdateState({ ...state, mode: 'default' })}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold transition whitespace-nowrap ${darkMode ? 'bg-emerald-950 border-emerald-800 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}
          >
            {isArabic ? 'العرض الافتراضي الكلاسيكي' : 'Classic Default Home'}
          </button>
        </div>
      </div>

      {/* Layout Manager + Edit Toolbar */}
      {editMode && (
        <div className={`rounded-2xl border p-5 space-y-4 ${cardBg}`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-amber-500">
                {isArabic ? 'التخطيطات المحفوظة:' : 'Saved Layouts:'}
              </span>
              {state.layouts.map((lay) => {
                const active = lay.id === activeLayout.id;
                return (
                  <div key={lay.id} className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onUpdateState({ ...state, activeLayoutId: lay.id })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        active
                          ? 'bg-amber-500 text-emerald-950 border-amber-400'
                          : darkMode
                          ? 'bg-emerald-950 border-emerald-800 text-emerald-200'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      }`}
                    >
                      {isArabic ? lay.nameAr : lay.nameEn}
                    </button>
                    {state.layouts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteLayout(lay.id)}
                        aria-label={isArabic ? 'حذف التخطيط' : 'Delete layout'}
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleCreateLayout} className="flex items-center gap-2">
              <input
                type="text"
                value={newLayoutName}
                onChange={(e) => setNewLayoutName(e.target.value)}
                placeholder={isArabic ? 'اسم تخطيط جديد (مثلاً: ورد رمضان)...' : 'New layout name...'}
                className={`px-3 py-1.5 rounded-xl border text-xs focus:outline-none ${
                  darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-50' : 'bg-[#fdfbf7] border-emerald-200'
                }`}
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs flex items-center gap-1 whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isArabic ? 'حفظ تخطيط' : 'Save Layout'}</span>
              </button>
            </form>
          </div>

          {/* Add / Restore Hidden Widgets */}
          {hiddenWidgets.length > 0 && (
            <div className="pt-3 border-t border-emerald-500/15 space-y-2">
              <div className="text-xs font-bold text-amber-500 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                <span>{isArabic ? 'إضافة بطاقات من المكتبة:' : 'Add Widgets from Library:'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {hiddenWidgets.map((hw) => {
                  const meta = catalogMap.get(hw.widgetId);
                  if (!meta) return null;
                  return (
                    <button
                      key={hw.widgetId}
                      type="button"
                      onClick={() => toggleWidgetVisibility(hw.widgetId)}
                      className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 transition ${
                        darkMode ? 'bg-emerald-950 border-emerald-700 text-emerald-100 hover:border-amber-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5 text-amber-500" />
                      <span>{isArabic ? meta.titleAr : meta.titleEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Draggable / Resizable Widget Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleWidgets.map((widget) => {
          const meta = catalogMap.get(widget.widgetId);
          if (!meta) return null;
          const spanClass =
            widget.size === 'full'
              ? 'md:col-span-2 lg:col-span-3'
              : widget.size === 'wide'
              ? 'md:col-span-2 lg:col-span-2'
              : '';

          return (
            <div
              key={widget.widgetId}
              data-testid={`myos-widget-${widget.widgetId}`}
              draggable={editMode}
              onDragStart={() => setDraggedWidgetId(widget.widgetId)}
              onDragOver={(e) => {
                if (editMode) e.preventDefault();
              }}
              onDrop={() => {
                if (editMode && draggedWidgetId && draggedWidgetId !== widget.widgetId) {
                  updateActiveLayoutWidgets((prev) =>
                    reorderWidgetList(prev, draggedWidgetId, widget.widgetId)
                  );
                }
                setDraggedWidgetId(null);
              }}
              className={`${spanClass} rounded-2xl border p-4 sm:p-5 shadow-sm transition ${cardBg} ${
                editMode ? 'border-amber-500/60 ring-1 ring-amber-500/20' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  {editMode && <GripVertical className="w-4 h-4 text-amber-400 cursor-grab shrink-0" />}
                  <h3 className="font-bold text-sm sm:text-base">
                    {isArabic ? meta.titleAr : meta.titleEn}
                  </h3>
                </div>

                {editMode && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveLayoutWidgets((prev) => shiftWidgetPosition(prev, widget.widgetId, 'up'))
                      }
                      aria-label="Move Earlier"
                      className="p-1.5 rounded-lg border border-emerald-700/40 hover:border-amber-400 text-xs"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveLayoutWidgets((prev) => shiftWidgetPosition(prev, widget.widgetId, 'down'))
                      }
                      aria-label="Move Later"
                      className="p-1.5 rounded-lg border border-emerald-700/40 hover:border-amber-400 text-xs"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => cycleWidgetSize(widget.widgetId)}
                      aria-label={isArabic ? 'تغيير حجم البطاقة' : 'Cycle card size'}
                      className="p-1.5 rounded-lg border border-emerald-700/40 hover:border-amber-400 text-amber-400 text-xs"
                      title={widget.size}
                    >
                      {widget.size === 'compact' ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWidgetVisibility(widget.widgetId)}
                      aria-label={isArabic ? 'إخفاء البطاقة' : 'Hide card'}
                      className="p-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 text-xs"
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {renderWidgetBody(widget.widgetId)}
            </div>
          );
        })}
      </div>

      {/* Onboarding & Interest Recommendation Modal */}
      {showOnboardingWizard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" role="dialog" aria-modal="true">
          <div className={`max-w-lg w-full rounded-3xl border p-6 space-y-4 shadow-2xl ${cardBg}`}>
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <h3 className="text-lg font-bold">
                {isArabic ? 'اختر اهتماماتك لترتيب صفحتك الشخصية تلقائياً' : 'Select Your Interests for Smart Workspace Setup'}
              </h3>
            </div>
            <p className={`text-xs ${mutedText}`}>
              {isArabic
                ? 'سيقوم النظام باختيار وترتيب البطاقات الأنسب لنشاطك، ويمكنك تعديلها وسحبها في أي وقت.'
                : 'Your workspace will prioritize the matching cards, and you can reorder or hide any widget afterward.'}
            </p>

            <div className="space-y-2">
              {USER_INTEREST_OPTIONS.map((opt) => {
                const selected = wizardInterests.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setWizardInterests((prev) =>
                        prev.includes(opt.id) ? prev.filter((i) => i !== opt.id) : [...prev, opt.id]
                      )
                    }
                    className={`w-full text-start p-3 rounded-xl border transition flex items-center justify-between gap-2 ${
                      selected
                        ? 'bg-amber-500/20 border-amber-400'
                        : darkMode
                        ? 'bg-emerald-950/60 border-emerald-800'
                        : 'bg-[#fdfbf7] border-emerald-200'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm">{isArabic ? opt.labelAr : opt.labelEn}</div>
                      <div className={`text-xs ${mutedText}`}>{opt.subtitleAr}</div>
                    </div>
                    {selected && <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowOnboardingWizard(false)}
                className={`px-4 py-2 rounded-xl border text-xs font-bold ${darkMode ? 'border-emerald-700' : 'border-emerald-200'}`}
              >
                {isArabic ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleApplyWizard}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>{isArabic ? 'تطبيق التخطيط الذكي' : 'Apply Smart Layout'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
