export type LanguageCode =
  | 'en'
  | 'ar'
  | 'fr'
  | 'tr'
  | 'id'
  | 'ur'
  | 'ru'
  | 'zh'
  | 'es'
  | 'pt'
  | 'ja'
  | 'ko';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  mapsLang: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr', mapsLang: 'en' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl', mapsLang: 'ar' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr', mapsLang: 'fr' },
  { code: 'tr', nativeName: 'Türkçe', englishName: 'Turkish', dir: 'ltr', mapsLang: 'tr' },
  { code: 'id', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian', dir: 'ltr', mapsLang: 'id' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', dir: 'rtl', mapsLang: 'ur' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', dir: 'ltr', mapsLang: 'ru' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese', dir: 'ltr', mapsLang: 'zh-CN' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr', mapsLang: 'es' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr', mapsLang: 'pt' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr', mapsLang: 'ja' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', dir: 'ltr', mapsLang: 'ko' },
];

export const LANGUAGE_META_MAP: Record<LanguageCode, LanguageMeta> = {
  en: LANGUAGES[0],
  ar: LANGUAGES[1],
  fr: LANGUAGES[2],
  tr: LANGUAGES[3],
  id: LANGUAGES[4],
  ur: LANGUAGES[5],
  ru: LANGUAGES[6],
  zh: LANGUAGES[7],
  es: LANGUAGES[8],
  pt: LANGUAGES[9],
  ja: LANGUAGES[10],
  ko: LANGUAGES[11],
};

const VALID_LANGUAGE_CODES = new Set<string>(LANGUAGES.map((l) => l.code));

export function isSupportedLanguageCode(raw?: string | null): raw is LanguageCode {
  if (!raw) return false;
  return VALID_LANGUAGE_CODES.has(raw.trim().toLowerCase());
}

export function normalizeLanguageCode(raw?: string | null): LanguageCode {
  if (!raw) return 'en';
  const cleaned = raw.trim().toLowerCase();
  if (isSupportedLanguageCode(cleaned)) {
    return cleaned;
  }
  return 'en';
}

export function getDirection(lang: LanguageCode): 'ltr' | 'rtl' {
  return LANGUAGE_META_MAP[lang].dir;
}

export function isRtlLang(lang: LanguageCode): boolean {
  return LANGUAGE_META_MAP[lang].dir === 'rtl';
}

export interface TranslationSet {
  appSubtitle: string;
  selectLanguage: string;
  selectMadhhab: string;
  selectCity: string;
  nav: {
    dashboard: string;
    prayer: string;
    quran: string;
    tajweed: string;
    nahw: string;
    fiqh: string;
    adhkar: string;
    fasting: string;
    finance: string;
    knowledge: string;
    mosques: string;
    notes: string;
    ai: string;
    settings: string;
  };
  dashboard: {
    badge: string;
    welcome: string;
    intro: string;
    prayerBtn: string;
    quranBtn: string;
    mosquesBtn: string;
    nextPrayer: string;
    viewAllPrayers: string;
    khatmaProgress: string;
    pagesOutOf: string;
    openQuran: string;
    quickTasbih: string;
    count: string;
    upcomingOccasions: string;
  };
  prayer: {
    title: string;
    qiblaTitle: string;
  };
  quran: {
    title: string;
    completedPages: string;
    close: string;
    markCompleted: string;
  };
  adhkar: {
    title: string;
    tapToCount: string;
    dailyAdhkar: string;
  };
  fasting: {
    title: string;
    recommendedTitle: string;
    habitsTitle: string;
  };
  finance: {
    zakatTitle: string;
    calculateZakat: string;
    inheritanceTitle: string;
    calculateInheritance: string;
  };
  knowledge: {
    title: string;
  };
  ai: {
    placeholder: string;
    send: string;
    thinking: string;
    apkNotice: string;
  };
  settings: {
    title: string;
    aboutBody: string;
    fiqhDisclaimer: string;
    languageLabel: string;
    autoDetectLangBtn: string;
    madhhabLabel: string;
    cityLabel: string;
    apiUrlLabel: string;
    apiUrlHint: string;
    save: string;
    savedUrl: string;
    clearedUrl: string;
    resetData: string;
  };
  mosques: {
    title: string;
    subtitle: string;
    useMyLocation: string;
    useCityLocation: string;
    locating: string;
    radiusLabel: string;
    refresh: string;
    searching: string;
    usingGps: string;
    usingCityPrefix: string;
    gpsDenied: string;
    gpsUnavailable: string;
    resultsHeading: string;
    noResults: string;
    noApiKeyTitle: string;
    noApiKeyBody: string;
    errorLoading: string;
    retry: string;
    openInGoogleMaps: string;
    openAreaInOsm: string;
    directions: string;
    distanceUnitKm: string;
    distanceUnitM: string;
    ratingLabel: string;
    openNow: string;
    closedNow: string;
    yourLocation: string;
    cityCenter: string;
    privacyNote: string;
    termsLinkLabel: string;
    privacyLinkLabel: string;
  };
  notesUi: {
    title: string;
    subtitle: string;
    enableAlerts: string;
    totalNotes: string;
    activeReminders: string;
    dueToday: string;
    writeLabel: string;
    placeholder: string;
    saveButton: string;
    allFilter: string;
    remindersFilter: string;
    completedFilter: string;
    emptyTitle: string;
    allNotesLink: string;
    addButton: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationSet> = {
  en: {
    appSubtitle: 'Your Complete Islamic Life Operating System',
    selectLanguage: 'Select Language',
    selectMadhhab: 'Select Madhhab',
    selectCity: 'Select City',
    nav: {
      dashboard: 'Dashboard',
      prayer: 'Prayer & Qibla',
      quran: 'Quran & Khatma',
      tajweed: 'Tajweed (Suwayd)',
      nahw: 'Arabic Grammar',
      fiqh: 'Madhhab Fiqh',
      adhkar: 'Adhkar & Tasbih',
      fasting: 'Fasting & Habits',
      finance: 'Zakat & Inheritance',
      knowledge: 'Hadith & Learning',
      mosques: 'Nearest Mosque',
      notes: 'Notes',
      ai: 'Muslim AI',
      settings: 'Settings',
    },
    dashboard: {
      badge: 'Smart Islamic Life Operating System',
      welcome: 'Welcome to MUSLIM OS',
      intro:
        'Your comprehensive digital companion for organizing worship, Quran tracking, Zakat & inheritance calculations, tailored to your chosen Madhhab.',
      prayerBtn: 'Prayer Times & Qibla',
      quranBtn: 'Quran Khatma Tracker',
      mosquesBtn: 'Find Nearest Mosque',
      nextPrayer: 'Next Prayer',
      viewAllPrayers: 'View All Prayer Times',
      khatmaProgress: 'Quran Khatma Progress',
      pagesOutOf: 'pages completed out of 604',
      openQuran: 'Open Quran & Khatma',
      quickTasbih: 'Quick Tasbih Counter',
      count: 'Count',
      upcomingOccasions: 'Upcoming Islamic Occasions',
    },
    prayer: {
      title: 'Advanced Prayer System',
      qiblaTitle: 'Qibla Finder',
    },
    quran: {
      title: 'Complete Quran & Khatma Platform',
      completedPages: 'Completed Pages',
      close: 'Close',
      markCompleted: 'Mark Surah/Pages Completed in Khatma',
    },
    adhkar: {
      title: 'Advanced Tasbih Counter',
      tapToCount: 'Tap to Count (تسبيح)',
      dailyAdhkar: 'Daily Adhkar & Wird',
    },
    fasting: {
      title: 'Voluntary Fasting & Islamic Habit Tracker',
      recommendedTitle: 'Recommended Fasting Occasions',
      habitsTitle: 'Daily Islamic Habits Checklist',
    },
    finance: {
      zakatTitle: 'Zakat Center Calculator',
      calculateZakat: 'Calculate Zakat Due',
      inheritanceTitle: 'Islamic Inheritance Center',
      calculateInheritance: 'Calculate Inheritance Shares',
    },
    knowledge: {
      title: 'Verified Hadith Library',
    },
    ai: {
      placeholder: 'Ask Muslim AI about any Islamic topic, fiqh ruling, or Quranic meaning...',
      send: 'Send',
      thinking: 'MUSLIM AI is consulting verified sources...',
      apkNotice: 'Please set your MUSLIM OS server URL in Settings to use Muslim AI inside the Android app.',
    },
    settings: {
      title: 'System Settings & About App',
      aboutBody:
        "This application (MUSLIM OS) is a Sadaqah Jariyah for the sake of Allah. It is 100% free, available for all Muslims to use and share freely, with a request for Du'a for the developer. The codebase is open and structured to be easily maintained or extended by any programmer.",
      fiqhDisclaimer:
        'Important Note: This application does not replace authentic Islamic jurisprudential opinions (fiqh) or formal fatwas issued by qualified scholars; it is solely a helpful tool.',
      languageLabel: 'Application Language',
      autoDetectLangBtn: 'Auto-detect by IP',
      madhhabLabel: 'Selected Jurisprudential School (Madhhab)',
      cityLabel: 'Location / City',
      apiUrlLabel: 'Muslim AI Server URL (Android APK)',
      apiUrlHint: 'Optional on web. Used by the Android APK to reach your hosted /api/muslim-ai endpoint.',
      save: 'Save',
      savedUrl: 'AI server URL saved.',
      clearedUrl: 'Cleared custom URL (using default origin).',
      resetData: 'Reset Local Data & Cache',
    },
    mosques: {
      title: 'Nearest Mosque Finder',
      subtitle: 'Locate nearby mosques on Google Maps using your current GPS location or selected city.',
      useMyLocation: 'Use My Location',
      useCityLocation: 'Use Selected City',
      locating: 'Locating…',
      radiusLabel: 'Search radius',
      refresh: 'Refresh',
      searching: 'Searching nearby mosques…',
      usingGps: 'Using your current GPS location',
      usingCityPrefix: 'Centered on',
      gpsDenied: 'Location permission was denied. Showing mosques around your selected city instead.',
      gpsUnavailable: 'GPS location is unavailable on this device. Showing mosques around your selected city.',
      resultsHeading: 'Nearby Mosques',
      noResults: 'No mosques were found within this radius. Try expanding the search radius.',
      noApiKeyTitle: 'Google Maps key not configured',
      noApiKeyBody: 'You can still open nearby mosque searches directly in Google Maps or OpenStreetMap below.',
      errorLoading: 'Could not load nearby mosques right now. Please try again.',
      retry: 'Retry',
      openInGoogleMaps: 'Open in Google Maps',
      openAreaInOsm: 'Search area on OpenStreetMap',
      directions: 'Directions',
      distanceUnitKm: 'km',
      distanceUnitM: 'm',
      ratingLabel: 'Rating',
      openNow: 'Open now',
      closedNow: 'Closed',
      yourLocation: 'Your location',
      cityCenter: 'Selected city',
      privacyNote: 'Your GPS coordinates are only used when you request your location and are never stored on our servers. Powered by Google Maps Platform.',
      termsLinkLabel: 'Google Maps Terms',
      privacyLinkLabel: 'Privacy Policy',
    },
    notesUi: {
      title: 'Smart Notes & Reminders',
      subtitle:
        'Write any note or worship intention (e.g., fast next Thursday) and it syncs automatically to the matching section with a reminder.',
      enableAlerts: 'Enable Alerts',
      totalNotes: 'Total Notes',
      activeReminders: 'Active Reminders',
      dueToday: 'Due Today',
      writeLabel: 'Write a new note',
      placeholder: 'Example: I want to fast next Thursday...',
      saveButton: 'Save & Sync Note',
      allFilter: 'All',
      remindersFilter: 'Reminders',
      completedFilter: 'Completed',
      emptyTitle: 'No notes in this view yet.',
      allNotesLink: 'All Notes',
      addButton: 'Add',
    },
  },
  ar: {
    appSubtitle: 'نظام تشغيل الحياة الإسلامية المتكامل',
    selectLanguage: 'اختر اللغة',
    selectMadhhab: 'اختر المذهب',
    selectCity: 'اختر المدينة',
    nav: {
      dashboard: 'الرئيسية',
      prayer: 'الصلاة والقبلة',
      quran: 'القرآن والختمة',
      tajweed: 'التجويد (أيمن سويد)',
      nahw: 'النحو (الآجرومية)',
      fiqh: 'الفقه المذهبي',
      adhkar: 'الأذكار والسبحة',
      fasting: 'الصيام والعادات',
      finance: 'الزكاة والمواريث',
      knowledge: 'الحديث والمعرفة',
      mosques: 'أقرب مسجد',
      notes: 'الملاحظات',
      ai: 'مساعد مسلم الذكي',
      settings: 'الإعدادات',
    },
    dashboard: {
      badge: 'نظام الحياة الإسلامي الذكي',
      welcome: 'أهلاً بك في نظام المسلم',
      intro:
        'رفيقك الرقمي الشامل لتنظيم العبادات، متابعة القرآن، حساب الزكاة والمواريث، والالتزام بمذهبك الفقهي المختار.',
      prayerBtn: 'أوقات الصلاة والقبلة',
      quranBtn: 'متابعة الختمة القرآنية',
      mosquesBtn: 'البحث عن أقرب مسجد',
      nextPrayer: 'الصلاة القادمة',
      viewAllPrayers: 'عرض كافة أوقات الصلاة',
      khatmaProgress: 'تقدم الختمة القرآنية',
      pagesOutOf: 'صفحة مكتملة من أصل 604',
      openQuran: 'فتح المصحف والختمة',
      quickTasbih: 'السبحة الرقمية السريعة',
      count: 'تسبيح',
      upcomingOccasions: 'المناسبات والشهور الإسلامية القادمة',
    },
    prayer: {
      title: 'نظام مواقيت الصلاة المتقدم',
      qiblaTitle: 'محدد اتجاه القبلة',
    },
    quran: {
      title: 'منصة القرآن الكريم والختمة',
      completedPages: 'الصفحات المكتملة',
      close: 'إغلاق',
      markCompleted: 'تحديد السورة/الصفحات كمكتملة في الختمة',
    },
    adhkar: {
      title: 'السبحة الرقمية المتقدمة',
      tapToCount: 'اضغط للتسبيح',
      dailyAdhkar: 'أذكار الصباح والمساء والوِرد اليومي',
    },
    fasting: {
      title: 'تقويم الصيام التطوعي والعادات الإسلامية',
      recommendedTitle: 'أيام الصيام المستحبة',
      habitsTitle: 'قائمة العادات اليومية',
    },
    finance: {
      zakatTitle: 'مركز حاسبة الزكاة',
      calculateZakat: 'احسب الزكاة المستحقة',
      inheritanceTitle: 'مركز المواريث الشرعية',
      calculateInheritance: 'احسب أنصبة الميراث',
    },
    knowledge: {
      title: 'مكتبة الأحاديث النبوية الشريفة',
    },
    ai: {
      placeholder: 'اسأل مساعد مسلم عن أي موضوع فقهي أو شرعي أو معنى قرآني...',
      send: 'إرسال',
      thinking: 'مساعد مسلم يراجع المصادر الموثوقة...',
      apkNotice: 'يرجى تعيين رابط خادم نظام المسلم في صفحة الإعدادات لتشغيل المساعد الذكي داخل تطبيق أندرويد.',
    },
    settings: {
      title: 'إعدادات النظام والتعريف بالتطبيق',
      aboutBody:
        'هذا التطبيق (نظام المسلم) صدقة جارية لوجه الله تعالى. هو مجاني بالكامل، متاح لكل المسلمين للاستعمال والنشر بحرية تامة ابتغاء مرضاة الله، مع صالح الدعاء للمطور. كما أن الكود البرمجي مرن ومصمم ليكون قابلاً للتطوير والتعديل من قبل أي مبرمج يود المساهمة فيه.',
      fiqhDisclaimer:
        'ملاحظة هامة: هذا التطبيق لا يعوّض الآراء الفقهية المعتمدة أو الفتاوى الشرعية الصادرة عن أهل العلم المختصين، وإنما هو مجرد أداة مساعدة فقط.',
      languageLabel: 'لغة التطبيق',
      autoDetectLangBtn: 'تحديد تلقائي حسب الموقع الشبكي',
      madhhabLabel: 'المذهب الفقهي المختار',
      cityLabel: 'الموقع / المدينة',
      apiUrlLabel: 'رابط خادم الذكاء الاصطناعي (لتطبيق أندرويد)',
      apiUrlHint: 'اختياري على الويب. مطلوب فقط عند تشغيل تطبيق أندرويد للاتصال بخادم المساعد الذكي.',
      save: 'حفظ',
      savedUrl: 'تم حفظ رابط خادم الذكاء الاصطناعي بنجاح.',
      clearedUrl: 'تم مسح الرابط المخصص (استخدام المسار الافتراضي).',
      resetData: 'إعادة تعيين البيانات المحلية',
    },
    mosques: {
      title: 'أقرب مسجد إليك',
      subtitle: 'اعثر على أقرب المساجد باستخدام خرائط جوجل اعتماداً على موقعك الحالي أو المدينة المختارة.',
      useMyLocation: 'تحديد موقعي الحالي',
      useCityLocation: 'استخدام المدينة المختارة',
      locating: 'جارٍ تحديد الموقع…',
      radiusLabel: 'نطاق البحث',
      refresh: 'تحديث',
      searching: 'جارٍ البحث عن المساجد القريبة…',
      usingGps: 'يتم البحث حول موقعك الجغرافي الحالي (GPS)',
      usingCityPrefix: 'البحث متمركز حول',
      gpsDenied: 'تم رفض إذن الوصول للموقع. يتم عرض المساجد القريبة من مدينتك المختارة بدلاً من ذلك.',
      gpsUnavailable: 'خدمة تحديد الموقع غير متوفرة حالياً. يتم عرض المساجد القريبة من مدينتك المختارة.',
      resultsHeading: 'المساجد القريبة',
      noResults: 'لم يتم العثور على مساجد ضمن هذا النطاق. جرّب توسيع نطاق البحث.',
      noApiKeyTitle: 'مفتاح خرائط جوجل غير مهيّأ',
      noApiKeyBody: 'يمكنك فتح البحث عن المساجد القريبة مباشرة في خرائط جوجل أو خرائط الشارع المفتوح (OSM) أدناه.',
      errorLoading: 'تعذر تحميل المساجد القريبة حالياً. يرجى المحاولة مرة أخرى.',
      retry: 'إعادة المحاولة',
      openInGoogleMaps: 'فتح في خرائط جوجل',
      openAreaInOsm: 'فتح المنطقة في خريطة الشارع المفتوح',
      directions: 'الاتجاهات',
      distanceUnitKm: 'كم',
      distanceUnitM: 'م',
      ratingLabel: 'التقييم',
      openNow: 'مفتوح الآن',
      closedNow: 'مغلق',
      yourLocation: 'موقعك الحالي',
      cityCenter: 'المدينة المختارة',
      privacyNote: 'تُستخدم إحداثياتك فقط عند طلب تحديد موقعك ولا تُخزّن على خوادمنا. مدعوم من Google Maps Platform.',
      termsLinkLabel: 'شروط خرائط جوجل',
      privacyLinkLabel: 'سياسة الخصوصية',
    },
    notesUi: {
      title: 'الملاحظات والتذكيرات الذكية',
      subtitle:
        'اكتب أي ملاحظة أو نية عبادة (مثل: صيام الخميس القادم) وسيتم ربطها تلقائياً بالقسم المناسب مع تذكير.',
      enableAlerts: 'تفعيل التنبيهات',
      totalNotes: 'إجمالي الملاحظات',
      activeReminders: 'تذكيرات نشطة',
      dueToday: 'مستحقة اليوم',
      writeLabel: 'أضف ملاحظة جديدة',
      placeholder: 'مثال: أريد صيام الخميس القادم...',
      saveButton: 'حفظ ومزامنة الملاحظة',
      allFilter: 'الكل',
      remindersFilter: 'تذكيرات',
      completedFilter: 'مكتملة',
      emptyTitle: 'لا توجد ملاحظات في هذا التصنيف بعد.',
      allNotesLink: 'فتح كل الملاحظات',
      addButton: 'إضافة',
    },
  },
  fr: {
    appSubtitle: 'Votre système complet de vie islamique',
    selectLanguage: 'Choisir la langue',
    selectMadhhab: 'Choisir le Madhhab',
    selectCity: 'Choisir la ville',
    nav: {
      dashboard: 'Accueil',
      prayer: 'Prière & Qibla',
      quran: 'Coran & Khatma',
      tajweed: 'Tajwid (Suwayd)',
      nahw: 'Grammaire (Ajurrumiyya)',
      fiqh: 'Fiqh comparé',
      adhkar: 'Adhkar & Tasbih',
      fasting: 'Jeûne & Habitudes',
      finance: 'Zakat & Héritage',
      knowledge: 'Hadith & Savoir',
      mosques: 'Mosquée proche',
      notes: 'Notes',
      ai: 'Muslim IA',
      settings: 'Paramètres',
    },
    dashboard: {
      badge: 'Système intelligent de vie islamique',
      welcome: 'Bienvenue sur MUSLIM OS',
      intro:
        'Votre compagnon numérique complet pour organiser vos adorations, suivre le Coran, calculer la Zakat et l’héritage selon votre école juridique.',
      prayerBtn: 'Horaires & Qibla',
      quranBtn: 'Suivi de la Khatma',
      mosquesBtn: 'Trouver une mosquée',
      nextPrayer: 'Prochaine prière',
      viewAllPrayers: 'Voir tous les horaires',
      khatmaProgress: 'Progression Khatma',
      pagesOutOf: 'pages lues sur 604',
      openQuran: 'Ouvrir le Coran',
      quickTasbih: 'Compteur Tasbih',
      count: 'Compter',
      upcomingOccasions: 'Occasions islamiques à venir',
    },
    prayer: {
      title: 'Système avancé des horaires de prière',
      qiblaTitle: 'Boussole Qibla',
    },
    quran: {
      title: 'Plateforme Coran & Khatma',
      completedPages: 'Pages complétées',
      close: 'Fermer',
      markCompleted: 'Marquer la sourate comme lue',
    },
    adhkar: {
      title: 'Compteur Tasbih avancé',
      tapToCount: 'Appuyer pour compter',
      dailyAdhkar: 'Adhkar quotidiens',
    },
    fasting: {
      title: 'Jeûne volontaire & habitudes islamiques',
      recommendedTitle: 'Jours de jeûne recommandés',
      habitsTitle: 'Liste des habitudes quotidiennes',
    },
    finance: {
      zakatTitle: 'Calculateur de Zakat',
      calculateZakat: 'Calculer la Zakat',
      inheritanceTitle: 'Centre d’héritage islamique',
      calculateInheritance: 'Calculer les parts',
    },
    knowledge: {
      title: 'Bibliothèque de Hadiths vérifiés',
    },
    ai: {
      placeholder: 'Posez une question à Muslim IA sur le fiqh ou le Coran...',
      send: 'Envoyer',
      thinking: 'Muslim IA consulte des sources authentiques...',
      apkNotice: 'Veuillez configurer l’URL du serveur dans les Paramètres pour utiliser Muslim IA dans l’application Android.',
    },
    settings: {
      title: 'Paramètres & À propos',
      aboutBody:
        "Cette application (MUSLIM OS) est une Sadaqah Jariyah pour l’amour d’Allah. Elle est 100% gratuite et ouverte à tous les musulmans, avec une demande d’invocation (Du'a) pour le développeur.",
      fiqhDisclaimer:
        'Note importante : cette application ne remplace pas les avis juridiques (fiqh) ni les fatwas délivrées par des savants qualifiés ; il s’agit uniquement d’un outil d’aide.',
      languageLabel: 'Langue de l’application',
      autoDetectLangBtn: 'Détecter par IP',
      madhhabLabel: 'École juridique (Madhhab)',
      cityLabel: 'Localisation / Ville',
      apiUrlLabel: 'URL du serveur Muslim IA (APK Android)',
      apiUrlHint: 'Optionnel sur le web. Utilisé par l’APK Android pour joindre /api/muslim-ai.',
      save: 'Enregistrer',
      savedUrl: 'URL du serveur enregistrée.',
      clearedUrl: 'URL personnalisée effacée.',
      resetData: 'Réinitialiser les données locales',
    },
    mosques: {
      title: 'Mosquée la plus proche',
      subtitle: 'Trouvez les mosquées à proximité sur Google Maps grâce à votre GPS ou à la ville choisie.',
      useMyLocation: 'Utiliser ma position',
      useCityLocation: 'Utiliser la ville choisie',
      locating: 'Localisation…',
      radiusLabel: 'Rayon de recherche',
      refresh: 'Actualiser',
      searching: 'Recherche des mosquées proches…',
      usingGps: 'Basé sur votre position GPS actuelle',
      usingCityPrefix: 'Centré sur',
      gpsDenied: 'Accès à la position refusé. Affichage des mosquées autour de la ville sélectionnée.',
      gpsUnavailable: 'GPS indisponible sur cet appareil. Affichage des mosquées autour de la ville sélectionnée.',
      resultsHeading: 'Mosquées à proximité',
      noResults: 'Aucune mosquée trouvée dans ce rayon. Essayez d’agrandir la zone.',
      noApiKeyTitle: 'Clé Google Maps non configurée',
      noApiKeyBody: 'Vous pouvez rechercher des mosquées directement sur Google Maps ou OpenStreetMap ci-dessous.',
      errorLoading: 'Impossible de charger les mosquées pour le moment. Veuillez réessayer.',
      retry: 'Réessayer',
      openInGoogleMaps: 'Ouvrir dans Google Maps',
      openAreaInOsm: 'Chercher sur OpenStreetMap',
      directions: 'Itinéraire',
      distanceUnitKm: 'km',
      distanceUnitM: 'm',
      ratingLabel: 'Note',
      openNow: 'Ouvert',
      closedNow: 'Fermé',
      yourLocation: 'Votre position',
      cityCenter: 'Ville choisie',
      privacyNote: 'Vos coordonnées GPS sont utilisées uniquement à votre demande et ne sont jamais stockées sur nos serveurs. Propulsé par Google Maps Platform.',
      termsLinkLabel: 'Conditions Google Maps',
      privacyLinkLabel: 'Confidentialité',
    },
    notesUi: {
      title: 'Notes & Rappels intelligents',
      subtitle:
        'Écrivez une note ou intention (ex. jeûner jeudi prochain) : elle se synchronise automatiquement avec la section concernée.',
      enableAlerts: 'Activer les alertes',
      totalNotes: 'Total des notes',
      activeReminders: 'Rappels actifs',
      dueToday: 'Aujourd’hui',
      writeLabel: 'Nouvelle note',
      placeholder: 'Exemple : Je veux jeûner jeudi prochain...',
      saveButton: 'Enregistrer & synchroniser',
      allFilter: 'Toutes',
      remindersFilter: 'Rappels',
      completedFilter: 'Terminées',
      emptyTitle: 'Aucune note dans cette vue.',
      allNotesLink: 'Toutes les notes',
      addButton: 'Ajouter',
    },
  },
  tr: {
    appSubtitle: 'Kapsamlı İslami Yaşam İşletim Sisteminiz',
    selectLanguage: 'Dil Seçin',
    selectMadhhab: 'Mezhep Seçin',
    selectCity: 'Şehir Seçin',
    nav: {
      dashboard: 'Ana Sayfa',
      prayer: 'Namaz & Kıble',
      quran: 'Kur’an & Hatim',
      tajweed: 'Tecvid (Süveyd)',
      nahw: 'Arapça Nahiv',
      fiqh: 'Mezhep Fıkhı',
      adhkar: 'Zikir & Tesbih',
      fasting: 'Oruç & Alışkanlık',
      finance: 'Zekat & Miras',
      knowledge: 'Hadis & İlim',
      mosques: 'En Yakın Cami',
      notes: 'Notlar',
      ai: 'Müslüman YZ',
      settings: 'Ayarlar',
    },
    dashboard: {
      badge: 'Akıllı İslami Yaşam Sistemi',
      welcome: 'MUSLIM OS’a Hoş Geldiniz',
      intro:
        'İbadetlerinizi düzenlemek, Kur’an hatminizi takip etmek, zekat ve miras hesaplamak için seçtiğiniz mezhebe göre uyarlanmış dijital yardımcınız.',
      prayerBtn: 'Namaz Vakitleri & Kıble',
      quranBtn: 'Hatim Takibi',
      mosquesBtn: 'En Yakın Camiyi Bul',
      nextPrayer: 'Sıradaki Namaz',
      viewAllPrayers: 'Tüm Vakitleri Gör',
      khatmaProgress: 'Hatim İlerlemesi',
      pagesOutOf: 'sayfa tamamlandı / 604',
      openQuran: 'Kur’an ve Hatmi Aç',
      quickTasbih: 'Hızlı Tesbih Sayacı',
      count: 'Say',
      upcomingOccasions: 'Yaklaşan Dini Günler',
    },
    prayer: {
      title: 'Gelişmiş Namaz Vakitleri',
      qiblaTitle: 'Kıble Bulucu',
    },
    quran: {
      title: 'Kur’an-ı Kerim ve Hatim Platformu',
      completedPages: 'Tamamlanan Sayfa',
      close: 'Kapat',
      markCompleted: 'Hatimde Tamamlandı Olarak İşaretle',
    },
    adhkar: {
      title: 'Gelişmiş Tesbih Sayacı',
      tapToCount: 'Saymak için dokunun',
      dailyAdhkar: 'Günlük Zikirler ve Vird',
    },
    fasting: {
      title: 'Nafile Oruç ve İslami Alışkanlıklar',
      recommendedTitle: 'Tavsiye Edilen Oruç Günleri',
      habitsTitle: 'Günlük İbadet Listesi',
    },
    finance: {
      zakatTitle: 'Zekat Hesaplayıcı',
      calculateZakat: 'Zekatı Hesapla',
      inheritanceTitle: 'İslami Miras Merkezi',
      calculateInheritance: 'Miras Paylarını Hesapla',
    },
    knowledge: {
      title: 'Sahih Hadis Kütüphanesi',
    },
    ai: {
      placeholder: 'Fıkıh, Kur’an veya günlük ibadet hakkında bir soru sorun...',
      send: 'Gönder',
      thinking: 'Müslüman YZ güvenilir kaynaklara başvuruyor...',
      apkNotice: 'Android uygulamasında Müslüman YZ kullanmak için Ayarlar’dan sunucu adresini girin.',
    },
    settings: {
      title: 'Sistem Ayarları ve Hakkında',
      aboutBody:
        'Bu uygulama (MUSLIM OS) Allah rızası için bir Sadaka-i Cariye’dir. %100 ücretsizdir ve tüm Müslümanların kullanımına açıktır.',
      fiqhDisclaimer:
        'Önemli Not: Bu uygulama yetkili âlimlerin fıkhî görüşlerinin veya fetvalarının yerini almaz; yalnızca yardımcı bir araçtır.',
      languageLabel: 'Uygulama Dili',
      autoDetectLangBtn: 'IP ile otomatik algıla',
      madhhabLabel: 'Seçili Mezhep',
      cityLabel: 'Konum / Şehir',
      apiUrlLabel: 'Müslüman YZ Sunucu URL (Android APK)',
      apiUrlHint: 'Web’de isteğe bağlıdır. Android APK’nın /api/muslim-ai ucuna bağlanması için kullanılır.',
      save: 'Kaydet',
      savedUrl: 'Sunucu URL kaydedildi.',
      clearedUrl: 'Özel URL temizlendi.',
      resetData: 'Yerel Verileri Sıfırla',
    },
    mosques: {
      title: 'En Yakın Cami Bulucu',
      subtitle: 'GPS konumunuzu veya seçtiğiniz şehri kullanarak Google Haritalar üzerinde yakındaki camileri bulun.',
      useMyLocation: 'Konumumu Kullan',
      useCityLocation: 'Seçili Şehri Kullan',
      locating: 'Konum alınıyor…',
      radiusLabel: 'Arama yarıçapı',
      refresh: 'Yenile',
      searching: 'Yakındaki camiler aranıyor…',
      usingGps: 'Mevcut GPS konumunuz kullanılıyor',
      usingCityPrefix: 'Merkez şehir:',
      gpsDenied: 'Konum izni reddedildi. Seçili şehrinizdeki camiler gösteriliyor.',
      gpsUnavailable: 'Bu cihazda GPS kullanılamıyor. Seçili şehrinizdeki camiler gösteriliyor.',
      resultsHeading: 'Yakındaki Camiler',
      noResults: 'Bu yarıçapta cami bulunamadı. Arama mesafesini artırmayı deneyin.',
      noApiKeyTitle: 'Google Haritalar anahtarı ayarlanmadı',
      noApiKeyBody: 'Aşağıdaki bağlantılarla yakındaki camileri Google Haritalar veya OpenStreetMap üzerinde açabilirsiniz.',
      errorLoading: 'Camiler şu anda yüklenemedi. Lütfen tekrar deneyin.',
      retry: 'Tekrar Dene',
      openInGoogleMaps: 'Google Haritalar’da Aç',
      openAreaInOsm: 'OpenStreetMap’te Ara',
      directions: 'Yol Tarifi',
      distanceUnitKm: 'km',
      distanceUnitM: 'm',
      ratingLabel: 'Puan',
      openNow: 'Açık',
      closedNow: 'Kapalı',
      yourLocation: 'Konumunuz',
      cityCenter: 'Seçili şehir',
      privacyNote: 'GPS koordinatlarınız yalnızca siz talep ettiğinizde kullanılır ve sunucularımızda saklanmaz. Google Maps Platform ile çalışır.',
      termsLinkLabel: 'Google Haritalar Şartları',
      privacyLinkLabel: 'Gizlilik Politikası',
    },
    notesUi: {
      title: 'Akıllı Notlar ve Hatırlatıcılar',
      subtitle:
        'Bir not veya ibadet niyeti yazın (örn. gelecek Perşembe oruç); ilgili bölüme otomatik olarak senkronize edilir.',
      enableAlerts: 'Bildirimleri Aç',
      totalNotes: 'Toplam Not',
      activeReminders: 'Aktif Hatırlatıcı',
      dueToday: 'Bugün',
      writeLabel: 'Yeni not yaz',
      placeholder: 'Örnek: Gelecek Perşembe oruç tutmak istiyorum...',
      saveButton: 'Kaydet ve Senkronize Et',
      allFilter: 'Tümü',
      remindersFilter: 'Hatırlatıcılar',
      completedFilter: 'Tamamlanan',
      emptyTitle: 'Bu görünümde henüz not yok.',
      allNotesLink: 'Tüm Notlar',
      addButton: 'Ekle',
    },
  },
  id: {
    appSubtitle: 'Sistem Operasi Kehidupan Islami Lengkap Anda',
    selectLanguage: 'Pilih Bahasa',
    selectMadhhab: 'Pilih Mazhab',
    selectCity: 'Pilih Kota',
    nav: {
      dashboard: 'Beranda',
      prayer: 'Salat & Kiblat',
      quran: 'Al-Qur’an & Khatam',
      tajweed: 'Tajwid (Suwaid)',
      nahw: 'Nahwu (Ajurumiyah)',
      fiqh: 'Fikih Mazhab',
      adhkar: 'Zikir & Tasbih',
      fasting: 'Puasa & Kebiasaan',
      finance: 'Zakat & Waris',
      knowledge: 'Hadis & Ilmu',
      mosques: 'Masjid Terdekat',
      notes: 'Catatan',
      ai: 'Muslim AI',
      settings: 'Pengaturan',
    },
    dashboard: {
      badge: 'Sistem Kehidupan Islami Cerdas',
      welcome: 'Selamat Datang di MUSLIM OS',
      intro:
        'Pendamping digital lengkap untuk mengatur ibadah, melacak khatam Al-Qur’an, serta menghitung zakat dan waris sesuai mazhab pilihan Anda.',
      prayerBtn: 'Jadwal Salat & Kiblat',
      quranBtn: 'Pelacak Khatam',
      mosquesBtn: 'Cari Masjid Terdekat',
      nextPrayer: 'Salat Berikutnya',
      viewAllPrayers: 'Lihat Semua Jadwal',
      khatmaProgress: 'Progres Khatam',
      pagesOutOf: 'halaman selesai dari 604',
      openQuran: 'Buka Al-Qur’an',
      quickTasbih: 'Penghitung Tasbih Cepat',
      count: 'Hitung',
      upcomingOccasions: 'Hari Besar Islam Mendatang',
    },
    prayer: {
      title: 'Sistem Jadwal Salat Lanjutan',
      qiblaTitle: 'Penunjuk Arah Kiblat',
    },
    quran: {
      title: 'Platform Al-Qur’an & Khatam',
      completedPages: 'Halaman Selesai',
      close: 'Tutup',
      markCompleted: 'Tandai Selesai di Khatam',
    },
    adhkar: {
      title: 'Penghitung Tasbih Lanjutan',
      tapToCount: 'Ketuk untuk Menghitung',
      dailyAdhkar: 'Zikir & Wirid Harian',
    },
    fasting: {
      title: 'Puasa Sunnah & Kebiasaan Islami',
      recommendedTitle: 'Waktu Puasa Sunnah',
      habitsTitle: 'Daftar Kebiasaan Harian',
    },
    finance: {
      zakatTitle: 'Kalkulator Zakat',
      calculateZakat: 'Hitung Zakat',
      inheritanceTitle: 'Pusat Waris Islam',
      calculateInheritance: 'Hitung Pembagian Waris',
    },
    knowledge: {
      title: 'Perpustakaan Hadis Shahih',
    },
    ai: {
      placeholder: 'Tanyakan Muslim AI tentang fiqih, ibadah, atau tafsir Al-Qur’an...',
      send: 'Kirim',
      thinking: 'Muslim AI sedang merujuk sumber terpercaya...',
      apkNotice: 'Atur URL server MUSLIM OS di Pengaturan untuk memakai Muslim AI pada aplikasi Android.',
    },
    settings: {
      title: 'Pengaturan Sistem & Tentang',
      aboutBody:
        'Aplikasi ini (MUSLIM OS) adalah Sedekah Jariyah karena Allah. 100% gratis dan terbuka untuk seluruh umat Islam.',
      fiqhDisclaimer:
        'Catatan Penting: Aplikasi ini tidak menggantikan pendapat fiqih yang sah atau fatwa dari para ulama yang kompeten; aplikasi ini hanya sebagai alat bantu.',
      languageLabel: 'Bahasa Aplikasi',
      autoDetectLangBtn: 'Deteksi otomatis via IP',
      madhhabLabel: 'Mazhab Pilihan',
      cityLabel: 'Lokasi / Kota',
      apiUrlLabel: 'URL Server Muslim AI (Android APK)',
      apiUrlHint: 'Opsional di web. Digunakan oleh APK Android untuk mengakses /api/muslim-ai.',
      save: 'Simpan',
      savedUrl: 'URL server disimpan.',
      clearedUrl: 'URL kustom dihapus.',
      resetData: 'Atur Ulang Data Lokal',
    },
    mosques: {
      title: 'Pencari Masjid Terdekat',
      subtitle: 'Temukan masjid terdekat di Google Maps menggunakan lokasi GPS Anda atau kota yang dipilih.',
      useMyLocation: 'Gunakan Lokasi Saya',
      useCityLocation: 'Gunakan Kota Terpilih',
      locating: 'Mencari lokasi…',
      radiusLabel: 'Radius pencarian',
      refresh: 'Muat ulang',
      searching: 'Mencari masjid terdekat…',
      usingGps: 'Menggunakan lokasi GPS Anda saat ini',
      usingCityPrefix: 'Berpusat di',
      gpsDenied: 'Izin lokasi ditolak. Menampilkan masjid di sekitar kota pilihan Anda.',
      gpsUnavailable: 'GPS tidak tersedia di perangkat ini. Menampilkan masjid di sekitar kota pilihan Anda.',
      resultsHeading: 'Masjid Terdekat',
      noResults: 'Tidak ada masjid dalam radius ini. Coba perluas radius pencarian.',
      noApiKeyTitle: 'Kunci Google Maps belum dikonfigurasi',
      noApiKeyBody: 'Anda tetap dapat membuka pencarian masjid terdekat langsung di Google Maps atau OpenStreetMap di bawah.',
      errorLoading: 'Tidak dapat memuat masjid terdekat saat ini. Silakan coba lagi.',
      retry: 'Coba Lagi',
      openInGoogleMaps: 'Buka di Google Maps',
      openAreaInOsm: 'Cari di OpenStreetMap',
      directions: 'Petunjuk Arah',
      distanceUnitKm: 'km',
      distanceUnitM: 'm',
      ratingLabel: 'Rating',
      openNow: 'Buka sekarang',
      closedNow: 'Tutup',
      yourLocation: 'Lokasi Anda',
      cityCenter: 'Kota terpilih',
      privacyNote: 'Koordinat GPS Anda hanya digunakan saat diminta dan tidak disimpan di server kami. Didukung oleh Google Maps Platform.',
      termsLinkLabel: 'Ketentuan Google Maps',
      privacyLinkLabel: 'Kebijakan Privasi',
    },
    notesUi: {
      title: 'Catatan & Pengingat Cerdas',
      subtitle:
        'Tulis catatan atau niat ibadah (mis. puasa Kamis depan) dan akan tersinkronisasi otomatis ke bagian terkait.',
      enableAlerts: 'Aktifkan Notifikasi',
      totalNotes: 'Total Catatan',
      activeReminders: 'Pengingat Aktif',
      dueToday: 'Hari Ini',
      writeLabel: 'Tulis catatan baru',
      placeholder: 'Contoh: Saya ingin puasa Kamis depan...',
      saveButton: 'Simpan & Sinkronkan',
      allFilter: 'Semua',
      remindersFilter: 'Pengingat',
      completedFilter: 'Selesai',
      emptyTitle: 'Belum ada catatan pada tampilan ini.',
      allNotesLink: 'Semua Catatan',
      addButton: 'Tambah',
    },
  },
  ur: {
    appSubtitle: 'آپ کا مکمل اسلامی طرزِ زندگی کا نظام',
    selectLanguage: 'زبان منتخب کریں',
    selectMadhhab: 'فقہی مسلک منتخب کریں',
    selectCity: 'شہر منتخب کریں',
    nav: {
      dashboard: 'ہوم',
      prayer: 'نماز اور قبلہ',
      quran: 'قرآن اور ختم',
      tajweed: 'تجوید (ایمن سوید)',
      nahw: 'نحو (الآجرومیہ)',
      fiqh: 'مذاہبِ فقہ',
      adhkar: 'اذکار اور تسبیح',
      fasting: 'روزہ اور عادات',
      finance: 'زکوٰۃ اور وراثت',
      knowledge: 'حدیث اور علم',
      mosques: 'قریبی مسجد',
      notes: 'نوٹس',
      ai: 'مسلم اے آئی',
      settings: 'ترتیبات',
    },
    dashboard: {
      badge: 'اسمارٹ اسلامی لائف آپریٹنگ سسٹم',
      welcome: 'MUSLIM OS میں خوش آمدید',
      intro:
        'اپنے منتخب فقہی مسلک کے مطابق عبادات، قرآن ختم، زکوٰۃ اور وراثت کا حساب منظم کرنے کے لیے آپ کا مکمل ڈیجیٹل ساتھی۔',
      prayerBtn: 'اوقاتِ نماز اور قبلہ',
      quranBtn: 'قرآن ختم ٹریکر',
      mosquesBtn: 'قریبی مسجد تلاش کریں',
      nextPrayer: 'اگلی نماز',
      viewAllPrayers: 'تمام اوقاتِ نماز دیکھیں',
      khatmaProgress: 'قرآن ختم کی پیشرفت',
      pagesOutOf: 'صفحات مکمل / 604',
      openQuran: 'قرآن اور ختم کھولیں',
      quickTasbih: 'فوری تسبیح کاؤنٹر',
      count: 'شمار',
      upcomingOccasions: 'آنے والے اسلامی مواقع',
    },
    prayer: {
      title: 'اوقاتِ نماز کا جدید نظام',
      qiblaTitle: 'قبلہ نما',
    },
    quran: {
      title: 'قرآن کریم اور ختم پلیٹ فارم',
      completedPages: 'مکمل صفحات',
      close: 'بند کریں',
      markCompleted: 'ختم میں مکمل قرار دیں',
    },
    adhkar: {
      title: 'جدید تسبیح کاؤنٹر',
      tapToCount: 'شمار کے لیے دبائیں',
      dailyAdhkar: 'روزانہ کے اذکار اور ورد',
    },
    fasting: {
      title: 'نفلی روزے اور اسلامی عادات',
      recommendedTitle: 'مسنون و مستحب روزے',
      habitsTitle: 'روزانہ کی عبادات کی فہرست',
    },
    finance: {
      zakatTitle: 'زکوٰۃ کیلکولیٹر',
      calculateZakat: 'زکوٰۃ کا حساب لگائیں',
      inheritanceTitle: 'اسلامی وراثت سینٹر',
      calculateInheritance: 'وراثت کے حصے معلوم کریں',
    },
    knowledge: {
      title: 'مستند احادیث کی لائبریری',
    },
    ai: {
      placeholder: 'فقہ، قرآن یا روزمرہ عبادات کے بارے میں سوال پوچھیں...',
      send: 'بھیجیں',
      thinking: 'مسلم اے آئی مستند ذرائع دیکھ رہا ہے...',
      apkNotice: 'اینڈرائیڈ ایپ میں مسلم اے آئی استعمال کرنے کے لیے ترتیبات میں سرور کا URL درج کریں۔',
    },
    settings: {
      title: 'سسٹم کی ترتیبات اور تعارف',
      aboutBody:
        'یہ ایپلیکیشن (MUSLIM OS) اللہ کی رضا کے لیے صدقہ جاریہ ہے۔ یہ مکمل طور پر مفت ہے اور تمام مسلمانوں کے استعمال کے لیے دستیاب ہے۔',
      fiqhDisclaimer:
        'اہم نوٹ: یہ ایپلیکیشن مستند فقہی آراء یا اہلِ علم کے فتووں کا متبادل نہیں ہے، بلکہ یہ محض ایک معاون ذریعہ ہے۔',
      languageLabel: 'ایپ کی زبان',
      autoDetectLangBtn: 'IP کے ذریعے خودکار انتخاب',
      madhhabLabel: 'منتخب فقہی مسلک',
      cityLabel: 'مقام / شہر',
      apiUrlLabel: 'مسلم اے آئی سرور URL (اینڈرائیڈ APK)',
      apiUrlHint: 'ویب پر اختیاری ہے۔ اینڈرائیڈ APK کے لیے /api/muslim-ai سے جڑنے میں استعمال ہوتا ہے۔',
      save: 'محفوظ کریں',
      savedUrl: 'سرور URL محفوظ ہوگیا۔',
      clearedUrl: 'حسبِ منشا URL صاف ہوگیا۔',
      resetData: 'مقامی ڈیٹا ری سیٹ کریں',
    },
    mosques: {
      title: 'قریبی مسجد تلاش کریں',
      subtitle: 'اپنے موجودہ GPS مقام یا منتخب شہر کے ذریعے گوگل میپس پر قریبی مساجد تلاش کریں۔',
      useMyLocation: 'میرا مقام استعمال کریں',
      useCityLocation: 'منتخب شہر استعمال کریں',
      locating: 'مقام معلوم ہو رہا ہے…',
      radiusLabel: 'تلاش کا دائرہ',
      refresh: 'تازہ کریں',
      searching: 'قریبی مساجد تلاش کی جا رہی ہیں…',
      usingGps: 'آپ کا موجودہ GPS مقام استعمال ہو رہا ہے',
      usingCityPrefix: 'مرکزی شہر:',
      gpsDenied: 'مقام کی اجازت نہیں ملی۔ منتخب شہر کے آس پاس کی مساجد دکھائی جا رہی ہیں۔',
      gpsUnavailable: 'اس ڈیوائس پر GPS دستیاب نہیں۔ منتخب شہر کی مساجد دکھائی جا رہی ہیں۔',
      resultsHeading: 'قریبی مساجد',
      noResults: 'اس دائرے میں کوئی مسجد نہیں ملی۔ دائرہ بڑھا کر کوشش کریں۔',
      noApiKeyTitle: 'گوگل میپس کی کلید سیٹ نہیں ہے',
      noApiKeyBody: 'آپ نیچے دیے گئے روابط سے گوگل میپس یا OpenStreetMap میں مساجد تلاش کر سکتے ہیں۔',
      errorLoading: 'اس وقت قریبی مساجد لوڈ نہیں ہو سکیں۔ دوبارہ کوشش کریں۔',
      retry: 'دوبارہ کوشش کریں',
      openInGoogleMaps: 'گوگل میپس میں کھولیں',
      openAreaInOsm: 'OpenStreetMap میں دیکھیں',
      directions: 'راستہ دیکھیں',
      distanceUnitKm: 'کلومیٹر',
      distanceUnitM: 'میٹر',
      ratingLabel: 'درجہ بندی',
      openNow: 'ابھی کھلی ہے',
      closedNow: 'بند ہے',
      yourLocation: 'آپ کا مقام',
      cityCenter: 'منتخب شہر',
      privacyNote: 'آپ کے GPS نقاط صرف آپ کی درخواست پر استعمال ہوتے ہیں اور ہمارے سرور پر محفوظ نہیں کیے جاتے۔ Google Maps Platform سے فراہم کردہ۔',
      termsLinkLabel: 'گوگل میپس شرائط',
      privacyLinkLabel: 'رازداری کی پالیسی',
    },
    notesUi: {
      title: 'اسمارٹ نوٹس اور یاد دہانیاں',
      subtitle:
        'کوئی بھی نوٹ یا نیت لکھیں (مثلاً آئندہ جمعرات کا روزہ) اور یہ خودکار طور پر متعلقہ حصے سے منسلک ہو جائے گا۔',
      enableAlerts: 'الرٹس فعال کریں',
      totalNotes: 'کل نوٹس',
      activeReminders: 'فعال یاد دہانیاں',
      dueToday: 'آج کے لیے',
      writeLabel: 'نیا نوٹ لکھیں',
      placeholder: 'مثال: میں آئندہ جمعرات روزہ رکھنا چاہتا ہوں...',
      saveButton: 'محفوظ اور ہم وقت ساز کریں',
      allFilter: 'سب',
      remindersFilter: 'یاد دہانیاں',
      completedFilter: 'مکمل',
      emptyTitle: 'اس حصے میں ابھی کوئی نوٹ نہیں ہے۔',
      allNotesLink: 'تمام نوٹس',
      addButton: 'شامل کریں',
    },
  },
  ru: {
    appSubtitle: 'Ваша полная операционная система исламской жизни',
    selectLanguage: 'Выберите язык',
    selectMadhhab: 'Выберите мазхаб',
    selectCity: 'Выберите город',
    nav: {
      dashboard: 'Главная',
      prayer: 'Намаз и Кибла',
      quran: 'Коран и Хатм',
      tajweed: 'Таджвид (Сувейд)',
      nahw: 'Араб. грамматика',
      fiqh: 'Фикх мазхабов',
      adhkar: 'Азкары и Тасбих',
      fasting: 'Пост и привычки',
      finance: 'Закят и наследство',
      knowledge: 'Хадисы и знания',
      mosques: 'Ближайшая мечеть',
      notes: 'Заметки',
      ai: 'Муслим ИИ',
      settings: 'Настройки',
    },
    dashboard: {
      badge: 'Умная система исламской жизни',
      welcome: 'Добро пожаловать в MUSLIM OS',
      intro:
        'Ваш цифровой помощник для организации поклонения, отслеживания Корана, расчёта закята и наследства с учётом выбранного мазхаба.',
      prayerBtn: 'Время намаза и Кибла',
      quranBtn: 'Трекер хатма Корана',
      mosquesBtn: 'Найти ближайшую мечеть',
      nextPrayer: 'Следующий намаз',
      viewAllPrayers: 'Показать всё расписание',
      khatmaProgress: 'Прогресс хатма',
      pagesOutOf: 'страниц из 604',
      openQuran: 'Открыть Коран',
      quickTasbih: 'Быстрый счётчик тасбиха',
      count: 'Счёт',
      upcomingOccasions: 'Ближайшие исламские даты',
    },
    prayer: {
      title: 'Система расписания намазов',
      qiblaTitle: 'Компас Киблы',
    },
    quran: {
      title: 'Платформа Корана и хатма',
      completedPages: 'Прочитано страниц',
      close: 'Закрыть',
      markCompleted: 'Отметить суру прочитанной',
    },
    adhkar: {
      title: 'Продвинутый счётчик тасбиха',
      tapToCount: 'Нажмите для счёта',
      dailyAdhkar: 'Ежедневные азкары',
    },
    fasting: {
      title: 'Добровольный пост и привычки',
      recommendedTitle: 'Рекомендуемые дни поста',
      habitsTitle: 'Ежедневный чек-лист',
    },
    finance: {
      zakatTitle: 'Калькулятор закята',
      calculateZakat: 'Рассчитать закят',
      inheritanceTitle: 'Центр исламского наследства',
      calculateInheritance: 'Рассчитать доли',
    },
    knowledge: {
      title: 'Библиотека достоверных хадисов',
    },
    ai: {
      placeholder: 'Задайте вопрос Муслим ИИ о фикхе или Коране...',
      send: 'Отправить',
      thinking: 'Муслим ИИ проверяет достоверные источники...',
      apkNotice: 'Укажите URL сервера в Настройках, чтобы использовать Муслим ИИ в приложении Android.',
    },
    settings: {
      title: 'Настройки и о приложении',
      aboutBody:
        'Это приложение (MUSLIM OS) создано как Садака Джария ради Аллаха. Оно полностью бесплатно и открыто для всех мусульман.',
      fiqhDisclaimer:
        'Важное примечание: это приложение не заменяет авторитетные мнения по фикху или фетвы квалифицированных учёных; оно является лишь вспомогательным инструментом.',
      languageLabel: 'Язык приложения',
      autoDetectLangBtn: 'Определить по IP',
      madhhabLabel: 'Выбранный мазхаб',
      cityLabel: 'Город / Местоположение',
      apiUrlLabel: 'URL сервера Муслим ИИ (Android APK)',
      apiUrlHint: 'Необязательно в вебе. Используется Android APK для подключения к /api/muslim-ai.',
      save: 'Сохранить',
      savedUrl: 'URL сервера сохранён.',
      clearedUrl: 'Пользовательский URL очищен.',
      resetData: 'Сбросить локальные данные',
    },
    mosques: {
      title: 'Поиск ближайшей мечети',
      subtitle: 'Найдите мечети рядом на Google Картах по GPS или выбранному городу.',
      useMyLocation: 'Моё местоположение',
      useCityLocation: 'Выбранный город',
      locating: 'Определение…',
      radiusLabel: 'Радиус поиска',
      refresh: 'Обновить',
      searching: 'Поиск ближайших мечетей…',
      usingGps: 'Используются ваши GPS-координаты',
      usingCityPrefix: 'Центр поиска:',
      gpsDenied: 'Доступ к геолокации отклонён. Показаны мечети рядом с выбранным городом.',
      gpsUnavailable: 'GPS недоступен. Показаны мечети рядом с выбранным городом.',
      resultsHeading: 'Ближайшие мечети',
      noResults: 'Мечети в этом радиусе не найдены. Попробуйте увеличить радиус.',
      noApiKeyTitle: 'Ключ Google Карт не настроен',
      noApiKeyBody: 'Вы можете открыть поиск мечетей напрямую в Google Картах или OpenStreetMap ниже.',
      errorLoading: 'Не удалось загрузить список мечетей. Попробуйте снова.',
      retry: 'Повторить',
      openInGoogleMaps: 'Открыть в Google Картах',
      openAreaInOsm: 'Открыть в OpenStreetMap',
      directions: 'Маршрут',
      distanceUnitKm: 'км',
      distanceUnitM: 'м',
      ratingLabel: 'Рейтинг',
      openNow: 'Открыто',
      closedNow: 'Закрыто',
      yourLocation: 'Ваша геопозиция',
      cityCenter: 'Выбранный город',
      privacyNote: 'GPS-координаты используются только по вашему запросу и не сохраняются на наших серверах. Работает на Google Maps Platform.',
      termsLinkLabel: 'Условия Google Карт',
      privacyLinkLabel: 'Политика конфиденциальности',
    },
    notesUi: {
      title: 'Умные заметки и напоминания',
      subtitle:
        'Запишите заметку или намерение (например, пост в следующий четверг), и она автоматически появится в нужном разделе.',
      enableAlerts: 'Включить уведомления',
      totalNotes: 'Всего заметок',
      activeReminders: 'Активные напоминания',
      dueToday: 'На сегодня',
      writeLabel: 'Новая заметка',
      placeholder: 'Например: хочу держать пост в следующий четверг...',
      saveButton: 'Сохранить и синхронизировать',
      allFilter: 'Все',
      remindersFilter: 'Напоминания',
      completedFilter: 'Выполненные',
      emptyTitle: 'В этом разделе пока нет заметок.',
      allNotesLink: 'Все заметки',
      addButton: 'Добавить',
    },
  },
  zh: {
    appSubtitle: '您的全方位伊斯兰生活操作系统',
    selectLanguage: '选择语言',
    selectMadhhab: '选择法学派',
    selectCity: '选择城市',
    nav: {
      dashboard: '首页',
      prayer: '礼拜与朝向',
      quran: '古兰经与诵读',
      tajweed: '泰吉威德诵读法',
      nahw: '阿拉伯语语法',
      fiqh: '教法学派比较',
      adhkar: '记念与念珠',
      fasting: '斋戒与习惯',
      finance: '天课与遗产',
      knowledge: '圣训与学习',
      mosques: '最近清真寺',
      notes: '笔记',
      ai: '穆斯林 AI',
      settings: '设置',
    },
    dashboard: {
      badge: '智能伊斯兰生活操作系统',
      welcome: '欢迎使用 MUSLIM OS',
      intro: '您的综合数字伴侣，用于安排礼拜、跟踪古兰经诵读，并根据您选择的法学派计算天课与遗产。',
      prayerBtn: '礼拜时间与朝向',
      quranBtn: '古兰经诵读进度',
      mosquesBtn: '查找最近清真寺',
      nextPrayer: '下次礼拜',
      viewAllPrayers: '查看全部时间',
      khatmaProgress: '古兰经通读进度',
      pagesOutOf: '页已完成 / 共 604 页',
      openQuran: '打开古兰经',
      quickTasbih: '快捷念珠计数',
      count: '计数',
      upcomingOccasions: '即将到来的伊斯兰节日',
    },
    prayer: {
      title: '高级礼拜时间系统',
      qiblaTitle: '朝向指南针',
    },
    quran: {
      title: '古兰经与通读平台',
      completedPages: '已完成页数',
      close: '关闭',
      markCompleted: '标记为已完成',
    },
    adhkar: {
      title: '高级念珠计数器',
      tapToCount: '点击计数',
      dailyAdhkar: '每日记念词',
    },
    fasting: {
      title: '副功斋戒与每日习惯',
      recommendedTitle: '推荐斋戒日',
      habitsTitle: '每日善行清单',
    },
    finance: {
      zakatTitle: '天课计算器',
      calculateZakat: '计算应付天课',
      inheritanceTitle: '伊斯兰遗产分配中心',
      calculateInheritance: '计算遗产份额',
    },
    knowledge: {
      title: '可靠圣训图书馆',
    },
    ai: {
      placeholder: '向穆斯林 AI 提问关于教法或古兰经的问题...',
      send: '发送',
      thinking: '穆斯林 AI 正在查阅可靠资料...',
      apkNotice: '请在设置中填写服务器地址，以便在 Android 应用中使用穆斯林 AI。',
    },
    settings: {
      title: '系统设置与关于',
      aboutBody: '本应用 (MUSLIM OS) 是为主道施舍的持续慈善 (Sadaqah Jariyah)，100% 免费供所有穆斯林自由使用和分享。',
      fiqhDisclaimer: '重要说明：本应用不能替代合格学者出具的正规教法意见或教法判例（Fatwa），仅作为辅助工具提供参考。',
      languageLabel: '应用语言',
      autoDetectLangBtn: '按 IP 自动检测',
      madhhabLabel: '所选法学派',
      cityLabel: '位置 / 城市',
      apiUrlLabel: '穆斯林 AI 服务器地址 (Android APK)',
      apiUrlHint: '网页版可选；Android APK 需要此地址连接 /api/muslim-ai。',
      save: '保存',
      savedUrl: '服务器地址已保存。',
      clearedUrl: '已清除自定义地址。',
      resetData: '重置本地数据',
    },
    mosques: {
      title: '查找最近清真寺',
      subtitle: '通过您的当前 GPS 位置或所选城市，在谷歌地图上查找附近的清真寺。',
      useMyLocation: '使用我的位置',
      useCityLocation: '使用所选城市',
      locating: '正在定位…',
      radiusLabel: '搜索半径',
      refresh: '刷新',
      searching: '正在搜索附近清真寺…',
      usingGps: '当前使用您的 GPS 位置',
      usingCityPrefix: '中心城市：',
      gpsDenied: '位置权限被拒绝，已显示所选城市附近的清真寺。',
      gpsUnavailable: '此设备无法获取 GPS，已显示所选城市附近的清真寺。',
      resultsHeading: '附近清真寺',
      noResults: '此范围内未找到清真寺，请尝试扩大搜索半径。',
      noApiKeyTitle: '未配置谷歌地图密钥',
      noApiKeyBody: '您仍可通过下方链接在谷歌地图或 OpenStreetMap 中直接搜索。',
      errorLoading: '暂时无法加载附近清真寺，请重试。',
      retry: '重试',
      openInGoogleMaps: '在谷歌地图中打开',
      openAreaInOsm: '在 OpenStreetMap 中搜索',
      directions: '导航',
      distanceUnitKm: '公里',
      distanceUnitM: '米',
      ratingLabel: '评分',
      openNow: '营业中',
      closedNow: '已关闭',
      yourLocation: '您的位置',
      cityCenter: '所选城市',
      privacyNote: '您的 GPS 坐标仅在您主动请求时使用，不会存储在我们的服务器上。由 Google Maps Platform 提供支持。',
      termsLinkLabel: '谷歌地图条款',
      privacyLinkLabel: '隐私政策',
    },
    notesUi: {
      title: '智能笔记与提醒',
      subtitle: '写下任何笔记或功修举意（例如：下周四封斋），它将自动同步到对应栏目并提醒您。',
      enableAlerts: '开启提醒',
      totalNotes: '笔记总数',
      activeReminders: '进行中提醒',
      dueToday: '今日到期',
      writeLabel: '写一条新笔记',
      placeholder: '例如：我想在下周四封斋...',
      saveButton: '保存并同步',
      allFilter: '全部',
      remindersFilter: '提醒',
      completedFilter: '已完成',
      emptyTitle: '此分类下暂无笔记。',
      allNotesLink: '全部笔记',
      addButton: '添加',
    },
  },
  es: {
    appSubtitle: 'Tu sistema operativo completo de vida islámica',
    selectLanguage: 'Seleccionar idioma',
    selectMadhhab: 'Seleccionar Madhhab',
    selectCity: 'Seleccionar ciudad',
    nav: {
      dashboard: 'Inicio',
      prayer: 'Oración y Qibla',
      quran: 'Corán y Khatma',
      tajweed: 'Taywid (Suwayd)',
      nahw: 'Gramática árabe',
      fiqh: 'Fiqh por escuelas',
      adhkar: 'Adhkar y Tasbih',
      fasting: 'Ayuno y hábitos',
      finance: 'Zakat y herencia',
      knowledge: 'Hadiz y saber',
      mosques: 'Mezquita cercana',
      notes: 'Notas',
      ai: 'Muslim IA',
      settings: 'Ajustes',
    },
    dashboard: {
      badge: 'Sistema inteligente de vida islámica',
      welcome: 'Bienvenido a MUSLIM OS',
      intro:
        'Tu compañero digital para organizar la adoración, seguir el Corán y calcular el Zakat y la herencia según tu escuela jurídica.',
      prayerBtn: 'Horarios y Qibla',
      quranBtn: 'Seguimiento Khatma',
      mosquesBtn: 'Buscar mezquita cercana',
      nextPrayer: 'Próxima oración',
      viewAllPrayers: 'Ver todos los horarios',
      khatmaProgress: 'Progreso de Khatma',
      pagesOutOf: 'páginas completadas de 604',
      openQuran: 'Abrir Corán',
      quickTasbih: 'Contador Tasbih rápido',
      count: 'Contar',
      upcomingOccasions: 'Próximas fechas islámicas',
    },
    prayer: {
      title: 'Sistema avanzado de horarios de oración',
      qiblaTitle: 'Buscador de Qibla',
    },
    quran: {
      title: 'Plataforma de Corán y Khatma',
      completedPages: 'Páginas completadas',
      close: 'Cerrar',
      markCompleted: 'Marcar como completada',
    },
    adhkar: {
      title: 'Contador Tasbih avanzado',
      tapToCount: 'Toca para contar',
      dailyAdhkar: 'Adhkar diarios',
    },
    fasting: {
      title: 'Ayuno voluntario y hábitos islámicos',
      recommendedTitle: 'Días recomendados de ayuno',
      habitsTitle: 'Lista de hábitos diarios',
    },
    finance: {
      zakatTitle: 'Calculadora de Zakat',
      calculateZakat: 'Calcular Zakat',
      inheritanceTitle: 'Centro de herencia islámica',
      calculateInheritance: 'Calcular partes',
    },
    knowledge: {
      title: 'Biblioteca de Hadices auténticos',
    },
    ai: {
      placeholder: 'Pregunta a Muslim IA sobre fiqh, adoración o el Corán...',
      send: 'Enviar',
      thinking: 'Muslim IA está consultando fuentes auténticas...',
      apkNotice: 'Configura la URL del servidor en Ajustes para usar Muslim IA en Android.',
    },
    settings: {
      title: 'Ajustes del sistema y acerca de',
      aboutBody:
        'Esta aplicación (MUSLIM OS) es una Sadaqah Jariyah por la causa de Allah. Es 100% gratuita y abierta para todos los musulmanes.',
      fiqhDisclaimer:
        'Nota importante: esta aplicación no sustituye las opiniones jurídicas (fiqh) ni las fatwas emitidas por eruditos cualificados; es únicamente una herramienta de ayuda.',
      languageLabel: 'Idioma de la aplicación',
      autoDetectLangBtn: 'Detectar por IP',
      madhhabLabel: 'Escuela jurídica (Madhhab)',
      cityLabel: 'Ubicación / Ciudad',
      apiUrlLabel: 'URL del servidor Muslim IA (Android APK)',
      apiUrlHint: 'Opcional en web. Necesario en Android APK para acceder a /api/muslim-ai.',
      save: 'Guardar',
      savedUrl: 'URL del servidor guardada.',
      clearedUrl: 'URL personalizada borrada.',
      resetData: 'Restablecer datos locales',
    },
    mosques: {
      title: 'Mezquita más cercana',
      subtitle: 'Encuentra mezquitas cercanas en Google Maps usando tu GPS o la ciudad seleccionada.',
      useMyLocation: 'Usar mi ubicación',
      useCityLocation: 'Usar ciudad seleccionada',
      locating: 'Ubicando…',
      radiusLabel: 'Radio de búsqueda',
      refresh: 'Actualizar',
      searching: 'Buscando mezquitas cercanas…',
      usingGps: 'Usando tu ubicación GPS actual',
      usingCityPrefix: 'Centrado en',
      gpsDenied: 'Permiso de ubicación denegado. Mostrando mezquitas alrededor de la ciudad elegida.',
      gpsUnavailable: 'GPS no disponible. Mostrando mezquitas alrededor de la ciudad elegida.',
      resultsHeading: 'Mezquitas cercanas',
      noResults: 'No se encontraron mezquitas en este radio. Prueba ampliarlo.',
      noApiKeyTitle: 'Clave de Google Maps no configurada',
      noApiKeyBody: 'Puedes buscar mezquitas directamente en Google Maps u OpenStreetMap abajo.',
      errorLoading: 'No se pudieron cargar las mezquitas. Intenta de nuevo.',
      retry: 'Reintentar',
      openInGoogleMaps: 'Abrir en Google Maps',
      openAreaInOsm: 'Buscar en OpenStreetMap',
      directions: 'Cómo llegar',
      distanceUnitKm: 'km',
      distanceUnitM: 'm',
      ratingLabel: 'Valoración',
      openNow: 'Abierto',
      closedNow: 'Cerrado',
      yourLocation: 'Tu ubicación',
      cityCenter: 'Ciudad elegida',
      privacyNote: 'Tus coordenadas GPS solo se usan cuando lo solicitas y no se almacenan en nuestros servidores. Impulsado por Google Maps Platform.',
      termsLinkLabel: 'Términos de Google Maps',
      privacyLinkLabel: 'Privacidad',
    },
    notesUi: {
      title: 'Notas y recordatorios inteligentes',
      subtitle: 'Escribe una nota o intención (ej. ayunar el próximo jueves) y se sincroniza automáticamente con la sección correspondiente.',
      enableAlerts: 'Activar alertas',
      totalNotes: 'Notas totales',
      activeReminders: 'Recordatorios activos',
      dueToday: 'Hoy',
      writeLabel: 'Nueva nota',
      placeholder: 'Ejemplo: quiero ayunar el próximo jueves...',
      saveButton: 'Guardar y sincronizar',
      allFilter: 'Todas',
      remindersFilter: 'Recordatorios',
      completedFilter: 'Completadas',
      emptyTitle: 'Aún no hay notas en esta vista.',
      allNotesLink: 'Todas las notas',
      addButton: 'Añadir',
    },
  },
  pt: {
    appSubtitle: 'Seu sistema operacional completo de vida islâmica',
    selectLanguage: 'Selecionar idioma',
    selectMadhhab: 'Selecionar Madhhab',
    selectCity: 'Selecionar cidade',
    nav: {
      dashboard: 'Início',
      prayer: 'Oração e Qibla',
      quran: 'Alcorão e Khatma',
      tajweed: 'Tajwid (Suwayd)',
      nahw: 'Gramática Árabe',
      fiqh: 'Fiqh Comparado',
      adhkar: 'Adhkar e Tasbih',
      fasting: 'Jejum e hábitos',
      finance: 'Zakat e herança',
      knowledge: 'Hadith e saber',
      mosques: 'Mesquita próxima',
      notes: 'Notas',
      ai: 'Muslim IA',
      settings: 'Ajustes',
    },
    dashboard: {
      badge: 'Sistema inteligente de vida islâmica',
      welcome: 'Bem-vindo ao MUSLIM OS',
      intro:
        'Seu companheiro digital para organizar a adoração, acompanhar o Alcorão e calcular Zakat e herança de acordo com sua escola jurídica.',
      prayerBtn: 'Horários e Qibla',
      quranBtn: 'Progresso da Khatma',
      mosquesBtn: 'Encontrar mesquita',
      nextPrayer: 'Próxima oração',
      viewAllPrayers: 'Ver todos os horários',
      khatmaProgress: 'Progresso Khatma',
      pagesOutOf: 'páginas concluídas de 604',
      openQuran: 'Abrir Alcorão',
      quickTasbih: 'Contador Tasbih rápido',
      count: 'Contar',
      upcomingOccasions: 'Próximas datas islâmicas',
    },
    prayer: {
      title: 'Sistema avançado de orações',
      qiblaTitle: 'Bússola da Qibla',
    },
    quran: {
      title: 'Plataforma Alcorão e Khatma',
      completedPages: 'Páginas concluídas',
      close: 'Fechar',
      markCompleted: 'Marcar como concluída',
    },
    adhkar: {
      title: 'Contador Tasbih avançado',
      tapToCount: 'Toque para contar',
      dailyAdhkar: 'Adhkar diários',
    },
    fasting: {
      title: 'Jejum voluntário e hábitos',
      recommendedTitle: 'Dias recomendados de jejum',
      habitsTitle: 'Lista de hábitos diários',
    },
    finance: {
      zakatTitle: 'Calculadora de Zakat',
      calculateZakat: 'Calcular Zakat',
      inheritanceTitle: 'Centro de herança islâmica',
      calculateInheritance: 'Calcular cotas',
    },
    knowledge: {
      title: 'Biblioteca de Hadiths autênticos',
    },
    ai: {
      placeholder: 'Pergunte ao Muslim IA sobre fiqh ou Alcorão...',
      send: 'Enviar',
      thinking: 'Muslim IA consultando fontes autênticas...',
      apkNotice: 'Configure a URL do servidor nos Ajustes para usar o Muslim IA no Android.',
    },
    settings: {
      title: 'Configurações e sobre',
      aboutBody:
        'Este aplicativo (MUSLIM OS) é uma Sadaqah Jariyah pela causa de Allah. É 100% gratuito e aberto a todos os muçulmanos.',
      fiqhDisclaimer:
        'Nota importante: este aplicativo não substitui opiniões jurisprudenciais (fiqh) nem fatwas emitidas por estudiosos qualificados; trata-se apenas de uma ferramenta auxiliar.',
      languageLabel: 'Idioma do aplicativo',
      autoDetectLangBtn: 'Detectar por IP',
      madhhabLabel: 'Escola jurídica (Madhhab)',
      cityLabel: 'Localização / Cidade',
      apiUrlLabel: 'URL do servidor Muslim IA (Android APK)',
      apiUrlHint: 'Opcional na web. Usado pelo APK Android para acessar /api/muslim-ai.',
      save: 'Salvar',
      savedUrl: 'URL do servidor salva.',
      clearedUrl: 'URL personalizada removida.',
      resetData: 'Redefinir dados locais',
    },
    mosques: {
      title: 'Mesquita mais próxima',
      subtitle: 'Encontre mesquitas próximas no Google Maps usando seu GPS ou a cidade escolhida.',
      useMyLocation: 'Usar minha localização',
      useCityLocation: 'Usar cidade escolhida',
      locating: 'Localizando…',
      radiusLabel: 'Raio de busca',
      refresh: 'Atualizar',
      searching: 'Buscando mesquitas próximas…',
      usingGps: 'Usando sua localização GPS atual',
      usingCityPrefix: 'Centrado em',
      gpsDenied: 'Permissão de localização negada. Mostrando mesquitas perto da cidade escolhida.',
      gpsUnavailable: 'GPS indisponível. Mostrando mesquitas perto da cidade escolhida.',
      resultsHeading: 'Mesquitas próximas',
      noResults: 'Nenhuma mesquita encontrada neste raio. Tente ampliar a busca.',
      noApiKeyTitle: 'Chave do Google Maps não configurada',
      noApiKeyBody: 'Você pode pesquisar mesquitas diretamente no Google Maps ou OpenStreetMap abaixo.',
      errorLoading: 'Não foi possível carregar as mesquitas. Tente novamente.',
      retry: 'Tentar novamente',
      openInGoogleMaps: 'Abrir no Google Maps',
      openAreaInOsm: 'Buscar no OpenStreetMap',
      directions: 'Rotas',
      distanceUnitKm: 'km',
      distanceUnitM: 'm',
      ratingLabel: 'Avaliação',
      openNow: 'Aberto',
      closedNow: 'Fechado',
      yourLocation: 'Sua localização',
      cityCenter: 'Cidade escolhida',
      privacyNote: 'Suas coordenadas GPS são usadas apenas quando solicitadas e não são armazenadas em nossos servidores. Desenvolvido com Google Maps Platform.',
      termsLinkLabel: 'Termos do Google Maps',
      privacyLinkLabel: 'Privacidade',
    },
    notesUi: {
      title: 'Notas e lembretes inteligentes',
      subtitle: 'Escreva uma nota ou intenção (ex. jejuar na próxima quinta) e ela será sincronizada automaticamente.',
      enableAlerts: 'Ativar alertas',
      totalNotes: 'Total de notas',
      activeReminders: 'Lembretes ativos',
      dueToday: 'Hoje',
      writeLabel: 'Nova nota',
      placeholder: 'Exemplo: quero jejuar na próxima quinta-feira...',
      saveButton: 'Salvar e sincronizar',
      allFilter: 'Todas',
      remindersFilter: 'Lembretes',
      completedFilter: 'Concluídas',
      emptyTitle: 'Nenhuma nota nesta visualização.',
      allNotesLink: 'Todas as notas',
      addButton: 'Adicionar',
    },
  },
  ja: {
    appSubtitle: '包括的なイスラム生活オペレーティングシステム',
    selectLanguage: '言語を選択',
    selectMadhhab: '学派を選択',
    selectCity: '都市を選択',
    nav: {
      dashboard: 'ホーム',
      prayer: '礼拝・キブラ',
      quran: 'クルアーン',
      tajweed: 'タジュウィード',
      nahw: 'アラビア語文法',
      fiqh: '法学派別フィクフ',
      adhkar: 'ズィクル・数珠',
      fasting: '断食・習慣',
      finance: 'ザカート・相続',
      knowledge: 'ハディース',
      mosques: '近くのモスク',
      notes: 'メモ',
      ai: 'ムスリム AI',
      settings: '設定',
    },
    dashboard: {
      badge: 'スマート・イスラム生活システム',
      welcome: 'MUSLIM OS へようこそ',
      intro: '選択した法学派に合わせて、礼拝、クルアーン読了、ザカートや相続計算を整理できる総合デジタルパートナーです。',
      prayerBtn: '礼拝時刻とキブラ',
      quranBtn: 'クルアーン読了管理',
      mosquesBtn: '近くのモスクを探す',
      nextPrayer: '次の礼拝',
      viewAllPrayers: 'すべての時刻を見る',
      khatmaProgress: '読了の進捗',
      pagesOutOf: 'ページ完了 / 604',
      openQuran: 'クルアーンを開く',
      quickTasbih: 'クイック数珠カウンター',
      count: 'カウント',
      upcomingOccasions: '今後のイスラム行事',
    },
    prayer: {
      title: '礼拝時刻システム',
      qiblaTitle: 'キブラ方位磁針',
    },
    quran: {
      title: 'クルアーン読了プラットフォーム',
      completedPages: '完了ページ',
      close: '閉じる',
      markCompleted: '完了としてマーク',
    },
    adhkar: {
      title: '数珠カウンター',
      tapToCount: 'タップして数える',
      dailyAdhkar: '毎日のズィクル',
    },
    fasting: {
      title: '任意の断食と習慣トラッカー',
      recommendedTitle: '推奨される断食日',
      habitsTitle: '毎日の習慣リスト',
    },
    finance: {
      zakatTitle: 'ザカート計算機',
      calculateZakat: 'ザカートを計算',
      inheritanceTitle: 'イスラム相続計算',
      calculateInheritance: '相続配分を計算',
    },
    knowledge: {
      title: 'ハディースライブラリ',
    },
    ai: {
      placeholder: 'フィクフやクルアーンについて質問する...',
      send: '送信',
      thinking: '信頼できる情報源を参照しています...',
      apkNotice: 'Android アプリでムスリム AI を利用するには設定でサーバー URL を入力してください。',
    },
    settings: {
      title: 'システム設定とアプリ情報',
      aboutBody: 'このアプリ (MUSLIM OS) はアッラーのための継続的喜捨（サダカ・ジャーリヤ）として完全に無料で提供されています。',
      fiqhDisclaimer: '重要な注意：本アプリは、資格ある学者による法学意見（フィクフ）やファトワーに代わるものではなく、あくまで補助的なツールです。',
      languageLabel: 'アプリ言語',
      autoDetectLangBtn: 'IPで自動検出',
      madhhabLabel: '選択した法学派',
      cityLabel: '地域 / 都市',
      apiUrlLabel: 'ムスリム AI サーバー URL (Android APK)',
      apiUrlHint: 'Web版では不要です。Android APK から /api/muslim-ai に接続する際に使用します。',
      save: '保存',
      savedUrl: 'サーバー URL を保存しました。',
      clearedUrl: 'カスタム URL を削除しました。',
      resetData: 'ローカルデータをリセット',
    },
    mosques: {
      title: '近くのモスクを探す',
      subtitle: '現在の GPS 位置または選択した都市を使って Google マップで近くのモスクを探せます。',
      useMyLocation: '現在地を使う',
      useCityLocation: '選択した都市を使う',
      locating: '位置を取得中…',
      radiusLabel: '検索範囲',
      refresh: '更新',
      searching: 'モスクを検索中…',
      usingGps: '現在の GPS 位置を使用中',
      usingCityPrefix: '基準都市:',
      gpsDenied: '位置情報の許可が拒否されました。選択した都市の周辺を表示します。',
      gpsUnavailable: 'GPS が利用できません。選択した都市の周辺を表示します。',
      resultsHeading: '近くのモスク',
      noResults: 'この範囲にモスクが見つかりませんでした。範囲を広げてお試しください。',
      noApiKeyTitle: 'Google マップキーが未設定です',
      noApiKeyBody: '下のリンクから Google マップまたは OpenStreetMap で直接検索できます。',
      errorLoading: 'モスクを読み込めませんでした。もう一度お試しください。',
      retry: '再試行',
      openInGoogleMaps: 'Google マップで開く',
      openAreaInOsm: 'OpenStreetMap で検索',
      directions: '経路',
      distanceUnitKm: 'km',
      distanceUnitM: 'm',
      ratingLabel: '評価',
      openNow: '営業中',
      closedNow: '閉店',
      yourLocation: '現在地',
      cityCenter: '選択した都市',
      privacyNote: 'GPS 座標はリクエスト時のみ使用され、サーバーには保存されません。Powered by Google Maps Platform.',
      termsLinkLabel: 'Google マップ利用規約',
      privacyLinkLabel: 'プライバシーポリシー',
    },
    notesUi: {
      title: 'スマートメモ・リマインダー',
      subtitle: 'メモや礼拝の予定（例：来週木曜日に断食）を書くと該当セクションへ自動同期されます。',
      enableAlerts: '通知を有効化',
      totalNotes: '合計メモ',
      activeReminders: '有効な通知',
      dueToday: '今日',
      writeLabel: '新しいメモ',
      placeholder: '例：来週木曜日に断食したい...',
      saveButton: '保存して同期',
      allFilter: 'すべて',
      remindersFilter: 'リマインダー',
      completedFilter: '完了',
      emptyTitle: 'まだメモがありません。',
      allNotesLink: 'すべてのメモ',
      addButton: '追加',
    },
  },
  ko: {
    appSubtitle: '통합 이슬람 생활 운영 체제',
    selectLanguage: '언어 선택',
    selectMadhhab: '학파 선택',
    selectCity: '도시 선택',
    nav: {
      dashboard: '홈',
      prayer: '예배·키블라',
      quran: '꾸란·완독',
      tajweed: '타즈위드(수웨이드)',
      nahw: '아랍어 문법',
      fiqh: '학파별 피크흐',
      adhkar: '디크르·묵주',
      fasting: '단식·습관',
      finance: '자카트·상속',
      knowledge: '하디스',
      mosques: '가까운 모스크',
      notes: '메모',
      ai: '무슬림 AI',
      settings: '설정',
    },
    dashboard: {
      badge: '스마트 이슬람 라이프 시스템',
      welcome: 'MUSLIM OS에 오신 것을 환영합니다',
      intro: '선택한 법학파에 맞춰 예배, 꾸란 완독, 자카트 및 상속 계산을 관리하는 종합 디지털 도우미입니다.',
      prayerBtn: '예배 시간 및 키블라',
      quranBtn: '꾸란 완독 추적',
      mosquesBtn: '가까운 모스크 찾기',
      nextPrayer: '다음 예배',
      viewAllPrayers: '전체 시간 보기',
      khatmaProgress: '꾸란 완독 진행률',
      pagesOutOf: '페이지 완료 / 604',
      openQuran: '꾸란 열기',
      quickTasbih: '빠른 묵주 카운터',
      count: '카운트',
      upcomingOccasions: '다가오는 이슬람 기념일',
    },
    prayer: {
      title: '예배 시간 시스템',
      qiblaTitle: '키블라 나침반',
    },
    quran: {
      title: '꾸란 완독 플랫폼',
      completedPages: '완료한 페이지',
      close: '닫기',
      markCompleted: '완료로 표시',
    },
    adhkar: {
      title: '묵주 카운터',
      tapToCount: '눌러서 세기',
      dailyAdhkar: '매일의 디크르',
    },
    fasting: {
      title: '자발적 단식 및 습관 추적',
      recommendedTitle: '권장 단식일',
      habitsTitle: '일일 습관 체크리스트',
    },
    finance: {
      zakatTitle: '자카트 계산기',
      calculateZakat: '자카트 계산',
      inheritanceTitle: '이슬람 상속 계산기',
      calculateInheritance: '상속 지분 계산',
    },
    knowledge: {
      title: '하디스 라이브러리',
    },
    ai: {
      placeholder: '피크흐나 꾸란에 대해 질문하세요...',
      send: '보내기',
      thinking: '신뢰할 수 있는 자료를 확인하고 있습니다...',
      apkNotice: 'Android 앱에서 무슬림 AI를 사용하려면 설정에서 서버 URL을 입력하세요.',
    },
    settings: {
      title: '시스템 설정 및 정보',
      aboutBody: '이 앱(MUSLIM OS)은 알라를 위한 지속적 자선(사다카 자리야)으로 모든 무슬림에게 100% 무료로 제공됩니다.',
      fiqhDisclaimer: '중요 안내: 이 앱은 자격 있는 학자의 법학 의견(피크흐)이나 파트와를 대체하지 않으며, 단지 보조 도구로만 제공됩니다.',
      languageLabel: '앱 언어',
      autoDetectLangBtn: 'IP로 자동 감지',
      madhhabLabel: '선택한 학파',
      cityLabel: '위치 / 도시',
      apiUrlLabel: '무슬림 AI 서버 URL (Android APK)',
      apiUrlHint: '웹에서는 선택 사항입니다. Android APK에서 /api/muslim-ai 연결 시 사용됩니다.',
      save: '저장',
      savedUrl: '서버 URL이 저장되었습니다.',
      clearedUrl: '사용자 지정 URL이 지워졌습니다.',
      resetData: '로컬 데이터 초기화',
    },
    mosques: {
      title: '가까운 모스크 찾기',
      subtitle: '현재 GPS 위치 또는 선택한 도시로 Google 지도에서 가까운 모스크를 찾습니다.',
      useMyLocation: '내 위치 사용',
      useCityLocation: '선택한 도시 사용',
      locating: '위치 확인 중…',
      radiusLabel: '검색 반경',
      refresh: '새로고침',
      searching: '가까운 모스크 검색 중…',
      usingGps: '현재 GPS 위치 사용 중',
      usingCityPrefix: '기준 도시:',
      gpsDenied: '위치 권한이 거부되었습니다. 선택한 도시 주변을 표시합니다.',
      gpsUnavailable: 'GPS를 사용할 수 없습니다. 선택한 도시 주변을 표시합니다.',
      resultsHeading: '가까운 모스크',
      noResults: '이 반경에서 모스크를 찾지 못했습니다. 반경을 넓혀보세요.',
      noApiKeyTitle: 'Google 지도 키가 설정되지 않았습니다',
      noApiKeyBody: '아래 링크에서 Google 지도 또는 OpenStreetMap으로 직접 검색할 수 있습니다.',
      errorLoading: '모스크 목록을 불러오지 못했습니다. 다시 시도해 주세요.',
      retry: '다시 시도',
      openInGoogleMaps: 'Google 지도에서 열기',
      openAreaInOsm: 'OpenStreetMap에서 검색',
      directions: '길찾기',
      distanceUnitKm: 'km',
      distanceUnitM: 'm',
      ratingLabel: '평점',
      openNow: '영업 중',
      closedNow: '종료',
      yourLocation: '내 위치',
      cityCenter: '선택한 도시',
      privacyNote: 'GPS 좌표는 요청 시에만 사용되며 서버에 저장되지 않습니다. Google Maps Platform 제공.',
      termsLinkLabel: 'Google 지도 약관',
      privacyLinkLabel: '개인정보처리방침',
    },
    notesUi: {
      title: '스마트 메모 및 알림',
      subtitle: '메모나 예배 의도(예: 다음 목요일 단식)를 작성하면 해당 섹션에 자동으로 동기화됩니다.',
      enableAlerts: '알림 켜기',
      totalNotes: '전체 메모',
      activeReminders: '활성 알림',
      dueToday: '오늘',
      writeLabel: '새 메모 작성',
      placeholder: '예: 다음 주 목요일에 단식하고 싶어요...',
      saveButton: '저장 및 동기화',
      allFilter: '전체',
      remindersFilter: '알림',
      completedFilter: '완료',
      emptyTitle: '이 보기에 아직 메모가 없습니다.',
      allNotesLink: '전체 메모',
      addButton: '추가',
    },
  },
};
