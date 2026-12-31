import type { NahwChapter, NahwGroupId, NahwGroupMeta, NahwQuizQuestion } from './nahwData';

export type NahwSourceId = 'ajurrumiyyah' | 'imriti' | 'alfiyyah';

export type AlfiyyahGroupId =
  | 'alf_intro'
  | 'alf_ibtidanawasikh'
  | 'alf_fael'
  | 'alf_mansubat'
  | 'alf_jar_mushtaqqat'
  | 'alf_tawabi'
  | 'alf_nida_asaliib'
  | 'alf_irab_afal'
  | 'alf_bina_asma'
  | 'alf_tasrif';

export interface AlfiyyahGroupMeta {
  id: AlfiyyahGroupId;
  titleAr: string;
  titleEn: string;
  rangeAr: string;
  rangeEn: string;
}

export interface NahwPoemVerse {
  number: number;
  sadrAr: string;
  ajuzAr: string;
  tafsirAr: string;
  tafsirEn: string;
}

export interface NahwPoemChapter {
  id: string;
  order: number;
  groupId: NahwGroupId | AlfiyyahGroupId;
  unifiedTopicId: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  sourceRefAr: string;
  verses: NahwPoemVerse[];
}

export interface NahwPoemWork {
  id: 'imriti' | 'alfiyyah';
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  meterAr: string;
  totalVerses: number;
  chapters: NahwPoemChapter[];
}

export interface NahwSourceMeta {
  id: NahwSourceId;
  shortAr: string;
  shortEn: string;
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  formAr: string;
  formEn: string;
  chapterCount: number;
  verseCount?: number;
}

export type UnifiedTopicGroupId =
  | 'foundations'
  | 'nawasikh_verbs'
  | 'marfuat'
  | 'mansubat_jar'
  | 'tawabi'
  | 'nida_sarf';

export interface UnifiedTopicGroupMeta {
  id: UnifiedTopicGroupId;
  titleAr: string;
  titleEn: string;
}

export interface UnifiedNahwTopic {
  id: string;
  order: number;
  groupId: UnifiedTopicGroupId;
  titleAr: string;
  titleEn: string;
  ajurrumiyyahIds: string[];
  imritiIds: string[];
  alfiyyahIds: string[];
}

export interface TaggedNahwQuizQuestion extends NahwQuizQuestion {
  source: NahwSourceId;
  sourceLabelAr: string;
  sourceLabelEn: string;
}

export const NAHW_SOURCES_META: NahwSourceMeta[] = [
  {
    id: 'ajurrumiyyah',
    shortAr: 'الآجرومية (نثر)',
    shortEn: 'Al-Ajurrumiyyah (Prose)',
    titleAr: 'المقدمة الآجرومية',
    titleEn: 'Matn Al-Ajurrumiyyah',
    authorAr: 'الإمام محمد بن داود الصنهاجي ابن آجروم (ت ٧٢٣ هـ)',
    authorEn: 'Imam Muhammad ibn Dawud al-Sanhaji (d. 723 AH)',
    formAr: '٢٦ باباً نثرياً',
    formEn: '26 Prose Chapters',
    chapterCount: 26,
  },
  {
    id: 'imriti',
    shortAr: 'نظم العمريطي',
    shortEn: "Al-'Imriti's Nazm",
    titleAr: 'الدرة البهية نظم الآجرومية',
    titleEn: "Al-Durrah al-Bahiyyah (Nazm al-Ajurrumiyyah)",
    authorAr: 'الإمام شرف الدين يحيى بن موسى العمريطي (ت ٩٨٩ هـ)',
    authorEn: "Imam Sharaf al-Din Yahya al-'Imriti (d. 989 AH)",
    formAr: '٣٤ باباً · ٢٥٤ بيتاً',
    formEn: '34 Ch. · 254 Verses',
    chapterCount: 34,
    verseCount: 254,
  },
  {
    id: 'alfiyyah',
    shortAr: 'ألفية ابن مالك',
    shortEn: 'Alfiyyat Ibn Malik',
    titleAr: 'الخلاصة في النحو (ألفية ابن مالك)',
    titleEn: 'Alfiyyat Ibn Malik (Al-Khulasah)',
    authorAr: 'الإمام جمال الدين محمد بن عبد الله بن مالك (ت ٦٧٢ هـ)',
    authorEn: 'Imam Jamal al-Din Muhammad ibn Malik (d. 672 AH)',
    formAr: '٨٢ باباً · ١٠٠٢ بيت',
    formEn: '82 Ch. · 1,002 Verses',
    chapterCount: 82,
    verseCount: 1002,
  },
];

export const IMRITI_GROUPS: NahwGroupMeta[] = [
  {
    id: 'intro_irab',
    titleAr: 'المقدمات وعلامات الإعراب والمعربات والمعرفة',
    titleEn: 'Foundations, Case Signs & Definites',
    rangeAr: '١–٩',
    rangeEn: 'Ch. 1–9',
  },
  {
    id: 'verbs',
    titleAr: 'الأفعال وإعرابها (النواصب والجوازم)',
    titleEn: 'Verbs & Moods',
    rangeAr: '١٠–١١',
    rangeEn: 'Ch. 10–11',
  },
  {
    id: 'marfuat',
    titleAr: 'المرفوعات والنواسخ (كان وإنّ وظنّ)',
    titleEn: 'Nominatives & Nawasikh',
    rangeAr: '١٢–١٧',
    rangeEn: 'Ch. 12–17',
  },
  {
    id: 'tawabi',
    titleAr: 'التوابع الأربعة (النعت والعطف والتوكيد والبدل)',
    titleEn: 'The Four Followers',
    rangeAr: '١٨–٢١',
    rangeEn: 'Ch. 18–21',
  },
  {
    id: 'mansubat',
    titleAr: 'المنصوبات والمفاعيل والنداء',
    titleEn: 'Accusatives & Vocative',
    rangeAr: '٢٢–٣١',
    rangeEn: 'Ch. 22–31',
  },
  {
    id: 'makhfudat',
    titleAr: 'المجرورات والإضافة والخاتمة',
    titleEn: 'Genitives, Idafah & Conclusion',
    rangeAr: '٣٢–٣٤',
    rangeEn: 'Ch. 32–34',
  },
];

export const ALFIYYAH_GROUPS: AlfiyyahGroupMeta[] = [
  {
    id: 'alf_intro',
    titleAr: 'المقدمات والمعرب والمبني والمعارف',
    titleEn: 'Foundations, Case & Definites',
    rangeAr: '١–٨',
    rangeEn: 'Ch. 1–8',
  },
  {
    id: 'alf_ibtidanawasikh',
    titleAr: 'الابتداء والنواسخ',
    titleEn: 'Nominal Clause & Nawasikh',
    rangeAr: '٩–١٦',
    rangeEn: 'Ch. 9–16',
  },
  {
    id: 'alf_fael',
    titleAr: 'الفاعل والنائب والاشتغال والتنازع',
    titleEn: 'Subjects, Passive & Transitivity',
    rangeAr: '١٧–٢١',
    rangeEn: 'Ch. 17–21',
  },
  {
    id: 'alf_mansubat',
    titleAr: 'المفاعيل والحال والتمييز والاستثناء',
    titleEn: 'Objects, Hal, Tamyiz & Exception',
    rangeAr: '٢٢–٢٨',
    rangeEn: 'Ch. 22–28',
  },
  {
    id: 'alf_jar_mushtaqqat',
    titleAr: 'الجر والإضافة والمشتقات والتعجب',
    titleEn: 'Jarr, Idafah, Participles & Praise',
    rangeAr: '٢٩–٣٩',
    rangeEn: 'Ch. 29–39',
  },
  {
    id: 'alf_tawabi',
    titleAr: 'التوابع الأربعة',
    titleEn: 'The Four Followers',
    rangeAr: '٤٠–٤٤',
    rangeEn: 'Ch. 40–44',
  },
  {
    id: 'alf_nida_asaliib',
    titleAr: 'النداء والأساليب والممنوع من الصرف',
    titleEn: 'Vocative, Styles & Diptotes',
    rangeAr: '٤٥–٥٦',
    rangeEn: 'Ch. 45–56',
  },
  {
    id: 'alf_irab_afal',
    titleAr: 'إعراب الفعل والجوازم والعدد',
    titleEn: 'Verbs, Conditionals & Numerals',
    rangeAr: '٥٧–٦٤',
    rangeEn: 'Ch. 57–64',
  },
  {
    id: 'alf_bina_asma',
    titleAr: 'التأنيث والجموع والنسب والوقف والإمالة',
    titleEn: 'Plurals, Diminutive, Nisbah & Waqf',
    rangeAr: '٦٥–٧٢',
    rangeEn: 'Ch. 65–72',
  },
  {
    id: 'alf_tasrif',
    titleAr: 'التصريف والإبدال والإعلال والإدغام',
    titleEn: 'Morphology, Ibdal, I’lal & Idgham',
    rangeAr: '٧٣–٨٢',
    rangeEn: 'Ch. 73–82',
  },
];

export const UNIFIED_TOPIC_GROUPS: UnifiedTopicGroupMeta[] = [
  { id: 'foundations', titleAr: 'المقدمات والإعراب والمعارف', titleEn: 'Foundations & Definites' },
  { id: 'nawasikh_verbs', titleAr: 'الأفعال والنواسخ', titleEn: 'Verbs & Nawasikh' },
  { id: 'marfuat', titleAr: 'المبتدأ والفاعل والمرفوعات', titleEn: 'Subjects & Nominatives' },
  { id: 'mansubat_jar', titleAr: 'المنصوبات والمجرورات والمشتقات', titleEn: 'Objects, Jarr & Derivatives' },
  { id: 'tawabi', titleAr: 'التوابع الأربعة', titleEn: 'Followers (Tawabi’)' },
  { id: 'nida_sarf', titleAr: 'النداء والعدد والتصريف', titleEn: 'Vocative, Numerals & Morphology' },
];

export const AJURRUMIYYAH_UNIFIED_MAP: Record<string, string> = {
  'ch01-kalam': 'u-kalam',
  'ch02-irab': 'u-irab-mabni',
  'ch03-irab-signs': 'u-signs-irab',
  'ch04-murabat': 'u-signs-irab',
  'ch05-afal': 'u-verbs-irab',
  'ch06-marfuat-intro': 'u-fail',
  'ch07-fail': 'u-fail',
  'ch08-naib-fail': 'u-naib-fail',
  'ch09-mubtada-khabar': 'u-mubtada',
  'ch10-nawasikh': 'u-kana',
  'ch11-nat': 'u-nat',
  'ch12-atf': 'u-atf',
  'ch13-tawkid': 'u-tawkid',
  'ch14-badal': 'u-badal',
  'ch15-mansubat-intro': 'u-mafool-bihi',
  'ch16-maful-bihi': 'u-mafool-bihi',
  'ch17-masdar': 'u-masdar',
  'ch18-zuruf': 'u-zarf',
  'ch19-hal': 'u-hal',
  'ch20-tamyiz': 'u-tamyiz',
  'ch21-istithna': 'u-istithna',
  'ch22-la': 'u-la-nafi',
  'ch23-munada': 'u-nida',
  'ch24-maful-liajlih': 'u-mafool-ajlih',
  'ch25-maful-maah': 'u-mafool-maah',
  'ch26-makhfudat': 'u-jar-idafah',
};

export const UNIFIED_NAHW_TOPICS: UnifiedNahwTopic[] = [
  {
    id: 'u-intro',
    order: 1,
    groupId: 'foundations',
    titleAr: 'المقدمة ومنهج المنظومة',
    titleEn: 'Introduction & Poetic Purpose',
    ajurrumiyyahIds: [],
    imritiIds: ['imriti-01-intro'],
    alfiyyahIds: ['alf-01-intro'],
  },
  {
    id: 'u-kalam',
    order: 2,
    groupId: 'foundations',
    titleAr: 'باب الكلام وأقسامه وعلامات الاسم والفعل والحرف',
    titleEn: 'Speech (Al-Kalam) & Word Classes',
    ajurrumiyyahIds: ['ch01-kalam'],
    imritiIds: ['imriti-02-kalam'],
    alfiyyahIds: ['alf-02-kalam'],
  },
  {
    id: 'u-irab-mabni',
    order: 3,
    groupId: 'foundations',
    titleAr: 'باب الإعراب والبناء وأقسامهما',
    titleEn: 'Inflection (I’rab) & Indeclinability',
    ajurrumiyyahIds: ['ch02-irab'],
    imritiIds: ['imriti-03-irab'],
    alfiyyahIds: ['alf-03-irab-mabni'],
  },
  {
    id: 'u-signs-irab',
    order: 4,
    groupId: 'foundations',
    titleAr: 'علامات الإعراب الأصلية والفرعية والمعربات',
    titleEn: 'Primary & Secondary Case Markers',
    ajurrumiyyahIds: ['ch03-irab-signs', 'ch04-murabat'],
    imritiIds: ['imriti-04-raf', 'imriti-05-nasb', 'imriti-06-khafd', 'imriti-07-jazm', 'imriti-08-murabat'],
    alfiyyahIds: ['alf-03-irab-mabni'],
  },
  {
    id: 'u-marifah',
    order: 5,
    groupId: 'foundations',
    titleAr: 'النكرة والمعرفة (الضمير والعلم والإشارة والموصول وأل)',
    titleEn: 'Indefinite & Definite Nouns',
    ajurrumiyyahIds: ['ch11-nat'],
    imritiIds: ['imriti-09-marifah'],
    alfiyyahIds: ['alf-04-nakirah-marifah', 'alf-05-alam', 'alf-06-isharah', 'alf-07-mawsul', 'alf-08-al-tarif'],
  },
  {
    id: 'u-verbs-irab',
    order: 6,
    groupId: 'nawasikh_verbs',
    titleAr: 'الأفعال وإعراب المضارع: النواصب والجوازم',
    titleEn: 'Verbs, Subjunctives & Jussives',
    ajurrumiyyahIds: ['ch05-afal'],
    imritiIds: ['imriti-10-afal', 'imriti-11-irab-fil'],
    alfiyyahIds: ['alf-57-irab-fil', 'alf-58-jawazim', 'alf-59-law', 'alf-60-amma-lawla'],
  },
  {
    id: 'u-mubtada',
    order: 7,
    groupId: 'marfuat',
    titleAr: 'باب المبتدأ والخبر (الابتداء)',
    titleEn: 'Subject & Predicate (Al-Mubtada’ wal-Khabar)',
    ajurrumiyyahIds: ['ch09-mubtada-khabar'],
    imritiIds: ['imriti-14-mubtada'],
    alfiyyahIds: ['alf-09-ibtida'],
  },
  {
    id: 'u-kana',
    order: 8,
    groupId: 'nawasikh_verbs',
    titleAr: 'كان وأخواتها وما يشبه ليس وأفعال المقاربة',
    titleEn: 'Kana, Laysa-Analogues & Verbs of Proximity',
    ajurrumiyyahIds: ['ch10-nawasikh'],
    imritiIds: ['imriti-15-kana'],
    alfiyyahIds: ['alf-10-kana', 'alf-11-ma-la-lata-in', 'alf-12-muqarabah'],
  },
  {
    id: 'u-inna',
    order: 9,
    groupId: 'nawasikh_verbs',
    titleAr: 'إنّ وأخواتها',
    titleEn: 'Inna & Its Sisters',
    ajurrumiyyahIds: ['ch10-nawasikh'],
    imritiIds: ['imriti-16-inna'],
    alfiyyahIds: ['alf-13-inna'],
  },
  {
    id: 'u-la-nafi',
    order: 10,
    groupId: 'nawasikh_verbs',
    titleAr: 'لا النافية للجنس',
    titleEn: 'Categorical Negative La',
    ajurrumiyyahIds: ['ch22-la'],
    imritiIds: ['imriti-28-la'],
    alfiyyahIds: ['alf-14-la-nafi'],
  },
  {
    id: 'u-zanna',
    order: 11,
    groupId: 'nawasikh_verbs',
    titleAr: 'ظنّ وأخواتها وأعلم وأرى',
    titleEn: 'Zanna & Tritransitive Verbs',
    ajurrumiyyahIds: ['ch10-nawasikh'],
    imritiIds: ['imriti-17-zanna'],
    alfiyyahIds: ['alf-15-zanna', 'alf-16-alama-ara'],
  },
  {
    id: 'u-fail',
    order: 12,
    groupId: 'marfuat',
    titleAr: 'مرفوعات الأسماء وباب الفاعل',
    titleEn: 'Nominatives & Verbal Subject (Al-Fa’il)',
    ajurrumiyyahIds: ['ch06-marfuat-intro', 'ch07-fail'],
    imritiIds: ['imriti-12-marfuat-fail'],
    alfiyyahIds: ['alf-17-fail'],
  },
  {
    id: 'u-naib-fail',
    order: 13,
    groupId: 'marfuat',
    titleAr: 'باب نائب الفاعل (المفعول الذي لم يُسمّ فاعله)',
    titleEn: 'Deputy Subject (Na’ib al-Fa’il)',
    ajurrumiyyahIds: ['ch08-naib-fail'],
    imritiIds: ['imriti-13-naib-fail'],
    alfiyyahIds: ['alf-18-naib-fail'],
  },
  {
    id: 'u-mafool-bihi',
    order: 14,
    groupId: 'mansubat_jar',
    titleAr: 'المنصوبات والمفعول به والاشتغال والتعدي والتنازع',
    titleEn: 'Direct Object, Ishtighal, Transitivity & Contention',
    ajurrumiyyahIds: ['ch15-mansubat-intro', 'ch16-maful-bihi'],
    imritiIds: ['imriti-22-mansubat-maful'],
    alfiyyahIds: ['alf-19-ishtighal', 'alf-20-taaddi-luzum', 'alf-21-tanazu'],
  },
  {
    id: 'u-masdar',
    order: 15,
    groupId: 'mansubat_jar',
    titleAr: 'المصدر (المفعول المطلق)',
    titleEn: 'Cognate Accusative (Al-Maf’ul al-Mutlaq)',
    ajurrumiyyahIds: ['ch17-masdar'],
    imritiIds: ['imriti-23-masdar'],
    alfiyyahIds: ['alf-22-mafool-mutlaq'],
  },
  {
    id: 'u-mafool-ajlih',
    order: 16,
    groupId: 'mansubat_jar',
    titleAr: 'المفعول لأجله (المفعول له)',
    titleEn: 'Accusative of Purpose (Al-Maf’ul Lahu)',
    ajurrumiyyahIds: ['ch24-maful-liajlih'],
    imritiIds: ['imriti-30-ajlih'],
    alfiyyahIds: ['alf-23-mafool-lahu'],
  },
  {
    id: 'u-zarf',
    order: 17,
    groupId: 'mansubat_jar',
    titleAr: 'الظرف (المفعول فيه: الزمان والمكان)',
    titleEn: 'Adverbs of Time & Place (Al-Zarf)',
    ajurrumiyyahIds: ['ch18-zuruf'],
    imritiIds: ['imriti-24-zarf'],
    alfiyyahIds: ['alf-24-mafool-fihi'],
  },
  {
    id: 'u-mafool-maah',
    order: 18,
    groupId: 'mansubat_jar',
    titleAr: 'المفعول معه (واو المعية)',
    titleEn: 'Accusative of Accompaniment (Al-Maf’ul Ma’ah)',
    ajurrumiyyahIds: ['ch25-maful-maah'],
    imritiIds: ['imriti-31-maah'],
    alfiyyahIds: ['alf-25-mafool-maah'],
  },
  {
    id: 'u-istithna',
    order: 19,
    groupId: 'mansubat_jar',
    titleAr: 'باب الاستثناء',
    titleEn: 'Exception (Al-Istithna’)',
    ajurrumiyyahIds: ['ch21-istithna'],
    imritiIds: ['imriti-27-istithna'],
    alfiyyahIds: ['alf-26-istithna'],
  },
  {
    id: 'u-hal',
    order: 20,
    groupId: 'mansubat_jar',
    titleAr: 'باب الحال',
    titleEn: 'Circumstantial Accusative (Al-Hal)',
    ajurrumiyyahIds: ['ch19-hal'],
    imritiIds: ['imriti-25-hal'],
    alfiyyahIds: ['alf-27-hal'],
  },
  {
    id: 'u-tamyiz',
    order: 21,
    groupId: 'mansubat_jar',
    titleAr: 'باب التمييز',
    titleEn: 'Specification (Al-Tamyiz)',
    ajurrumiyyahIds: ['ch20-tamyiz'],
    imritiIds: ['imriti-26-tamyiz'],
    alfiyyahIds: ['alf-28-tamyiz'],
  },
  {
    id: 'u-jar-idafah',
    order: 22,
    groupId: 'mansubat_jar',
    titleAr: 'المخفوضات وحروف الجر والإضافة والمضاف لياء المتكلم',
    titleEn: 'Genitives, Prepositions & Idafah',
    ajurrumiyyahIds: ['ch26-makhfudat'],
    imritiIds: ['imriti-32-makhfudat', 'imriti-33-idafah'],
    alfiyyahIds: ['alf-29-huruf-jar', 'alf-30-idafah', 'alf-31-mudaf-ya'],
  },
  {
    id: 'u-mushtaqqat-amal',
    order: 23,
    groupId: 'mansubat_jar',
    titleAr: 'إعمال المصدر والمشتقات وأبنيتها والصفة المشبهة',
    titleEn: 'Governing Masdars, Participles & Patterns',
    ajurrumiyyahIds: [],
    imritiIds: [],
    alfiyyahIds: [
      'alf-32-imal-masdar',
      'alf-33-imal-fail',
      'alf-34-abniyat-masadir',
      'alf-35-abniyat-fail',
      'alf-36-sifah-mushabbahah',
    ],
  },
  {
    id: 'u-taajjub-tafdeel',
    order: 24,
    groupId: 'mansubat_jar',
    titleAr: 'التعجب ونعم وبئس وأفعل التفضيل',
    titleEn: 'Exclamation, Praise/Blame & Elatives',
    ajurrumiyyahIds: [],
    imritiIds: [],
    alfiyyahIds: ['alf-37-taajjub', 'alf-38-nima-bisa', 'alf-39-tafdil'],
  },
  {
    id: 'u-nat',
    order: 25,
    groupId: 'tawabi',
    titleAr: 'باب النعت',
    titleEn: 'Adjectives & Modifiers (Al-Na’t)',
    ajurrumiyyahIds: ['ch11-nat'],
    imritiIds: ['imriti-18-nat'],
    alfiyyahIds: ['alf-40-nat'],
  },
  {
    id: 'u-tawkid',
    order: 26,
    groupId: 'tawabi',
    titleAr: 'باب التوكيد',
    titleEn: 'Corroboration (Al-Tawkid)',
    ajurrumiyyahIds: ['ch13-tawkid'],
    imritiIds: ['imriti-20-tawkid'],
    alfiyyahIds: ['alf-41-tawkid'],
  },
  {
    id: 'u-atf',
    order: 27,
    groupId: 'tawabi',
    titleAr: 'باب العطف (البيان والنسق)',
    titleEn: 'Apposition & Conjunction (Al-’Atf)',
    ajurrumiyyahIds: ['ch12-atf'],
    imritiIds: ['imriti-19-atf'],
    alfiyyahIds: ['alf-42-atf-bayan', 'alf-43-atf-nasaq'],
  },
  {
    id: 'u-badal',
    order: 28,
    groupId: 'tawabi',
    titleAr: 'باب البدل',
    titleEn: 'Substitution (Al-Badal)',
    ajurrumiyyahIds: ['ch14-badal'],
    imritiIds: ['imriti-21-badal'],
    alfiyyahIds: ['alf-44-badal'],
  },
  {
    id: 'u-nida',
    order: 29,
    groupId: 'nida_sarf',
    titleAr: 'النداء وتوابعه والندبة والاستغاثة والترخيم',
    titleEn: 'Vocative, Lamentation, Aid & Apocopation',
    ajurrumiyyahIds: ['ch23-munada'],
    imritiIds: ['imriti-29-nida'],
    alfiyyahIds: [
      'alf-45-nida',
      'alf-46-tabi-munada',
      'alf-47-munada-mudaf-ya',
      'alf-48-lazima-nida',
      'alf-49-istighathah',
      'alf-50-nudbah',
      'alf-51-tarkhim',
    ],
  },
  {
    id: 'u-asalib-afal',
    order: 30,
    groupId: 'nida_sarf',
    titleAr: 'الاختصاص والتحذير وأسماء الأفعال ونونا التوكيد',
    titleEn: 'Specification, Warning, Verbal Nouns & Energetic Nuns',
    ajurrumiyyahIds: [],
    imritiIds: [],
    alfiyyahIds: ['alf-52-ikhtisas', 'alf-53-tahdhir-ighra', 'alf-54-asma-afal', 'alf-55-nuna-tawkid'],
  },
  {
    id: 'u-mamnu-sarf',
    order: 31,
    groupId: 'nida_sarf',
    titleAr: 'ما لا ينصرف (الممنوع من الصرف)',
    titleEn: 'Diptotes (Full Chapter)',
    ajurrumiyyahIds: ['ch03-irab-signs'],
    imritiIds: ['imriti-06-khafd'],
    alfiyyahIds: ['alf-56-mamnu-sarf'],
  },
  {
    id: 'u-adad-hikayah',
    order: 32,
    groupId: 'nida_sarf',
    titleAr: 'الإخبار بالذي وأل والعدد وكم والحكاية',
    titleEn: 'Cleft Sentences, Numerals, Kam & Echoing',
    ajurrumiyyahIds: [],
    imritiIds: [],
    alfiyyahIds: ['alf-61-ikhbar-bialladhi', 'alf-62-adad', 'alf-63-kam-kaayyin', 'alf-64-hikayah'],
  },
  {
    id: 'u-asma-bina-qasr',
    order: 33,
    groupId: 'nida_sarf',
    titleAr: 'التأنيث والمقصور والممدود وتثنيتهما وجمعهما',
    titleEn: 'Feminine Markers, Maqsur & Mamdud',
    ajurrumiyyahIds: [],
    imritiIds: [],
    alfiyyahIds: ['alf-65-tanith', 'alf-66-maqsur-mamdud', 'alf-67-tathniyah-maqsur'],
  },
  {
    id: 'u-jam-tasghir-nasab',
    order: 34,
    groupId: 'nida_sarf',
    titleAr: 'جمع التكسير والتصغير والنسب والوقف والإمالة',
    titleEn: 'Broken Plurals, Diminutives, Nisbah, Pause & Imalah',
    ajurrumiyyahIds: [],
    imritiIds: [],
    alfiyyahIds: ['alf-68-jam-taksir', 'alf-69-tasghir', 'alf-70-nasab', 'alf-71-waqf', 'alf-72-imalah'],
  },
  {
    id: 'u-tasrif-ibdal-idgham',
    order: 35,
    groupId: 'nida_sarf',
    titleAr: 'التصريف وهمزة الوصل والإبدال والإعلال والإدغام',
    titleEn: 'Morphology, Wasl, Ibdal, Vowel Shifts & Gemination',
    ajurrumiyyahIds: [],
    imritiIds: [],
    alfiyyahIds: [
      'alf-73-tasrif',
      'alf-74-hamzat-wasl',
      'alf-75-ibdal',
      'alf-76-ibdal-fala-fula',
      'alf-77-ilal-qalb',
      'alf-78-ilal-naql',
      'alf-79-ibdal-iftial',
      'alf-80-hadhf-sarfi',
      'alf-81-idgham',
    ],
  },
  {
    id: 'u-khatimah',
    order: 36,
    groupId: 'nida_sarf',
    titleAr: 'خاتمة المنظومة',
    titleEn: 'Concluding Verses',
    ajurrumiyyahIds: [],
    imritiIds: ['imriti-34-khatimah'],
    alfiyyahIds: ['alf-82-khatimah'],
  },
];

export const NAHW_EXTRA_QUIZ_QUESTIONS: Omit<TaggedNahwQuizQuestion, never>[] = [
  {
    id: 'imq1',
    source: 'imriti',
    sourceLabelAr: 'نظم العمريطي',
    sourceLabelEn: "Al-'Imriti's Nazm",
    questionAr: 'في نظم العمريطي: ما السبب الذي ذكره الناظم لنظم المقدمة الآجرومية؟',
    questionEn: "In al-'Imriti's Nazm, why did he versify Al-Ajurrumiyyah?",
    optionsAr: [
      'لتسهيل حفظها وفهمها لصغر حجمها وبراءتها من التطويل',
      'لأن النثر لا يصح تدريسه في المدارس',
      'للاقتصار على علم التصريف دون النحو',
      'لترجمة الكتاب إلى لغات أخرى',
    ],
    optionsEn: [
      'To facilitate memorization and understanding concisely',
      'Because prose cannot be taught in schools',
      'To focus solely on morphology',
      'To translate it into other languages',
    ],
    correctIndex: 0,
    explanationAr: 'قال العمريطي: تسهيلاً على طلبة العلم لحفظ قواعد الآجرومية مع تهذيبها وزيادة فوائد متممة.',
    explanationEn: 'Al-Imriti versified the prose matn to aid memorization while refining and enriching it.',
  },
  {
    id: 'imq2',
    source: 'imriti',
    sourceLabelAr: 'نظم العمريطي',
    sourceLabelEn: "Al-'Imriti's Nazm",
    questionAr: 'كم عدد أبيات منظومة الدرة البهية نظم الآجرومية للعمريطي كاملة؟',
    questionEn: "How many verses are in the complete Durrah al-Bahiyyah (Nazm al-Ajurrumiyyah)?",
    optionsAr: ['١٥٠ بيتاً', '٢٥٤ بيتاً', '٥٠٠ بيت', '١٠٠٢ بيت'],
    optionsEn: ['150 verses', '254 verses', '500 verses', '1,002 verses'],
    correctIndex: 1,
    explanationAr: 'تقع منظومة الدرة البهية للعمريطي في ٢٥٤ بيتاً على بحر الرجز مبوّبة على ٣٤ باباً وفصلاً.',
    explanationEn: 'Al-Imriti composed 254 Rajaz verses arranged across 34 chapters.',
  },
  {
    id: 'alfq1',
    source: 'alfiyyah',
    sourceLabelAr: 'ألفية ابن مالك',
    sourceLabelEn: 'Alfiyyat Ibn Malik',
    questionAr: 'في بيت ابن مالك: «كَلَامُنَا: لَفْظٌ مُفِيدٌ كَـ اسْتَقِمْ / وَاسْمٌ وَفِعْلٌ ثُمَّ حَرْفٌ: الْكَلِمْ»، ما الفرق بين الكلام والكلم؟',
    questionEn: 'In Alfiyyah v.8, how does Kalam differ from Kalim?',
    optionsAr: [
      'الكلام يُشترط فيه الإفادة (كلمتان فأكثر)، والكلم يتركب من ٣ كلمات فأكثر أفاد أو لم يفد',
      'الكلم أقل من كلمتين والكلام كلمة واحدة',
      'الكلام خاص بالأفعال والكلم خاص بالأسماء',
      'لا فرق بينهما مطلقاً عند النحاة',
    ],
    optionsEn: [
      'Kalam requires complete meaning; Kalim is any 3+ words regardless of completeness',
      'Kalim is fewer than two words',
      'Kalam is verbs only; Kalim is nouns only',
      'They are identical',
    ],
    correctIndex: 0,
    explanationAr: 'الكلام: اللفظ المفيد، أما الكلم فاسم جنس واحده كلمة ويصدق على ثلاث كلمات فأكثر ولو لم تتم الفائدة.',
    explanationEn: 'Kalam must convey a complete message; Kalim refers to any sequence of three or more words.',
  },
  {
    id: 'alfq2',
    source: 'alfiyyah',
    sourceLabelAr: 'ألفية ابن مالك',
    sourceLabelEn: 'Alfiyyat Ibn Malik',
    questionAr: 'كم عدد علل بناء الاسم على الحرف عند ابن مالك في باب المعرب والمبني (الأبيات ١٥–١٧)؟',
    questionEn: 'According to Ibn Malik (vv.15–17), how many types of particle-resemblance cause noun indeclinability?',
    optionsAr: [
      'أربع علل: الشبه الوضعي والمعنوي والاستعمالي والافتقاري',
      'علتان فقط',
      'ست علل صرفية',
      'ثماني علل',
    ],
    optionsEn: [
      'Four causes: structural, semantic, functional, and dependency resemblance',
      'Only two causes',
      'Six morphological causes',
      'Eight causes',
    ],
    correctIndex: 0,
    explanationAr: 'ذكرها ابن مالك في البيتين ١٦–١٧: الشبه الوضعي، والمعنوي، والنيابة عن الفعل بلا تأثر، والافتقار اللازم.',
    explanationEn: 'Detailed in vv.16–17: Wad’i, Ma’nawi, Niyabah (functional), and Iftiqar (dependency).',
  },
  {
    id: 'alfq3',
    source: 'alfiyyah',
    sourceLabelAr: 'ألفية ابن مالك',
    sourceLabelEn: 'Alfiyyat Ibn Malik',
    questionAr: 'في باب التنازع في العمل من الألفية (البيت ٢٧٩)، أي العاملين أولى بالعمل عند البصريين وعند الكوفيين؟',
    questionEn: 'In Tanazu’ (Alfiyyah v.279), which governor do Basrans vs. Kufans prefer?',
    optionsAr: [
      'البصريون يختارون الثاني لقربه، والكوفيون يختارون الأول لسبقه',
      'كلاهما يختار الأول دائماً',
      'كلاهما يهمل العاملين معاً',
      'البصريون يختارون الأول والكوفيون الثاني',
    ],
    optionsEn: [
      'Basrans choose the second (proximity); Kufans choose the first (precedence)',
      'Both choose the first',
      'Both suspend both governors',
      'Basrans choose the first; Kufans choose the second',
    ],
    correctIndex: 0,
    explanationAr: 'قال ابن مالك: «وَالثَّانِ أَوْلَى عِنْدَ أَهْلِ الْبَصْرَهْ / وَاخْتَارَ عَكْسًا غَيْرُهُمْ ذَا أُسْرَهْ».',
    explanationEn: 'V.279 explicitly states Basrans favor the second governor while others (Kufans) favor the first.',
  },
  {
    id: 'alfq4',
    source: 'alfiyyah',
    sourceLabelAr: 'ألفية ابن مالك',
    sourceLabelEn: 'Alfiyyat Ibn Malik',
    questionAr: 'ما حروف الإبدال القياسي التسعة التي جمعها ابن مالك في مطلع باب الإبدال (البيت ٩٤٣)؟',
    questionEn: 'Which mnemonic phrase encodes the 9 substitution letters in Alfiyyah v.943?',
    optionsAr: [
      '«هَدَأْتَ مُوطِيَا»',
      '«سَأَلْتُمُونِيهَا»',
      '«قُطْبُ جَدٍّ»',
      '«خُصَّ ضَغْطٍ قِظْ»',
    ],
    optionsEn: ['Hada’tu mutiya', 'Sa’altumuniha', 'Qutbu Jaddin', 'Khussa daghtin qiz'],
    correctIndex: 0,
    explanationAr: 'أحرف الإبدال القياسي تسعة جمعها في «هدأت موطيا»، بينما «سألتمونيها» أحرف الزيادة العشرة.',
    explanationEn: 'Hada’tu mutiya lists the 9 productive Ibdal consonants, whereas Sa’altumuniha lists augments.',
  },
];

const workCache = new Map<'imriti' | 'alfiyyah', Promise<NahwPoemWork>>();

export function loadNahwPoemWork(id: 'imriti' | 'alfiyyah'): Promise<NahwPoemWork> {
  const existing = workCache.get(id);
  if (existing) return existing;

  const promise = fetch(`./data/nahw/${id}.json`)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to load Nahw poem ${id} (${res.status})`);
      }
      return (await res.json()) as NahwPoemWork;
    })
    .catch((err) => {
      workCache.delete(id);
      throw err;
    });

  workCache.set(id, promise);
  return promise;
}

export function toggleNahwSourceSelection(
  current: NahwSourceId[],
  target: NahwSourceId
): NahwSourceId[] {
  const ordered: NahwSourceId[] = ['ajurrumiyyah', 'imriti', 'alfiyyah'];
  if (current.includes(target)) {
    if (current.length <= 1) return current;
    return ordered.filter((id) => current.includes(id) && id !== target);
  }
  return ordered.filter((id) => current.includes(id) || id === target);
}

export type NahwPresetId =
  | 'ajurrumiyyah'
  | 'imriti'
  | 'alfiyyah'
  | 'imriti_alfiyyah'
  | 'all_three';

export function getNahwPresetSources(preset: NahwPresetId): NahwSourceId[] {
  switch (preset) {
    case 'ajurrumiyyah':
      return ['ajurrumiyyah'];
    case 'imriti':
      return ['imriti'];
    case 'alfiyyah':
      return ['alfiyyah'];
    case 'imriti_alfiyyah':
      return ['imriti', 'alfiyyah'];
    case 'all_three':
      return ['ajurrumiyyah', 'imriti', 'alfiyyah'];
  }
}

export function filterPoemChapters(
  chapters: NahwPoemChapter[],
  groupId: string,
  query: string
): NahwPoemChapter[] {
  const q = query.trim().toLowerCase();
  return chapters.filter((ch) => {
    if (groupId !== 'all' && ch.groupId !== groupId) return false;
    if (!q) return true;
    const hay = [
      ch.titleAr,
      ch.titleEn,
      ch.summaryAr,
      ch.summaryEn,
      ...ch.verses.map((v) => `${v.number} ${v.sadrAr} ${v.ajuzAr} ${v.tafsirAr} ${v.tafsirEn}`),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function topicMatchesSelectedSources(
  topic: UnifiedNahwTopic,
  selectedSources: NahwSourceId[]
): boolean {
  return (
    (selectedSources.includes('ajurrumiyyah') && topic.ajurrumiyyahIds.length > 0) ||
    (selectedSources.includes('imriti') && topic.imritiIds.length > 0) ||
    (selectedSources.includes('alfiyyah') && topic.alfiyyahIds.length > 0)
  );
}

export function filterUnifiedTopics(
  topics: UnifiedNahwTopic[],
  groupId: UnifiedTopicGroupId | 'all',
  query: string,
  selectedSources: NahwSourceId[],
  ajurrumiyyahMap: Map<string, NahwChapter>,
  imritiMap: Map<string, NahwPoemChapter>,
  alfiyyahMap: Map<string, NahwPoemChapter>
): UnifiedNahwTopic[] {
  const q = query.trim().toLowerCase();
  return topics.filter((t) => {
    if (!topicMatchesSelectedSources(t, selectedSources)) return false;
    if (groupId !== 'all' && t.groupId !== groupId) return false;
    if (!q) return true;

    const parts: string[] = [t.titleAr, t.titleEn];
    if (selectedSources.includes('ajurrumiyyah')) {
      for (const id of t.ajurrumiyyahIds) {
        const ch = ajurrumiyyahMap.get(id);
        if (ch) {
          parts.push(
            ch.titleAr,
            ch.titleEn,
            ...ch.sections.map((s) => `${s.subtitleAr} ${s.matnQuoteAr} ${s.explanationAr}`)
          );
        }
      }
    }
    if (selectedSources.includes('imriti')) {
      for (const id of t.imritiIds) {
        const ch = imritiMap.get(id);
        if (ch) {
          parts.push(
            ch.titleAr,
            ch.titleEn,
            ch.summaryAr,
            ...ch.verses.map((v) => `${v.sadrAr} ${v.ajuzAr} ${v.tafsirAr}`)
          );
        }
      }
    }
    if (selectedSources.includes('alfiyyah')) {
      for (const id of t.alfiyyahIds) {
        const ch = alfiyyahMap.get(id);
        if (ch) {
          parts.push(
            ch.titleAr,
            ch.titleEn,
            ch.summaryAr,
            ...ch.verses.map((v) => `${v.sadrAr} ${v.ajuzAr} ${v.tafsirAr}`)
          );
        }
      }
    }
    return parts.join(' ').toLowerCase().includes(q);
  });
}
