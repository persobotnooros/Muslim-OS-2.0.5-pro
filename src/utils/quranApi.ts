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
export type QuranRiwayahId =
  | 'hafs'
  | 'warsh'
  | 'qalun'
  | 'duri'
  | 'susi'
  | 'shubah'
  | 'ibn_kathir'
  | 'khalaf'
  | 'ibn_amir'
  | 'kisai'
  | 'yaqub';

export interface RiwayahReciter {
  id: string;
  nameAr: string;
  nameEn: string;
  riwayahId: QuranRiwayahId;
  riwayahNameAr: string;
  riwayahNameEn: string;
  qiraahAr: string;
  qiraahEn: string;
  subtextAr: string;
  subtextEn: string;
  /** Guaranteed complete 114-Surah HTTPS directory (001.mp3 .. 114.mp3) */
  surahServerUrl: string;
  /** Optional AlQuran Cloud ayah-by-ayah edition identifier (verified audio support) */
  ayahAudioEdition?: string;
  /** Optional EveryAyah per-ayah HTTPS directory (SSSAAA.mp3) */
  everyAyahBaseUrl?: string;
}

export interface QuranRiwayahMeta {
  id: QuranRiwayahId;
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
    descriptionAr: 'الرواية الأكثر انتشاراً وشهرة في العالم الإسلامي والمشارق (114 سورة + تلاوة آية بآية).',
    descriptionEn: 'The most widespread recitation across the Muslim world (all 114 Surahs + verse-by-verse).',
  },
  {
    id: 'warsh',
    nameAr: 'ورش عن نافع',
    nameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع بن عبد الرحمن المدني',
    qiraahEn: "Recitation of Nafi' of Medina",
    descriptionAr: 'الرواية السائدة في دول المغرب العربي وغرب إفريقيا (114 سورة + تلاوة آية بآية).',
    descriptionEn: 'Prevalent across the Maghreb and West Africa (all 114 Surahs + verse-by-verse).',
  },
  {
    id: 'qalun',
    nameAr: 'قالون عن نافع',
    nameEn: "Qalun 'an Nafi'",
    qiraahAr: 'قراءة نافع بن عبد الرحمن المدني',
    qiraahEn: "Recitation of Nafi' of Medina",
    descriptionAr: 'الرواية المعتمدة في تونس وليبيا وأجزاء من إفريقيا (114 سورة كاملة).',
    descriptionEn: 'Widely recited and taught in Tunisia, Libya, and North Africa (all 114 Surahs).',
  },
  {
    id: 'duri',
    nameAr: 'الدوري عن أبي عمرو',
    nameEn: "Al-Duri 'an Abi 'Amr",
    qiraahAr: 'قراءة أبي عمرو بن العلاء البصري',
    qiraahEn: "Recitation of Abu 'Amr of Basra",
    descriptionAr: 'الرواية المنتشرة في السودان والصومال وشرق إفريقيا وحضرموت (114 سورة كاملة).',
    descriptionEn: 'Common in Sudan, Somalia, East Africa, and Yemen (all 114 Surahs).',
  },
  {
    id: 'susi',
    nameAr: 'السوسي عن أبي عمرو',
    nameEn: "Al-Susi 'an Abi 'Amr",
    qiraahAr: 'قراءة أبي عمرو بن العلاء البصري',
    qiraahEn: "Recitation of Abu 'Amr of Basra",
    descriptionAr: 'الرواية الثانية عن الإمام أبي عمرو البصري وتتميز بالإدغام الكبير (114 سورة كاملة).',
    descriptionEn: "Second transmission of Abu 'Amr al-Basri known for major assimilation rules (all 114 Surahs).",
  },
  {
    id: 'shubah',
    nameAr: 'شعبة عن عاصم',
    nameEn: "Shu'bah 'an 'Asim",
    qiraahAr: 'قراءة عاصم بن أبي النَّجود الكوفي',
    qiraahEn: 'Recitation of Asim of Kufa',
    descriptionAr: 'الرواية الثانية عن الإمام عاصم الكوفي (114 سورة كاملة).',
    descriptionEn: 'The second primary transmission of Imam Asim of Kufa (all 114 Surahs).',
  },
  {
    id: 'ibn_kathir',
    nameAr: 'البزي وقنبل عن ابن كثير',
    nameEn: 'Ibn Kathir (Al-Bazzi & Qunbul)',
    qiraahAr: 'قراءة عبد الله بن كثير المكي',
    qiraahEn: 'Recitation of Ibn Kathir of Mecca',
    descriptionAr: 'قراءة أهل مكة المكرمة بروايتي البزي وقنبل (114 سورة كاملة).',
    descriptionEn: 'Meccan canonical Qiraah via Al-Bazzi and Qunbul (all 114 Surahs).',
  },
  {
    id: 'khalaf',
    nameAr: 'خلف وخلاد عن حمزة',
    nameEn: "Hamzah (Khalaf & Khallad)",
    qiraahAr: 'قراءة حمزة بن حبيب الزيات الكوفي',
    qiraahEn: 'Recitation of Hamzah al-Kufi',
    descriptionAr: 'قراءة الإمام حمزة الكوفي بروايتي خلف وخلاد (114 سورة كاملة).',
    descriptionEn: 'Canonical Qiraah of Hamzah al-Kufi via Khalaf & Khallad (all 114 Surahs).',
  },
  {
    id: 'ibn_amir',
    nameAr: 'هشام وابن ذكوان عن ابن عامر',
    nameEn: "Ibn 'Amir (Hisham & Ibn Dhakwan)",
    qiraahAr: 'قراءة عبد الله بن عامر الشامي',
    qiraahEn: "Recitation of Ibn 'Amir of Damascus",
    descriptionAr: 'قراءة أهل الشام بروايتي هشام وابن ذكوان (114 سورة كاملة).',
    descriptionEn: "Levantine canonical Qiraah of Ibn 'Amir al-Shami (all 114 Surahs).",
  },
  {
    id: 'kisai',
    nameAr: 'أبو الحارث والدوري عن الكسائي',
    nameEn: 'Al-Kisai (Abu al-Harith & Al-Duri)',
    qiraahAr: 'قراءة علي بن حمزة الكسائي الكوفي',
    qiraahEn: 'Recitation of Imam Al-Kisai',
    descriptionAr: 'قراءة الإمام الكسائي سابع القراء السبعة بالإمالة (114 سورة كاملة).',
    descriptionEn: 'Seventh canonical Qiraah via Abu al-Harith & Al-Duri (all 114 Surahs).',
  },
  {
    id: 'yaqub',
    nameAr: 'رويس وروح عن يعقوب الحضرمي',
    nameEn: "Ya'qub al-Hadrami",
    qiraahAr: 'قراءة يعقوب بن إسحاق الحضرمي البصري',
    qiraahEn: "Recitation of Ya'qub al-Basri",
    descriptionAr: 'أحد القراء العشرة المشهورين في القراءات المتواترة (114 سورة كاملة).',
    descriptionEn: "Canonical Ten Qira'at transmission of Imam Ya'qub al-Hadrami (all 114 Surahs).",
  },
];

export const RIWAYAH_RECITERS: RiwayahReciter[] = [
  // HAFS 'AN 'ASIM
  {
    id: 'ar.alafasy',
    nameAr: 'مشاري راشد العفاسي',
    nameEn: 'Mishary Rashid Alafasy',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'مرتل متقن - الكويت • 114 سورة + آية بآية',
    subtextEn: 'Murattal - Kuwait • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/',
    ayahAudioEdition: 'ar.alafasy',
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
    subtextAr: 'شيخ عموم المقارئ المصرية • 114 سورة + آية بآية',
    subtextEn: 'Dean of Egyptian Reciters • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/',
    ayahAudioEdition: 'ar.husary',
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
    subtextAr: 'الصوت الذهبي - مصر • 114 سورة + آية بآية',
    subtextEn: 'Golden Voice - Egypt • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/',
    ayahAudioEdition: 'ar.abdulbasitmurattal',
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
    subtextAr: 'الصوت الخاشع الباكي - مصر • 114 سورة + آية بآية',
    subtextEn: 'Moving & Reverent - Egypt • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/',
    ayahAudioEdition: 'ar.minshawi',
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
    subtextAr: 'إمام المسجد النبوي الشريف • 114 سورة + آية بآية',
    subtextEn: "Imam of the Prophet's Mosque • 114 Surahs + Ayah",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/',
    ayahAudioEdition: 'ar.hudhaify',
  },
  {
    id: 'ar.mahermuaiqly',
    nameAr: 'ماهر المعيقلي',
    nameEn: 'Maher Al-Muaiqly',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'إمام المسجد الحرام - مكة • 114 سورة + آية بآية',
    subtextEn: 'Imam of Grand Mosque Mecca • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',
    ayahAudioEdition: 'ar.mahermuaiqly',
  },
  {
    id: 'ar.abdurrahmaansudais',
    nameAr: 'عبد الرحمن السديس',
    nameEn: 'Abdur-Rahman As-Sudais',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'إمام الحرم المكي • 114 سورة + آية بآية',
    subtextEn: 'Imam of Masjid Al-Haram • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/',
    ayahAudioEdition: 'ar.abdurrahmaansudais',
  },
  {
    id: 'ar.yasser_dosari',
    nameAr: 'ياسر الدوسري',
    nameEn: 'Yasser Al-Dosari',
    riwayahId: 'hafs',
    riwayahNameAr: 'حفص عن عاصم',
    riwayahNameEn: "Hafs 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'إمام المسجد الحرام • 114 سورة كاملة',
    subtextEn: 'Imam of Masjid Al-Haram • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/',
  },

  // WARSH 'AN NAFI'
  {
    id: 'warsh.omar_kazabri',
    nameAr: 'عمر القزابري',
    nameEn: 'Omar Al-Qazabri',
    riwayahId: 'warsh',
    riwayahNameAr: 'ورش عن نافع',
    riwayahNameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'إمام مسجد الحسن الثاني - المغرب • 114 سورة كاملة',
    subtextEn: 'Imam of Hassan II Mosque - Morocco • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/omar-kazabri/r1/',
  },
  {
    id: 'warsh.yassen_jazairi',
    nameAr: 'ياسين الجزائري',
    nameEn: 'Yassen Al-Jazairi',
    riwayahId: 'warsh',
    riwayahNameAr: 'ورش عن نافع',
    riwayahNameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'برواية ورش من طريق الأزرق • 114 سورة + آية بآية',
    subtextEn: 'Warsh via Al-Azraq - Algeria • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/yassen-jazairi/r1/',
    everyAyahBaseUrl: 'https://everyayah.com/data/warsh/warsh_yassin_al_jazaery_64kbps/',
  },
  {
    id: 'warsh.laayoun_kouchi',
    nameAr: 'العيون الكوشي',
    nameEn: 'Al-Ayoun Al-Kouchi',
    riwayahId: 'warsh',
    riwayahNameAr: 'ورش عن نافع',
    riwayahNameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'تلاوة مغربية خاشعة برواية ورش • 114 سورة كاملة',
    subtextEn: 'Moroccan Warsh Recitation • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/laayoun-kouchi/r1/',
  },
  {
    id: 'warsh.abdulbasit',
    nameAr: 'عبد الباسط عبد الصمد (ورش)',
    nameEn: 'Abdulbasit Abdulsamad (Warsh)',
    riwayahId: 'warsh',
    riwayahNameAr: 'ورش عن نافع',
    riwayahNameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'مصحف مرتل برواية ورش • 114 سورة + آية بآية',
    subtextEn: 'Warsh Murattal • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r2/',
    everyAyahBaseUrl: 'https://everyayah.com/data/warsh/warsh_Abdul_Basit_128kbps/',
  },
  {
    id: 'warsh.husary',
    nameAr: 'محمود خليل الحصري (ورش)',
    nameEn: 'Al-Husary (Warsh)',
    riwayahId: 'warsh',
    riwayahNameAr: 'ورش عن نافع',
    riwayahNameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'تلاوة مضبوطة برواية ورش عن نافع • 114 سورة كاملة',
    subtextEn: 'Precision Warsh Recitation • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r3/',
  },
  {
    id: 'warsh.ibrahim_dosari',
    nameAr: 'إبراهيم الدوسري (ورش)',
    nameEn: 'Ibrahim Al-Dosari (Warsh)',
    riwayahId: 'warsh',
    riwayahNameAr: 'ورش عن نافع',
    riwayahNameEn: "Warsh 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'مرتل برواية ورش • 114 سورة + آية بآية',
    subtextEn: 'Warsh Murattal • 114 Surahs + Ayah',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/ibrahim-dosari/r1/',
    everyAyahBaseUrl: 'https://everyayah.com/data/warsh/warsh_ibrahim_aldosary_128kbps/',
  },

  // QALUN 'AN NAFI'
  {
    id: 'qalun.dokali',
    nameAr: 'الدوكالي محمد العالم',
    nameEn: 'Al-Dokali Muhammad Al-Alim',
    riwayahId: 'qalun',
    riwayahNameAr: 'قالون عن نافع',
    riwayahNameEn: "Qalun 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'أشهر مصحف مرتل برواية قالون • 114 سورة كاملة',
    subtextEn: 'Renowned Qalun Recitation - Libya • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/dokali-alim/r1/',
  },
  {
    id: 'qalun.hudhaify',
    nameAr: 'علي بن عبد الرحمن الحذيفي (قالون)',
    nameEn: 'Al-Hudhaify (Qalun)',
    riwayahId: 'qalun',
    riwayahNameAr: 'قالون عن نافع',
    riwayahNameEn: "Qalun 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'برواية قالون عن نافع المدني • 114 سورة كاملة',
    subtextEn: "Qalun 'an Nafi' - Medina • All 114 Surahs",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r2/',
  },
  {
    id: 'qalun.husary',
    nameAr: 'محمود خليل الحصري (قالون)',
    nameEn: 'Al-Husary (Qalun)',
    riwayahId: 'qalun',
    riwayahNameAr: 'قالون عن نافع',
    riwayahNameEn: "Qalun 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'تلاوة تعليمية متقنة برواية قالون • 114 سورة كاملة',
    subtextEn: 'Classical Qalun Precision • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r5/',
  },
  {
    id: 'qalun.tarabulsi',
    nameAr: 'أحمد الطرابلسي (قالون)',
    nameEn: 'Ahmad Al-Tarabulsi (Qalun)',
    riwayahId: 'qalun',
    riwayahNameAr: 'قالون عن نافع',
    riwayahNameEn: "Qalun 'an Nafi'",
    qiraahAr: 'قراءة نافع المدني',
    qiraahEn: "Nafi' al-Madani",
    subtextAr: 'مرتل برواية قالون • 114 سورة كاملة',
    subtextEn: 'Qalun Murattal • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/ahmad-tarabulsi/r1/',
  },

  // AL-DURI 'AN ABI 'AMR
  {
    id: 'duri.husary',
    nameAr: 'محمود خليل الحصري (الدوري)',
    nameEn: 'Al-Husary (Al-Duri)',
    riwayahId: 'duri',
    riwayahNameAr: 'الدوري عن أبي عمرو',
    riwayahNameEn: "Al-Duri 'an Abi 'Amr",
    qiraahAr: 'قراءة أبي عمرو البصري',
    qiraahEn: "Abu 'Amr al-Basri",
    subtextAr: 'المصحف المرتل برواية الدوري • 114 سورة كاملة',
    subtextEn: 'Al-Duri Murattal • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r4/',
  },
  {
    id: 'duri.saltani',
    nameAr: 'مفتاح السلطني (الدوري)',
    nameEn: 'Muftah Al-Saltany (Al-Duri)',
    riwayahId: 'duri',
    riwayahNameAr: 'الدوري عن أبي عمرو',
    riwayahNameEn: "Al-Duri 'an Abi 'Amr",
    qiraahAr: 'قراءة أبي عمرو البصري',
    qiraahEn: "Abu 'Amr al-Basri",
    subtextAr: 'تلاوة متقنة برواية الدوري • 114 سورة كاملة',
    subtextEn: 'Al-Duri Transmission • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/muftah-saltani/r1/',
  },
  {
    id: 'duri.noreen',
    nameAr: 'نورين محمد صديق (الدوري)',
    nameEn: 'Noreen Muhammad Siddiq (Al-Duri)',
    riwayahId: 'duri',
    riwayahNameAr: 'الدوري عن أبي عمرو',
    riwayahNameEn: "Al-Duri 'an Abi 'Amr",
    qiraahAr: 'قراءة أبي عمرو البصري',
    qiraahEn: "Abu 'Amr al-Basri",
    subtextAr: 'الصوت السوداني الخاشع - الدوري • 114 سورة كاملة',
    subtextEn: 'Sudanese Recitation - Al-Duri • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/noreen-siddiq/r1/',
  },

  // AL-SUSI 'AN ABI 'AMR
  {
    id: 'susi.sufi',
    nameAr: 'عبد الرشيد صوفي (السوسي)',
    nameEn: 'Abdulrasheed Sufi (Al-Susi)',
    riwayahId: 'susi',
    riwayahNameAr: 'السوسي عن أبي عمرو',
    riwayahNameEn: "Al-Susi 'an Abi 'Amr",
    qiraahAr: 'قراءة أبي عمرو البصري',
    qiraahEn: "Abu 'Amr al-Basri",
    subtextAr: 'المصحف المرتل برواية السوسي • 114 سورة كاملة',
    subtextEn: 'Al-Susi Murattal • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r2/',
  },

  // SHU'BAH 'AN 'ASIM
  {
    id: 'shubah.hudhaify',
    nameAr: 'علي بن عبد الرحمن الحذيفي (شعبة)',
    nameEn: "Al-Hudhaify (Shu'bah)",
    riwayahId: 'shubah',
    riwayahNameAr: 'شعبة عن عاصم',
    riwayahNameEn: "Shu'bah 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'المصحف المرتل برواية شعبة • 114 سورة كاملة',
    subtextEn: "Shu'bah 'an 'Asim • All 114 Surahs",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r3/',
  },
  {
    id: 'shubah.sufi',
    nameAr: 'عبد الرشيد صوفي (شعبة)',
    nameEn: "Abdulrasheed Sufi (Shu'bah)",
    riwayahId: 'shubah',
    riwayahNameAr: 'شعبة عن عاصم',
    riwayahNameEn: "Shu'bah 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'تلاوة خاشعة برواية شعبة عن عاصم • 114 سورة كاملة',
    subtextEn: "Shu'bah Murattal • All 114 Surahs",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r5/',
  },
  {
    id: 'shubah.deeban',
    nameAr: 'أحمد ديبان (شعبة)',
    nameEn: "Ahmad Deeban (Shu'bah)",
    riwayahId: 'shubah',
    riwayahNameAr: 'شعبة عن عاصم',
    riwayahNameEn: "Shu'bah 'an 'Asim",
    qiraahAr: 'قراءة عاصم الكوفي',
    qiraahEn: 'Asim al-Kufi',
    subtextAr: 'برواية شعبة عن عاصم • 114 سورة كاملة',
    subtextEn: "Shu'bah Recitation • All 114 Surahs",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r2/',
  },

  // IBN KATHIR (AL-BAZZI & QUNBUL)
  {
    id: 'ibnkathir.abdullah',
    nameAr: 'محمد عبد الحكيم العبدالله (البزي وقنبل)',
    nameEn: 'Muhammad Abdullah (Al-Bazzi & Qunbul)',
    riwayahId: 'ibn_kathir',
    riwayahNameAr: 'البزي وقنبل عن ابن كثير',
    riwayahNameEn: 'Ibn Kathir (Al-Bazzi & Qunbul)',
    qiraahAr: 'قراءة ابن كثير المكي',
    qiraahEn: 'Ibn Kathir al-Makki',
    subtextAr: 'جمع روايتي البزي وقنبل عن ابن كثير • 114 سورة كاملة',
    subtextEn: 'Al-Bazzi & Qunbul combined • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/muhammad-abdullah/r1/',
  },
  {
    id: 'ibnkathir.deeban_bazzi',
    nameAr: 'أحمد ديبان (البزي عن ابن كثير)',
    nameEn: 'Ahmad Deeban (Al-Bazzi)',
    riwayahId: 'ibn_kathir',
    riwayahNameAr: 'البزي عن ابن كثير',
    riwayahNameEn: 'Al-Bazzi',
    qiraahAr: 'قراءة ابن كثير المكي',
    qiraahEn: 'Ibn Kathir al-Makki',
    subtextAr: 'رواية البزي عن ابن كثير • 114 سورة كاملة',
    subtextEn: 'Al-Bazzi solo • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r4/',
  },
  {
    id: 'ibnkathir.deeban_qunbul',
    nameAr: 'أحمد ديبان (قنبل عن ابن كثير)',
    nameEn: 'Ahmad Deeban (Qunbul)',
    riwayahId: 'ibn_kathir',
    riwayahNameAr: 'قنبل عن ابن كثير',
    riwayahNameEn: 'Qunbul',
    qiraahAr: 'قراءة ابن كثير المكي',
    qiraahEn: 'Ibn Kathir al-Makki',
    subtextAr: 'رواية قنبل عن ابن كثير • 114 سورة كاملة',
    subtextEn: 'Qunbul solo • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r3/',
  },

  // HAMZAH (KHALAF & KHALLAD)
  {
    id: 'khalaf.sufi',
    nameAr: 'عبد الرشيد صوفي (خلف عن حمزة)',
    nameEn: 'Abdulrasheed Sufi (Khalaf)',
    riwayahId: 'khalaf',
    riwayahNameAr: 'خلف عن حمزة',
    riwayahNameEn: "Khalaf 'an Hamzah",
    qiraahAr: 'قراءة حمزة الزيات الكوفي',
    qiraahEn: 'Hamzah al-Kufi',
    subtextAr: 'برواية خلف عن حمزة • 114 سورة كاملة',
    subtextEn: "Khalaf 'an Hamzah • All 114 Surahs",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r1/',
  },
  {
    id: 'khalaf.saltani_khallad',
    nameAr: 'مفتاح السلطني (خلاد عن حمزة)',
    nameEn: 'Muftah Al-Saltany (Khallad)',
    riwayahId: 'khalaf',
    riwayahNameAr: 'خلاد عن حمزة',
    riwayahNameEn: "Khallad 'an Hamzah",
    qiraahAr: 'قراءة حمزة الزيات الكوفي',
    qiraahEn: 'Hamzah al-Kufi',
    subtextAr: 'برواية خلاد عن حمزة • 114 سورة كاملة',
    subtextEn: "Khallad 'an Hamzah • All 114 Surahs",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/muftah-saltani/r7/',
  },

  // IBN 'AMIR AL-SHAMI
  {
    id: 'ibnamir.saltani_hisham',
    nameAr: 'مفتاح السلطني (هشام عن ابن عامر)',
    nameEn: "Muftah Al-Saltany (Hisham 'an Ibn 'Amir)",
    riwayahId: 'ibn_amir',
    riwayahNameAr: 'هشام عن ابن عامر',
    riwayahNameEn: "Hisham 'an Ibn 'Amir",
    qiraahAr: 'قراءة ابن عامر الشامي',
    qiraahEn: "Ibn 'Amir al-Shami",
    subtextAr: 'رواية هشام عن ابن عامر الشامي • 114 سورة كاملة',
    subtextEn: 'Hisham transmission • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/muftah-saltani/r6/',
  },
  {
    id: 'ibnamir.saltani_dhakwan',
    nameAr: 'مفتاح السلطني (ابن ذكوان عن ابن عامر)',
    nameEn: "Muftah Al-Saltany (Ibn Dhakwan)",
    riwayahId: 'ibn_amir',
    riwayahNameAr: 'ابن ذكوان عن ابن عامر',
    riwayahNameEn: "Ibn Dhakwan 'an Ibn 'Amir",
    qiraahAr: 'قراءة ابن عامر الشامي',
    qiraahEn: "Ibn 'Amir al-Shami",
    subtextAr: 'رواية ابن ذكوان عن ابن عامر الشامي • 114 سورة كاملة',
    subtextEn: 'Ibn Dhakwan transmission • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/muftah-saltani/r5/',
  },

  // AL-KISAI
  {
    id: 'kisai.sufi_harith',
    nameAr: 'عبد الرشيد صوفي (أبو الحارث عن الكسائي)',
    nameEn: 'Abdulrasheed Sufi (Abu al-Harith)',
    riwayahId: 'kisai',
    riwayahNameAr: 'أبو الحارث عن الكسائي',
    riwayahNameEn: 'Abu al-Harith',
    qiraahAr: 'قراءة الكسائي الكوفي',
    qiraahEn: 'Al-Kisai al-Kufi',
    subtextAr: 'رواية أبي الحارث عن الكسائي • 114 سورة كاملة',
    subtextEn: 'Abu al-Harith • All 114 Surahs',
    surahServerUrl: 'https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r7/',
  },
  {
    id: 'kisai.saltani_duri',
    nameAr: 'مفتاح السلطني (الدوري عن الكسائي)',
    nameEn: 'Muftah Al-Saltany (Al-Duri)',
    riwayahId: 'kisai',
    riwayahNameAr: 'الدوري عن الكسائي',
    riwayahNameEn: "Al-Duri 'an Al-Kisai",
    qiraahAr: 'قراءة الكسائي الكوفي',
    qiraahEn: 'Al-Kisai al-Kufi',
    subtextAr: 'رواية الدوري عن الكسائي • 114 سورة كاملة',
    subtextEn: "Al-Duri 'an Al-Kisai • All 114 Surahs",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/muftah-saltani/r2/',
  },

  // YA'QUB AL-HADRAMI
  {
    id: 'yaqub.mazrouei',
    nameAr: 'ياسر المزروعي (رويس وروح عن يعقوب)',
    nameEn: "Yasser Al-Mazrouei (Ya'qub)",
    riwayahId: 'yaqub',
    riwayahNameAr: 'رويس وروح عن يعقوب الحضرمي',
    riwayahNameEn: "Ruways & Rawh 'an Ya'qub",
    qiraahAr: 'قراءة يعقوب الحضرمي البصري',
    qiraahEn: "Ya'qub al-Hadrami",
    subtextAr: 'قراءة يعقوب الحضرمي كاملة • 114 سورة كاملة',
    subtextEn: "Ya'qub Qiraah • All 114 Surahs",
    surahServerUrl: 'https://cdn.mp3quran.net/audio/yasser-mazrouei/r1/',
  },
];

const LEGACY_RECITER_ID_MAP: Record<string, string> = {
  'ar.omaralkazabri': 'warsh.omar_kazabri',
  'ar.yassenaljazairi': 'warsh.yassen_jazairi',
  'ar.muhammadalaalimaldokali': 'qalun.dokali',
  'ar.muftahalsaltany': 'duri.saltani',
  'ar.husarymujawwad': 'shubah.hudhaify',
};

export function getReciterById(reciterId: string): RiwayahReciter {
  const normalized = LEGACY_RECITER_ID_MAP[reciterId] || reciterId;
  return RIWAYAH_RECITERS.find((r) => r.id === normalized) || RIWAYAH_RECITERS[0];
}

export function buildSurahAudioUrl(reciter: RiwayahReciter, surahNumber: number): string {
  const num = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, Math.round(surahNumber)));
  const base = reciter.surahServerUrl.endsWith('/')
    ? reciter.surahServerUrl
    : `${reciter.surahServerUrl}/`;
  return `${base}${String(num).padStart(3, '0')}.mp3`;
}

export function buildEveryAyahUrl(
  baseUrl: string,
  surahNumber: number,
  ayahNumberInSurah: number
): string {
  const sNum = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, Math.round(surahNumber)));
  const aNum = Math.max(1, Math.round(ayahNumberInSurah));
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${base}${String(sNum).padStart(3, '0')}${String(aNum).padStart(3, '0')}.mp3`;
}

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
  reciterOrEditionId = 'ar.alafasy',
  signal?: AbortSignal,
  ayahCount = 286
): Promise<Record<number, string>> {
  const num = Math.min(TOTAL_QURAN_SURAHS, Math.max(1, Math.round(surahNumber)));
  const reciter = RIWAYAH_RECITERS.find((r) => r.id === reciterOrEditionId);
  const cacheKey = `${reciter?.id || reciterOrEditionId}:${num}`;
  const cached = surahAudioCache.get(cacheKey);
  if (cached) return cached;

  // 1. Direct per-ayah directory (e.g. Warsh via EveryAyah.com)
  if (reciter?.everyAyahBaseUrl) {
    const map: Record<number, string> = {};
    const total = Math.max(1, Math.min(286, ayahCount));
    for (let a = 1; a <= total; a++) {
      map[a] = buildEveryAyahUrl(reciter.everyAyahBaseUrl, num, a);
    }
    surahAudioCache.set(cacheKey, map);
    return map;
  }

  // 2. AlQuran Cloud ayah-by-ayah edition
  const edition = reciter ? reciter.ayahAudioEdition : reciterOrEditionId.trim();
  if (!edition) {
    // Reciter uses complete 114-Surah MP3 recitations via buildSurahAudioUrl(reciter, num)
    return {};
  }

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
  if (Object.keys(map).length > 0) {
    surahAudioCache.set(cacheKey, map);
  }
  return map;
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
