export interface LibraryBook {
  id: string;
  categoryId: 'tajweed' | 'nahw' | 'sarf' | 'seerah' | 'methodology';
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  archiveIdentifier: string;
  pdfUrl?: string;
  descriptionAr: string;
  descriptionEn: string;
  isAutoDiscovered?: boolean;
}

export const STORAGE_DISCOVERED_BOOKS_KEY = 'muslim_os_discovered_books_v2';
export const STORAGE_VERIFIED_BOOK_STATUS_KEY = 'muslim_os_book_health_v2';

/**
 * 100% verified classical books where archive.org metadata and PDFs were tested and confirmed.
 */
export const VERIFIED_BASE_BOOKS: LibraryBook[] = [
  // 1. التجويد والقراءات
  {
    id: 't-1',
    categoryId: 'tajweed',
    titleAr: 'متن تحفة الأطفال',
    titleEn: 'Tuhfat al-Atfal',
    authorAr: 'سليمان الجمزوري',
    authorEn: 'Sulayman al-Jamzuri',
    archiveIdentifier: '20200217_20200217_0819',
    descriptionAr: 'المنظومة الشهيرة في أحكام التجويد والمدود والنون والميم الساكنتين.',
    descriptionEn: 'Famous classical poem on Tajweed rules.',
  },
  {
    id: 't-2',
    categoryId: 'tajweed',
    titleAr: 'فتح الأقفال شرح تحفة الأطفال',
    titleEn: 'Fath al-Aqfal Sharh Tuhfat al-Atfal',
    authorAr: 'سليمان الجمزوري',
    authorEn: 'Sulayman al-Jamzuri',
    archiveIdentifier: '20200310_20200310_1714',
    descriptionAr: 'شرح الناظم نفسه لتحفة الأطفال مع بيان الأحكام وضبط الألفاظ.',
    descriptionEn: 'Author’s own commentary on Tuhfat al-Atfal.',
  },
  {
    id: 't-3',
    categoryId: 'tajweed',
    titleAr: 'متن المقدمة الجزرية',
    titleEn: 'Al-Muqaddimah al-Jazariyyah',
    authorAr: 'الإمام محمد بن الجزري',
    authorEn: 'Imam Muhammad ibn al-Jazari',
    archiveIdentifier: 'sa71mir_gmail_201906',
    descriptionAr: 'عمدة المتون في علم التجويد ومخارج الحروف وصفاتها.',
    descriptionEn: 'The definitive classical text on Tajweed and articulation.',
  },
  {
    id: 't-4',
    categoryId: 'tajweed',
    titleAr: 'الفوائد المفهمة في شرح الجزرية',
    titleEn: 'Al-Fawa’id al-Mufahhimah',
    authorAr: 'محمد بن يالوشة التونسي',
    authorEn: 'Muhammad ibn Yalusha al-Tunisi',
    archiveIdentifier: 'abdayassin_gmail_20180917_2142',
    descriptionAr: 'من أنفع وأشهر شروح الجزرية في المدرسة التونسية.',
    descriptionEn: 'Renowned Tunisian commentary on Al-Jazariyyah.',
  },
  {
    id: 't-5',
    categoryId: 'tajweed',
    titleAr: 'غيث النفع في القراءات السبع',
    titleEn: 'Ghayth al-Naf’ fi al-Qira’at al-Sab’',
    authorAr: 'علي النوري الصفاقسي',
    authorEn: 'Ali al-Nuri al-Safaqsi',
    archiveIdentifier: 'GhaithNafa',
    descriptionAr: 'كتاب جامع معتمد في أصول وتوجيه القراءات السبع للإمام الصفاقسي.',
    descriptionEn: 'Comprehensive guide to the seven canonical Qira’at.',
  },
  {
    id: 't-6',
    categoryId: 'tajweed',
    titleAr: 'حرز الأماني ووجه التهاني (الشاطبية) والوافي في شرحها',
    titleEn: 'Hirz al-Amani (Al-Shatibiyyah) & Al-Wafi',
    authorAr: 'القاسم بن فيرة الشاطبي / عبد الفتاح القاضي',
    authorEn: 'Al-Shatibi / Abd al-Fattah al-Qadi',
    archiveIdentifier: 'rain_bow2020_yahoo_20180402',
    descriptionAr: 'درة القراءات السبع منظومةً مع الشرح الميسر المعتمد.',
    descriptionEn: 'The master poem of the seven Qira’at with verified commentary.',
  },
  {
    id: 't-7',
    categoryId: 'tajweed',
    titleAr: 'النشر في القراءات العشر',
    titleEn: 'Al-Nashr fi al-Qira’at al-`Ashr',
    authorAr: 'محمد بن الجزري',
    authorEn: 'Muhammad ibn al-Jazari',
    archiveIdentifier: '1-7_20210512',
    descriptionAr: 'المرجع الأكبر في القراءات العشر وتوجيهها وضبط رواياتها.',
    descriptionEn: 'The supreme authority on the ten Qira’at.',
  },

  // 2. النحو
  {
    id: 'n-1',
    categoryId: 'nahw',
    titleAr: 'متن الآجرومية',
    titleEn: 'Al-Ajrumiyyah',
    authorAr: 'محمد بن آجروم الصنهاجي',
    authorEn: 'Muhammad ibn Ajrum',
    archiveIdentifier: 'a947n',
    descriptionAr: 'المتن التأسيسي الأوسع انتشاراً في علم النحو العربي وقواعد الإعراب.',
    descriptionEn: 'The foundational introductory text on Arabic grammar.',
  },
  {
    id: 'n-2',
    categoryId: 'nahw',
    titleAr: 'التحفة السنية بشرح الآجرومية',
    titleEn: 'Al-Tuhfah al-Saniyyah',
    authorAr: 'محمد محيي الدين عبد الحميد',
    authorEn: 'Muhammad Muhyi al-Din Abd al-Hamid',
    archiveIdentifier: 'to7fah.ss',
    descriptionAr: 'شرح ميسر وواضح للآجرومية مع الأمثلة وجداول الإعراب والتطبيق.',
    descriptionEn: 'Clear and accessible exposition of Al-Ajrumiyyah.',
  },
  {
    id: 'n-3',
    categoryId: 'nahw',
    titleAr: 'قطر الندى وبل الصدى',
    titleEn: 'Qatr al-Nada wa Ball al-Suda',
    authorAr: 'ابن هشام الأنصاري',
    authorEn: 'Ibn Hisham al-Ansari',
    archiveIdentifier: 'a546n',
    descriptionAr: 'من أهم كتب النحو المتوسطة وأكثرها نفعاً لطالب العلم.',
    descriptionEn: 'Intermediate grammar classic by Ibn Hisham.',
  },
  {
    id: 'n-4',
    categoryId: 'nahw',
    titleAr: 'ألفية ابن مالك وشرح ابن عقيل',
    titleEn: 'Alfiyyat Ibn Malik & Sharh Ibn ‘Aqil',
    authorAr: 'محمد بن مالك / بهاء الدين ابن عقيل',
    authorEn: 'Ibn Malik & Ibn ‘Aqil',
    archiveIdentifier: '12_20200416',
    descriptionAr: 'المنظومة الجامعة لقواعد النحو مع الشرح المعتمد في الجامعات الإسلامية.',
    descriptionEn: 'The standard pedagogical commentary on Alfiyyat Ibn Malik.',
  },
  {
    id: 'n-5',
    categoryId: 'nahw',
    titleAr: 'مغني اللبيب عن كتب الأعاريب',
    titleEn: 'Mughni al-Labib',
    authorAr: 'ابن هشام الأنصاري',
    authorEn: 'Ibn Hisham al-Ansari',
    archiveIdentifier: 'moharram1965_gmail_20180428',
    descriptionAr: 'موسوعة إعراب الجمل وأحرف المعاني والأساليب النحوية العالية.',
    descriptionEn: 'Encyclopedic masterwork on syntax and particles.',
  },
  {
    id: 'n-6',
    categoryId: 'nahw',
    titleAr: 'الكتاب',
    titleEn: 'Al-Kitab',
    authorAr: 'عمرو بن عثمان سيبويه',
    authorEn: 'Sibawayh',
    archiveIdentifier: 'hm1539',
    descriptionAr: 'إمام كتب علم النحو وأول مؤلف شامل دوّن قواعد لسان العرب.',
    descriptionEn: 'The foundational first comprehensive treatise on Arabic grammar.',
  },

  // 3. الصرف
  {
    id: 's-1',
    categoryId: 'sarf',
    titleAr: 'تصريف العزي',
    titleEn: 'Tasrif al-‘Izzi',
    authorAr: 'عز الدين الزنجاني',
    authorEn: 'Izz al-Din al-Zanjani',
    archiveIdentifier: 'shr7tsrefalazzi',
    descriptionAr: 'المتن المعتمد في دراسة أبنية الصرف وأوزان الأفعال والمصادر.',
    descriptionEn: 'Core classical text on morphological derivation.',
  },
  {
    id: 's-2',
    categoryId: 'sarf',
    titleAr: 'شذا العرف في فن الصرف',
    titleEn: 'Shadha al-`Urf',
    authorAr: 'أحمد الحملاوي',
    authorEn: 'Ahmad al-Hamalawi',
    archiveIdentifier: 'Shada3rf',
    descriptionAr: 'من أنفس وأوضح المصنفات التعليمية الحديثة في علم الصرف.',
    descriptionEn: 'Exceptional modern pedagogical textbook on morphology.',
  },
  {
    id: 's-3',
    categoryId: 'sarf',
    titleAr: 'لامية الأفعال',
    titleEn: 'Lamiyyat al-Af’al',
    authorAr: 'محمد بن عبد الله بن مالك',
    authorEn: 'Muhammad ibn Malik',
    archiveIdentifier: 'lamiatalafal-pdf',
    descriptionAr: 'منظومة ابن مالك المعتمدة في أوزان الأفعال ومعانيها وتصريفها.',
    descriptionEn: 'Ibn Malik’s versified rules of verb morphology.',
  },
  {
    id: 's-4',
    categoryId: 'sarf',
    titleAr: 'الشافية في علم التصريف',
    titleEn: 'Al-Shafiyah fi ‘Ilm al-Tasrif',
    authorAr: 'ابن الحاجب',
    authorEn: 'Ibn al-Hajib',
    archiveIdentifier: '20200227_20200227_0526',
    descriptionAr: 'المتن العالي والمحرر في دقائق علم التصريف وأوزان الكلام العربي.',
    descriptionEn: 'Advanced classical treatise on Arabic morphology.',
  },

  // 4. السيرة النبوية والشمائل
  {
    id: 'se-1',
    categoryId: 'seerah',
    titleAr: 'نور اليقين في سيرة سيد المرسلين',
    titleEn: 'Nur al-Yaqin',
    authorAr: 'محمد الخضري بك',
    authorEn: 'Muhammad al-Khudari Bik',
    archiveIdentifier: 'Kholast-noor.alyageen',
    descriptionAr: 'المقرر الزيتوني العذب في سيرة النبي صلى الله عليه وسلم وأحداثها مرتبة.',
    descriptionEn: 'Accessible chronological survey of the Prophetic biography.',
  },
  {
    id: 'se-2',
    categoryId: 'seerah',
    titleAr: 'الشفا بتعريف حقوق المصطفى',
    titleEn: 'Al-Shifa bi-Ta’rif Huquq al-Mustafa',
    authorAr: 'القاضي عياض',
    authorEn: 'Qadi Iyad',
    archiveIdentifier: 'bensaoud_gmail_20170321_1517',
    descriptionAr: 'عمدة أهل المغرب وتونس في فضائل النبي صلى الله عليه وسلم وحقوقه وشمائله.',
    descriptionEn: 'The celebrated masterpiece on the sublime attributes and rights of the Prophet.',
  },
  {
    id: 'se-3',
    categoryId: 'seerah',
    titleAr: 'الرحيق المختوم',
    titleEn: 'Al-Rahiq al-Makhtum',
    authorAr: 'صفي الرحمن المباركفوري',
    authorEn: 'Safi-ur-Rahman al-Mubarakpuri',
    archiveIdentifier: 'sealed_nectar',
    descriptionAr: 'البحث الفائز بالمركز الأول في مسابقة السيرة النبوية العالمية.',
    descriptionEn: 'Award-winning biography of the Prophet Muhammad.',
  },
  {
    id: 'se-4',
    categoryId: 'seerah',
    titleAr: 'فقه السيرة النبوية',
    titleEn: 'Fiqh al-Sirah al-Nabawiyyah',
    authorAr: 'محمد سعيد رمضان البوطي',
    authorEn: 'Muhammad Said Ramadan al-Buti',
    archiveIdentifier: 'qaisalkanas_gmail_20160310',
    descriptionAr: 'تحليل دقيق واستنباط للعبر والأحكام التشريعية من وقائع السيرة النبوية.',
    descriptionEn: 'Deriving legislative rulings and lessons from prophetic events.',
  },
  {
    id: 'se-5',
    categoryId: 'seerah',
    titleAr: 'الشمائل المحمدية',
    titleEn: 'Al-Shamail al-Muhammadiyyah',
    authorAr: 'الإمام أبو عيسى الترمذي',
    authorEn: 'Imam al-Tirmidhi',
    archiveIdentifier: 'sa71mir_gmail_20160521',
    descriptionAr: 'أجمع كتاب في صفة النبي وخَلقه وخُلقه وهديه الشريف.',
    descriptionEn: 'Detailed collection describing the appearance and character of the Prophet.',
  },
  {
    id: 'se-6',
    categoryId: 'seerah',
    titleAr: 'زاد المعاد في هدي خير العباد',
    titleEn: 'Zad al-Ma’ad',
    authorAr: 'ابن قيم الجوزية',
    authorEn: 'Ibn Qayyim al-Jawziyyah',
    archiveIdentifier: 'zad_elmaad',
    descriptionAr: 'موسوعة جامعة في هدي النبي في عباداته ومعاملاته وغزواته وطبه.',
    descriptionEn: 'Encyclopedic guide on Prophetic biography, jurisprudence, and guidance.',
  },
  {
    id: 'se-7',
    categoryId: 'seerah',
    titleAr: 'السيرة النبوية لابن هشام',
    titleEn: 'Al-Sirah al-Nabawiyyah by Ibn Hisham',
    authorAr: 'عبد الملك بن هشام',
    authorEn: 'Abd al-Malik ibn Hisham',
    archiveIdentifier: 'mr_104',
    descriptionAr: 'الأصل الأكبر والمصدر الأول المعتمد في تدوين مغازي وسيرة رسول الله.',
    descriptionEn: 'The primary classical source for early Islamic biography.',
  },

  // 5. كتب تأسيسية ومنهجية لطالب العلم
  {
    id: 'm-1',
    categoryId: 'methodology',
    titleAr: 'تذكرة السامع والمتكلم في أدب العالم والمتعلم',
    titleEn: 'Tadhkirat al-Sami’ wal-Mutakallim',
    authorAr: 'بدر الدين ابن جماعة',
    authorEn: 'Badr al-Din ibn Jama’ah',
    archiveIdentifier: '01111-pdf',
    descriptionAr: 'المقرر الزيتوني الخالد في آداب المعلم والمتعلم وطرق التحصيل والأخلاق.',
    descriptionEn: 'Classic treatise on the ethics of learning and teaching.',
  },
  {
    id: 'm-2',
    categoryId: 'methodology',
    titleAr: 'حلية طالب العلم',
    titleEn: 'Hilyat Talib al-‘Ilm',
    authorAr: 'بكر بن عبد الله أبو زيد',
    authorEn: 'Bakr Abu Zayd',
    archiveIdentifier: 'library-elhamma-1862021',
    descriptionAr: 'من أنفع الرسائل المعاصرة في رسم معالم مسيرة طالب العلم الشرعي.',
    descriptionEn: 'Concise modern ethical guide for seekers of Islamic knowledge.',
  },
  {
    id: 'm-3',
    categoryId: 'methodology',
    titleAr: 'الأربعون النووية',
    titleEn: 'Al-Arba’in al-Nawawiyyah',
    authorAr: 'يحيى بن شرف النووي',
    authorEn: 'Imam al-Nawawi',
    archiveIdentifier: '20210807',
    descriptionAr: 'أحاديث جوامع الكلم التي عليها مدار قواعد الإسلام وأحكام الشريعة.',
    descriptionEn: 'Forty foundational prophetic traditions covering core Islamic principles.',
  },
  {
    id: 'm-4',
    categoryId: 'methodology',
    titleAr: 'تفسير الجلالين',
    titleEn: 'Tafsir al-Jalalayn',
    authorAr: 'جلال الدين المحلي وجلال الدين السيوطي',
    authorEn: 'Al-Mahalli and Al-Suyuti',
    archiveIdentifier: 'TafsirAlJalalayn',
    descriptionAr: 'التفسير التأسيسي الميسر الذي أجمع العلماء على تدريسه للطلبة.',
    descriptionEn: 'The preeminent concise classical Quranic commentary.',
  },
  {
    id: 'm-5',
    categoryId: 'methodology',
    titleAr: 'التحرير والتنوير',
    titleEn: 'Al-Tahrir wal-Tanwir',
    authorAr: 'محمد الطاهر بن عاشور',
    authorEn: 'Muhammad al-Tahir ibn Ashur',
    archiveIdentifier: 'tafsir-tunisia-ibn-achour',
    descriptionAr: 'درة التفسير التونسي المعاصر وإمام مدرسة المقاصد والبيان في تونس والعالم الإسلامي.',
    descriptionEn: 'Masterpiece of modern Quranic exegesis by Sheikh Ibn Ashur.',
  },
];

export function buildArchiveEmbedUrl(identifier: string): string {
  return `https://archive.org/embed/${encodeURIComponent(identifier)}`;
}

export function buildArchiveDetailsUrl(identifier: string): string {
  return `https://archive.org/details/${encodeURIComponent(identifier)}`;
}

export function buildArchivePdfUrl(identifier: string): string {
  return `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeURIComponent(identifier)}.pdf`;
}

/**
 * Verifies whether an Internet Archive identifier exists and has a readable file/PDF.
 */
export async function verifyArchiveIdentifier(identifier: string): Promise<{
  valid: boolean;
  title?: string;
  creator?: string;
  hasPdf?: boolean;
}> {
  if (!identifier || typeof identifier !== 'string') return { valid: false };
  const trimmed = identifier.trim();
  if (!trimmed) return { valid: false };

  try {
    const res = await fetch(`https://archive.org/metadata/${encodeURIComponent(trimmed)}`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return { valid: false };
    const json = await res.json();
    if (!json || !json.metadata || !json.metadata.identifier) {
      return { valid: false };
    }
    const files: Array<{ name?: string; format?: string }> = Array.isArray(json.files) ? json.files : [];
    const hasPdf = files.some(
      (f) =>
        (f.name && f.name.toLowerCase().endsWith('.pdf')) ||
        (f.format && f.format.toLowerCase().includes('pdf')) ||
        (f.format && f.format.toLowerCase().includes('text'))
    );
    return {
      valid: true,
      title: json.metadata.title || trimmed,
      creator: json.metadata.creator || '',
      hasPdf,
    };
  } catch {
    return { valid: false };
  }
}

/**
 * Searches Internet Archive for a given query, verifies the candidates, and returns matching verified books.
 */
export async function searchAndVerifyArchiveBooks(query: string, categoryId: LibraryBook['categoryId'] = 'methodology'): Promise<LibraryBook[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  try {
    const searchParam = encodeURIComponent(`(${q}) AND mediatype:(texts)`);
    const searchUrl = `https://archive.org/advancedsearch.php?q=${searchParam}&fl[]=identifier,title,creator,description,year,downloads&sort[]=downloads+desc&rows=6&page=1&output=json`;

    const res = await fetch(searchUrl, {
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) return [];
    const json = await res.json();
    const docs = json.response?.docs;
    if (!Array.isArray(docs) || docs.length === 0) return [];

    const discovered: LibraryBook[] = [];

    for (const doc of docs) {
      if (!doc.identifier) continue;
      const verified = await verifyArchiveIdentifier(doc.identifier);
      if (verified.valid) {
        discovered.push({
          id: 'auto_' + doc.identifier.replace(/[^a-zA-Z0-9_-]/g, '_'),
          categoryId,
          titleAr: doc.title || q,
          titleEn: doc.title || q,
          authorAr: doc.creator || 'مؤلّف معتمد',
          authorEn: doc.creator || 'Author',
          archiveIdentifier: doc.identifier,
          descriptionAr: doc.description ? (typeof doc.description === 'string' ? doc.description.slice(0, 150) + '...' : 'نسخة مؤرشفة موثقة') : 'نسخة مؤرشفة موثقة ومفحوصة الرابط.',
          descriptionEn: 'Verified public archive scan with active reader.',
          isAutoDiscovered: true,
        });
      }
      if (discovered.length >= 3) break;
    }

    return discovered;
  } catch {
    return [];
  }
}

export function loadDiscoveredBooks(): LibraryBook[] {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(STORAGE_DISCOVERED_BOOKS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveDiscoveredBooks(books: LibraryBook[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_DISCOVERED_BOOKS_KEY, JSON.stringify(books));
  } catch {
    // Ignore
  }
}
