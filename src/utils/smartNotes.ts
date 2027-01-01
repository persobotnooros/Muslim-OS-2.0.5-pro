export type AppSectionId =
  | 'dashboard'
  | 'prayer'
  | 'quran'
  | 'tajweed'
  | 'mutun'
  | 'nahw'
  | 'sarf'
  | 'fiqh'
  | 'aqidah'
  | 'sects'
  | 'balaghah'
  | 'arud'
  | 'adhkar'
  | 'fasting'
  | 'finance'
  | 'knowledge'
  | 'arbaeen'
  | 'seerah'
  | 'prophets'
  | 'shrines';

export type NoteCategory =
  | 'fasting'
  | 'quran'
  | 'tajweed'
  | 'mutun'
  | 'nahw'
  | 'sarf'
  | 'fiqh'
  | 'aqidah'
  | 'sects'
  | 'balaghah'
  | 'arud'
  | 'prayer'
  | 'adhkar'
  | 'finance'
  | 'knowledge'
  | 'arbaeen'
  | 'seerah'
  | 'prophets'
  | 'shrines'
  | 'general';

export interface NoteRecord {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  linkedSections: AppSectionId[];
  reminderDate?: string; // YYYY-MM-DD in local time
  reminderTime?: string; // HH:mm optional
  completed: boolean;
  category: NoteCategory;
}

export interface AnalyzedNote {
  linkedSections: AppSectionId[];
  category: NoteCategory;
  reminderDate?: string;
  reminderLabelEn?: string;
  reminderLabelAr?: string;
  matchedKeywords: string[];
}

export type ReminderStatus = 'overdue' | 'today' | 'tomorrow' | 'upcoming' | 'none';

export const NOTES_STORAGE_KEY = 'muslim_os_notes_v1';

export interface SectionMeta {
  id: AppSectionId;
  labelEn: string;
  labelAr: string;
  shortEn: string;
  shortAr: string;
  syncTitleEn: string;
  syncTitleAr: string;
}

export const SYNCABLE_SECTIONS: SectionMeta[] = [
  {
    id: 'fasting',
    labelEn: 'Voluntary Fasting & Habits',
    labelAr: 'صيام التطوع والعادات',
    shortEn: 'Fasting',
    shortAr: 'صيام التطوع',
    syncTitleEn: 'Synced Fasting Notes & Reminders',
    syncTitleAr: 'تذكيرات وملاحظات صيام التطوع',
  },
  {
    id: 'prayer',
    labelEn: 'Prayer & Qibla',
    labelAr: 'الصلاة والقبلة',
    shortEn: 'Prayer',
    shortAr: 'الصلاة',
    syncTitleEn: 'Synced Prayer Notes & Reminders',
    syncTitleAr: 'تذكيرات وملاحظات الصلاة',
  },
  {
    id: 'quran',
    labelEn: 'Quran & Khatma',
    labelAr: 'القرآن والختمة',
    shortEn: 'Quran',
    shortAr: 'القرآن',
    syncTitleEn: 'Synced Quran & Khatma Notes',
    syncTitleAr: 'تذكيرات وملاحظات القرآن والختمة',
  },
  {
    id: 'adhkar',
    labelEn: 'Adhkar & Tasbih',
    labelAr: 'الأذكار والسبحة',
    shortEn: 'Adhkar',
    shortAr: 'الأذكار',
    syncTitleEn: 'Synced Adhkar & Tasbih Notes',
    syncTitleAr: 'تذكيرات وملاحظات الأذكار',
  },
  {
    id: 'finance',
    labelEn: 'Zakat & Inheritance',
    labelAr: 'الزكاة والمواريث',
    shortEn: 'Zakat',
    shortAr: 'الزكاة والمواريث',
    syncTitleEn: 'Synced Zakat & Inheritance Notes',
    syncTitleAr: 'تذكيرات وملاحظات الزكاة والمواريث',
  },
  {
    id: 'knowledge',
    labelEn: 'Hadith Section',
    labelAr: 'قسم الأحاديث',
    shortEn: 'Hadith Section',
    shortAr: 'قسم الأحاديث',
    syncTitleEn: 'Synced Hadith Notes',
    syncTitleAr: 'ملاحظات وتذكيرات قسم الأحاديث',
  },
  {
    id: 'tajweed',
    labelEn: 'Tajweed (Ayman Suwayd)',
    labelAr: 'التجويد المفصل (أيمن سويد)',
    shortEn: 'Tajweed',
    shortAr: 'التجويد',
    syncTitleEn: 'Synced Tajweed Study Notes',
    syncTitleAr: 'ملاحظات وتذكيرات التجويد المفصل',
  },
  {
    id: 'mutun',
    labelEn: 'Mutun (Tuhfah & Jazariyyah)',
    labelAr: 'المتون (التحفة والجزرية)',
    shortEn: 'Mutun',
    shortAr: 'المتون',
    syncTitleEn: 'Synced Mutun Memorization Notes',
    syncTitleAr: 'ملاحظات وتذكيرات حفظ المتون',
  },
  {
    id: 'nahw',
    labelEn: 'Arabic Grammar (Al-Ajurrumiyyah)',
    labelAr: 'النحو العربي (الآجرومية)',
    shortEn: 'Grammar',
    shortAr: 'النحو',
    syncTitleEn: 'Synced Nahw & I’rab Notes',
    syncTitleAr: 'ملاحظات وتذكيرات النحو والإعراب',
  },
  {
    id: 'sarf',
    labelEn: 'Arabic Morphology (Ilm al-Sarf)',
    labelAr: 'علم الصرف والتصريف',
    shortEn: 'Sarf',
    shortAr: 'الصرف',
    syncTitleEn: 'Synced Sarf & Morphology Notes',
    syncTitleAr: 'ملاحظات وتذكيرات علم الصرف',
  },
  {
    id: 'fiqh',
    labelEn: 'Madhhab Fiqh',
    labelAr: 'الفقه المذهبي المقارن',
    shortEn: 'Fiqh',
    shortAr: 'الفقه',
    syncTitleEn: 'Synced Comparative Fiqh Notes',
    syncTitleAr: 'ملاحظات وتذكيرات الفقه المذهبي',
  },
  {
    id: 'aqidah',
    labelEn: 'Aqidah & Islamic Creed',
    labelAr: 'علم العقيدة وأصول الإيمان',
    shortEn: 'Aqidah',
    shortAr: 'العقيدة',
    syncTitleEn: 'Synced Aqidah & Creed Notes',
    syncTitleAr: 'ملاحظات وتذكيرات علم العقيدة',
  },
  {
    id: 'sects',
    labelEn: 'Islamic Sects, Schools & Sufism',
    labelAr: 'الفرق الإسلامية والمذاهب والتصوف',
    shortEn: 'Sects & Schools',
    shortAr: 'الفرق والمذاهب',
    syncTitleEn: 'Synced Islamic Sects & Schools Notes',
    syncTitleAr: 'ملاحظات وتذكيرات الفرق والمذاهب',
  },
  {
    id: 'balaghah',
    labelEn: 'Arabic Rhetoric (Balaghah)',
    labelAr: 'علم البلاغة العربية',
    shortEn: 'Balaghah',
    shortAr: 'البلاغة',
    syncTitleEn: 'Synced Balaghah Study Notes',
    syncTitleAr: 'ملاحظات وتذكيرات علم البلاغة',
  },
  {
    id: 'arud',
    labelEn: 'Arabic Prosody (Al-Arud)',
    labelAr: 'علم العروض والقوافي',
    shortEn: 'Arud',
    shortAr: 'العروض',
    syncTitleEn: 'Synced Arud & Metrics Notes',
    syncTitleAr: 'ملاحظات وتذكيرات علم العروض',
  },
  {
    id: 'arbaeen',
    labelEn: '40 Hadith Nawawi & Memorization',
    labelAr: 'الأربعين النووية وشروحها وحفظها',
    shortEn: '40 Nawawi',
    shortAr: 'الأربعين النووية',
    syncTitleEn: 'Synced 40 Nawawi Memorization Notes',
    syncTitleAr: 'ملاحظات وتذكيرات حفظ الأربعين النووية',
  },
  {
    id: 'seerah',
    labelEn: 'Prophetic Seerah',
    labelAr: 'السيرة النبوية الشريفة',
    shortEn: 'Seerah',
    shortAr: 'السيرة النبوية',
    syncTitleEn: 'Synced Prophetic Seerah Notes',
    syncTitleAr: 'ملاحظات وتذكيرات السيرة النبوية',
  },
  {
    id: 'prophets',
    labelEn: 'Stories of the Prophets',
    labelAr: 'قصص الأنبياء والعبر',
    shortEn: 'Prophets',
    shortAr: 'قصص الأنبياء',
    syncTitleEn: 'Synced Stories of the Prophets Notes',
    syncTitleAr: 'ملاحظات وتذكيرات قصص الأنبياء',
  },
  {
    id: 'shrines',
    labelEn: 'Tunisian Islamic Landmarks & Zawiyas',
    labelAr: 'معالم وتراث تونس الإسلامي',
    shortEn: 'Tunisia Sites',
    shortAr: 'تراث تونس',
    syncTitleEn: 'Synced Tunisian Heritage Notes',
    syncTitleAr: 'ملاحظات وتذكيرات المعالم التونسية',
  },
];

export const SECTION_META_MAP: Record<AppSectionId, SectionMeta> = SYNCABLE_SECTIONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {
    dashboard: {
      id: 'dashboard',
      labelEn: 'Dashboard',
      labelAr: 'الرئيسية',
      shortEn: 'Dashboard',
      shortAr: 'الرئيسية',
      syncTitleEn: 'Active Reminders from Notes',
      syncTitleAr: 'تذكيرات نشطة من الملاحظات',
    },
  } as Record<AppSectionId, SectionMeta>
);

const SECTION_KEYWORDS: Array<{ section: Exclude<AppSectionId, 'dashboard'>; keywords: string[] }> = [
  {
    section: 'fasting',
    keywords: [
      // Arabic (normalized without diacritics/hamza)
      'صيام',
      'صوم',
      'صيم',
      'اصوم',
      'نصوم',
      'يصوم',
      'تصوم',
      'تطوع',
      'سحور',
      'افطار',
      'فطور',
      'الايام البيض',
      'ايام بيض',
      'عاشوراء',
      'عرفه',
      'شوال',
      'رمضان',
      // English
      'fast',
      'fasting',
      'suhoor',
      'sahur',
      'iftar',
      'white days',
      'ashura',
      'arafah',
      'arafa',
      'shawwal',
      'ramadan',
    ],
  },
  {
    section: 'quran',
    keywords: [
      'قران',
      'سوره',
      'ايه',
      'ايات',
      'ختمه',
      'اختم',
      'حفظ',
      'احفظ',
      'مراجعه',
      'تلاوه',
      'اتلو',
      'مصحف',
      'جزء',
      'حزب',
      'صفحه',
      'صفحات',
      'الكهف',
      'البقره',
      'الملك',
      'الواقعه',
      'الرحمن',
      'الفاتحه',
      'يس',
      'quran',
      'koran',
      'surah',
      'sura',
      'ayah',
      'ayat',
      'khatma',
      'khatm',
      'memorize',
      'recite',
      'recitation',
      'mushaf',
      'juz',
      'kahf',
      'baqarah',
      'mulk',
      'waqiah',
      'rahman',
      'yasin',
    ],
  },
  {
    section: 'prayer',
    keywords: [
      'صلاه',
      'اصلي',
      'نصلي',
      'فجر',
      'ظهر',
      'عصر',
      'مغرب',
      'عشاء',
      'وتر',
      'قيام',
      'تهجد',
      'ضحي',
      'تراويح',
      'جمعه',
      'مسجد',
      'جامع',
      'قبله',
      'اذان',
      'ركعه',
      'ركعات',
      'سنه الظهر',
      'سنن رواتب',
      'prayer',
      'pray',
      'salah',
      'salat',
      'fajr',
      'dhuhr',
      'zuhr',
      'asr',
      'maghrib',
      'isha',
      'witr',
      'tahajjud',
      'qiyam',
      'duha',
      'taraweeh',
      'mosque',
      'masjid',
      'qibla',
      'adhan',
      'jummah',
      'jumuah',
    ],
  },
  {
    section: 'adhkar',
    keywords: [
      'ذكر',
      'اذكار',
      'تسبيح',
      'اسبح',
      'سبحه',
      'استغفار',
      'استغفر',
      'دعاء',
      'ادعيه',
      'ورد',
      'سبحان الله',
      'الحمد لله',
      'الله اكبر',
      'الصلاه علي النبي',
      'اذكار الصباح',
      'اذكار المساء',
      'dhikr',
      'dikr',
      'adhkar',
      'azkar',
      'tasbih',
      'tasbeeh',
      'istighfar',
      'dua',
      'remembrance',
      'subhanallah',
      'alhamdulillah',
      'allahu akbar',
      'wird',
    ],
  },
  {
    section: 'finance',
    keywords: [
      'زكاه',
      'ازكي',
      'صدقه',
      'اتصدق',
      'تبرع',
      'نصاب',
      'ميراث',
      'مواريث',
      'ورث',
      'تركه',
      'انفاق',
      'كفاله',
      'ذهب',
      'فضه',
      'zakat',
      'zakah',
      'charity',
      'sadaqah',
      'sadaqa',
      'nisab',
      'inheritance',
      'estate',
      'donate',
      'donation',
      'gold',
      'silver',
    ],
  },
  {
    section: 'tajweed',
    keywords: [
      'تجويد',
      'مخارج',
      'مخرج',
      'صفات الحروف',
      'غنه',
      'مدود',
      'قلقله',
      'ادغام',
      'اخفاء',
      'اظهار',
      'اقلاب',
      'ايمن سويد',
      'tajweed',
      'tajwid',
      'makharij',
      'ghunnah',
      'qalqalah',
      'idgham',
      'suwayd',
    ],
  },
  {
    section: 'mutun',
    keywords: [
      'متون',
      'متن',
      'الجزرية',
      'جزرية',
      'تحفة الأطفال',
      'تحفة',
      'الشاطبية',
      'شاطبية',
      'الدرة',
      'طيبة النشر',
      'منظومة',
      'mutun',
      'matn',
      'jazariyyah',
      'tuhfah',
      'shatibiyyah',
      'durrah',
    ],
  },
  {
    section: 'nahw',
    keywords: [
      'نحو',
      'اعراب',
      'اجروميه',
      'مرفوع',
      'منصوب',
      'مجرور',
      'مجزوم',
      'مبتدا',
      'خبر',
      'فاعل',
      'nahw',
      'grammar',
      'ajurrumiyyah',
      'irab',
    ],
  },
  {
    section: 'sarf',
    keywords: [
      'صرف',
      'تصريف',
      'ميزان صرفي',
      'مجرد',
      'مزيد',
      'معتل',
      'اجوف',
      'ناقص',
      'لفيف',
      'اعلال',
      'ابدال',
      'ادغام صرفي',
      'مصدر',
      'مشتق',
      'اسم فاعل',
      'اسم مفعول',
      'تصغير',
      'نسب',
      'شافية',
      'لامية الافعال',
      'sarf',
      'morphology',
      'tasrif',
    ],
  },
  {
    section: 'fiqh',
    keywords: [
      'فقه',
      'مذهب',
      'حنفي',
      'مالكي',
      'شافعي',
      'حنبلي',
      'وضوء',
      'طهاره',
      'قنوت',
      'fiqh',
      'madhhab',
      'hanafi',
      'maliki',
      'shafii',
      'hanbali',
    ],
  },
  {
    section: 'sects',
    keywords: [
      'فرق اسلاميه',
      'معتزله',
      'اشاعره',
      'ماتريديه',
      'خوارج',
      'اباضيه',
      'مرجئه',
      'جهميه',
      'قدريه',
      'صوفيه',
      'طرق صوفيه',
      'شاذليه',
      'قادريه',
      'نقشبنديه',
      'ظاهريه',
      'الملل والنحل',
      'sects',
      'mutazila',
      'khawarij',
      'ashari',
      'maturidi',
      'sufism',
    ],
  },
  {
    section: 'aqidah',
    keywords: [
      'عقيده',
      'توحيد',
      'شرك',
      'الوهيه',
      'ربوبيه',
      'اسماء وصفات',
      'قدر',
      'ملائكه',
      'aqidah',
      'aqeedah',
      'creed',
      'tawheed',
      'tawhid',
      'qadar',
    ],
  },
  {
    section: 'balaghah',
    keywords: [
      'بلاغه',
      'فصاحه',
      'معاني',
      'بيان',
      'بديع',
      'تشبيه',
      'استعاره',
      'كنايه',
      'مجاز',
      'طباق',
      'جناس',
      'قصر',
      'ايجاز',
      'اطناب',
      'balaghah',
      'rhetoric',
      'metaphor',
      'simile',
    ],
  },
  {
    section: 'arbaeen',
    keywords: [
      'اربعين',
      'الأربعين النووية',
      'النووية',
      'حفظ حديث',
      'جامع العلوم والحكم',
      'arbaeen',
      'nawawi',
      '40 hadith',
    ],
  },
  {
    section: 'seerah',
    keywords: [
      'سيره',
      'سيرة نبوية',
      'غزوة',
      'بدر',
      'احد',
      'الخندق',
      'الحديبية',
      'فتح مكة',
      'حجة الوداع',
      'الهجرة',
      'seerah',
      'sira',
      'biography',
    ],
  },
  {
    section: 'prophets',
    keywords: [
      'قصص الانبياء',
      'قصة نبي',
      'آدم',
      'نوح',
      'ابراهيم',
      'موسى',
      'عيسى',
      'يوسف',
      'سليمان',
      'داود',
      'يونس',
      'ايوب',
      'prophets',
      'stories of prophets',
    ],
  },
  {
    section: 'arud',
    keywords: [
      'عروض',
      'قافيه',
      'بحر',
      'بحور',
      'تفعيله',
      'تفاعيل',
      'زحاف',
      'علل',
      'عروضي',
      'arud',
      'prosody',
      'meter',
      'rhyme',
    ],
  },
  {
    section: 'knowledge',
    keywords: [
      'حديث',
      'احاديث',
      'درس',
      'دروس',
      'محاضره',
      'كتاب',
      'تفسير',
      'سيره',
      'عقيده',
      'علم شرعي',
      'طلب علم',
      'بحث',
      'مقال',
      'hadith',
      'lesson',
      'lecture',
      'book',
      'tafsir',
      'seerah',
      'sira',
      'study',
      'learn',
      'scholar',
      'bukhari',
      'muslim',
    ],
  },
  {
    section: 'shrines',
    keywords: [
      'القيروان',
      'قيروان',
      'الزيتونه',
      'زيتونه',
      'الشابه',
      'طبلبه',
      'زاويه',
      'زوايا',
      'مقام',
      'مقامات',
      'رباط',
      'المنستير',
      'عقبه بن نافع',
      'سيدي الصحبي',
      'زمعه البلوي',
      'تونس',
      'kairouan',
      'zaytuna',
      'zawiya',
      'shrine',
      'ribat',
      'chebba',
      'teboulba',
      'tunisia',
    ],
  },
];

const WEEKDAYS: Array<{
  day: number; // 0=Sun..6=Sat
  nameEn: string;
  nameAr: string;
  tokens: string[];
}> = [
  { day: 0, nameEn: 'Sunday', nameAr: 'الأحد', tokens: ['الاحد', 'احد', 'sunday', 'sun'] },
  { day: 1, nameEn: 'Monday', nameAr: 'الاثنين', tokens: ['الاثنين', 'اثنين', 'الاتنين', 'monday', 'mon'] },
  { day: 2, nameEn: 'Tuesday', nameAr: 'الثلاثاء', tokens: ['الثلاثاء', 'ثلاثاء', 'التلات', 'tuesday', 'tues', 'tue'] },
  { day: 3, nameEn: 'Wednesday', nameAr: 'الأربعاء', tokens: ['الاربعاء', 'اربعاء', 'الاربع', 'wednesday', 'wed'] },
  { day: 4, nameEn: 'Thursday', nameAr: 'الخميس', tokens: ['الخميس', 'خميس', 'thursday', 'thurs', 'thu'] },
  { day: 5, nameEn: 'Friday', nameAr: 'الجمعة', tokens: ['الجمعه', 'جمعه', 'friday', 'fri'] },
  { day: 6, nameEn: 'Saturday', nameAr: 'السبت', tokens: ['السبت', 'سبت', 'saturday', 'sat'] },
];

const NEXT_MODIFIERS = [
  'القادم',
  'القادمه',
  'الجاي',
  'الجايه',
  'المقبل',
  'المقبله',
  'next',
  'upcoming',
  'coming',
];

/**
 * Normalizes Arabic & English text for forgiving keyword matching:
 * strips Arabic diacritics (tashkeel), tatweel, normalizes alef/hamza, ya, and ta marbuta.
 */
export function normalizeNoteText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // Arabic diacritics & tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}\s\/\-:]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsToken(normalizedText: string, token: string): boolean {
  const normToken = normalizeNoteText(token);
  if (!normToken) return false;
  if (normToken.includes(' ')) {
    return normalizedText.includes(normToken);
  }
  // Arabic words often carry attached prefixes like "و" / "ب" / "ل" / "ف" / "ال"
  if (/[\u0600-\u06FF]/.test(normToken)) {
    const pattern = new RegExp(`(?:^|\\s)(?:و|ب|ل|ف)?(?:ال)?${escapeRegex(normToken)}(?:\\s|$)`);
    if (pattern.test(normalizedText)) return true;
    // Allow direct substring match for clear stems >= 4 chars (e.g. صيامهم, تذكير)
    if (normToken.length >= 4 && normalizedText.includes(normToken)) return true;
    return false;
  }
  const enPattern = new RegExp(`\\b${escapeRegex(normToken)}\\b`, 'i');
  return enPattern.test(normalizedText);
}

/**
 * Formats a Date into YYYY-MM-DD in local calendar time (no UTC shift bugs).
 */
export function formatLocalDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalDate(dateStr: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

export function addDays(base: Date, days: number): Date {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

function getNextWeekdayDate(base: Date, targetDay: number, forceNextIfToday: boolean): Date {
  const current = base.getDay();
  let diff = (targetDay - current + 7) % 7;
  if (diff === 0 && forceNextIfToday) {
    diff = 7;
  } else if (diff === 0) {
    // Still treat e.g. writing "Thursday" on Thursday as today unless "next" was specified
    diff = 0;
  }
  return addDays(base, diff);
}

/**
 * Extracts a reminder date from Arabic or English note text relative to `now`.
 */
export function extractReminderDate(
  rawText: string,
  now: Date = new Date()
): { date: string; labelEn: string; labelAr: string } | null {
  const normalized = normalizeNoteText(rawText);

  // 1. Explicit ISO date YYYY-MM-DD
  const isoMatch = /\b(\d{4})-(\d{1,2})-(\d{1,2})\b/.exec(rawText);
  if (isoMatch) {
    const y = Number(isoMatch[1]);
    const m = String(Number(isoMatch[2])).padStart(2, '0');
    const d = String(Number(isoMatch[3])).padStart(2, '0');
    const candidate = `${y}-${m}-${d}`;
    if (parseLocalDate(candidate)) {
      return { date: candidate, labelEn: candidate, labelAr: candidate };
    }
  }

  // 2. Explicit DD/MM/YYYY or DD/MM
  const slashMatch = /\b(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?\b/.exec(rawText);
  if (slashMatch) {
    const day = Number(slashMatch[1]);
    const month = Number(slashMatch[2]);
    let year = slashMatch[3] ? Number(slashMatch[3]) : now.getFullYear();
    let candidate = new Date(year, month - 1, day);
    if (!slashMatch[3] && candidate < addDays(now, 0)) {
      year += 1;
      candidate = new Date(year, month - 1, day);
    }
    if (candidate.getMonth() === month - 1 && candidate.getDate() === day) {
      const formatted = formatLocalDate(candidate);
      return { date: formatted, labelEn: formatted, labelAr: formatted };
    }
  }

  // 3. Relative "in N days" / "بعد N يوم/أيام"
  const enInDays = /\bin\s+(\d{1,3})\s+days?\b/i.exec(normalized);
  if (enInDays) {
    const count = Number(enInDays[1]);
    const target = addDays(now, count);
    return {
      date: formatLocalDate(target),
      labelEn: `In ${count} day${count === 1 ? '' : 's'}`,
      labelAr: `بعد ${count} يوم`,
    };
  }
  const arInDays = /بعد\s+(\d{1,3})\s+(?:يوم|ايام)/.exec(normalized);
  if (arInDays) {
    const count = Number(arInDays[1]);
    const target = addDays(now, count);
    return {
      date: formatLocalDate(target),
      labelEn: `In ${count} day${count === 1 ? '' : 's'}`,
      labelAr: `بعد ${count} يوم`,
    };
  }

  // 4. Day after tomorrow
  if (
    normalized.includes('بعد غد') ||
    normalized.includes('بعد بكره') ||
    normalized.includes('day after tomorrow')
  ) {
    const target = addDays(now, 2);
    return {
      date: formatLocalDate(target),
      labelEn: 'Day after tomorrow',
      labelAr: 'بعد غد',
    };
  }

  // 5. Tomorrow
  if (
    containsToken(normalized, 'غدا') ||
    containsToken(normalized, 'بكره') ||
    containsToken(normalized, 'tomorrow')
  ) {
    const target = addDays(now, 1);
    return {
      date: formatLocalDate(target),
      labelEn: 'Tomorrow',
      labelAr: 'غداً',
    };
  }

  // 6. Weekday match (with "next" / "القادم" / "الجاي" awareness)
  const hasNextModifier = NEXT_MODIFIERS.some((mod) => containsToken(normalized, mod));
  for (const wd of WEEKDAYS) {
    if (wd.tokens.some((tok) => containsToken(normalized, tok))) {
      const target = getNextWeekdayDate(now, wd.day, hasNextModifier);
      const isNext = hasNextModifier || target.getTime() !== addDays(now, 0).getTime();
      return {
        date: formatLocalDate(target),
        labelEn: isNext ? `Next ${wd.nameEn}` : `Today (${wd.nameEn})`,
        labelAr: isNext ? `${wd.nameAr} القادم` : `اليوم (${wd.nameAr})`,
      };
    }
  }

  // 7. Today
  if (containsToken(normalized, 'اليوم') || containsToken(normalized, 'today')) {
    return {
      date: formatLocalDate(now),
      labelEn: 'Today',
      labelAr: 'اليوم',
    };
  }

  return null;
}

/**
 * Analyzes note text to auto-detect linked app sections, primary category,
 * and any upcoming reminder date in Arabic or English.
 */
export function analyzeNoteText(
  rawText: string,
  now: Date = new Date(),
  contextSection?: Exclude<AppSectionId, 'dashboard'>
): AnalyzedNote {
  const normalized = normalizeNoteText(rawText);
  const linkedSections: AppSectionId[] = [];
  const matchedKeywords: string[] = [];

  for (const group of SECTION_KEYWORDS) {
    const hit = group.keywords.find((kw) => containsToken(normalized, kw));
    if (hit) {
      linkedSections.push(group.section);
      matchedKeywords.push(hit);
    }
  }

  if (contextSection && !linkedSections.includes(contextSection)) {
    linkedSections.unshift(contextSection);
  }

  const category: NoteCategory =
    linkedSections.length > 0 ? (linkedSections[0] as NoteCategory) : 'general';

  const dateInfo = extractReminderDate(rawText, now);

  return {
    linkedSections,
    category,
    reminderDate: dateInfo?.date,
    reminderLabelEn: dateInfo?.labelEn,
    reminderLabelAr: dateInfo?.labelAr,
    matchedKeywords,
  };
}

export function getDaysDifference(targetDateStr: string, todayStr: string): number | null {
  const target = parseLocalDate(targetDateStr);
  const today = parseLocalDate(todayStr);
  if (!target || !today) return null;
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((target.getTime() - today.getTime()) / msPerDay);
}

export function getReminderStatus(
  reminderDate: string | undefined,
  todayStr: string = formatLocalDate(new Date())
): ReminderStatus {
  if (!reminderDate) return 'none';
  const diff = getDaysDifference(reminderDate, todayStr);
  if (diff === null) return 'none';
  if (diff < 0) return 'overdue';
  if (diff === 0) return 'today';
  if (diff === 1) return 'tomorrow';
  return 'upcoming';
}

export function formatReminderDisplayDate(dateStr: string, isArabic: boolean): string {
  const dt = parseLocalDate(dateStr);
  if (!dt) return dateStr;
  try {
    return new Intl.DateTimeFormat(isArabic ? 'ar-TN' : 'en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    }).format(dt);
  } catch {
    return dateStr;
  }
}

export function getReminderBadgeLabel(
  reminderDate: string | undefined,
  isArabic: boolean,
  todayStr: string = formatLocalDate(new Date())
): string {
  if (!reminderDate) return '';
  const diff = getDaysDifference(reminderDate, todayStr);
  const pretty = formatReminderDisplayDate(reminderDate, isArabic);
  if (diff === null) return pretty;
  if (diff < 0) return isArabic ? `متأخر • ${pretty}` : `Overdue • ${pretty}`;
  if (diff === 0) return isArabic ? `اليوم • ${pretty}` : `Today • ${pretty}`;
  if (diff === 1) return isArabic ? `غداً • ${pretty}` : `Tomorrow • ${pretty}`;
  return isArabic ? `بعد ${diff} أيام • ${pretty}` : `In ${diff} days • ${pretty}`;
}

export function sortNotesForDisplay(notes: NoteRecord[]): NoteRecord[] {
  return [...notes].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    if (a.reminderDate && b.reminderDate) {
      const cmp = a.reminderDate.localeCompare(b.reminderDate);
      if (cmp !== 0) return cmp;
    } else if (a.reminderDate) {
      return -1;
    } else if (b.reminderDate) {
      return 1;
    }
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

export function getNotesForSection(notes: NoteRecord[], sectionId: AppSectionId): NoteRecord[] {
  if (sectionId === 'dashboard') {
    return sortNotesForDisplay(notes.filter((n) => !n.completed && Boolean(n.reminderDate)));
  }
  return sortNotesForDisplay(notes.filter((n) => n.linkedSections.includes(sectionId)));
}

export function getActiveReminderCount(notes: NoteRecord[]): number {
  return notes.filter((n) => !n.completed && Boolean(n.reminderDate)).length;
}

export function loadSavedNotes(): NoteRecord[] {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function createNoteRecord(
  content: string,
  options?: {
    linkedSections?: AppSectionId[];
    reminderDate?: string;
    contextSection?: Exclude<AppSectionId, 'dashboard'>;
    now?: Date;
  }
): NoteRecord {
  const now = options?.now ?? new Date();
  const analyzed = analyzeNoteText(content, now, options?.contextSection);
  const linkedSections =
    options?.linkedSections && options.linkedSections.length > 0
      ? options.linkedSections
      : analyzed.linkedSections;
  const reminderDate =
    options?.reminderDate !== undefined
      ? options.reminderDate || undefined
      : analyzed.reminderDate;
  const iso = now.toISOString();

  return {
    id: `note_${now.getTime()}_${Math.random().toString(36).slice(2, 8)}`,
    content: content.trim(),
    createdAt: iso,
    updatedAt: iso,
    linkedSections,
    reminderDate,
    completed: false,
    category: linkedSections.length > 0 ? (linkedSections[0] as NoteCategory) : 'general',
  };
}
