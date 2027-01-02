export type MyOsWidgetSize = 'compact' | 'wide' | 'full';

export type MyOsWidgetId =
  | 'prayer_qibla'
  | 'quran_khatma'
  | 'smart_search_quick'
  | 'tasbih_counter'
  | 'adhkar_daily'
  | 'fasting_sunnah'
  | 'hijri_calendar'
  | 'quran_encyclopedia_card'
  | 'family_guide_card'
  | 'scholars_spotlight'
  | 'sciences_tree_card'
  | 'islamic_atlas_card'
  | 'masahif_mutun_card'
  | 'personal_notes_summary';

export type UserInterestProfileId =
  | 'daily_worship'
  | 'quran_student'
  | 'fiqh_researcher'
  | 'family_life'
  | 'history_civilization';

export interface MyOsWidgetCatalogItem {
  id: MyOsWidgetId;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  defaultSize: MyOsWidgetSize;
  targetTab: string;
  interests: UserInterestProfileId[];
}

export interface MyOsWidgetInstance {
  widgetId: MyOsWidgetId;
  visible: boolean;
  size: MyOsWidgetSize;
}

export interface MyOsSavedLayout {
  id: string;
  nameAr: string;
  nameEn: string;
  interests: UserInterestProfileId[];
  widgets: MyOsWidgetInstance[];
  updatedAt: string;
}

export interface MyMuslimOsState {
  version: number;
  mode: 'default' | 'custom';
  onboardingCompleted: boolean;
  activeLayoutId: string;
  layouts: MyOsSavedLayout[];
}

export const MY_DASHBOARD_STORAGE_KEY = 'muslim_os_my_dashboard_v1';

export const USER_INTEREST_OPTIONS: Array<{
  id: UserInterestProfileId;
  labelAr: string;
  labelEn: string;
  subtitleAr: string;
}> = [
  {
    id: 'daily_worship',
    labelAr: 'العبادات والأوراد اليومية',
    labelEn: 'Daily Worship & Adhkar',
    subtitleAr: 'المواقيت والقبلة والأذكار والتسبيح وصيام النوافل',
  },
  {
    id: 'quran_student',
    labelAr: 'القرآن وعلومه والقراءات',
    labelEn: 'Quran, Qira’at & Tajweed',
    subtitleAr: 'موسوعة علوم القرآن ودليل المصاحف والمتون والختمة',
  },
  {
    id: 'fiqh_researcher',
    labelAr: 'طالب العلم والبحث الفقهي',
    labelEn: 'Islamic Scholarship & Fiqh',
    subtitleAr: 'البحث الإسلامي الذكي، شجرة العلوم، والمذاهب الخمسة',
  },
  {
    id: 'family_life',
    labelAr: 'الأسرة المسلمة والتربية',
    labelEn: 'Muslim Family & Upbringing',
    subtitleAr: 'دليل الأسرة المسلمة والأحكام الاجتماعية والمذكرات',
  },
  {
    id: 'history_civilization',
    labelAr: 'الأعلام والحضارة والأطلس',
    labelEn: 'Scholars, History & Atlas',
    subtitleAr: 'موسوعة أعلام الإسلام والأطلس التاريخي وتونس والزيتونة',
  },
];

export const MY_OS_WIDGET_CATALOG: MyOsWidgetCatalogItem[] = [
  {
    id: 'smart_search_quick',
    titleAr: 'البحث الإسلامي الذكي السريع',
    titleEn: 'Quick Smart Islamic Search',
    descriptionAr: 'بحث فوري داخل القرآن والحديث والفقه وعلوم القرآن والأعلام.',
    descriptionEn: 'Instant semantic lookup across all primary sources.',
    defaultSize: 'wide',
    targetTab: 'smart-search',
    interests: ['fiqh_researcher', 'quran_student', 'family_life'],
  },
  {
    id: 'prayer_qibla',
    titleAr: 'مواقيت الصلاة والقبلة',
    titleEn: 'Prayer Times & Qibla',
    descriptionAr: 'الصلاة القادمة والعد التنازلي واتجاه القبلة الدقيق.',
    descriptionEn: 'Live next prayer countdown and Qibla direction.',
    defaultSize: 'compact',
    targetTab: 'prayer',
    interests: ['daily_worship'],
  },
  {
    id: 'quran_khatma',
    titleAr: 'متابعة الختمة اليومية',
    titleEn: 'Daily Quran Khatma',
    descriptionAr: 'نسبة إنجاز أجزاء القرآن الكريم وزر فتح المصحف.',
    descriptionEn: 'Interactive 30-Juz progress and direct Mushaf launch.',
    defaultSize: 'compact',
    targetTab: 'quran',
    interests: ['daily_worship', 'quran_student'],
  },
  {
    id: 'quran_encyclopedia_card',
    titleAr: 'موسوعة علوم القرآن الكبرى',
    titleEn: 'Quran Sciences Encyclopedia',
    descriptionAr: 'اختصار الأبواب الـ18 والانتقال السريع لمستويات الدراسة والاختبارات.',
    descriptionEn: '18-chapter interactive encyclopedia grounded in Burhan & Itqan.',
    defaultSize: 'wide',
    targetTab: 'quran-encyclopedia',
    interests: ['quran_student', 'fiqh_researcher'],
  },
  {
    id: 'tasbih_counter',
    titleAr: 'المسبحة الرقمية السريعة',
    titleEn: 'Interactive Digital Tasbih',
    descriptionAr: 'تسبيح وذكر مباشر من صفحتك الرئيسية مع حفظ تلقائي.',
    descriptionEn: 'Tap-to-count Tasbih directly on your dashboard.',
    defaultSize: 'compact',
    targetTab: 'adhkar',
    interests: ['daily_worship'],
  },
  {
    id: 'adhkar_daily',
    titleAr: 'ورد الأذكار اليومي',
    titleEn: 'Daily Adhkar Spotlight',
    descriptionAr: 'مختارات من أذكار الصباح والمساء وفتح حصن المسلم.',
    descriptionEn: 'Quick curated Adhkar and full section jump.',
    defaultSize: 'compact',
    targetTab: 'adhkar',
    interests: ['daily_worship'],
  },
  {
    id: 'family_guide_card',
    titleAr: 'دليل الأسرة المسلمة (5 مذاهب)',
    titleEn: 'Muslim Family Guide (5 Madhhabs)',
    descriptionAr: 'وصول سريع لأبواب الزواج والحقوق والتربية والنفقة والوصية.',
    descriptionEn: 'Quick jump to 12 family jurisprudence chapters.',
    defaultSize: 'compact',
    targetTab: 'family',
    interests: ['family_life', 'fiqh_researcher'],
  },
  {
    id: 'sciences_tree_card',
    titleAr: 'شجرة العلوم الإسلامية التفاعلية',
    titleEn: 'Islamic Sciences Tree',
    descriptionAr: 'خريطة العلوم الشرعية الـ14 ومسارات الطلب من المبتدئ للمتقدم.',
    descriptionEn: 'Visual syllabus across 14 disciplines and classic Mutun.',
    defaultSize: 'compact',
    targetTab: 'sciences-tree',
    interests: ['fiqh_researcher', 'quran_student'],
  },
  {
    id: 'scholars_spotlight',
    titleAr: 'موسوعة أعلام الإسلام',
    titleEn: 'Scholars Encyclopedia Spotlight',
    descriptionAr: 'ترجمة اليوم لعلماء الحديث والفقه وعلوم القرآن والزيتونة.',
    descriptionEn: 'Featured scholar biography, works, and teachers.',
    defaultSize: 'compact',
    targetTab: 'scholars',
    interests: ['history_civilization', 'fiqh_researcher'],
  },
  {
    id: 'islamic_atlas_card',
    titleAr: 'الأطلس الإسلامي وتونس والقيروان',
    titleEn: 'Islamic Atlas & Tunisia Map',
    descriptionAr: 'حواضر العلم والمساجد والزوايا والرحلات العلمية عبر الخريطة.',
    descriptionEn: 'Interactive historical map of scholars & institutions.',
    defaultSize: 'compact',
    targetTab: 'islamic-atlas',
    interests: ['history_civilization'],
  },
  {
    id: 'masahif_mutun_card',
    titleAr: 'المصاحف المطبوعة والمتون المحققة',
    titleEn: 'Masahif Directory & Classical Mutun',
    descriptionAr: 'الروايات المفردة والقراءات المجمعة ومتون التجويد والقراءات.',
    descriptionEn: 'Access Qalun, Warsh, Hafs Masahif & classical poetry.',
    defaultSize: 'compact',
    targetTab: 'masahif',
    interests: ['quran_student'],
  },
  {
    id: 'fasting_sunnah',
    titleAr: 'صيام التطوع والأيام الفاضلة',
    titleEn: 'Voluntary Fasting Tracker',
    descriptionAr: 'تذكير الاثنين والخميس والأيام البيض وأشهر النوافل.',
    descriptionEn: 'Sunnah fasting cadence & Hijri alerts.',
    defaultSize: 'compact',
    targetTab: 'fasting',
    interests: ['daily_worship'],
  },
  {
    id: 'hijri_calendar',
    titleAr: 'التقويم الهجري والميلادي',
    titleEn: 'Hijri & Gregorian Calendar',
    descriptionAr: 'التاريخ اليومي ومناسبات الأمة وأدوات التحويل.',
    descriptionEn: 'Synchronized Hijri date & Islamic occasions.',
    defaultSize: 'compact',
    targetTab: 'prayer',
    interests: ['daily_worship', 'history_civilization'],
  },
  {
    id: 'personal_notes_summary',
    titleAr: 'مذكراتي وفوائدي الشخصية',
    titleEn: 'Personal Notes & Reminders',
    descriptionAr: 'ملخص تذكيراتك وفوائدك المحفوظة مع إمكانية الإضافة السريعة.',
    descriptionEn: 'Saved fawaid, reminders, and reflections.',
    defaultSize: 'compact',
    targetTab: 'notes',
    interests: ['quran_student', 'family_life', 'fiqh_researcher'],
  },
];

export function recommendWidgetsForInterests(
  interests: UserInterestProfileId[]
): MyOsWidgetInstance[] {
  const chosen = interests.length > 0 ? interests : (['daily_worship', 'quran_student'] as UserInterestProfileId[]);
  const matched: MyOsWidgetCatalogItem[] = [];
  const rest: MyOsWidgetCatalogItem[] = [];

  for (const item of MY_OS_WIDGET_CATALOG) {
    if (item.interests.some((i) => chosen.includes(i))) {
      matched.push(item);
    } else {
      rest.push(item);
    }
  }

  return [
    ...matched.map((item) => ({
      widgetId: item.id,
      visible: true,
      size: item.defaultSize,
    })),
    ...rest.map((item) => ({
      widgetId: item.id,
      visible: false,
      size: item.defaultSize,
    })),
  ];
}

export function createDefaultMyMuslimOsState(): MyMuslimOsState {
  const worshipLayout: MyOsSavedLayout = {
    id: 'layout-worship-student',
    nameAr: 'لوحتي الشاملة',
    nameEn: 'My Balanced OS',
    interests: ['daily_worship', 'quran_student'],
    widgets: recommendWidgetsForInterests(['daily_worship', 'quran_student']),
    updatedAt: new Date().toISOString(),
  };

  const scholarLayout: MyOsSavedLayout = {
    id: 'layout-researcher',
    nameAr: 'طالب العلم والبحث',
    nameEn: 'Scholar Research Workspace',
    interests: ['quran_student', 'fiqh_researcher', 'history_civilization'],
    widgets: recommendWidgetsForInterests(['quran_student', 'fiqh_researcher', 'history_civilization']),
    updatedAt: new Date().toISOString(),
  };

  return {
    version: 1,
    mode: 'default',
    onboardingCompleted: false,
    activeLayoutId: worshipLayout.id,
    layouts: [worshipLayout, scholarLayout],
  };
}

export function loadMyMuslimOsState(): MyMuslimOsState {
  try {
    const raw = localStorage.getItem(MY_DASHBOARD_STORAGE_KEY);
    if (!raw) return createDefaultMyMuslimOsState();
    const parsed = JSON.parse(raw) as Partial<MyMuslimOsState>;
    if (!parsed || !Array.isArray(parsed.layouts) || parsed.layouts.length === 0) {
      return createDefaultMyMuslimOsState();
    }
    const validIds = new Set(MY_OS_WIDGET_CATALOG.map((w) => w.id));
    const sanitizedLayouts = parsed.layouts.map((lay) => {
      const seen = new Set<MyOsWidgetId>();
      const cleanedWidgets: MyOsWidgetInstance[] = [];
      for (const w of lay.widgets || []) {
        if (validIds.has(w.widgetId) && !seen.has(w.widgetId)) {
          seen.add(w.widgetId);
          cleanedWidgets.push({
            widgetId: w.widgetId,
            visible: Boolean(w.visible),
            size: w.size === 'wide' || w.size === 'full' ? w.size : 'compact',
          });
        }
      }
      for (const cat of MY_OS_WIDGET_CATALOG) {
        if (!seen.has(cat.id)) {
          cleanedWidgets.push({
            widgetId: cat.id,
            visible: false,
            size: cat.defaultSize,
          });
        }
      }
      return {
        id: String(lay.id || `layout-${Date.now()}`),
        nameAr: String(lay.nameAr || 'تخطيط مخصص'),
        nameEn: String(lay.nameEn || 'Custom Layout'),
        interests: (Array.isArray(lay.interests) ? lay.interests : ['daily_worship']) as UserInterestProfileId[],
        widgets: cleanedWidgets,
        updatedAt: typeof lay.updatedAt === 'string' ? lay.updatedAt : new Date().toISOString(),
      };
    });

    const activeId = sanitizedLayouts.some((l) => l.id === parsed.activeLayoutId)
      ? String(parsed.activeLayoutId)
      : sanitizedLayouts[0].id;

    return {
      version: 1,
      mode: parsed.mode === 'custom' ? 'custom' : 'default',
      onboardingCompleted: Boolean(parsed.onboardingCompleted),
      activeLayoutId: activeId,
      layouts: sanitizedLayouts,
    };
  } catch {
    return createDefaultMyMuslimOsState();
  }
}

export function saveMyMuslimOsState(state: MyMuslimOsState): void {
  try {
    localStorage.setItem(MY_DASHBOARD_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function reorderWidgetList(
  widgets: MyOsWidgetInstance[],
  sourceWidgetId: MyOsWidgetId,
  targetWidgetId: MyOsWidgetId
): MyOsWidgetInstance[] {
  const fromIdx = widgets.findIndex((w) => w.widgetId === sourceWidgetId);
  const toIdx = widgets.findIndex((w) => w.widgetId === targetWidgetId);
  if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return widgets;
  const copy = [...widgets];
  const [moved] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, moved);
  return copy;
}

export function shiftWidgetPosition(
  widgets: MyOsWidgetInstance[],
  widgetId: MyOsWidgetId,
  direction: 'up' | 'down'
): MyOsWidgetInstance[] {
  const visibleOnly = widgets.filter((w) => w.visible);
  const hiddenOnly = widgets.filter((w) => !w.visible);
  const idx = visibleOnly.findIndex((w) => w.widgetId === widgetId);
  if (idx === -1) return widgets;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= visibleOnly.length) return widgets;
  const nextVisible = [...visibleOnly];
  const [moved] = nextVisible.splice(idx, 1);
  nextVisible.splice(targetIdx, 0, moved);
  return [...nextVisible, ...hiddenOnly];
}
