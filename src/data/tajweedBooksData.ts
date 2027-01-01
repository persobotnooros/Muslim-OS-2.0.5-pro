export interface ArchiveEdition {
  id: string;
  identifier: string;
  pdfFileName: string;
  labelAr: string;
  labelEn: string;
  editorOrDetailAr: string;
  editorOrDetailEn: string;
  sizeLabel: string;
}

export interface ClassicalTajweedBook {
  id: 'muktafa-dani' | 'muqaddimat-nawawi' | 'ibn-yalusha';
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  deathYearAr: string;
  deathYearEn: string;
  categoryAr: string;
  categoryEn: string;
  descriptionAr: string;
  descriptionEn: string;
  bibliographicNoteAr: string;
  bibliographicNoteEn: string;
  keyTopicsAr: string[];
  keyTopicsEn: string[];
  editions: ArchiveEdition[];
  shamelaUrl?: string;
}

export const TUNISIAN_QALUN_EDITIONS: ArchiveEdition[] = [
  {
    id: 'qalun-tajweed-color',
    identifier: 'qalooon-taj',
    pdfFileName: 'taj.pdf',
    labelAr: 'مصحف التجويد الملوّن برواية قالون عن نافع (مع أحكام التجويد)',
    labelEn: 'Qalun Tajweed Color-Coded Mushaf (With Rules)',
    editorOrDetailAr: 'تلوين أحكام التجويد (المدود، الغنن، الإخفاء، القلقلة) برواية قالون',
    editorOrDetailEn: 'Color-coded Tajweed rules in Qalun ‘an Nafi’ narration',
    sizeLabel: '203.2 MB',
  },
  {
    id: 'qalun-tajweed-lite',
    identifier: 'mushaf-tajweed-qaloon',
    pdfFileName: 'مصحف التجويد قالون.pdf',
    labelAr: 'مصحف التجويد قالون (نسخة ملوّنة أخف حجماً)',
    labelEn: 'Qalun Tajweed Mushaf (Lighter Color Edition)',
    editorOrDetailAr: 'مصحف التجويد برواية قالون عن نافع • سريع التحميل والتصفح',
    editorOrDetailEn: 'Compact color-coded Qalun Tajweed Mushaf scan',
    sizeLabel: '124.2 MB',
  },
  {
    id: 'qalun-shatibia-tn',
    identifier: 'quran-qaloun_shatibia',
    pdfFileName: 'Quran_Qaloun.pdf',
    labelAr: 'مصحف قالون من الشاطبية (المصحف المعلم — الطبعة التونسية)',
    labelEn: 'Qalun Mushaf (Shatibiyyah — Tunisian Teaching Edition)',
    editorOrDetailAr: 'الطبعة التونسية المعتمدة من طريق الشاطبية',
    editorOrDetailEn: 'Authorized Tunisian edition via Shatibiyyah',
    sizeLabel: '171.7 MB',
  },
  {
    id: 'qalun-tones-tn',
    identifier: 'qalooon-tones',
    pdfFileName: 'tones.pdf',
    labelAr: 'القرآن الكريم برواية قالون (المصحف المعلم — طبعة تونس)',
    labelEn: 'Holy Quran Qalun Narration (Tunisian Edition)',
    editorOrDetailAr: 'طبعة تونس المصورة برواية قالون عن نافع المدني',
    editorOrDetailEn: 'Scanned Tunisian print in Qalun an Nafi narration',
    sizeLabel: '192.9 MB',
  },
  {
    id: 'qalun-hd-tn',
    identifier: 'qaloon_tunisia',
    pdfFileName: 'مصحف قالون (الطبعة التونسية).pdf',
    labelAr: 'مصحف قالون (الطبعة التونسية الكاملة — دقة عالية)',
    labelEn: 'Qalun Mushaf (Complete Tunisian Edition — High Res)',
    editorOrDetailAr: 'نسخة مصورة عالية الدقة من الطبعة التونسية لمصحف قالون',
    editorOrDetailEn: 'High-resolution scan of the Tunisian Qalun Mushaf',
    sizeLabel: '445.9 MB',
  },
];

export const TAJWEED_CLASSICAL_BOOKS: ClassicalTajweedBook[] = [
  {
    id: 'muktafa-dani',
    titleAr: 'المكتفى في الوقف والابتدا في كتاب الله عز وجل',
    titleEn: 'Al-Muktafa fi al-Waqf wal-Ibtida',
    authorAr: 'الإمام أبو عمرو عثمان بن سعيد الداني',
    authorEn: 'Imam Abu Amr Uthman ibn Sa’id al-Dani',
    deathYearAr: 'ت ٤٤٤ هـ',
    deathYearEn: 'd. 444 AH',
    categoryAr: 'علم الوقف والابتداء',
    categoryEn: 'Pausing & Starting (Waqf & Ibtida)',
    descriptionAr:
      'من أجمع وأقدم المصنفات المعتمدة في علم الوقف والابتداء في القرآن الكريم، رتّبه الإمام الداني على ترتيب السور من الفاتحة إلى الناس مع بيان الوقف التام والكافي والحسن والقبيح.',
    descriptionEn:
      'One of the earliest and most authoritative references on Quranic pausing and starting (Waqf & Ibtida), ordered surah by surah from Al-Fatiha to An-Nas.',
    bibliographicNoteAr:
      'متاح كاملاً للقراءة والتصفح المباشر عبر الأرشيف في طبعتين محققتين: تحقيق جمال الدين محمد شرف، وتحقيق د. يوسف عبد الرحمن المرعشلي. كما يتوفر نصياً على المكتبة الشاملة.',
    bibliographicNoteEn:
      'Available in full via Internet Archive in two verified editions: Jamal al-Din Muhammad Sharaf and Dr. Yusuf al-Mar’ashli, and indexed on Al-Maktaba Al-Shamela.',
    keyTopicsAr: [
      'أقسام الوقف الأربعة: التام، الكافي، الحسن، والقبيح',
      'تأصيل الوقف وعلاقته بالمعنى القرآني والإعراب',
      'مواضع الوقف والابتداء سورةً بسورة من الفاتحة إلى الناس',
      'الجمع بين آراء أئمة القراءة والنحو والتفسير في الوقف',
    ],
    keyTopicsEn: [
      'The four main types of Waqf: Tam, Kafi, Hasan, and Qabih',
      'How pausing directly shapes Quranic meaning and grammar',
      'Surah-by-surah pausing guidance from Al-Fatiha to An-Nas',
      'Synthesis of classical Qira’at, Nahw, and Tafsir views',
    ],
    editions: [
      {
        id: 'muktafa-sharaf',
        identifier: 'moktfa.GG',
        pdfFileName: 'moktfa.GG.pdf',
        labelAr: 'تحقيق: جمال الدين محمد شرف (دار الصحابة)',
        labelEn: 'Edited by Jamal al-Din M. Sharaf',
        editorOrDetailAr: 'نسخة واضحة وخفيفة التحميل كاملة',
        editorOrDetailEn: 'Clear, fast-loading full PDF scan',
        sizeLabel: '6.6 MB',
      },
      {
        id: 'muktafa-marashli',
        identifier: 'muktafa_waqf',
        pdfFileName: 'muktafa_waqf.pdf',
        labelAr: 'تحقيق: د. يوسف عبد الرحمن المرعشلي',
        labelEn: 'Edited by Dr. Yusuf al-Mar’ashli',
        editorOrDetailAr: 'الطبعة العلمية المحققة الكاملة',
        editorOrDetailEn: 'Complete scholarly critical edition',
        sizeLabel: '11.8 MB',
      },
    ],
    shamelaUrl: 'https://www.google.com/search?q=' + encodeURIComponent('المكتفى في الوقف والابتدا الداني site:shamela.ws'),
  },
  {
    id: 'muqaddimat-nawawi',
    titleAr: 'مقدمة الإمام النووي (مقدمة كتاب المجموع ومقدمة علوم الحديث)',
    titleEn: 'Muqaddimat al-Imam al-Nawawi',
    authorAr: 'الإمام محيي الدين أبو زكريا يحيى بن شرف النووي',
    authorEn: 'Imam Muhyi al-Din Yahya ibn Sharaf al-Nawawi',
    deathYearAr: 'ت ٦٧٦ هـ',
    deathYearEn: 'd. 676 AH',
    categoryAr: 'مقدمات الإمام النووي العلمية',
    categoryEn: 'Imam al-Nawawi’s Scholarly Introductions',
    descriptionAr:
      'المقدمة العلمية الشهيرة للإمام النووي لكتابه الجامع «المجموع شرح المهذب»، بيّن فيها منهجه في التأليف والتحقيق وعرض الأدلة وأقوال الأئمة والمصادر المعتمدة، وأُلحق بها نسخة مستقلة من «مقدمة الإمام النووي في علوم الحديث» للتيسير على طالب العلم.',
    descriptionEn:
      'Imam al-Nawawi’s celebrated introduction to Al-Majmu’ Sharh al-Muhadhdhab, detailing his scholarly methodology, citation standards, and comparative proofs, alongside his concise introduction to Hadith sciences.',
    bibliographicNoteAr:
      'ملاحظة علمية: يتوفر هنا الكتاب كاملاً في ٣ نسخ موثّقة من الأرشيف: طبعة دار أروقة لمقدمة المجموع (15.4 MB)، ونسخة مصورة أخرى لمقدمة المجموع، ومقدمة النووي في علوم الحديث (0.6 MB).',
    bibliographicNoteEn:
      'Three verified Archive.org editions are embedded directly below: Dar Arwiqah print of Muqaddimat al-Majmu’, a second full scan of Muqaddimat al-Majmu’, and Imam al-Nawawi’s introduction to Hadith sciences.',
    keyTopicsAr: [
      'منهج الإمام النووي في التأليف وتحرير المذاهب والأدلة',
      'ضوابط التوثيق والنقل من أمهات الكتب والمصادر المعتبرة',
      'مراتب العلم وطلب التحقيق وبيان الراجح والمرجوح',
      'قواعد عامة في رواية الحديث وتصحيحه وتضعيفه (ملحق علوم الحديث)',
    ],
    keyTopicsEn: [
      'Imam al-Nawawi’s research and comparative fiqh methodology',
      'Verification and citation standards from primary sources',
      'Distinguishing strong and weak opinions with proof',
      'Core principles of Hadith transmission and grading',
    ],
    editions: [
      {
        id: 'nawawi-muqaddimah-arwiqah',
        identifier: '20240709_20240709_1201',
        pdfFileName: 'مقدمة_المجموع_للإمام_النووي_طبعة_دار_أروقة.pdf',
        labelAr: 'مقدمة المجموع للإمام النووي — طبعة دار أروقة',
        labelEn: 'Muqaddimat al-Majmu’ (Dar Arwiqah Edition)',
        editorOrDetailAr: 'نسخة كاملة واضحة وسريعة التصفح',
        editorOrDetailEn: 'Clear, complete Dar Arwiqah scan',
        sizeLabel: '15.4 MB',
      },
      {
        id: 'nawawi-muqaddimah-full',
        identifier: 'muqaddimahmajmu3',
        pdfFileName: 'm.pdf',
        labelAr: 'مقدمة كتاب المجموع للإمام النووي (نسخة مصورة كاملة)',
        labelEn: 'Muqaddimat al-Majmu’ (Full Alternate Scan)',
        editorOrDetailAr: 'نسخة مصورة كاملة عالية الدقة',
        editorOrDetailEn: 'High-resolution alternate scan',
        sizeLabel: '104.5 MB',
      },
      {
        id: 'nawawi-muqaddimah-hadith',
        identifier: '01338',
        pdfFileName: '01338    اقرا اونلاين  كتاب مقدمة النووي في علوم الحديث.pdf',
        labelAr: 'مقدمة الإمام النووي في علوم الحديث',
        labelEn: 'Muqaddimat al-Nawawi fi Ulum al-Hadith',
        editorOrDetailAr: 'رسالة مختصرة وخفيفة في مصطلح الحديث',
        editorOrDetailEn: 'Compact treatise on Hadith sciences',
        sizeLabel: '0.6 MB',
      },
    ],
    shamelaUrl: 'https://www.google.com/search?q=' + encodeURIComponent('مقدمة المجموع شرح المهذب النووي site:shamela.ws'),
  },
  {
    id: 'ibn-yalusha',
    titleAr: 'الفوائد المفهمة في شرح الجزرية المقدمة',
    titleEn: 'Al-Fawa’id al-Mufahhimah fi Sharh al-Jazariyyah al-Muqaddimah',
    authorAr: 'العلامة التونسي الشيخ محمد بن علي بن يالوشة الشريف',
    authorEn: 'Sheikh Muhammad ibn Ali ibn Yalusha al-Sharif al-Tunisi',
    deathYearAr: 'ت ١٣١٤ هـ',
    deathYearEn: 'd. 1314 AH',
    categoryAr: 'شروح المقدمة الجزرية والتجويد (مدرسة تونس)',
    categoryEn: 'Tajweed & Al-Jazariyyah Commentary (Tunisian School)',
    descriptionAr:
      'من أنفع وأيسر شروح منظومة «المقدمة الجزرية» في علم التجويد، ألّفه العلامة التونسي ابن يالوشة الملقّب بـ«الشاطبي الصغير»، وضمّنه فوائد وتنبيهات نفيسة مع العناية بضبط المخارج والصفات والمقطوع والموصول.',
    descriptionEn:
      'A revered, lucid commentary on Imam Ibn al-Jazari’s Al-Muqaddimah by the Tunisian master Ibn Yalusha (nicknamed “al-Shatibi al-Saghir”), widely taught across North Africa.',
    bibliographicNoteAr:
      'يُحيل الشيخ ابن يالوشة في شرحه إلى فوائد شيوخ المدرسة التونسية، ومنهم الإمام علي النوري الصفاقسي صاحب «تنبيه الغافلين». الكتاب متاح كاملاً للتصفح المباشر.',
    bibliographicNoteEn:
      'Draws upon masters of the Tunisian Quranic school including Imam Ali al-Nuri al-Safaqsi (author of Tanbih al-Ghafilin). Full scanned book embedded below.',
    keyTopicsAr: [
      'شرح أبيات المقدمة الجزرية كاملةً بأسلوب واضح وميسّر',
      'تحقيق مخارج الحروف وصفاتها اللازمة والعارضة',
      'أبواب التفخيم والترقيق والضاد والظاء والمقطوع والموصول',
      'التنبيهات العملية لحفظ اللسان عن اللحن الجلي والخفي',
    ],
    keyTopicsEn: [
      'Line-by-line clear commentary on the entire Al-Jazariyyah poem',
      'Articulation points (Makharij) and permanent/incidental attributes',
      'Tafkheem, Tarqeeq, Dad vs. Zha, and joined/separated words',
      'Practical alerts protecting recitation from major and minor errors',
    ],
    editions: [
      {
        id: 'yalusha-archive',
        identifier: 'abdayassin_gmail_20180917_2142',
        pdfFileName: 'الفوائد المفهمه في شرح الجزرية المقدمه.pdf',
        labelAr: 'النسخة المصورة الكاملة (الأرشيف)',
        labelEn: 'Complete Scanned Edition (Archive.org)',
        editorOrDetailAr: 'الفوائد المفهمة في شرح الجزرية المقدمة — كتاب كامل',
        editorOrDetailEn: 'Complete PDF scan of Ibn Yalusha’s commentary',
        sizeLabel: '14.7 MB',
      },
    ],
  },
];

export function buildArchiveEmbedUrl(identifier: string): string {
  return `https://archive.org/embed/${encodeURIComponent(identifier)}`;
}

export function buildArchiveDetailsUrl(identifier: string): string {
  return `https://archive.org/details/${encodeURIComponent(identifier)}`;
}

export function buildArchivePdfUrl(identifier: string, pdfFileName: string): string {
  return `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeURIComponent(pdfFileName)}`;
}

export function buildQaloonSurahApiUrl(surahNumber: number): string {
  const safe = Math.min(114, Math.max(1, Math.floor(surahNumber)));
  return `https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranqaloon/${safe}.json`;
}
