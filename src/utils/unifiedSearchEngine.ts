import { SURAHS } from '../data/islamicData';
import { SHAMELA_HADITHS, SHAMELA_BOOKS } from '../data/shamelaHadiths';
import { ARBAEEN_HADITHS } from '../data/arbaeenData';
import { FIQH_TOPICS } from '../data/fiqhData';
import { FAMILY_GUIDE_TOPICS } from '../data/familyGuideData';
import { AQIDAH_CHAPTERS, AQIDAH_VERSES, AQIDAH_HADITHS } from '../data/aqidahData';
import { QURAN_SCIENCES_CHAPTERS } from '../data/quranSciencesEncyclopediaData';
import { MASAHIF_DIRECTORY } from '../data/masahifDirectoryData';
import { TAJWEED_CHAPTERS } from '../data/tajweedData';
import { MUTUN_LIBRARY } from '../data/mutunData';
import { NAHW_AJURRUMIYYAH_CHAPTERS } from '../data/nahwData';
import { SARF_CHAPTERS } from '../data/sarfData';
import { BALAGHAH_CHAPTERS } from '../data/balaghahData';
import { ARUD_CHAPTERS } from '../data/arudData';
import { VERIFIED_BASE_BOOKS } from './studentLibraryService';
import { ISLAMIC_SCHOLARS } from '../data/islamicScholarsData';
import { ISLAMIC_SCIENCES_NODES } from '../data/islamicSciencesTreeData';
import { ATLAS_LOCATIONS } from '../data/islamicAtlasData';

export type SearchDomain =
  | 'all'
  | 'quran_tafsir'
  | 'hadith'
  | 'fiqh_family'
  | 'aqidah'
  | 'quran_sciences'
  | 'arabic_language'
  | 'mutun_library'
  | 'scholars_atlas';

export interface UnifiedSearchResult {
  id: string;
  domain: Exclude<SearchDomain, 'all'>;
  domainLabelAr: string;
  domainLabelEn: string;
  titleAr: string;
  titleEn?: string;
  primaryTextAr: string;
  commentaryAr: string;
  bookTitleAr: string;
  authorAr: string;
  citationNoteAr: string;
  editionOrSectionAr?: string;
  targetTab: string;
  focusId?: string;
  matchedTerms: string[];
  score: number;
}

export const SEARCH_DOMAIN_OPTIONS: Array<{ id: SearchDomain; labelAr: string; labelEn: string }> = [
  { id: 'all', labelAr: 'كل العلوم والمصادر', labelEn: 'All Islamic Corpora' },
  { id: 'quran_tafsir', labelAr: 'القرآن والتفسير', labelEn: 'Quran & Tafsir' },
  { id: 'hadith', labelAr: 'الحديث وشروحه', labelEn: 'Hadith & Commentaries' },
  { id: 'fiqh_family', labelAr: 'الفقه والأسرة (5 مذاهب)', labelEn: 'Fiqh & Family' },
  { id: 'aqidah', labelAr: 'العقيدة الإسلامية', labelEn: 'Creed (Aqidah)' },
  { id: 'quran_sciences', labelAr: 'علوم القرآن والمصاحف والتجويد', labelEn: 'Quran Sciences & Tajweed' },
  { id: 'arabic_language', labelAr: 'اللغة العربية (نحو/صرف/بلاغة/عروض)', labelEn: 'Arabic Language' },
  { id: 'mutun_library', labelAr: 'المتون ومكتبة الطالب', labelEn: 'Mutun & Books' },
  { id: 'scholars_atlas', labelAr: 'الأعلام والشجرة والأطلس', labelEn: 'Scholars, Tree & Atlas' },
];

/**
 * Arabic normalization stripping tashkeel, tatweel, unifying hamzat/alif/ta-marbutah/ya.
 */
export function normalizeArabicText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // diacritics & tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Semantic & morphological Arabic synonym expansion dictionary for Islamic concepts.
 */
const ARABIC_SEMANTIC_SYNONYMS: Record<string, string[]> = {
  زواج: ['نكاح', 'خطبة', 'صداق', 'مهر', 'عقد', 'اسرة'],
  نكاح: ['زواج', 'خطبه', 'مهر', 'عقد', 'ولي'],
  طلاق: ['خلع', 'فسخ', 'عده', 'رجعه', 'فراق', 'شجار'],
  عدة: ['طلاق', 'وفاه', 'تربص', 'قروء'],
  ميراث: ['فرائض', 'تركه', 'عول', 'رد', 'وصيه', 'انصبه'],
  وصية: ['ميراث', 'تركه', 'ايصاء', 'ثلاث', 'ثالث'],
  وحي: ['تنزيل', 'جبريل', 'نزل', 'اقرا', 'تنجيم'],
  نسخ: ['ناسخ', 'منسوخ', 'نواسخ', 'رفع حكم'],
  قراءات: ['روايه', 'ورش', 'قالون', 'حفص', 'شاطبيه', 'احرف سبعه', 'تجوييد'],
  رسم: ['عثماني', 'ضبط', 'نقط', 'وقف', 'مصحف'],
  تفسير: ['تاويل', 'تدبر', 'اسباب النزول', 'الطبري', 'ابن كثير', 'ابن عاشور'],
  زيتونة: ['تونس', 'القيروان', 'ابن عاشور', 'ابن عرفه', 'ابن خلدون', 'قالون'],
  قيروان: ['تونس', 'سحنون', 'ابن ابي زيد', 'عقبه', 'المدونه', 'مالكي'],
  تجويد: ['مد', 'غنه', 'مخارج', 'صفات', 'ادغام', 'اظهار', 'جزريه'],
  نحو: ['اعراب', 'فاعل', 'مفعول', 'اجروميه', 'الفيه', 'سيبويه'],
  بلاغة: ['معاني', 'بيان', 'بديع', 'استعاره', 'كنايه', 'تشبيه', 'نظم'],
  عقيدة: ['توحيد', 'ايمان', 'قدر', 'اسماء وصفات', 'طحاويه'],
  حديث: ['سنه', 'اسناد', 'بخاري', 'مسلم', 'اربعين', 'مصطلح'],
  زكاة: ['صدقه', 'نصاب', 'مصارف', 'مال'],
  صلاة: ['وضوء', 'طهاره', 'مواقيت', 'قبله', 'خشوع'],
  صوم: ['صيام', 'رمضان', 'افطار', 'نوافل'],
  حضانة: ['طفل', 'ابناء', 'تربيه', 'رضاع', 'نفقه'],
};

const STOP_WORDS = new Set([
  'في', 'من', 'على', 'الي', 'عن', 'ما', 'هل', 'كيف', 'مع', 'او', 'و', 'ان', 'التي', 'الذي',
  'هو', 'هي', 'the', 'of', 'in', 'and', 'to', 'what', 'how', 'is',
]);

export function expandSemanticTerms(rawQuery: string): {
  tokens: string[];
  expandedTerms: string[];
  normalizedQuery: string;
} {
  const normalizedQuery = normalizeArabicText(rawQuery);
  const rawTokens = normalizedQuery
    .split(' ')
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));

  const expandedSet = new Set<string>(rawTokens);
  for (const token of rawTokens) {
    // Strip common Arabic definite/conjunctive prefixes ('ال', 'و', 'ب', 'ل') cleanly
    const stripped = token.replace(/^(وال|بال|كال|فال|لل|ال)/, '');
    if (stripped.length >= 2) expandedSet.add(stripped);

    for (const [key, syns] of Object.entries(ARABIC_SEMANTIC_SYNONYMS)) {
      const nKey = normalizeArabicText(key);
      if (token.includes(nKey) || stripped.includes(nKey) || nKey === stripped) {
        expandedSet.add(nKey);
        for (const s of syns) expandedSet.add(normalizeArabicText(s));
      }
    }
  }

  return {
    normalizedQuery,
    tokens: rawTokens,
    expandedTerms: Array.from(expandedSet),
  };
}

let cachedCorpus: Array<Omit<UnifiedSearchResult, 'matchedTerms' | 'score'> & { _searchBlob: string; _titleNorm: string }> | null = null;

function buildCorpusIndex() {
  if (cachedCorpus) return cachedCorpus;
  const items: Array<Omit<UnifiedSearchResult, 'matchedTerms' | 'score'> & { _searchBlob: string; _titleNorm: string }> = [];

  const pushItem = (item: Omit<UnifiedSearchResult, 'matchedTerms' | 'score'>) => {
    const rawBlob = [
      item.titleAr,
      item.titleEn || '',
      item.primaryTextAr,
      item.commentaryAr,
      item.bookTitleAr,
      item.authorAr,
      item.citationNoteAr,
      item.editionOrSectionAr || '',
    ].join(' ');
    items.push({
      ...item,
      _searchBlob: normalizeArabicText(rawBlob),
      _titleNorm: normalizeArabicText(`${item.titleAr} ${item.titleEn || ''}`),
    });
  };

  // 1. Quran Surahs
  for (const s of SURAHS) {
    pushItem({
      id: `quran-surah-${s.number}`,
      domain: 'quran_tafsir',
      domainLabelAr: 'القرآن الكريم',
      domainLabelEn: 'Holy Quran',
      titleAr: `سورة ${s.arabic} (رقم ${s.number})`,
      titleEn: `Surah ${s.name}`,
      primaryTextAr: `سورة ${s.arabic} — عدد آياتها ${s.ayat} آية — ${s.revelationAr}.`,
      commentaryAr: `يمكن تلاوة السورة كاملة وتفاسيرها المعتمدة (ابن كثير والطبري والسعدي والميسر) داخل قسم القرآن والتدبر.`,
      bookTitleAr: 'المصحف الشريف المرتل والمفسر',
      authorAr: 'كلام الله المنزل على نبيه محمد ﷺ',
      citationNoteAr: `سورة رقم ${s.number} — ${s.revelationAr}`,
      targetTab: 'quran',
    });
  }

  // 2. Quran Sciences Encyclopedia (18 Detailed Chapters)
  for (const ch of QURAN_SCIENCES_CHAPTERS) {
    pushItem({
      id: `qse-${ch.id}`,
      domain: 'quran_sciences',
      domainLabelAr: 'موسوعة علوم القرآن',
      domainLabelEn: 'Quranic Sciences Encyclopedia',
      titleAr: `الباب ${ch.chapterNumber}: ${ch.titleAr}`,
      titleEn: ch.titleEn,
      primaryTextAr: `التعريف الاصطلاحي: ${ch.definitionsAr.terminological}`,
      commentaryAr: `${ch.summaryAr} | ${ch.historicalEvolutionAr}`,
      bookTitleAr: ch.canonicalReferencesAr.slice(0, 3).join('، '),
      authorAr: ch.scholarViews.map((v) => v.scholarNameAr).join('، ') || 'أئمة علوم القرآن',
      citationNoteAr: `قسم: ${ch.groupAr}`,
      editionOrSectionAr: `المصادر الموثقة: ${ch.canonicalReferencesAr.join(' • ')}`,
      targetTab: 'quran-encyclopedia',
      focusId: ch.id,
    });
  }

  // 3. Shamela Hadiths
  const bookLookup = new Map(SHAMELA_BOOKS.map((b) => [b.id, b]));
  for (const h of SHAMELA_HADITHS) {
    const bk = bookLookup.get(h.bookId);
    pushItem({
      id: `hadith-${h.id}`,
      domain: 'hadith',
      domainLabelAr: 'الحديث وشروحه',
      domainLabelEn: 'Hadith Collections',
      titleAr: `${h.bookNameAr} — ${h.chapterAr}`,
      titleEn: `${h.bookNameEn} — ${h.chapterEn}`,
      primaryTextAr: `«${h.arabicText}» (رواه ${h.narratorAr})`,
      commentaryAr: h.explanationAr,
      bookTitleAr: h.bookNameAr,
      authorAr: bk?.authorAr || 'أئمة الحديث',
      citationNoteAr: `رقم الحديث ${h.hadithNumber} — الحكم: ${h.gradeAr}`,
      editionOrSectionAr: h.chapterAr,
      targetTab: 'knowledge',
      focusId: h.id,
    });
  }

  // 4. Arbaeen Nawawiyyah
  for (const a of ARBAEEN_HADITHS) {
    pushItem({
      id: `arbaeen-${a.number}`,
      domain: 'hadith',
      domainLabelAr: 'الأربعون النووية',
      domainLabelEn: 'Al-Arba’in al-Nawawiyyah',
      titleAr: `الحديث ${a.number}: ${a.titleAr}`,
      titleEn: a.titleEn,
      primaryTextAr: a.textAr,
      commentaryAr: `${a.explanationAr} — الفوائد: ${a.benefitsAr.slice(0, 2).join('؛ ')}`,
      bookTitleAr: 'الأربعون النووية',
      authorAr: 'الإمام يحيى بن شرف النووي',
      citationNoteAr: `${a.sourceAr} (${a.gradeAr})`,
      editionOrSectionAr: a.commentarySourceAr,
      targetTab: 'arbaeen',
    });
  }

  // 5. Comparative Fiqh (4+ Schools)
  for (const f of FIQH_TOPICS) {
    pushItem({
      id: `fiqh-${f.id}`,
      domain: 'fiqh_family',
      domainLabelAr: 'الفقه المقارن',
      domainLabelEn: 'Comparative Fiqh',
      titleAr: f.titleAr,
      titleEn: f.titleEn,
      primaryTextAr: `الدليل: ${f.evidenceAr}`,
      commentaryAr: `${f.questionSummaryAr} | الحنفي: ${f.rulings.hanafi.rulingAr} | المالكي: ${f.rulings.maliki.rulingAr}`,
      bookTitleAr: `${f.rulings.maliki.sourceBookAr} / ${f.rulings.shafii.sourceBookAr}`,
      authorAr: 'أئمة المذاهب الفقهية الأربعة',
      citationNoteAr: `مقارنة: ${f.rulings.hanafi.sourceBookAr} • ${f.rulings.hanbali.sourceBookAr}`,
      targetTab: 'fiqh',
    });
  }

  // 6. Family Guide (5 Madhhabs)
  for (const fam of FAMILY_GUIDE_TOPICS) {
    pushItem({
      id: `family-${fam.id}`,
      domain: 'fiqh_family',
      domainLabelAr: 'دليل الأسرة المسلمة (5 مذاهب)',
      domainLabelEn: 'Muslim Family Guide',
      titleAr: fam.titleAr,
      titleEn: fam.titleEn,
      primaryTextAr: fam.evidenceQuranHadithAr,
      commentaryAr: `${fam.summaryAr} | الاتفاق: ${fam.agreementAr}`,
      bookTitleAr: `${fam.opinions.maliki.sourceBookAr} • ${fam.opinions.dhahiri.sourceBookAr}`,
      authorAr: 'الحنفية والمالكية والشافعية والحنابلة والظاهرية',
      citationNoteAr: `الاختلاف: ${fam.disagreementAr}`,
      editionOrSectionAr: `المصادر: ${fam.opinions.hanafi.sourceBookAr}، ${fam.opinions.shafii.sourceBookAr}`,
      targetTab: 'family',
      focusId: fam.id,
    });
  }

  // 7. Aqidah Chapters & Verses & Hadiths
  for (const aq of AQIDAH_CHAPTERS) {
    pushItem({
      id: `aqidah-${aq.id}`,
      domain: 'aqidah',
      domainLabelAr: 'العقيدة الإسلامية',
      domainLabelEn: 'Islamic Creed',
      titleAr: aq.titleAr,
      titleEn: aq.titleEn,
      primaryTextAr: aq.summaryAr,
      commentaryAr: aq.pointsAr.slice(0, 3).join(' • '),
      bookTitleAr: aq.sourceNoteAr,
      authorAr: 'أصول عقيدة أهل السنة والجماعة',
      citationNoteAr: aq.sourceNoteAr,
      targetTab: 'aqidah',
    });
  }
  for (const av of AQIDAH_VERSES) {
    pushItem({
      id: `aqv-${av.id}`,
      domain: 'aqidah',
      domainLabelAr: 'آيات العقيدة وتفسيرها',
      domainLabelEn: 'Quranic Creed Evidence',
      titleAr: `${av.surahRefAr} — ${av.topicAr}`,
      titleEn: `${av.surahRefEn} — ${av.topicEn}`,
      primaryTextAr: av.ayahTextAr,
      commentaryAr: av.tafsirs.map((q) => `${q.scholarAr}: ${q.summaryAr}`).join(' | '),
      bookTitleAr: av.tafsirs.map((q) => q.bookAr).join('، '),
      authorAr: 'الطبري وابن كثير والقرطبي والسعدي',
      citationNoteAr: av.surahRefAr,
      targetTab: 'aqidah',
    });
  }
  for (const ah of AQIDAH_HADITHS) {
    pushItem({
      id: `aqh-${ah.id}`,
      domain: 'aqidah',
      domainLabelAr: 'أحاديث العقيدة',
      domainLabelEn: 'Creed Hadiths',
      titleAr: `${ah.topicAr} (${ah.narratorAr})`,
      titleEn: ah.topicEn,
      primaryTextAr: ah.hadithTextAr,
      commentaryAr: ah.benefitSummaryAr,
      bookTitleAr: ah.sourceAr,
      authorAr: ah.narratorAr,
      citationNoteAr: ah.sourceAr,
      targetTab: 'aqidah',
    });
  }

  // 8. Arabic Language (Nahw, Sarf, Balaghah, Arud)
  for (const n of NAHW_AJURRUMIYYAH_CHAPTERS) {
    pushItem({
      id: `nahw-${n.id}`,
      domain: 'arabic_language',
      domainLabelAr: 'النحو العربي',
      domainLabelEn: 'Arabic Grammar',
      titleAr: `${n.titleAr} (${n.ajurrumiyyahChapterAr})`,
      titleEn: n.titleEn,
      primaryTextAr: n.sections.map((s) => s.matnQuoteAr).filter(Boolean).join(' / '),
      commentaryAr: n.sections.map((s) => s.explanationAr).slice(0, 2).join(' '),
      bookTitleAr: 'المقدمة الآجرومية في علم العربية',
      authorAr: 'الإمام محمد بن داود الصنهاجي (ابن آجروم)',
      citationNoteAr: n.ajurrumiyyahChapterAr,
      targetTab: 'nahw',
    });
  }
  for (const sr of SARF_CHAPTERS) {
    pushItem({
      id: `sarf-${sr.id}`,
      domain: 'arabic_language',
      domainLabelAr: 'علم الصرف',
      domainLabelEn: 'Arabic Morphology',
      titleAr: sr.titleAr,
      titleEn: sr.titleEn,
      primaryTextAr: sr.summaryAr,
      commentaryAr: sr.sections.map((s) => s.definitionAr).slice(0, 2).join(' '),
      bookTitleAr: sr.primaryBooksAr.join('، '),
      authorAr: 'علماء التصريف والعربية',
      citationNoteAr: sr.primaryBooksAr[0] || 'كتب الصرف المعتمدة',
      targetTab: 'sarf',
    });
  }
  for (const bl of BALAGHAH_CHAPTERS) {
    pushItem({
      id: `balaghah-${bl.id}`,
      domain: 'arabic_language',
      domainLabelAr: 'البلاغة العربية',
      domainLabelEn: 'Arabic Rhetoric',
      titleAr: bl.titleAr,
      titleEn: bl.titleEn,
      primaryTextAr: bl.summaryAr,
      commentaryAr: bl.pointsAr.slice(0, 3).join(' • '),
      bookTitleAr: bl.sourceNoteAr,
      authorAr: 'الجرجاني والسكاكي والقزويني',
      citationNoteAr: bl.sourceNoteAr,
      targetTab: 'balaghah',
    });
  }
  for (const ar of ARUD_CHAPTERS) {
    pushItem({
      id: `arud-${ar.id}`,
      domain: 'arabic_language',
      domainLabelAr: 'علم العروض والقوافي',
      domainLabelEn: 'Arabic Prosody',
      titleAr: ar.titleAr,
      titleEn: ar.titleEn,
      primaryTextAr: ar.summaryAr,
      commentaryAr: ar.pointsAr.slice(0, 2).join(' • '),
      bookTitleAr: ar.sourceNoteAr,
      authorAr: 'الخليل بن أحمد الفراهيدي وعلماء العروض',
      citationNoteAr: ar.sourceNoteAr,
      targetTab: 'arud',
    });
  }

  // 9. Tajweed, Mutun, Masahif, Library Books
  for (const tj of TAJWEED_CHAPTERS) {
    pushItem({
      id: `tajweed-${tj.id}`,
      domain: 'quran_sciences',
      domainLabelAr: 'علم التجويد',
      domainLabelEn: 'Tajweed',
      titleAr: tj.titleAr,
      titleEn: tj.titleEn,
      primaryTextAr: tj.overviewAr,
      commentaryAr: tj.points.map((p) => `${p.titleAr}: ${p.summaryAr}`).slice(0, 2).join(' | '),
      bookTitleAr: tj.bookRefAr,
      authorAr: 'ابن الجزري والجمزوري وأئمة التجويد',
      citationNoteAr: tj.bookRefAr,
      targetTab: 'tajweed',
    });
  }
  for (const m of MASAHIF_DIRECTORY) {
    pushItem({
      id: `mushaf-${m.id}`,
      domain: 'quran_sciences',
      domainLabelAr: 'دليل المصاحف والقراءات',
      domainLabelEn: 'Masahif Directory',
      titleAr: m.titleAr,
      titleEn: m.titleEn,
      primaryTextAr: `${m.narrationAr} — ${m.featuresAr}`,
      commentaryAr: `الاستخدام الأنسب: ${m.bestUseAr} | الانتشار: ${m.availabilityAr}`,
      bookTitleAr: m.titleAr,
      authorAr: m.publisherAr,
      citationNoteAr: m.narrationAr,
      targetTab: 'masahif',
    });
  }
  for (const mt of MUTUN_LIBRARY) {
    pushItem({
      id: `mutun-${mt.id}`,
      domain: 'mutun_library',
      domainLabelAr: 'المتون العلمية المحققة',
      domainLabelEn: 'Classical Mutun',
      titleAr: mt.titleAr,
      titleEn: mt.titleEn,
      primaryTextAr: `${mt.totalVersesLabelAr} (${mt.meterAr}) — ${mt.completenessAr}`,
      commentaryAr: mt.scholarlyNoteAr,
      bookTitleAr: mt.titleAr,
      authorAr: mt.authorAr,
      citationNoteAr: mt.totalVersesLabelAr,
      targetTab: 'mutun',
    });
  }
  for (const bk of VERIFIED_BASE_BOOKS) {
    pushItem({
      id: `book-${bk.id}`,
      domain: 'mutun_library',
      domainLabelAr: 'مكتبة طالب العلم',
      domainLabelEn: 'Student Library',
      titleAr: bk.titleAr,
      titleEn: bk.titleEn,
      primaryTextAr: bk.descriptionAr,
      commentaryAr: `معرّف أرشيف الكتاب الموثق: ${bk.archiveIdentifier}`,
      bookTitleAr: bk.titleAr,
      authorAr: bk.authorAr,
      citationNoteAr: `قسم المكتبة: ${bk.categoryId}`,
      targetTab: 'library',
    });
  }

  // 10. Scholars, Sciences Tree & Islamic Atlas
  for (const sc of ISLAMIC_SCHOLARS) {
    pushItem({
      id: `scholar-${sc.id}`,
      domain: 'scholars_atlas',
      domainLabelAr: 'موسوعة أعلام الإسلام',
      domainLabelEn: 'Scholars Encyclopedia',
      titleAr: `${sc.nameAr} (${sc.kunyahOrTitleAr})`,
      titleEn: sc.nameEn,
      primaryTextAr: sc.biographyAr,
      commentaryAr: `الشيوخ: ${sc.teachersAr.join('، ')} | المؤلفات: ${sc.works.map((w) => w.titleAr).join('، ')}`,
      bookTitleAr: sc.historicalSourcesAr.join(' • '),
      authorAr: `${sc.bornAr} — ت: ${sc.diedAr}`,
      citationNoteAr: `${sc.madhhabAr} — ${sc.regionAr}`,
      targetTab: 'scholars',
      focusId: sc.id,
    });
  }
  for (const node of ISLAMIC_SCIENCES_NODES) {
    pushItem({
      id: `science-${node.id}`,
      domain: 'scholars_atlas',
      domainLabelAr: 'شجرة العلوم الإسلامية',
      domainLabelEn: 'Sciences Tree',
      titleAr: node.nameAr,
      titleEn: node.nameEn,
      primaryTextAr: `التعريف الاصطلاحي: ${node.definitionTechnicalAr}`,
      commentaryAr: `الفروع: ${node.branchesAr.join('، ')} | النشأة: ${node.founderAndMilestoneAr}`,
      bookTitleAr: node.canonicalReferencesAr.join(' • '),
      authorAr: node.categoryAr,
      citationNoteAr: `مسار دراسة من 3 مراحل (${node.branchesAr.length} فروع)`,
      targetTab: 'sciences-tree',
      focusId: node.id,
    });
  }
  for (const loc of ATLAS_LOCATIONS) {
    pushItem({
      id: `atlas-${loc.id}`,
      domain: 'scholars_atlas',
      domainLabelAr: loc.isTunisiaSpecial ? 'أطلس تونس والقيروان والزيتونة' : 'الأطلس الإسلامي',
      domainLabelEn: 'Islamic Atlas',
      titleAr: loc.nameAr,
      titleEn: loc.nameEn,
      primaryTextAr: loc.summaryAr,
      commentaryAr: `الدور العلمي: ${loc.scientificRoleAr} | أحداث: ${loc.historicalEventsAr.slice(0, 2).join('؛ ')}`,
      bookTitleAr: loc.sourcesAr.join(' • '),
      authorAr: `${loc.cityCountryAr} (${loc.foundedDateAr})`,
      citationNoteAr: `الإحداثيات: ${loc.lat.toFixed(4)}, ${loc.lng.toFixed(4)}`,
      targetTab: 'islamic-atlas',
      focusId: loc.id,
    });
  }

  cachedCorpus = items;
  return items;
}

export function searchUnifiedCorpus(
  query: string,
  domain: SearchDomain = 'all',
  limit = 40
): UnifiedSearchResult[] {
  const index = buildCorpusIndex();
  const { tokens, expandedTerms, normalizedQuery } = expandSemanticTerms(query);

  if (!normalizedQuery) {
    return index
      .filter((it) => domain === 'all' || it.domain === domain)
      .slice(0, limit)
      .map(({ _searchBlob, _titleNorm, ...rest }) => ({
        ...rest,
        matchedTerms: [],
        score: 1,
      }));
  }

  const scored: UnifiedSearchResult[] = [];

  for (const item of index) {
    if (domain !== 'all' && item.domain !== domain) continue;

    let score = 0;
    const matched = new Set<string>();

    if (item._titleNorm.includes(normalizedQuery)) {
      score += 50;
      matched.add(query.trim());
    } else if (item._searchBlob.includes(normalizedQuery)) {
      score += 30;
      matched.add(query.trim());
    }

    for (const tok of tokens) {
      if (item._titleNorm.includes(tok)) {
        score += 18;
        matched.add(tok);
      } else if (item._searchBlob.includes(tok)) {
        score += 10;
        matched.add(tok);
      }
    }

    for (const syn of expandedTerms) {
      if (tokens.includes(syn)) continue;
      if (item._titleNorm.includes(syn)) {
        score += 7;
        matched.add(syn);
      } else if (item._searchBlob.includes(syn)) {
        score += 4;
        matched.add(syn);
      }
    }

    if (score > 0) {
      const { _searchBlob, _titleNorm, ...cleanItem } = item;
      scored.push({
        ...cleanItem,
        matchedTerms: Array.from(matched).slice(0, 6),
        score,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

export function getUnifiedCorpusCount(): number {
  return buildCorpusIndex().length;
}
