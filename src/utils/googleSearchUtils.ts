export type SearchScopeId =
  | 'all'
  | 'shamela'
  | 'dorar'
  | 'islamweb'
  | 'islamqa'
  | 'quran_sunnah'
  | 'binbaz'
  | 'wikipedia_ar';

export interface SearchScope {
  id: SearchScopeId;
  labelAr: string;
  labelEn: string;
  domainFilter: string;
  descriptionAr: string;
  descriptionEn: string;
}

export interface SuggestedTopic {
  id: string;
  labelAr: string;
  labelEn: string;
  queryAr: string;
  queryEn: string;
  defaultScope: SearchScopeId;
}

export const SEARCH_HISTORY_STORAGE_KEY = 'muslim_os_google_search_history_v1';

export const GOOGLE_SEARCH_SCOPES: SearchScope[] = [
  {
    id: 'all',
    labelAr: 'بحث قوقل العام',
    labelEn: 'All Google Search',
    domainFilter: '',
    descriptionAr: 'البحث المفتوح في جميع نتائج محرك بحث قوقل',
    descriptionEn: 'Open web search across all Google results',
  },
  {
    id: 'shamela',
    labelAr: 'المكتبة الشاملة',
    labelEn: 'Al-Maktaba Al-Shamela',
    domainFilter: 'site:shamela.ws',
    descriptionAr: 'البحث في أمهات الكتب والتراث الإسلامي الموثّق',
    descriptionEn: 'Classical Islamic books & heritage texts',
  },
  {
    id: 'dorar',
    labelAr: 'الدرر السنية',
    labelEn: 'Al-Dorar Al-Saniyya',
    domainFilter: 'site:dorar.net',
    descriptionAr: 'تخريج الأحاديث والموسوعة الفقهية والعقدية والحديثية',
    descriptionEn: 'Hadith verification & Islamic encyclopedias',
  },
  {
    id: 'islamweb',
    labelAr: 'إسلام ويب',
    labelEn: 'IslamWeb',
    domainFilter: 'site:islamweb.net',
    descriptionAr: 'موسوعة الفتاوى والمقالات الشرعية والتفسير',
    descriptionEn: 'Fatwa archive, articles & Quran tafsir',
  },
  {
    id: 'islamqa',
    labelAr: 'الإسلام سؤال وجواب',
    labelEn: 'IslamQA',
    domainFilter: 'site:islamqa.info',
    descriptionAr: 'أجوبة شرعية موثّقة بالأدلة من الكتاب والسنة',
    descriptionEn: 'Evidence-based answers from Quran & Sunnah',
  },
  {
    id: 'quran_sunnah',
    labelAr: 'القرآن والسنة',
    labelEn: 'Quran & Sunnah',
    domainFilter: 'site:quran.com OR site:sunnah.com',
    descriptionAr: 'تصفح الآيات الكريمة ومجموعات الحديث الصحيحة',
    descriptionEn: 'Browse Quran verses and authentic Hadith books',
  },
  {
    id: 'binbaz',
    labelAr: 'موقع الإمام ابن باز',
    labelEn: 'Imam Ibn Baz',
    domainFilter: 'site:binbaz.org.sa',
    descriptionAr: 'فتاوى ودروس وشروح الإمام عبد العزيز بن باز',
    descriptionEn: 'Verified lessons & fatwas archive',
  },
  {
    id: 'wikipedia_ar',
    labelAr: 'ويكيبيديا',
    labelEn: 'Wikipedia',
    domainFilter: 'site:ar.wikipedia.org',
    descriptionAr: 'مقالات تعريفية وتاريخية وجغرافية عامة',
    descriptionEn: 'General encyclopedic & historical overview',
  },
];

export const SUGGESTED_TOPICS: SuggestedTopic[] = [
  {
    id: 't1',
    labelAr: 'تفسير سورة الفاتحة',
    labelEn: 'Tafsir of Surah Al-Fatiha',
    queryAr: 'تفسير سورة الفاتحة ابن كثير',
    queryEn: 'Surah Al-Fatiha tafsir Ibn Kathir',
    defaultScope: 'shamela',
  },
  {
    id: 't2',
    labelAr: 'تخريج حديث إنما الأعمال بالنيات',
    labelEn: 'Hadith of Intentions Verification',
    queryAr: 'تخريج حديث إنما الأعمال بالنيات',
    queryEn: 'Hadith actions are judged by intentions verification',
    defaultScope: 'dorar',
  },
  {
    id: 't3',
    labelAr: 'شروط وأركان الصلاة في المذاهب الأربعة',
    labelEn: 'Conditions of Prayer (4 Madhhabs)',
    queryAr: 'شروط وأركان الصلاة في المذاهب الأربعة',
    queryEn: 'conditions and pillars of prayer four madhhabs',
    defaultScope: 'islamweb',
  },
  {
    id: 't4',
    labelAr: 'أحكام نصاب الزكاة',
    labelEn: 'Zakat Nisab Rulings',
    queryAr: 'أحكام نصاب الزكاة في الذهب والفضة والمال',
    queryEn: 'Zakat nisab rulings gold silver cash',
    defaultScope: 'islamqa',
  },
  {
    id: 't5',
    labelAr: 'تاريخ جامع عقبة بن نافع بالقيروان',
    labelEn: 'Great Mosque of Kairouan History',
    queryAr: 'تاريخ جامع عقبة بن نافع بالقيروان',
    queryEn: 'Great Mosque of Kairouan history',
    defaultScope: 'all',
  },
  {
    id: 't6',
    labelAr: 'أحكام التجويد ومخارج الحروف',
    labelEn: 'Tajweed & Articulation Points',
    queryAr: 'أحكام التجويد ومخارج الحروف السبعة عشر',
    queryEn: 'Tajweed rules makharij al-huruf',
    defaultScope: 'all',
  },
];

export function getScopeById(scopeId: SearchScopeId): SearchScope {
  return GOOGLE_SEARCH_SCOPES.find((s) => s.id === scopeId) || GOOGLE_SEARCH_SCOPES[0];
}

export function buildGoogleQuery(rawQuery: string, scopeId: SearchScopeId): string {
  const cleaned = rawQuery.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const scope = getScopeById(scopeId);
  if (!scope.domainFilter) return cleaned;
  return `${cleaned} (${scope.domainFilter})`;
}

export function buildGoogleSearchUrl(
  rawQuery: string,
  scopeId: SearchScopeId = 'all',
  lang?: string
): string {
  const fullQuery = buildGoogleQuery(rawQuery, scopeId);
  const params = new URLSearchParams();
  if (fullQuery) {
    params.set('q', fullQuery);
  }
  if (lang && /^[a-z]{2}(-[A-Z]{2})?$/.test(lang)) {
    params.set('hl', lang.slice(0, 2));
  }
  const qs = params.toString();
  return qs ? `https://www.google.com/search?${qs}` : 'https://www.google.com/';
}

export function buildGoogleScholarUrl(rawQuery: string, lang?: string): string {
  const cleaned = rawQuery.trim().replace(/\s+/g, ' ');
  const params = new URLSearchParams();
  if (cleaned) params.set('q', cleaned);
  if (lang && /^[a-z]{2}/.test(lang)) params.set('hl', lang.slice(0, 2));
  const qs = params.toString();
  return qs ? `https://scholar.google.com/scholar?${qs}` : 'https://scholar.google.com/';
}

export function addSearchHistoryItem(
  existing: string[],
  rawQuery: string,
  maxItems = 8
): string[] {
  const cleaned = rawQuery.trim().replace(/\s+/g, ' ');
  if (!cleaned) return existing;
  const deduped = existing.filter((item) => item.toLowerCase() !== cleaned.toLowerCase());
  return [cleaned, ...deduped].slice(0, maxItems);
}
