export const DEVELOPER_WHATSAPP_DISPLAY = '0021653991109';
export const DEVELOPER_WHATSAPP_INTL = '21653991109';
export const DEVELOPER_NAME = 'Elayba Nizar - Tunisia';

export type ContactCategoryId =
  | 'dashboard'
  | 'prayer'
  | 'quran'
  | 'tajweed'
  | 'mutun'
  | 'nahw'
  | 'fiqh'
  | 'aqidah'
  | 'balaghah'
  | 'arud'
  | 'study'
  | 'adhkar'
  | 'fasting'
  | 'finance'
  | 'knowledge'
  | 'mosques'
  | 'shrines'
  | 'notes'
  | 'settings'
  | 'general';

export type ContactMessageType = 'suggestion' | 'bug' | 'scholarly' | 'inquiry';

export interface ContactCategoryOption {
  id: ContactCategoryId;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
}

export interface ContactTypeOption {
  id: ContactMessageType;
  labelAr: string;
  labelEn: string;
}

export const CONTACT_CATEGORIES: ContactCategoryOption[] = [
  {
    id: 'quran',
    labelAr: 'القرآن الكريم والتفسير والصوتيات',
    labelEn: 'Quran, Tafsir & Audio',
    descAr: 'الآيات، الروايات، القراء، أو التفسير',
    descEn: 'Ayahs, narrations, reciters, or tafsir',
  },
  {
    id: 'tajweed',
    labelAr: 'التجويد المفصل',
    labelEn: 'Tajweed Rules',
    descAr: 'مخارج الحروف، الصفات، أو أحكام التجويد',
    descEn: 'Articulation points, attributes, or rules',
  },
  {
    id: 'mutun',
    labelAr: 'خزانة المتون العلمية',
    labelEn: 'Mutun Library',
    descAr: 'التحفة، الجزرية، الشاطبية، الدرة، طيبة النشر، وغيرها',
    descEn: 'Tuhfah, Jazariyyah, Shatibiyyah, Durrah, Tayyibah & more',
  },
  {
    id: 'nahw',
    labelAr: 'النحو العربي (الآجرومية)',
    labelEn: 'Arabic Grammar (Al-Ajurrumiyyah)',
    descAr: 'الأبواب النحوية، الأمثلة، أو الاختبارات',
    descEn: 'Grammar chapters, examples, or quizzes',
  },
  {
    id: 'fiqh',
    labelAr: 'الفقه المقارن',
    labelEn: 'Comparative Fiqh',
    descAr: 'المسائل الفقهية والمذاهب والأدلة',
    descEn: 'Jurisprudence rulings, schools, and proofs',
  },
  {
    id: 'aqidah',
    labelAr: 'علم العقيدة وأصول الإيمان',
    labelEn: 'Islamic Creed (Aqidah)',
    descAr: 'التوحيد، أركان الإيمان، التفاسير، أو المراجع',
    descEn: 'Tawheed, pillars of Iman, tafsirs, or references',
  },
  {
    id: 'balaghah',
    labelAr: 'علم البلاغة العربية',
    labelEn: 'Arabic Rhetoric (Balaghah)',
    descAr: 'المعاني، البيان، البديع، الشواهد القرآنية، أو الأحاديث',
    descEn: 'Ma’ani, Bayan, Badi’, Quranic verses, or Hadiths',
  },
  {
    id: 'arud',
    labelAr: 'علم العروض والقوافي',
    labelEn: 'Arabic Prosody (Al-Arud)',
    descAr: 'البحور الستة عشر، التفاعيل، الزحافات والعلل، أو القوافي',
    descEn: 'The 16 meters, tafilat, zihaf/illah, or rhyme science',
  },
  {
    id: 'study',
    labelAr: 'أدوات طالب العلم والمراجعة',
    labelEn: 'Student Toolkit & Review',
    descAr: 'متتبع الأوراد، البطاقات، دفتر الفوائد، مؤقت الجلسات، أو الاختبارات',
    descEn: 'Wird tracker, flashcards, Fawaid notebook, timer, or quizzes',
  },
  {
    id: 'prayer',
    labelAr: 'أوقات الصلاة والقبلة',
    labelEn: 'Prayer Times & Qibla',
    descAr: 'المواقيت، الأذان، المدن، أو بوصلة القبلة',
    descEn: 'Timings, adhan, cities, or Qibla compass',
  },
  {
    id: 'adhkar',
    labelAr: 'الأذكار والتسبيح',
    labelEn: 'Adhkar & Tasbeeh',
    descAr: 'أذكار الصباح والمساء أو المسبحة',
    descEn: 'Daily remembrances or Tasbeeh counter',
  },
  {
    id: 'fasting',
    labelAr: 'الصيام والتقويم الهجري',
    labelEn: 'Fasting & Hijri Calendar',
    descAr: 'تحويل التاريخ، المناسبات، أو صيام التطوع',
    descEn: 'Date conversion, occasions, or Sunnah fasting',
  },
  {
    id: 'finance',
    labelAr: 'الزكاة والمواريث والفرائض',
    labelEn: 'Zakat & Islamic Finance',
    descAr: 'أحكام النصاب والزكاة والمواريث',
    descEn: 'Nisab, Zakat, and inheritance rulings',
  },
  {
    id: 'knowledge',
    labelAr: 'الحديث والمكتبة الإسلامية',
    labelEn: 'Hadith & Library',
    descAr: 'الأحاديث النبوية أو الكتب والمراجع',
    descEn: 'Hadith collections or Islamic books',
  },
  {
    id: 'mosques',
    labelAr: 'أقرب مسجد',
    labelEn: 'Nearest Mosque',
    descAr: 'الخريطة وتحديد مواقع المساجد',
    descEn: 'Map view and mosque locator',
  },
  {
    id: 'shrines',
    labelAr: 'المعالم الدينية ومقامات تونس',
    labelEn: 'Tunisian Islamic Sites & Zawiyas',
    descAr: 'الجوامع التاريخية والرباطات والزوايا والمقامات التونسية',
    descEn: 'Historical mosques, ribats, zawiyas, and shrines in Tunisia',
  },
  {
    id: 'notes',
    labelAr: 'الملاحظات الذكية',
    labelEn: 'Smart Notes',
    descAr: 'التذكيرات والربط مع الأقسام',
    descEn: 'Reminders and cross-section syncing',
  },
  {
    id: 'dashboard',
    labelAr: 'لوحة اليوم والواجهة الرئيسية',
    labelEn: 'Daily Dashboard & UI',
    descAr: 'التصميم، الخطوط، أو عرض الصفحة الرئيسية',
    descEn: 'Layout, fonts, or home screen display',
  },
  {
    id: 'settings',
    labelAr: 'الإعدادات واللغة والموقع',
    labelEn: 'Settings, Language & Location',
    descAr: 'اللغات، المظهر الداكن، أو إعدادات التطبيق',
    descEn: 'Languages, dark mode, or app preferences',
  },
  {
    id: 'general',
    labelAr: 'اقتراح ميزة جديدة أو رسالة عامة',
    labelEn: 'New Feature or General Message',
    descAr: 'أفكار تطويرية، شكر، أو تواصل مباشر',
    descEn: 'Feature ideas, feedback, or general inquiry',
  },
];

export const CONTACT_MESSAGE_TYPES: ContactTypeOption[] = [
  { id: 'suggestion', labelAr: 'اقتراح تطوير', labelEn: 'Suggestion' },
  { id: 'bug', labelAr: 'إبلاغ عن خلل تقني', labelEn: 'Bug Report' },
  { id: 'scholarly', labelAr: 'تصحيح أو ملاحظة علمية', labelEn: 'Scholarly Correction' },
  { id: 'inquiry', labelAr: 'استفسار أو رسالة عامة', labelEn: 'General Inquiry' },
];

export interface FormattedDeveloperMessageInput {
  categoryId: ContactCategoryId;
  messageType: ContactMessageType;
  senderName?: string;
  body: string;
  appVersion?: string;
  isArabic?: boolean;
}

export function formatDeveloperWhatsAppMessage(input: FormattedDeveloperMessageInput): string {
  const category =
    CONTACT_CATEGORIES.find((c) => c.id === input.categoryId) ||
    CONTACT_CATEGORIES[CONTACT_CATEGORIES.length - 1];
  const msgType =
    CONTACT_MESSAGE_TYPES.find((t) => t.id === input.messageType) || CONTACT_MESSAGE_TYPES[0];
  const version = input.appVersion || 'v2.5.0 Pro';
  const cleanName = (input.senderName || '').trim();
  const cleanBody = input.body.trim();

  const lines = [
    `السلام عليكم ورحمة الله وبركاته`,
    `تطبيق نظام المسلم (${version})`,
    `━━━━━━━━━━━━━━`,
    `📂 باب الرسالة: ${category.labelAr}`,
    `🏷️ نوع الرسالة: ${msgType.labelAr}`,
    ...(cleanName ? [`👤 المرسل: ${cleanName}`] : []),
    `━━━━━━━━━━━━━━`,
    `📝 نص الرسالة:`,
    cleanBody,
  ];

  return lines.join('\n');
}

export function buildDeveloperWhatsAppUrl(formattedMessage: string): string {
  return `https://wa.me/${DEVELOPER_WHATSAPP_INTL}?text=${encodeURIComponent(formattedMessage)}`;
}
