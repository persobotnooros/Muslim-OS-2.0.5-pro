export interface QuranSurahMeta {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
}

export interface QuranAyah {
  number: number; // global ayah number 1..6236
  numberInSurah: number;
  surahNumber: number;
  surahNameAr?: string;
  surahNameEn?: string;
  text: string;
  translation?: string;
  audioUrl?: string;
  juz: number;
  page: number;
  hizbQuarter?: number;
  sajda?: boolean;
}

export interface QuranSurahContent {
  meta: QuranSurahMeta;
  ayahs: QuranAyah[];
}

export interface QuranPageContent {
  page: number;
  ayahs: QuranAyah[];
  surahNumbers: number[];
  juz: number;
}

export interface TafsirEdition {
  id: number;
  slug: string;
  name: string;
  nameAr?: string;
  author_name: string;
  language_name: string;
  source?: string;
  rank?: number;
}

export interface TafsirAyahEntry {
  surah: number;
  ayah: number;
  text: string;
}

export const TOTAL_QURAN_PAGES = 604;
export const TOTAL_QURAN_SURAHS = 114;

export const ALQURAN_BASE = 'https://api.alquran.cloud/v1';
export const TAFSIR_CDN_BASE = 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir';

export const BISMILLAH_TEXT = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

/**
 * Curated Arabic display names & priority order for the most renowned classical and modern Tafsirs.
 */
export const CURATED_TAFSIR_META: Record<string, { nameAr: string; authorAr: string; rank: number }> = {
  'ar-tafsir-muyassar': { nameAr: 'التفسير الميسر', authorAr: 'مجمع الملك فهد', rank: 1 },
  'ar-tafsir-ibn-kathir': { nameAr: 'تفسير ابن كثير', authorAr: 'الحافظ ابن كثير', rank: 2 },
  'ar-tafsir-al-tabari': { nameAr: 'تفسير الطبري (جامع البيان)', authorAr: 'الإمام ابن جرير الطبري', rank: 3 },
  'ar-tafseer-al-qurtubi': { nameAr: 'تفسير القرطبي (الجامع لأحكام القرآن)', authorAr: 'الإمام القرطبي', rank: 4 },
  'ar-tafsir-as-saadi': { nameAr: 'تفسير السعدي', authorAr: 'الشيخ عبد الرحمن السعدي', rank: 5 },
  'ar-tafseer-al-saddi': { nameAr: 'تفسير السعدي (نسخة كاملة)', authorAr: 'الشيخ عبد الرحمن السعدي', rank: 6 },
  'ar-tafseer-tahrir-al-tanwir': { nameAr: 'التحرير والتنوير', authorAr: 'الإمام محمد الطاهر بن عاشور', rank: 7 },
  'ar-tafsir-al-jalalayn': { nameAr: 'تفسير الجلالين', authorAr: 'المحلي والسيوطي', rank: 8 },
  'ar-tafsir-al-baghawi': { nameAr: 'تفسير البغوي (معالم التنزيل)', authorAr: 'الإمام البغوي', rank: 9 },
  'ar-tafsir-al-wasit': { nameAr: 'التفسير الوسيط', authorAr: 'الشيخ محمد سيد طنطاوي', rank: 10 },
  'tafsir-al-razi': { nameAr: 'تفسير الرازي (مفاتيح الغيب)', authorAr: 'الإمام فخر الدين الرازي', rank: 11 },
  'fath-al-qadir-al-shawkani': { nameAr: 'فتح القدير', authorAr: 'الإمام الشوكاني', rank: 12 },
  'adwa-al-bayan': { nameAr: 'أضواء البيان', authorAr: 'الإمام محمد الأمين الشنقيطي', rank: 13 },
  'al-durr-al-manthur': { nameAr: 'الدر المنثور في التفسير بالمأثور', authorAr: 'الإمام جلال الدين السيوطي', rank: 14 },
  'tafsir-ibn-uthaymeen': { nameAr: 'تفسير ابن عثيمين', authorAr: 'الشيخ محمد بن صالح العثيمين', rank: 15 },
  'al-muharrar-al-wajiz-ibn-atiyyah': { nameAr: 'المحرر الوجيز', authorAr: 'الإمام ابن عطية الأندلسي', rank: 16 },
  'tafsir-al-alusi': { nameAr: 'روح المعاني', authorAr: 'الإمام الألوسي', rank: 17 },
  'al-kashshaf-al-zamakhshari': { nameAr: 'الكشاف', authorAr: 'الإمام الزمخشري', rank: 18 },
  'tafsir-al-baydawi': { nameAr: 'تفسير البيضاوي (أنوار التنزيل)', authorAr: 'القاضي البيضاوي', rank: 19 },
  'tafsir-al-nasafi': { nameAr: 'تفسير النسفي (مدارك التنزيل)', authorAr: 'الإمام النسفي', rank: 20 },
  'al-bahr-al-muhit': { nameAr: 'البحر المحيط', authorAr: 'الإمام أبو حيان الأندلسي', rank: 21 },
  'tafsir-ibn-al-jawzi': { nameAr: 'زاد المسير في علم التفسير', authorAr: 'الإمام ابن الجوزي', rank: 22 },
  'tafsir-ibn-al-qayyim': { nameAr: 'تفسير ابن القيم', authorAr: 'الإمام ابن قيم الجوزية', rank: 23 },
  'tafsir-ibn-juzay': { nameAr: 'التسهيل لعلوم التنزيل', authorAr: 'الإمام ابن جزي الكلبي', rank: 24 },
  'ar-tafsir-al-mukhtasar': { nameAr: 'المختصر في تفسير القرآن الكريم', authorAr: 'مركز تفسير', rank: 25 },
  'abu-bakr-jabir-al-jazairi': { nameAr: 'أيسر التفاسير', authorAr: 'الشيخ أبو بكر الجزائري', rank: 26 },
  'ar-asbab-al-nuzul-al-wahidi': { nameAr: 'أسباب النزول', authorAr: 'الإمام الواحدي', rank: 27 },
  'tafsir-abi-al-su-ood': { nameAr: 'تفسير أبي السعود', authorAr: 'الإمام أبو السعود', rank: 28 },
  'tafsir-al-mawardi': { nameAr: 'النكت والعيون', authorAr: 'الإمام الماوردي', rank: 29 },
  'ar-tafsir-al-tha-alibi': { nameAr: 'تفسير الثعالبي (الجواهر الحسان)', authorAr: 'الإمام الثعالبي', rank: 30 },
  'tafsir-ibn-abi-hatim': { nameAr: 'تفسير ابن أبي حاتم', authorAr: 'الإمام ابن أبي حاتم', rank: 31 },
  'ar-tafsir-abd-al-razzaq': { nameAr: 'تفسير عبد الرزاق', authorAr: 'الإمام عبد الرزاق الصنعاني', rank: 32 },
  'ar-tafsir-mujahid': { nameAr: 'تفسير مجاهد', authorAr: 'الإمام مجاهد بن جبر', rank: 33 },
  'ar-tafsir-sufyan-al-thawri': { nameAr: 'تفسير سفيان الثوري', authorAr: 'الإمام سفيان الثوري', rank: 34 },
  'ar-tafsir-ibn-arafa': { nameAr: 'تفسير ابن عرفة', authorAr: 'الإمام ابن عرفة التونسي', rank: 35 },
  'ar-tafsir-ruh-al-bayan': { nameAr: 'روح البيان', authorAr: 'إسماعيل حقي البروسوي', rank: 36 },
  'ar-tafsir-al-sawi': { nameAr: 'حاشية الصاوي على الجلالين', authorAr: 'الإمام الصاوي', rank: 37 },
  'ar-tafsir-al-khazin': { nameAr: 'تفسير الخازن (لباب التأويل)', authorAr: 'الإمام الخازن', rank: 38 },
  'ar-tafsir-al-shirbini': { nameAr: 'السراج المنير', authorAr: 'الخطيب الشربيني', rank: 39 },
  'ar-ahkam-al-quran-ibn-al-arabi': { nameAr: 'أحكام القرآن', authorAr: 'القاضي أبو بكر بن العربي', rank: 40 },
  'ar-tafseer-tanwir-al-miqbas': { nameAr: 'تنوير المقباس من تفسير ابن عباس', authorAr: 'منسوب لابن عباس', rank: 41 },
  'ar-irab-al-quran-al-nahhas': { nameAr: 'إعراب القرآن', authorAr: 'أبو جعفر النحاس', rank: 42 },
  'al-i-rab-al-muyassar': { nameAr: 'الإعراب الميسر', authorAr: 'مجموعة من العلماء', rank: 43 },
  'tadabbur-wa-amal': { nameAr: 'القرآن تدبر وعمل', authorAr: 'مركز المنهاج', rank: 44 },
  'ar-gharib-al-quran-ibn-qutayba': { nameAr: 'تأويل غريب القرآن', authorAr: 'ابن قتيبة', rank: 45 },
  'en-tafisr-ibn-kathir': { nameAr: 'تفسير ابن كثير (إنجليزي)', authorAr: 'Ibn Kathir (English)', rank: 50 },
  'en-tafsir-maarif-ul-quran': { nameAr: 'معارف القرآن (إنجليزي)', authorAr: 'Mufti Muhammad Shafi', rank: 51 },
  'tafsir-al-jalalayn': { nameAr: 'تفسير الجلالين (إنجليزي)', authorAr: 'Al-Jalalayn (English)', rank: 52 },
  'tazkirul-quran-en': { nameAr: 'تذكير القرآن (إنجليزي)', authorAr: 'Wahiduddin Khan', rank: 53 },
  'fr-tafsir-as-saadi': { nameAr: 'تفسير السعدي (فرنسي)', authorAr: 'As-Saadi', rank: 54 },
  'ru-tafseer-al-saddi': { nameAr: 'تفسير السعدي (روسي)', authorAr: 'As-Saadi (Russian)', rank: 55 },
  'turkish-tafsir-as-saadi-turkish': { nameAr: 'تفسير السعدي (تركي)', authorAr: 'As-Saadi (Turkish)', rank: 56 },
  'ur-tafsir-as-saadi-urdu': { nameAr: 'تفسير السعدي (أردو)', authorAr: 'As-Saadi (Urdu)', rank: 57 },
  'tafseer-ibn-e-kaseer-urdu': { nameAr: 'تفسير ابن كثير (أردو)', authorAr: 'Ibn Kathir (Urdu)', rank: 58 },
  'id-tafsir-as-saadi': { nameAr: 'تفسير السعدي (إندونيسي)', authorAr: 'As-Saadi (Indonesian)', rank: 59 },
};

export const POPULAR_TAFSIR_SLUGS = [
  'ar-tafsir-muyassar',
  'ar-tafsir-ibn-kathir',
  'ar-tafsir-al-tabari',
  'ar-tafseer-al-qurtubi',
  'ar-tafsir-as-saadi',
  'ar-tafseer-tahrir-al-tanwir',
  'ar-tafsir-al-jalalayn',
  'ar-tafsir-al-baghawi',
];

export const FALLBACK_TAFSIR_EDITIONS: TafsirEdition[] = [
  { id: 38, slug: 'ar-tafsir-muyassar', name: 'Tafsir Muyassar', nameAr: 'التفسير الميسر', author_name: 'King Fahad Quran Complex', language_name: 'arabic', rank: 1 },
  { id: 22, slug: 'ar-tafsir-ibn-kathir', name: 'Tafsir Ibn Kathir', nameAr: 'تفسير ابن كثير', author_name: 'Hafiz Ibn Kathir', language_name: 'arabic', rank: 2 },
  { id: 37, slug: 'ar-tafsir-al-tabari', name: 'Tafsir al-Tabari', nameAr: 'تفسير الطبري (جامع البيان)', author_name: 'Imam al-Tabari', language_name: 'arabic', rank: 3 },
  { id: 23, slug: 'ar-tafseer-al-qurtubi', name: 'Tafseer Al Qurtubi', nameAr: 'تفسير القرطبي (الجامع لأحكام القرآن)', author_name: 'Imam al-Qurtubi', language_name: 'arabic', rank: 4 },
  { id: 308, slug: 'ar-tafsir-as-saadi', name: 'Tafsir As-Saadi', nameAr: 'تفسير السعدي', author_name: 'Sheikh Abdur-Rahman as-Saadi', language_name: 'arabic', rank: 5 },
  { id: 25, slug: 'ar-tafseer-tahrir-al-tanwir', name: 'Tafsir al-Tahrir wa al-Tanwir', nameAr: 'التحرير والتنوير', author_name: 'Muhammad al-Tahir Ibn Ashur', language_name: 'arabic', rank: 7 },
  { id: 523, slug: 'ar-tafsir-al-jalalayn', name: 'Tafsir Jalalayn', nameAr: 'تفسير الجلالين', author_name: 'Al-Mahalli & As-Suyuti', language_name: 'arabic', rank: 8 },
  { id: 27, slug: 'ar-tafsir-al-baghawi', name: 'Tafseer Al-Baghawi', nameAr: 'تفسير البغوي (معالم التنزيل)', author_name: 'Imam al-Baghawi', language_name: 'arabic', rank: 9 },
  { id: 26, slug: 'ar-tafsir-al-wasit', name: 'Tafsir Al Wasit', nameAr: 'التفسير الوسيط', author_name: 'Muhammad Sayyid Tantawi', language_name: 'arabic', rank: 10 },
  { id: 488, slug: 'tafsir-al-razi', name: 'Tafsir Al-Razi', nameAr: 'تفسير الرازي (مفاتيح الغيب)', author_name: 'Fakhr al-Din al-Razi', language_name: 'arabic', rank: 11 },
  { id: 494, slug: 'fath-al-qadir-al-shawkani', name: 'Fath Al-Qadir Al-Shawkani', nameAr: 'فتح القدير', author_name: 'Imam al-Shawkani', language_name: 'arabic', rank: 12 },
  { id: 525, slug: 'adwa-al-bayan', name: 'Adwa\' Al-Bayan', nameAr: 'أضواء البيان', author_name: 'Imam al-Shinqiti', language_name: 'arabic', rank: 13 },
  { id: 35, slug: 'en-tafisr-ibn-kathir', name: 'Tafsir Ibn Kathir (English)', nameAr: 'تفسير ابن كثير (إنجليزي)', author_name: 'Hafiz Ibn Kathir', language_name: 'english', rank: 50 },
  { id: 34, slug: 'en-tafsir-maarif-ul-quran', name: 'Maarif-ul-Quran (English)', nameAr: 'معارف القرآن (إنجليزي)', author_name: 'Mufti Muhammad Shafi', language_name: 'english', rank: 51 },
];

export const LANGUAGE_LABELS_AR: Record<string, string> = {
  all: 'كل اللغات',
  arabic: 'العربية',
  english: 'الإنجليزية',
  urdu: 'الأردية',
  french: 'الفرنسية',
  turkish: 'التركية',
  indonesian: 'الإندونيسية',
  russian: 'الروسية',
  bengali: 'البنغالية',
  persian: 'الفارسية',
  spanish: 'الإسبانية',
  italian: 'الإيطالية',
  japanese: 'اليابانية',
  chinese: 'الصينية',
  kurdish: 'الكردية',
  bosnian: 'البوسنية',
  albanian: 'الألبانية',
  malayalam: 'المالايالامية',
  hindi: 'الهندية',
};

/**
 * Strips leading UTF-8 BOM and removes the duplicated Bismillah prefix from Ayah 1
 * on all Surahs except Al-Fatihah (1, where Bismillah is Ayah 1) and At-Tawbah (9, no Bismillah).
 */
export function stripBomAndBismillah(text: string, surahNumber: number, ayahNumber: number): string {
  const cleaned = text.replace(/^\uFEFF/, '').trim();
  if (surahNumber === 1 || surahNumber === 9 || ayahNumber !== 1) {
    return cleaned;
  }
  if (cleaned.startsWith(BISMILLAH_TEXT)) {
    return cleaned.slice(BISMILLAH_TEXT.length).trim();
  }
  // Fallback check ignoring diacritics variations at start of Ayah 1 (e.g. standard vs Uthmani spaces)
  const bismillahAlt = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
  if (cleaned.startsWith(bismillahAlt)) {
    return cleaned.slice(bismillahAlt.length).trim();
  }
  return cleaned;
}

/**
 * Converts ASCII digits to Eastern Arabic-Indic digits for ornate Mushaf ayah markers (e.g. ﴿١﴾).
 */
export function toArabicDigits(num: number): string {
  if (!Number.isFinite(num)) return '';
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(Math.floor(Math.abs(num)))
    .split('')
    .map((ch) => map[Number(ch)] ?? ch)
    .join('');
}

/**
 * Clamps any Mushaf page input to valid range 1..604.
 */
export function normalizePageNumber(page: number): number {
  if (!Number.isFinite(page)) return 1;
  return Math.min(TOTAL_QURAN_PAGES, Math.max(1, Math.round(page)));
}

/**
 * Determines whether a Tafsir edition's content language is RTL.
 */
export function isTafsirRtl(languageName: string): boolean {
  const lang = languageName.trim().toLowerCase();
  return ['arabic', 'urdu', 'persian', 'kurdish', 'pashto', 'uighur', 'hebrew'].includes(lang);
}

/**
 * Normalizes, enriches with Arabic titles, deduplicates by slug, and sorts Tafsirs
 * with the most popular classical works pinned first.
 */
export function curateAndSortTafsirs(editions: TafsirEdition[], preferArabic = true): TafsirEdition[] {
  const seen = new Set<string>();
  const enriched: TafsirEdition[] = [];

  for (const raw of editions) {
    if (!raw || !raw.slug || seen.has(raw.slug)) continue;
    seen.add(raw.slug);

    const curated = CURATED_TAFSIR_META[raw.slug];
    const langNormalized = (raw.language_name || 'other').trim().toLowerCase();

    enriched.push({
      ...raw,
      language_name: langNormalized,
      nameAr: curated?.nameAr || raw.nameAr,
      author_name: curated && preferArabic ? curated.authorAr : raw.author_name || raw.name,
      rank: curated?.rank ?? (langNormalized === 'arabic' ? 100 : langNormalized === 'english' ? 200 : 300),
    });
  }

  return enriched.sort((a, b) => {
    const rankA = a.rank ?? 999;
    const rankB = b.rank ?? 999;
    if (rankA !== rankB) return rankA - rankB;
    if (preferArabic) {
      const aAr = a.language_name === 'arabic' ? 0 : 1;
      const bAr = b.language_name === 'arabic' ? 0 : 1;
      if (aAr !== bAr) return aAr - bAr;
    }
    return (a.nameAr || a.name).localeCompare(b.nameAr || b.name);
  });
}

/**
 * Filters Tafsirs by language ('all' or lowercase language name) and search query.
 */
export function filterTafsirs(
  editions: TafsirEdition[],
  query: string,
  languageFilter: string
): TafsirEdition[] {
  const q = query.trim().toLowerCase();
  const lang = languageFilter.trim().toLowerCase();

  return editions.filter((ed) => {
    if (lang && lang !== 'all' && ed.language_name.toLowerCase() !== lang) {
      return false;
    }
    if (!q) return true;
    const haystack = [ed.name, ed.nameAr || '', ed.author_name || '', ed.slug, ed.language_name]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

/**
 * Filters Surahs by number, Arabic name (stripping diacritics for forgiving search),
 * Latin name, English meaning, or revelation type.
 */
export function stripArabicDiacritics(input: string): string {
  return input
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[ٱأإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

export function filterSurahs(
  surahs: QuranSurahMeta[],
  query: string,
  revelationFilter: 'all' | 'Meccan' | 'Medinan'
): QuranSurahMeta[] {
  const rawQ = query.trim().toLowerCase();
  const normQ = stripArabicDiacritics(rawQ);

  return surahs.filter((s) => {
    if (revelationFilter !== 'all' && s.revelationType !== revelationFilter) {
      return false;
    }
    if (!rawQ) return true;
    if (String(s.number) === rawQ) return true;
    const normAr = stripArabicDiacritics(s.name).toLowerCase();
    return (
      normAr.includes(normQ) ||
      s.name.toLowerCase().includes(rawQ) ||
      s.englishName.toLowerCase().includes(rawQ) ||
      s.englishNameTranslation.toLowerCase().includes(rawQ)
    );
  });
}

/**
 * Splits Tafsir text into clean, safe plain-text paragraphs (no raw HTML injection).
 */
export function formatTafsirParagraphs(rawText: string): string[] {
  if (!rawText || typeof rawText !== 'string') return [];
  const cleaned = rawText
    .replace(/^\uFEFF/, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&amp;/gi, '&')
    .trim();

  return cleaned
    .split(/\n{2,}|\r\n\r\n/)
    .map((p) => p.replace(/\n/g, ' ').replace(/\s{2,}/g, ' ').trim())
    .filter(Boolean);
}

/**
 * Builds a clean Surah display name in Arabic without redundant "سورة " duplication.
 */
export function formatSurahTitleAr(rawName: string): string {
  const trimmed = rawName.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('سُورَةُ') || trimmed.startsWith('سورة')) {
    return trimmed;
  }
  return `سورة ${trimmed}`;
}

// ==========================================
// In-Memory Caches & Live API Fetchers
// ==========================================

const surahListCache: { data: QuranSurahMeta[] | null } = { data: null };
const surahContentCache = new Map<number, QuranSurahContent>();
const pageContentCache = new Map<number, QuranPageContent>();
export interface RiwayahReciter {
  id: string;
  nameAr: string;
  nameEn: string;
  riwayahId: 'hafs' | 'warsh' | 'qalun' | 'duri' | 'shubah';
  riwayahNameAr: string;
  riwayahNameEn: string;
  qiraahAr: string;
  qiraahEn: string;
  subtextAr: string;
  subtextEn: string;
}

export interface QuranRiwayahMeta {
  id: 'hafs' | 'warsh' | 'qalun' | 'duri' | 'shubah';
  nameAr: string;
  nameEn: string;
  qiraahAr: string;
  qiraahEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

export const QURAN_RIWAYAHS: QuranRiwayahMeta[] = [
  {
    id: 'hafs',
    nameAr: 'حفص عن عاصم',
    nameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم بن أبي النَّجود الكوفي',
    qiraahEn: 'Recitation of Asim of Kufa',
    descriptionAr: 'الرواية الأكثر انتشاراً وشهرة في العالم الإسلامي والمشارق.',
    descriptionEn: 'The most widespread recitation across the Muslim world today.',
  },
  {
    id: 'warsh',
    nameAr: 'ورش عن نافع',
    nameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع بن عبد الرحمن المدني',
    qiraahEn: "Recitation of Nafi' of Medina",
    descriptionAr: 'الرواية السائدة في دول المغرب العربي (تونس، الجزائر، المغرب، موريتانيا) وغرب إفريقيا.',
    descriptionEn: 'Prevalent across the Maghreb (Morocco, Algeria, Mauritania) and West Africa.',
  },
  {
    id: 'qalun',
    nameAr: 'قالون عن نافع',
    nameEn: "Qalun 'an Nafi'",
    qiraahAr: 'قراءة نافع بن عبد الرحمن المدني',
    qiraahEn: "Recitation of Nafi' of Medina",
    descriptionAr: 'الرواية المشهورة المعتمدة في تونس وليبيا وأجزاء من تشاد وإفريقيا.',
    descriptionEn: 'Widely recited and taught in Tunisia, Libya, and North Africa.',
  },
  {
    id: 'duri',
    nameAr: 'الدوري عن أبي عمرو',
    nameEn: "Al-Duri 'an Abi 'Amr",
    qiraahAr: 'قراءة أبي عمرو بن العلاء البصري',
    qiraahEn: "Recitation of Abu 'Amr of Basra",
    descriptionAr: 'الرواية المنتشرة في السودان والصومال وشرق إفريقيا وحضرموت.',
    descriptionEn: 'Common in Sudan, Somalia, East Africa, and Yemen.',
  },
  {
    id: 'shubah',
    nameAr: 'شعبة عن عاصم',
    nameEn: "Shu'bah 'an 'Asim",
    qiraahAr: 'قراءة عاصم بن أبي النَّجود الكوفي',
    qiraahEn: 'Recitation of Asim of Kufa',
    descriptionAr: 'الرواية الثانية عن الإمام عاصم، تحظى بعناية كبار الحفاظ والمدارس القرآنية.',
    descriptionEn: 'The second primary transmission of Imam Asim studied by specialized Qurra.',
  },
];

export const RIWAYAH_RECITERS: RiwayahReciter[] = [
  {
    id: 'ar.alafasy',
    nameAr: 'مشاري راشد العفاسي',
    nameEn: 'Mishary Rashid Alafasy',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'مرتل متقن - الكويت',
    subtextEn: 'Murattal - Kuwait',
  },
  {
    id: 'ar.husary',
    nameAr: 'محمود خليل الحصري',
    nameEn: 'Mahmoud Khalil Al-Husary',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'شيخ عموم المقارئ المصرية - أصل الترتيل المتقن',
    subtextEn: 'Dean of Egyptian Reciters - Benchmark Tajwid',
  },
  {
    id: 'ar.abdulbasitmurattal',
    nameAr: 'عبد الباسط عبد الصمد (مرتل)',
    nameEn: 'Abdulbasit Abdulsamad (Murattal)',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'الصوت الذهبي - مصر',
    subtextEn: 'Golden Voice - Egypt',
  },
  {
    id: 'ar.minshawi',
    nameAr: 'محمد صديق المنشاوي (مرتل)',
    nameEn: 'Muhammad Siddiq Al-Minshawi',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'الصوت الخاشع الباكي - مصر',
    subtextEn: 'Moving & Reverent - Egypt',
  },
  {
    id: 'ar.hudhaify',
    nameAr: 'علي بن عبد الرحمن الحذيفي',
    nameEn: 'Ali Abdur-Rahman Al-Hudhaify',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'إمام وخطيب المسجد النبوي الشريف',
    subtextEn: "Imam of the Prophet's Mosque",
  },
  {
    id: 'ar.omaralkazabri',
    nameAr: 'عمر القزابري',
    nameEn: 'Omar Al-Qazabri',
    riwayahId: 'warsh',
    riwayahNameAr: 'ورش عن نافع',
    riwayahNameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'إمام مسجد الحسن الثاني بالدار البيضاء - المغرب',
    subtextEn: 'Imam of Hassan II Mosque - Morocco',
  },
  {
    id: 'ar.yassenaljazairi',
    nameAr: 'ياسين الجزائري',
    nameEn: 'Yassen Al-Jazairi',
    riwayahId: 'warsh',
    riwayahNameAr: 'ورش عن نافع',
    riwayahNameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'ترتيل جزائري مغاربي متقن برواية ورش من طريق الأزرق',
    subtextEn: 'Algerian transmission via Al-Azraq',
  },
  {
    id: 'ar.muhammadalaalimaldokali',
    nameAr: 'محمد العالم الدوكالي',
    nameEn: 'Muhammad Al-Alim Al-Dokali',
    riwayahId: 'qalun',
    riwayahNameAr: 'قالون عن نافع',
    riwayahNameEn: "Qalun 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'أشهر مصحف مرتل مسجل برواية قالون عن نافع',
    subtextEn: 'The most renowned recorded Qalun recitation',
  },
  {
    id: 'ar.muftahalsaltany',
    nameAr: 'مفتاح السلطني',
    nameEn: 'Muftah Al-Saltany',
    riwayahId: 'duri',
    riwayahNameAr: 'الدوري عن أبي عمرو',
    riwayahNameEn: "Al-Duri 'an Abi 'Amr",
    qiraahAr: 'قراءة أبي عمرو البصري',
    qiraahEn: "Abu 'Amr al-Basri",
    subtextAr: 'تلاوة مجودة برواية الدوري عن أبي عمرو البصري',
    subtextEn: 'Renowned recitation according to Al-Duri',
  },
  {
    id: 'ar.husarymujawwad',
    nameAr: 'محمود خليل الحصري (المجود)',
    nameEn: 'Al-Husary (Mujawwad - Classical)',
    riwayahId: 'shubah',
    riwayahNameAr: 'شعبة عن عاصم',
    riwayahNameEn: "Shu'bah 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'تلاوة تعليمية مجودة عالية الدقة والضبط',
    subtextEn: 'Classical high-precision Mujawwad recitation',
  },
];

const surahAudioCache = new Map<string, Record<number, string>>();
const tafsirEditionsCache: { data: TafsirEdition[] | null } = { data: null };
const tafsirSurahCache = new Map<string, TafsirAyahEntry[]>();

export async function fetchAllSurahs(signal?: AbortSignal): Promise<QuranSurahMeta[]> {
  if (surahListCache.data) return surahListCache.data;
  const res = await fetch(`${ALQURAN_BASE}/surah`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (!Array.isArray(json?.data) || json.data.length === 0) {
    throw new Error('Invalid surah list response');
  }
  surahListCache.data = json.data as QuranSurahMeta[];
  return surahListCache.data;
}

export async function fetchSurahContent(
  surahNumber: number,
  signal?: AbortSignal
): Promise<QuranSurahContent> {
  const num = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, Math.round(surahNumber)));
  const cached = surahContentCache.get(num);
  if (cached) return cached;

  const res = await fetch(`${ALQURAN_BASE}/surah/${num}/editions/quran-uthmani,en.sahih`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const arabicEdition = json?.data?.[0];
  const englishEdition = json?.data?.[1];

  if (!arabicEdition || !Array.isArray(arabicEdition.ayahs)) {
    throw new Error('Invalid surah response');
  }

  const meta: QuranSurahMeta = {
    number: arabicEdition.number,
    name: arabicEdition.name,
    englishName: arabicEdition.englishName,
    englishNameTranslation: arabicEdition.englishNameTranslation,
    numberOfAyahs: arabicEdition.numberOfAyahs,
    revelationType: arabicEdition.revelationType === 'Medinan' ? 'Medinan' : 'Meccan',
  };

  const ayahs: QuranAyah[] = arabicEdition.ayahs.map((a: any, idx: number) => ({
    number: a.number,
    numberInSurah: a.numberInSurah,
    surahNumber: meta.number,
    surahNameAr: meta.name,
    surahNameEn: meta.englishName,
    text: stripBomAndBismillah(String(a.text || ''), meta.number, a.numberInSurah),
    translation: englishEdition?.ayahs?.[idx]?.text || '',
    juz: a.juz,
    page: a.page,
    hizbQuarter: a.hizbQuarter,
    sajda: Boolean(a.sajda),
  }));

  const content: QuranSurahContent = { meta, ayahs };
  surahContentCache.set(num, content);
  return content;
}

export async function fetchPageContent(
  pageNumber: number,
  signal?: AbortSignal
): Promise<QuranPageContent> {
  const page = normalizePageNumber(pageNumber);
  const cached = pageContentCache.get(page);
  if (cached) return cached;

  const [arRes, enRes] = await Promise.all([
    fetch(`${ALQURAN_BASE}/page/${page}/quran-uthmani`, { signal }),
    fetch(`${ALQURAN_BASE}/page/${page}/en.sahih`, { signal }).catch(() => null),
  ]);

  if (!arRes.ok) throw new Error(`HTTP ${arRes.status}`);
  const arJson = await arRes.json();
  const enJson = enRes && enRes.ok ? await enRes.json().catch(() => null) : null;

  const rawAyahs = arJson?.data?.ayahs;
  if (!Array.isArray(rawAyahs) || rawAyahs.length === 0) {
    throw new Error('Invalid page response');
  }

  const surahSet = new Set<number>();
  const ayahs: QuranAyah[] = rawAyahs.map((a: any, idx: number) => {
    const sNum = Number(a.surah?.number || 1);
    surahSet.add(sNum);
    return {
      number: a.number,
      numberInSurah: a.numberInSurah,
      surahNumber: sNum,
      surahNameAr: a.surah?.name || '',
      surahNameEn: a.surah?.englishName || '',
      text: stripBomAndBismillah(String(a.text || ''), sNum, a.numberInSurah),
      translation: enJson?.data?.ayahs?.[idx]?.text || '',
      juz: a.juz,
      page: a.page || page,
      hizbQuarter: a.hizbQuarter,
      sajda: Boolean(a.sajda),
    };
  });

  const content: QuranPageContent = {
    page,
    ayahs,
    surahNumbers: Array.from(surahSet),
    juz: ayahs[0]?.juz || 1,
  };
  pageContentCache.set(page, content);
  return content;
}

export async function fetchSurahAudioUrls(
  surahNumber: number,
  editionIdentifier = 'ar.alafasy',
  signal?: AbortSignal
): Promise<Record<number, string>> {
  const num = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, Math.round(surahNumber)));
  const edition = (editionIdentifier || 'ar.alafasy').trim();
  const cacheKey = `${edition}:${num}`;
  const cached = surahAudioCache.get(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(`${ALQURAN_BASE}/surah/${num}/${encodeURIComponent(edition)}`, { signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const map: Record<number, string> = {};
    if (Array.isArray(json?.data?.ayahs)) {
      for (const a of json.data.ayahs) {
        if (typeof a.audio === 'string' && a.audio.startsWith('https://')) {
          map[a.numberInSurah] = a.audio;
        }
      }
    }
    surahAudioCache.set(cacheKey, map);
    return map;
  } catch (err) {
    if (edition !== 'ar.alafasy') {
      return fetchSurahAudioUrls(num, 'ar.alafasy', signal);
    }
    throw err;
  }
}

export async function fetchTafsirEditions(
  preferArabic = true,
  signal?: AbortSignal
): Promise<TafsirEdition[]> {
  if (tafsirEditionsCache.data) return tafsirEditionsCache.data;
  const res = await fetch(`${TAFSIR_CDN_BASE}/editions.json`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (!Array.isArray(json) || json.length === 0) {
    throw new Error('Invalid tafsir catalog response');
  }
  tafsirEditionsCache.data = curateAndSortTafsirs(json as TafsirEdition[], preferArabic);
  return tafsirEditionsCache.data;
}

export async function fetchSurahTafsir(
  slug: string,
  surahNumber: number,
  signal?: AbortSignal
): Promise<TafsirAyahEntry[]> {
  const safeSlug = slug.trim();
  const num = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, Math.round(surahNumber)));
  const cacheKey = `${safeSlug}:${num}`;
  const cached = tafsirSurahCache.get(cacheKey);
  if (cached) return cached;

  const res = await fetch(`${TAFSIR_CDN_BASE}/${encodeURIComponent(safeSlug)}/${num}.json`, {
    signal,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const list: TafsirAyahEntry[] = Array.isArray(json)
    ? json
    : Array.isArray(json?.ayahs)
      ? json.ayahs
      : [];
  tafsirSurahCache.set(cacheKey, list);
  return list;
}
