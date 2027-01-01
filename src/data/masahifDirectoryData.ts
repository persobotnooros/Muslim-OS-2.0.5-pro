export type MushafCategory = 'single_narration' | 'comparative_qiraat';
export type MushafBestUseGoal =
  | 'memorization'
  | 'usul'
  | 'qiraat_compare'
  | 'tajweed_color';

export interface MushafDirectoryItem {
  id: string;
  category: MushafCategory;
  titleAr: string;
  titleEn: string;
  narrationAr: string;
  narrationEn: string;
  publisherAr: string;
  publisherEn: string;
  featuresAr: string;
  featuresEn: string;
  bestUseAr: string;
  bestUseEn: string;
  bestUseGoal: MushafBestUseGoal;
  availabilityAr: string;
  availabilityEn: string;
  archiveIdentifier: string;
  pdfFileName: string;
}

export const MASAHIF_BOOKMARKS_STORAGE_KEY = 'muslim_os_masahif_bookmarks_v1';

export const MASAHIF_DIRECTORY: MushafDirectoryItem[] = [
  // =========================================================================
  // أولًا: مصاحف الروايات المفردة
  // =========================================================================

  // --- رواية حفص عن عاصم ---
  {
    id: 'mushaf-madinah-hafs',
    category: 'single_narration',
    titleAr: 'مصحف المدينة النبوية (الطبعة المعتمدة)',
    titleEn: 'Madinah Mushaf (King Fahd Complex Edition)',
    narrationAr: 'رواية حفص عن عاصم',
    narrationEn: 'Hafs ‘an ‘Asim',
    publisherAr: 'مجمع الملك فهد لطباعة المصحف الشريف',
    publisherEn: 'King Fahd Glorious Quran Printing Complex',
    featuresAr:
      'بخط النسخ البديع للخطاط عثمان طه (15 سطراً، تنتهي كل صفحة برأس آية)، مع دقة بالغة في الرسم العثماني والضبط وعلامات الوقف المعتمدة.',
    featuresEn:
      '15-line Uthmani script by calligrapher Uthman Taha ending every page cleanly at an ayah end, renowned for rigorous proofreading.',
    bestUseAr: 'الأنسب للحفظ اليومي والمراجعة وتثبيت المتشابهات',
    bestUseEn: 'Best for daily memorization and consistent page-anchor revision',
    bestUseGoal: 'memorization',
    availabilityAr: 'المملكة العربية السعودية، الحرمين الشريفين، وجميع المكتبات الإسلامية عالمياً',
    availabilityEn: 'Saudi Arabia, Two Holy Mosques, and Islamic bookstores worldwide',
    archiveIdentifier: 'MushafMadinaHafsGreen1441',
    pdfFileName: 'MushafMadinaHafsGreen1441.pdf',
  },
  {
    id: 'mushaf-maarifa-hafs',
    category: 'single_narration',
    titleAr: 'مصحف التجويد الملون (دار المعرفة)',
    titleEn: 'Tajweed Color-Coded Mushaf (Dar Al-Maarifah)',
    narrationAr: 'رواية حفص عن عاصم',
    narrationEn: 'Hafs ‘an ‘Asim',
    publisherAr: 'دار المعرفة — دمشق',
    publisherEn: 'Dar Al-Maarifah — Damascus',
    featuresAr:
      'تلوين زمني وصوتي لأحكام التجويد (المدود باللون الأحمر المتدرج، الغنن والإدغام بالأخضر، القلقلة بالأزرق، والحروف التي لا تُلفظ بالرمادي) على رسم مصحف المدينة.',
    featuresEn:
      'Color-coded Tajweed cues (elongations in red shades, nasalization in green, echoing qalqalah in blue, silent letters in gray) preserving 15-line layout.',
    bestUseAr: 'للتجويد الملون وتدريب اللسان على الأحكام العملية',
    bestUseEn: 'Best for color-coded Tajweed mastery during recitation',
    bestUseGoal: 'tajweed_color',
    availabilityAr: 'سوريا، لبنان، مصر، دول الخليج، وأغلب المكتبات القرآنية',
    availabilityEn: 'Levant, Egypt, Gulf countries, and major Quranic bookstores',
    archiveIdentifier: 'bensaoud_gmail_20170308_0721',
    pdfFileName: 'مصحف التجويد الملون.pdf',
  },
  {
    id: 'mushaf-shamarly-hafs',
    category: 'single_narration',
    titleAr: 'مصحف الشمرلي (الطبعة المصرية العريقة)',
    titleEn: 'Al-Shamarly Mushaf (Classic Cairo Edition)',
    narrationAr: 'رواية حفص عن عاصم',
    narrationEn: 'Hafs ‘an ‘Asim',
    publisherAr: 'مطبعة ومكتبة الشمرلي — القاهرة',
    publisherEn: 'Al-Shamarly Press — Cairo',
    featuresAr:
      'مصحف مصري عريق راجعته لجان الأزهر الشريف، يتميز ببداية الأجزاء والأحزاب مع أوائل الصفحات (طبعة 15 سطراً) ووضوح الخط المصري التقليدي.',
    featuresEn:
      'Historic Azhar-reviewed Egyptian edition where juz and hizb divisions align neatly with page heads in crisp traditional Egyptian calligraphy.',
    bestUseAr: 'للحفظ اليومي في الكتاتيب ومعاهد القراءات المصرية',
    bestUseEn: 'Best for daily memorization and traditional Quranic institutes',
    bestUseGoal: 'memorization',
    availabilityAr: 'مصر، السودان، بلاد الشام، ودور التراث العربي',
    availabilityEn: 'Egypt, Sudan, Levant, and classical Arabic bookshops',
    archiveIdentifier: 'shamarlyshamarly',
    pdfFileName: 'shamarly.pdf',
  },
  {
    id: 'mushaf-qiyam-hafs',
    category: 'single_narration',
    titleAr: 'مصحف القيام وبهامشه التقسيم الموضوعي',
    titleEn: 'Qiyam Mushaf with Thematic Margin Guide',
    narrationAr: 'رواية حفص عن عاصم',
    narrationEn: 'Hafs ‘an ‘Asim',
    publisherAr: 'طبعة التهجد والقيام — القاهرة',
    publisherEn: 'Qiyam & Thematic Print — Cairo',
    featuresAr:
      'خط كبير واضح مصفوف لصلوات القيام والتهجد مع بيان المحاور الموضوعية للسور والآيات على الهامش لتسهيل التدبر والربط.',
    featuresEn:
      'Large, high-legibility script designed for night prayers with thematic subject outlines in the margins to aid reflection.',
    bestUseAr: 'للتدبر والقيام وتسهيل القراءة الطويلة',
    bestUseEn: 'Best for Qiyam prayers, extended reading, and thematic reflection',
    bestUseGoal: 'memorization',
    availabilityAr: 'مصر، المغرب العربي، ودور النشر الإسلامية',
    availabilityEn: 'Egypt, North Africa, and Islamic publishing distributors',
    archiveIdentifier: 'sa71mir_gmail_20160623',
    pdfFileName: 'مصحف القيام - وبهامشه التقسيم الموضوعي.pdf',
  },

  // --- رواية ورش عن نافع ---
  {
    id: 'mushaf-madinah-warsh',
    category: 'single_narration',
    titleAr: 'مصحف المدينة النبوية برواية ورش عن نافع',
    titleEn: 'Madinah Mushaf — Warsh ‘an Nafi‘',
    narrationAr: 'رواية ورش عن نافع (من طريق الأزرق)',
    narrationEn: 'Warsh ‘an Nafi‘ (Tariq al-Azraq)',
    publisherAr: 'مجمع الملك فهد لطباعة المصحف الشريف',
    publisherEn: 'King Fahd Glorious Quran Printing Complex',
    featuresAr:
      'ضبط دقيق لأصول ورش كالنقل وتسهيل الهمزتين وتغليظ اللامات وترقيق الراءات ومد البدل، وفق العد المدني الأخير.',
    featuresEn:
      'Precise vocalization for Warsh rules (naql, hamzah easing, lam emphasis, ra thinning, and badal elongation) using the Madani verse count.',
    bestUseAr: 'للحفظ وضبط أصول رواية ورش بالخط المشرقي الواضح',
    bestUseEn: 'Best for memorizing and mastering Warsh principles in clear Naskh script',
    bestUseGoal: 'usul',
    availabilityAr: 'السعودية، الجزائر، المغرب، موريتانيا، وغرب أفريقيا',
    availabilityEn: 'Saudi Arabia, Algeria, Morocco, Mauritania, and West Africa',
    archiveIdentifier: 'Mushaf_Madina_Warsh',
    pdfFileName: 'Mushaf-Warsh.pdf',
  },
  {
    id: 'mushaf-mohammedi-warsh',
    category: 'single_narration',
    titleAr: 'المصحف المحمدي المغربي الشريف',
    titleEn: 'Al-Mushaf al-Muhammadi (Moroccan Royal Edition)',
    narrationAr: 'رواية ورش عن نافع',
    narrationEn: 'Warsh ‘an Nafi‘',
    publisherAr: 'مؤسسة محمد السادس لنشر المصحف الشريف — المغرب',
    publisherEn: 'Mohammed VI Foundation for Publishing the Holy Quran — Morocco',
    featuresAr:
      'تحفة فنية بالخط المغربي المبسوط الأصيل، مع علامات الضبط المغربية التاريخية (التنقيط بالمداد الملون للهمزات والإمالة والصلة) وترقيم الأثمان والأنصاف.',
    featuresEn:
      'Authentic Maghribi script with traditional colored diacritical marks for hamzah, imalah, and thumn divisions.',
    bestUseAr: 'لإتقان الضبط المغربي التقليدي وأصول ورش في المدارس المغاربية',
    bestUseEn: 'Best for mastering traditional Maghribi orthography and Warsh recitation',
    bestUseGoal: 'usul',
    availabilityAr: 'المملكة المغربية، الجزائر، موريتانيا، وتونس، ومساجد الجاليات المغاربية',
    availabilityEn: 'Morocco, Algeria, Mauritania, Tunisia, and Maghribi diaspora mosques',
    archiveIdentifier: 'Almoshafalmohammadi',
    pdfFileName: 'Almoshafalmohammadi.pdf',
  },
  {
    id: 'mushaf-maarifa-warsh',
    category: 'single_narration',
    titleAr: 'مصحف التجويد الملون برواية ورش عن نافع',
    titleEn: 'Tajweed Color-Coded Mushaf — Warsh (Dar Al-Maarifah)',
    narrationAr: 'رواية ورش عن نافع (طريق الأزرق)',
    narrationEn: 'Warsh ‘an Nafi‘ (Azraq)',
    publisherAr: 'دار المعرفة — دمشق',
    publisherEn: 'Dar Al-Maarifah — Damascus',
    featuresAr:
      'يجمع بين ضبط رواية ورش (توسط البدل وتقليل ذوات الياء وترقيق الراء) وبين نظام الترميز اللوني لأحكام التجويد.',
    featuresEn:
      'Combines Warsh diacritics (badal, taqlil, ra thinning) with Dar Al-Maarifah’s color-coded Tajweed notation.',
    bestUseAr: 'للتجويد الملون وتعلم تطبيقات ورش بصرياً',
    bestUseEn: 'Best for visual color-coded Tajweed practice in Warsh',
    bestUseGoal: 'tajweed_color',
    availabilityAr: 'المغرب، الجزائر، بلاد الشام، وأوروبا',
    availabilityEn: 'Morocco, Algeria, Levant, and European Islamic centers',
    archiveIdentifier: 'moshaf-tajwed-warash',
    pdfFileName: 'مصحف التجويد برواية ورش عن نافع من طريق الأزرق.pdf',
  },

  // --- رواية قالون عن نافع ---
  {
    id: 'mushaf-qalun-tunisia',
    category: 'single_narration',
    titleAr: 'مصحف قالون (الطبعة التونسية المعتمدة)',
    titleEn: 'Tunisian Qalun Mushaf (Official Tunisian Edition)',
    narrationAr: 'رواية قالون عن نافع',
    narrationEn: 'Qalun ‘an Nafi‘',
    publisherAr: 'الجمهورية التونسية — الدار التونسية / إشراف جامع الزيتونة',
    publisherEn: 'Republic of Tunisia — Zaytuna-Verified Edition',
    featuresAr:
      'الطبعة التونسية التاريخية بالرسم المغاربي التونسي المعتمد في الكتاتيب وجامع الزيتونة المعمور، مع ضبط التسهيل وإسكان هاء الكناية وصلة ميم الجمع.',
    featuresEn:
      'Official Tunisian Maghribi-calligraphy Mushaf used across Zaytuna institutions and Tunisian Quran schools.',
    bestUseAr: 'للحفظ وضبط رواية قالون على النهج التونسي الزيتوني',
    bestUseEn: 'Best for memorizing Qalun following the Tunisian Zaytuna tradition',
    bestUseGoal: 'usul',
    availabilityAr: 'تونس (الزيتونة، القيروان، الساحل التونسي) وليبيا',
    availabilityEn: 'Tunisia (Zaytuna, Kairouan, Sahel) and Libya',
    archiveIdentifier: 'qaloon_tunisia',
    pdfFileName: 'مصحف قالون (الطبعة التونسية).pdf',
  },
  {
    id: 'mushaf-madinah-qalun',
    category: 'single_narration',
    titleAr: 'مصحف المدينة النبوية برواية قالون عن نافع',
    titleEn: 'Madinah Mushaf — Qalun ‘an Nafi‘',
    narrationAr: 'رواية قالون عن نافع',
    narrationEn: 'Qalun ‘an Nafi‘',
    publisherAr: 'مجمع الملك فهد لطباعة المصحف الشريف',
    publisherEn: 'King Fahd Glorious Quran Printing Complex',
    featuresAr:
      'مصحف قالون بالخط المشرقي (خط عثمان طه) على وجه قصر المنفصل وإسكان ميم الجمع مع هامش علمي يوضح أوجه التسهيل والإبدال.',
    featuresEn:
      'Uthman Taha Naskh print of Qalun with crisp Madinah orthography and explanatory marginal notes on Qalun’s variants.',
    bestUseAr: 'للحفظ وضبط أصول قالون برسم المدينة الواضح',
    bestUseEn: 'Best for studying Qalun rules in clean Madinah script',
    bestUseGoal: 'usul',
    availabilityAr: 'السعودية، تونس، ليبيا، ومكتبات العالم الإسلامي',
    availabilityEn: 'Saudi Arabia, Tunisia, Libya, and global Islamic libraries',
    archiveIdentifier: 'mushaf-qolun-an-nafi',
    pdfFileName: 'مصحف المدينة النبوية برواية قالون عن نافع.pdf',
  },
  {
    id: 'mushaf-maarifa-qalun',
    category: 'single_narration',
    titleAr: 'مصحف التجويد الملون برواية قالون عن نافع',
    titleEn: 'Tajweed Color-Coded Mushaf — Qalun',
    narrationAr: 'رواية قالون عن نافع',
    narrationEn: 'Qalun ‘an Nafi‘',
    publisherAr: 'دار المعرفة — طبعة التجويد الملون',
    publisherEn: 'Dar Al-Maarifah — Tajweed Color Edition',
    featuresAr:
      'ترميز لوني متكامل لأحكام المد والغنة والقلقلة متوافق مع مواضع التسهيل والقصر في رواية قالون عن نافع.',
    featuresEn:
      'Full color-coded Tajweed cues aligned carefully with Qalun’s vowel easing and shortening rules.',
    bestUseAr: 'للتجويد الملون وتدريب المبتدئين في رواية قالون',
    bestUseEn: 'Best for color-coded Tajweed training in Qalun',
    bestUseGoal: 'tajweed_color',
    availabilityAr: 'تونس، ليبيا، الشام، والمكتبات الإلكترونية',
    availabilityEn: 'Tunisia, Libya, Levant, and digital libraries',
    archiveIdentifier: 'moshaf-tajwed-qaloun',
    pdfFileName: 'مصحف التجويد برواية قالون عن نافع.pdf',
  },

  // --- رواية الدوري عن أبي عمرو ---
  {
    id: 'mushaf-madinah-duri',
    category: 'single_narration',
    titleAr: 'مصحف المدينة النبوية برواية الدوري عن أبي عمرو',
    titleEn: 'Madinah Mushaf — Al-Duri ‘an Abi ‘Amr',
    narrationAr: 'رواية الدوري عن أبي عمرو البصري',
    narrationEn: 'Al-Duri ‘an Abi ‘Amr al-Basri',
    publisherAr: 'مجمع الملك فهد لطباعة المصحف الشريف',
    publisherEn: 'King Fahd Glorious Quran Printing Complex',
    featuresAr:
      'مضبوط بإتقان لبيان الإمالة الكبرى والتقليل عند الدوري (نقطة مسدودة تحت الحرف الممال) وتسهيل الهمزتين وقصر المنفصل.',
    featuresEn:
      'Meticulously marked for Al-Duri’s major imalah, taqlil, hamzah easing, and short munfasil madd.',
    bestUseAr: 'لضبط أصول رواية الدوري وإتقان الإمالات البصرية',
    bestUseEn: 'Best for mastering Al-Duri’s imalah and phonetic principles',
    bestUseGoal: 'usul',
    availabilityAr: 'السودان، تشاد، الصومال، شرق وغرب أفريقيا، والسعودية',
    availabilityEn: 'Sudan, Chad, Somalia, East/West Africa, and Saudi Arabia',
    archiveIdentifier: 'quran-dury',
    pdfFileName: 'مصحف الدوري.pdf',
  },
  {
    id: 'mushaf-duri-bayan',
    category: 'single_narration',
    titleAr: 'مصحف رواية الدوري عن أبي عمرو (نسخة الضبط والتحقيق)',
    titleEn: 'Al-Duri ‘an Abi ‘Amr Verified Edition',
    narrationAr: 'رواية الدوري عن أبي عمرو البصري',
    narrationEn: 'Al-Duri ‘an Abi ‘Amr al-Basri',
    publisherAr: 'مكتبة القراءات والضبط القرآني (الطبعة المحققة)',
    publisherEn: 'Qira’at Verification Digital Press',
    featuresAr:
      'نص قرآني مضبوط بالحركات وعلامات الإدغام والإمالة والوقف وفق قراءة أبي عمرو البصري برواية حفص الدوري.',
    featuresEn:
      'Cleanly vocalized edition highlighting all Al-Duri assimilation and imalah positions for study.',
    bestUseAr: 'لمراجعة الفوارق الأصولية والفرشية لرواية الدوري',
    bestUseEn: 'Best for reviewing Al-Duri usul and farsh differences',
    bestUseGoal: 'usul',
    availabilityAr: 'السودان، مصر، والمكتبات البحثية المتخصصة في القراءات',
    availabilityEn: 'Sudan, Egypt, and specialized Qira’at libraries',
    archiveIdentifier: '547450000000000000',
    pdfFileName: 'aldory__aby__amr.pdf',
  },

  // --- رواية شعبة عن عاصم ---
  {
    id: 'mushaf-madinah-shubah',
    category: 'single_narration',
    titleAr: 'مصحف المدينة النبوية برواية شعبة عن عاصم',
    titleEn: 'Madinah Mushaf — Shu‘bah ‘an ‘Asim',
    narrationAr: 'رواية شعبة بن عياش عن عاصم',
    narrationEn: 'Shu‘bah ‘an ‘Asim',
    publisherAr: 'مجمع الملك فهد لطباعة المصحف الشريف',
    publisherEn: 'King Fahd Glorious Quran Printing Complex',
    featuresAr:
      'طبعة رسمية مخصصة لرواية شعبة، تبرز بوضوح مواضع الإمالة (رمياً، أعمى، نأى، بل ران) وإسكان ياءات الإضافة والاختلافات الفرشية عن حفص.',
    featuresEn:
      'Official King Fahd print tailored to Shu‘bah, highlighting his distinct imalat, saktah omissions, and lexical differences from Hafs.',
    bestUseAr: 'لضبط أصول وفرش رواية شعبة عن عاصم مستقلةً عن حفص',
    bestUseEn: 'Best for mastering Shu‘bah independently from Hafs',
    bestUseGoal: 'usul',
    availabilityAr: 'السعودية، العراق، الأردن، ومراكز تعليم القراءات',
    availabilityEn: 'Saudi Arabia, Iraq, Jordan, and Qira’at academies',
    archiveIdentifier: 'almadinah_4694694679469469',
    pdfFileName: 'almadinah___sho3bah.pdf',
  },

  // --- رواية السوسي عن أبي عمرو ---
  {
    id: 'mushaf-fahd-susi',
    category: 'single_narration',
    titleAr: 'مصحف المدينة النبوية برواية السوسي عن أبي عمرو',
    titleEn: 'Madinah Mushaf — Al-Susi ‘an Abi ‘Amr',
    narrationAr: 'رواية السوسي عن أبي عمرو البصري',
    narrationEn: 'Al-Susi ‘an Abi ‘Amr al-Basri',
    publisherAr: 'مجمع الملك فهد لطباعة المصحف الشريف',
    publisherEn: 'King Fahd Glorious Quran Printing Complex',
    featuresAr:
      'ضبط علمي متقن لأهم أصول السوسي: الإدغام الكبير (إدغام المثلين والمتقاربين والمتجانسين)، وإبدال الهمز الساكن حرف مد، مع الإمالة.',
    featuresEn:
      'Authoritative King Fahd edition marking Al-Susi’s major assimilation (al-idgham al-kabir) and hamzah substitution rules.',
    bestUseAr: 'لضبط الإدغام الكبير وإبدال الهمز في رواية السوسي',
    bestUseEn: 'Best for practicing Al-Susi’s major assimilation and hamzah changes',
    bestUseGoal: 'usul',
    availabilityAr: 'السعودية، العراق، السودان، ودور القراءات المعتمدة',
    availabilityEn: 'Saudi Arabia, Iraq, Sudan, and recognized Qira’at centers',
    archiveIdentifier: 'mushaf-al-soussi',
    pdfFileName: 'Mushaf Al-Soussi مصحف السوسي-مجمع الملك فهد لطباعة المصحف الشريف.pdf',
  },
  {
    id: 'mushaf-susi-study',
    category: 'single_narration',
    titleAr: 'مصحف رواية السوسي عن أبي عمرو (نسخة التحقيق والإدغام)',
    titleEn: 'Al-Susi Narration Study Edition',
    narrationAr: 'رواية السوسي عن أبي عمرو البصري',
    narrationEn: 'Al-Susi ‘an Abi ‘Amr al-Basri',
    publisherAr: 'سلسلة مصاحف الروايات الميسرة المحققة',
    publisherEn: 'Verified Individual Narrations Series',
    featuresAr:
      'تشكيل واضح للحروف المدغمة إدغاماً كبيراً مع تجريد الحرف الأول من السكون وتشديد الحرف الثاني لتسهيل الأداء التطبيقي على المبتدئين في الرواية.',
    featuresEn:
      'Clear diacritics for assimilated consonants helping students read Al-Susi’s major assimilation smoothly.',
    bestUseAr: 'لتطبيق الإدغام الكبير والإمالات عند دراسة قراءة أبي عمرو',
    bestUseEn: 'Best for step-by-step practice of Al-Susi assimilation rules',
    bestUseGoal: 'usul',
    availabilityAr: 'الأردن، العراق، مصر، والمكتبات التخصصية',
    availabilityEn: 'Jordan, Iraq, Egypt, and specialist collections',
    archiveIdentifier: '33444444444444444323',
    pdfFileName: 'alsoosy__aby___amr.pdf',
  },

  // --- باقي الروايات العشرين المفردة ---
  {
    id: 'mushaf-bazzi-ibn-kathir',
    category: 'single_narration',
    titleAr: 'مصحف رواية البزي عن ابن كثير المكي',
    titleEn: 'Al-Bazzi ‘an Ibn Kathir Mushaf',
    narrationAr: 'رواية البزي عن ابن كثير المكي',
    narrationEn: 'Al-Bazzi ‘an Ibn Kathir al-Makki',
    publisherAr: 'دار القراءات والتراث المكي (نسخة محققة)',
    publisherEn: 'Makkan Qira’at Verified Edition',
    featuresAr:
      'مضبوط لإظهار صلة ميم الجمع وصلة هاء الكناية وإسقاط إحدى الهمزتين من كلمتين وتاءات البزي وتشديداتها المخصوصة.',
    featuresEn:
      'Vocalized specifically for Al-Bazzi’s silat mim al-jam‘, ha’ al-kinayah elongation, and Makkan double-hamzah rules.',
    bestUseAr: 'لضبط أصول قراءة ابن كثير المكي برواية البزي',
    bestUseEn: 'Best for studying Ibn Kathir’s narration via Al-Bazzi',
    bestUseGoal: 'usul',
    availabilityAr: 'الحجاز، مصر، الأردن، ومكتبات القراءات',
    availabilityEn: 'Hijaz, Egypt, Jordan, and Qira’at libraries',
    archiveIdentifier: '20210609_1881',
    pdfFileName: 'مصحف البزي عن ابن كثير.pdf',
  },
  {
    id: 'mushaf-qunbul-ibn-kathir',
    category: 'single_narration',
    titleAr: 'مصحف رواية قنبل عن ابن كثير المكي',
    titleEn: 'Qunbul ‘an Ibn Kathir Mushaf',
    narrationAr: 'رواية قنبل عن ابن كثير المكي',
    narrationEn: 'Qunbul ‘an Ibn Kathir al-Makki',
    publisherAr: 'دار القراءات والتراث المكي (نسخة محققة)',
    publisherEn: 'Makkan Qira’at Verified Edition',
    featuresAr:
      'يبرز مواضع إبدال الصاد سيناً (السراط / بسطة / يبسط) وإبدال الهمزتين وصلة ميم الجمع وهاء الكناية لدى الإمام قنبل.',
    featuresEn:
      'Clearly indicates Qunbul’s sin pronunciations, mim al-jam‘ connection, and distinct Makkan consonant rules.',
    bestUseAr: 'لضبط الفروق الدقيقة بين قنبل والبزي عن ابن كثير',
    bestUseEn: 'Best for mastering Qunbul’s differences alongside Al-Bazzi',
    bestUseGoal: 'usul',
    availabilityAr: 'مكة المكرمة، القاهرة، وعمان، ومعاهد الإقراء',
    availabilityEn: 'Makkah, Cairo, Amman, and Quranic certification centers',
    archiveIdentifier: '20210609_20210609_1453',
    pdfFileName: 'مصحف قنبل عن ابن كثير.pdf',
  },
  {
    id: 'mushaf-hisham-ibn-amir',
    category: 'single_narration',
    titleAr: 'مصحف رواية هشام عن ابن عامر الشامي',
    titleEn: 'Hisham ‘an Ibn ‘Amir al-Shami Mushaf',
    narrationAr: 'رواية هشام بن عمار عن ابن عامر الشامي',
    narrationEn: 'Hisham ‘an Ibn ‘Amir al-Shami',
    publisherAr: 'لجنة ضبط المصاحف الشامية (نسخة محققة)',
    publisherEn: 'Levantine Qira’at Print',
    featuresAr:
      'ضبط دقيق للهمزتين من كلمة وتغيير الهمز المتطرف عند الوقف وإمالات فواتح السور وقراءة (كن فيكونُ) و(سفه نفسَه) عند هشام.',
    featuresEn:
      'Highlights Hisham’s hamzah changes at pause, surah-opening imalat, and Syrian grammatical recitations.',
    bestUseAr: 'لدراسة أصول القراءة الشامية برواية هشام',
    bestUseEn: 'Best for mastering Hisham’s Levantine recitation rules',
    bestUseGoal: 'usul',
    availabilityAr: 'دمشق، عمان، القاهرة، ومراكز القراءات السبع',
    availabilityEn: 'Damascus, Amman, Cairo, and Seven Qira’at institutes',
    archiveIdentifier: '20210628_20210628_1055',
    pdfFileName: 'مصحف رواية هشام عن ابن عامر.pdf',
  },
  {
    id: 'mushaf-ibn-dhakwan-ibn-amir',
    category: 'single_narration',
    titleAr: 'مصحف رواية ابن ذكوان عن ابن عامر الشامي',
    titleEn: 'Ibn Dhakwan ‘an Ibn ‘Amir Mushaf',
    narrationAr: 'رواية ابن ذكوان عن ابن عامر الشامي',
    narrationEn: 'Ibn Dhakwan ‘an Ibn ‘Amir al-Shami',
    publisherAr: 'لجنة ضبط المصاحف الشامية (نسخة محققة)',
    publisherEn: 'Levantine Qira’at Print',
    featuresAr:
      'يميز إمالة (جاء / شاء / زاد) وتوسط المتصل والمنفصل عند ابن ذكوان، وإدغام ذال (إذ) ودال (قد) وثاء التأنيث وفق الشاطبية.',
    featuresEn:
      'Highlights Ibn Dhakwan’s distinct imalat in verbs, medium elongation, and consonant assimilations.',
    bestUseAr: 'لإتمام روايتي الإمام ابن عامر الشامي مع الدقة في الإمالات',
    bestUseEn: 'Best for completing Ibn ‘Amir’s second canonical narration',
    bestUseGoal: 'usul',
    availabilityAr: 'بلاد الشام، مصر، والمكتبات الإلكترونية المحققة',
    availabilityEn: 'Levant, Egypt, and verified digital Quran repositories',
    archiveIdentifier: 'ALAJRE_DAKWANAMIR',
    pdfFileName: 'DAKWAN_AMIR.pdf',
  },
  {
    id: 'mushaf-khalaf-hamzah',
    category: 'single_narration',
    titleAr: 'مصحف رواية خلف عن حمزة (وبالهامش خلاد)',
    titleEn: 'Khalaf ‘an Hamzah Mushaf (with Khallad Margin)',
    narrationAr: 'رواية خلف عن حمزة الزيات (مع بيان خلاد في الهامش)',
    narrationEn: 'Khalaf ‘an Hamzah (Khallad in margin)',
    publisherAr: 'دار الضبط الكوفي للقراءات (جودة عالية)',
    publisherEn: 'Kufan Qira’at High-Resolution Edition',
    featuresAr:
      'يضبط سكتات حمزة على أل والشيء والمفصول، وإشباع المدين المتصل والمنفصل، وتسهيل/تغيير الهمز المتطرف وقفاً بدقة بالغة.',
    featuresEn:
      'Carefully marks Hamzah’s pauses (sakt), full 6-harakat elongations, and detailed stop-rules on final hamzah.',
    bestUseAr: 'للتدرب على أحكام الوقف على الهمز والسكتات في قراءة حمزة',
    bestUseEn: 'Best for mastering Hamzah’s complex sakt and waqf hamzah rules',
    bestUseGoal: 'usul',
    availabilityAr: 'مصر، السعودية، والعراق، ومعاهد الإقراء المتقدمة',
    availabilityEn: 'Egypt, Saudi Arabia, Iraq, and advanced Qira’at institutes',
    archiveIdentifier: 'mashaf-khalf-an-hamzat-min-alshshatibia-hd',
    pdfFileName: 'مصحف برواية خلف عن سليم عن حمزة وبالهامش ما خالفه فيه خلاد من الشاطبية - جودة عالية.pdf',
  },
  {
    id: 'mushaf-kisai-shatibiyyah',
    category: 'single_narration',
    titleAr: 'مصحف قراءة الإمام الكسائي (من طريق الشاطبية)',
    titleEn: 'Al-Kisa’i Qira’ah Mushaf (Tariq al-Shatibiyyah)',
    narrationAr: 'قراءة الكسائي (أبو الحارث الليث والدوري)',
    narrationEn: 'Al-Kisa’i (Al-Layth & Al-Duri)',
    publisherAr: 'مشروع مصاحف القراءات — إعداد الشيخ علي صالح فرج',
    publisherEn: 'Qira’at Mushaf Series — Ed. Ali Salih Faraj',
    featuresAr:
      'ضبط بديع لإمالة هاء التأنيث وقفاً والإمالات المطردة لدى الكسائي وإدغاماته المخصوصة مع توضيح خلاف الراويين.',
    featuresEn:
      'Shows Al-Kisa’i’s signature feminine ta’ imalah on pause, verbal imalat, and differences between Al-Layth and Al-Duri.',
    bestUseAr: 'لإتقان الإمالات وهاء التأنيث في قراءة الكسائي الكوفي',
    bestUseEn: 'Best for mastering Al-Kisa’i’s imalah patterns',
    bestUseGoal: 'usul',
    availabilityAr: 'مصر، الأردن، والمكتبات الأكاديمية للقراءات',
    availabilityEn: 'Egypt, Jordan, and academic Qira’at collections',
    archiveIdentifier: 'alisaleh094_gmail_20170324_1800',
    pdfFileName: 'مصحف الكسائي من الشاطبية اعداد الفقير إلى عفو ربه علي بن عبد المنعم صالح فرج.pdf',
  },
  {
    id: 'mushaf-abu-jafar',
    category: 'single_narration',
    titleAr: 'مصحف قراءة الإمام أبي جعفر المدني (متمم العشر)',
    titleEn: 'Abu Ja‘far al-Madani Mushaf (from Al-Durrah)',
    narrationAr: 'قراءة أبي جعفر المدني (ابن وردان وابن جماز)',
    narrationEn: 'Abu Ja‘far al-Madani (Ibn Wardan & Ibn Jammaz)',
    publisherAr: 'طبعة القراءات الثلاث المتممة للعشر',
    publisherEn: 'Three Completing Qira’at Edition',
    featuresAr:
      'يوضح إبدال الهمز الساكن مطلقاً، وإخفاء النون والتنوين عند الخاء والغين، وصلة ميم الجمع، وقصر المنفصل في قراءة أهل المدينة.',
    featuresEn:
      'Highlights Abu Ja‘far’s hamzah substitution, ikhfa before kha/ghayn, mim al-jam‘ connection, and short munfasil.',
    bestUseAr: 'لدارسي القراءات الثلاث المتممة للعشر من طريق الدرة',
    bestUseEn: 'Best for students of Al-Durrah studying Abu Ja‘far',
    bestUseGoal: 'usul',
    availabilityAr: 'المدينة المنورة، القاهرة، وتونس، وطلاب القراءات العشر',
    availabilityEn: 'Madinah, Cairo, Tunisia, and Ten Qira’at students',
    archiveIdentifier: 'o_792',
    pdfFileName: 'مصحف أبي جعفر.pdf',
  },
  {
    id: 'mushaf-ruways-yaqub',
    category: 'single_narration',
    titleAr: 'مصحف رواية رويس عن يعقوب الحضرمي',
    titleEn: 'Ruways ‘an Ya‘qub al-Hadrami Mushaf',
    narrationAr: 'رواية رويس عن يعقوب الحضرمي (من الدرة)',
    narrationEn: 'Ruways ‘an Ya‘qub al-Hadrami',
    publisherAr: 'طبعة القراءات الثلاث المتممة للعشر',
    publisherEn: 'Three Completing Qira’at Edition',
    featuresAr:
      'يضبط هاءات السكت على جمع المذكر والمؤنث وياءات المتكلم (يا عبادي) وإشباع ضم الهاء بعد الياء الساكنة وقصر المنفصل.',
    featuresEn:
      'Highlights Ruways’s ha’ al-sakt on plural endings, preservation of ya’ات al-mutakallim, and Basran vowel harmony.',
    bestUseAr: 'لضبط أصول رواية رويس ومقارنتها بأصل أبي عمرو',
    bestUseEn: 'Best for mastering Ruways’s principles under Ya‘qub',
    bestUseGoal: 'usul',
    availabilityAr: 'مراكز القراءات العشر ومكتبات التحقيق الإسلامي',
    availabilityEn: 'Ten Qira’at institutes and Islamic research libraries',
    archiveIdentifier: 'rowais----an---ya3qoop',
    pdfFileName: 'rowais----an---ya3qoop.pdf',
  },
  {
    id: 'mushaf-rawh-yaqub',
    category: 'single_narration',
    titleAr: 'مصحف رواية روح عن يعقوب الحضرمي',
    titleEn: 'Rawh ‘an Ya‘qub al-Hadrami Mushaf',
    narrationAr: 'رواية روح عن يعقوب الحضرمي (من الدرة)',
    narrationEn: 'Rawh ‘an Ya‘qub al-Hadrami',
    publisherAr: 'طبعة القراءات الثلاث المتممة للعشر',
    publisherEn: 'Three Completing Qira’at Edition',
    featuresAr:
      'يبين مواضع فتح الهاء بعد الياء الساكنة، وقراءة الهمزتين، والفوارق بين روح ورويس في الإدغام والفرش.',
    featuresEn:
      'Details Rawh’s distinctions from Ruways in pronoun endings, double hamzah, and farsh variants.',
    bestUseAr: 'لإتمام دراسة قراءة الإمام يعقوب الحضرمي',
    bestUseEn: 'Best for completing Ya‘qub al-Hadrami’s narration pair',
    bestUseGoal: 'usul',
    availabilityAr: 'دور التراث الإسلامي، مصر، السعودية، والشام',
    availabilityEn: 'Egypt, Saudi Arabia, Levant, and Qira’at bookshops',
    archiveIdentifier: 'rooh---an--ya3qoop',
    pdfFileName: 'rooh---an--ya3qoop.pdf',
  },

  // =========================================================================
  // ثانيًا: مصاحف القراءات المجمّعة (للدراسة والمقارنة)
  // =========================================================================
  {
    id: 'mushaf-qiraat-ashr-rajeh',
    category: 'comparative_qiraat',
    titleAr: 'مصحف القراءات العشر المتواترة من طريقي الشاطبية والدرة',
    titleEn: 'Comprehensive Ten Qira’at Mushaf (Shatibiyyah & Durrah)',
    narrationAr: 'القراءات العشر المتواترة الصغرى (مجمّعة)',
    narrationEn: 'All 10 Canonical Qira’at (Shatibiyyah & Durrah)',
    publisherAr: 'دار الفجر الإسلامي / إشراف الشيخ محمد كريم راجح',
    publisherEn: 'Dar al-Fajr al-Islami — Supervised by Sh. Muhammad Karim Rajih',
    featuresAr:
      'متن القرآن برواية حفص مع تلوين الكلمات المختلف فيها بين القراء العشرة وبيان وجوه القراءات والأدلة في الهوامش الجانبية بدقة عالية.',
    featuresEn:
      'Color-highlighted variant words in the Hafs text paired with crisp marginal breakdowns of every valid reading across the 10 Qira’at.',
    bestUseAr: 'للمقارنة الشاملة بين القراءات العشر وتحضير الإجازات (الجمع)',
    bestUseEn: 'Best for comparative Ten Qira’at study and Ijazah preparation',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'سوريا، لبنان، مصر، السعودية، وتونس، ومكتبات طلاب القراءات',
    availabilityEn: 'Syria, Lebanon, Egypt, Saudi Arabia, Tunisia, and worldwide Qira’at centers',
    archiveIdentifier: 'sa71mir_gmail_20160328',
    pdfFileName: 'مصحف القراءات العشر طريق الشاطبية والدرة للشيخ محمد كريم راجح.pdf',
  },
  {
    id: 'mushaf-tajweed-ashr-maasarawi',
    category: 'comparative_qiraat',
    titleAr: 'مصحف التجويد وبهامشه القراءات العشر المتواترة',
    titleEn: 'Tajweed Color Mushaf with Ten Qira’at Margins (Al-Ma‘sarawi)',
    narrationAr: 'القراءات العشر المتواترة + الترميز التجويدي',
    narrationEn: 'Ten Qira’at + Color Tajweed Coding',
    publisherAr: 'دار المعرفة — مراجعة فضيلة الشيخ د. أحمد عيسى المعصراوي',
    publisherEn: 'Dar Al-Maarifah — Reviewed by Dr. Ahmad Isa al-Ma‘sarawi',
    featuresAr:
      'يدمج بين تلوين أحكام التجويد في المتن وبيان وجوه القراءات العشر المتواترة في الهامش السفلي والجانبي بإشراف شيخ عموم المقارئ المصرية الأسبق.',
    featuresEn:
      'Unites color-coded Tajweed within the main text with verified Ten Qira’at marginal notes reviewed by Egypt’s former Chief Reciter.',
    bestUseAr: 'للجمع بين التطبيق التجويدي الملون ومعرفة أوجه القراءات العشر',
    bestUseEn: 'Best for combining color-coded Tajweed with comparative Qira’at study',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'مصر، بلاد الشام، دول الخليج، والمعاهد القرآنية',
    availabilityEn: 'Egypt, Levant, Gulf states, and Quranic institutes',
    archiveIdentifier: 'sa71mir_gmail_20160331_2034',
    pdfFileName: 'مصحف التجويد وبهامشه القراءات العشر المتواترة  للشيخ المعصراوي.pdf',
  },
  {
    id: 'mushaf-tawafuqat-color',
    category: 'comparative_qiraat',
    titleAr: 'مصحف التوافقات (المقارنة اللونية بين مواضع الاتفاق والاختلاف)',
    titleEn: 'Mushaf al-Tawafuqat (Two-Color Concordance Edition)',
    narrationAr: 'مقارنة القراءات (الترميز اللوني لمواضع الاتفاق والاختلاف)',
    narrationEn: 'Comparative Qira’at Agreement & Divergence Edition',
    publisherAr: 'إصدار التوافقات — طبعة دراسية ملونة (على نسق توافقات مجمع الملك فهد)',
    publisherEn: 'Al-Tawafuqat Color Comparative Edition',
    featuresAr:
      'يعتمد نظام الألوان الفوري للتمييز بين مواضع الاتفاق بين القراء ومواضع الانفراد والاختلاف، مما يسهّل استحضار المتشابه والفرش في لمحة.',
    featuresEn:
      'Dual-color highlighting distinguishing agreed wording from divergent Qira’at positions for rapid visual comparison.',
    bestUseAr: 'للمقارنة السريعة وضبط مواطن الخلاف في القراءات',
    bestUseEn: 'Best for quick visual mastery of points of agreement and difference',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'السعودية، تركيا، مصر، ومكتبات الدراسات القرآنية',
    availabilityEn: 'Saudi Arabia, Turkey, Egypt, and specialist academic bookstores',
    archiveIdentifier: 'Quran30',
    pdfFileName: 'Quran30.pdf',
  },
  {
    id: 'mushaf-four-narrations-color',
    category: 'comparative_qiraat',
    titleAr: 'مصحف القراءات الأربع (حفص — ورش — قالون — الدوري) بالترميز اللوني',
    titleEn: 'Four Major Narrations Comparative Mushaf (Hafs, Warsh, Qalun, Duri)',
    narrationAr: 'أشهر أربع روايات في العالم الإسلامي (مجمّعة)',
    narrationEn: 'Hafs, Warsh, Qalun & Al-Duri Combined',
    publisherAr: 'مؤسسة الترميز اللوني للقراءات',
    publisherEn: 'Color-Coded Four Narrations Project',
    featuresAr:
      'يجمع في صفحة واحدة الفوارق بين أشهر أربع روايات متداولة اليوم في المشرق والمغرب والسودان بلون مميز لكل راوٍ.',
    featuresEn:
      'Maps every difference across the four most widely recited narrations in the Muslim world using distinct color keys.',
    bestUseAr: 'للمقارنة العملية بين الروايات الأربع المنتشرة في العالم الإسلامي',
    bestUseEn: 'Best for comparing the four most widely practiced narrations globally',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'تونس، المغرب، مصر، السودان، ومراكز التدريب القرآني',
    availabilityEn: 'Tunisia, Morocco, Egypt, Sudan, and Quranic training centers',
    archiveIdentifier: 'Quran_Qraat-Trm',
    pdfFileName: 'Quran_Qraat-trm.pdf',
  },
  {
    id: 'mushaf-damrah-bazzi-qunbul',
    category: 'comparative_qiraat',
    titleAr: 'مصحف البزي عن ابن كثير وبالهامش قنبل (سلسلة الشيخ توفيق ضمرة)',
    titleEn: 'Al-Bazzi with Qunbul Margin (Sh. Tawfiq Damrah Series)',
    narrationAr: 'قراءة ابن كثير المكي (البزي + قنبل في الهامش)',
    narrationEn: 'Ibn Kathir (Al-Bazzi + Qunbul Margin)',
    publisherAr: 'المصاحف المعلّمة بالهامش — مراجعة وإشراف الشيخ توفيق إبراهيم ضمرة',
    publisherEn: 'Marginal Series — Supervised by Sh. Tawfiq Ibrahim Damrah',
    featuresAr:
      'مصحف معلم بالهامش يجمع راويي ابن كثير المكي مع التنبيه على مواضع الصلة والإبدال والفوارق الفرشية في موضعها الدقيق.',
    featuresEn:
      'Annotated margin Mushaf pairing Al-Bazzi and Qunbul with side-by-side alerts on Makkan recitation rules.',
    bestUseAr: 'لإتقان قراءة الإمام ابن كثير براوييه في مصحف واحد',
    bestUseEn: 'Best for studying both narrations of Ibn Kathir together',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'الأردن (عمان)، فلسطين، مصر، وطلبة القراءات عالمياً',
    availabilityEn: 'Jordan, Palestine, Egypt, and global Qira’at students',
    archiveIdentifier: '20191016_20191016_1330',
    pdfFileName: 'رواية البزي عن ابن كثير وبالهامش رواية قنبل  اقرا  اونلاين القران مكتوب  مصحف مراجعة الشيخ توفيق ضمرة ضمره .pdf',
  },
  {
    id: 'mushaf-damrah-qalun-silah-makki-madani',
    category: 'comparative_qiraat',
    titleAr: 'مصحف قالون لأصحاب الصلة وبالهامش ابن كثير وأبو جعفر (الشيخ توفيق ضمرة)',
    titleEn: 'Qalun (Silah) with Ibn Kathir & Abu Ja‘far Margin (Sh. Damrah)',
    narrationAr: 'رواية قالون بالصلة + ابن كثير وأبو جعفر',
    narrationEn: 'Qalun (Silah) + Ibn Kathir & Abu Ja‘far',
    publisherAr: 'المصاحف المعلّمة بالهامش — مراجعة الشيخ توفيق إبراهيم ضمرة',
    publisherEn: 'Marginal Series — Sh. Tawfiq Ibrahim Damrah',
    featuresAr:
      'تصنيف منهجي رائع يجمع القراء الثلاثة أصحاب صلة ميم الجمع (قالون، ابن كثير، أبو جعفر) لتسهيل الجمع والمراجعة دون تشويش.',
    featuresEn:
      'Groups the three imams who share mim al-jam‘ connection rules into one practical marginal comparison.',
    bestUseAr: 'لتسهيل جمع قراء الصلة الثلاثة ومقارنة أصولهم وفرشهم',
    bestUseEn: 'Best for practicing the three Silah readers together',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'الأردن، تونس، مصر، ومعاهد القراءات العشر',
    availabilityEn: 'Jordan, Tunisia, Egypt, and Ten Qira’at academies',
    archiveIdentifier: 'bbbbbbbbbbbbbbbbbbbbbbbbbbb191016_1333',
    pdfFileName: 'رواية قالون لأصحاب الصلة وبالهامش ابن كثير وأبوجعفر  اقرا  اونلاين القران مكتوب  مصحف مراجعة الشيخ توفيق ضمرة ضمره .pdf',
  },
  {
    id: 'mushaf-damrah-hafs-yaqub',
    category: 'comparative_qiraat',
    titleAr: 'مصحف حفص عن عاصم وبالهامش رواية يعقوب الحضرمي (الشيخ توفيق ضمرة)',
    titleEn: 'Hafs with Ya‘qub al-Hadrami Margin (Sh. Tawfiq Damrah)',
    narrationAr: 'حفص عن عاصم + قراءة يعقوب الحضرمي في الهامش',
    narrationEn: 'Hafs ‘an ‘Asim + Ya‘qub al-Hadrami Margin',
    publisherAr: 'المصاحف المعلّمة بالهامش — مراجعة الشيخ توفيق إبراهيم ضمرة',
    publisherEn: 'Marginal Series — Sh. Tawfiq Ibrahim Damrah',
    featuresAr:
      'يعرض في الهامش المواضع التي خالف فيها الإمام يعقوب الحضرمي (رويس وروح) رواية حفص، مما ييسر إتقان القراءة العاشرة.',
    featuresEn:
      'Highlights every divergence of Ya‘qub al-Hadrami (Ruways & Rawh) in the margin alongside Hafs.',
    bestUseAr: 'لتثبيت قراءة يعقوب الحضرمي بالمقارنة المباشرة مع حفص',
    bestUseEn: 'Best for mastering Ya‘qub al-Hadrami compared to Hafs',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'الأردن، الخليج العربي، ومصر',
    availabilityEn: 'Jordan, Gulf countries, and Egypt',
    archiveIdentifier: '20191016_vvvvvvvvvvvvvvvvvvvvvvvvvvvv',
    pdfFileName: 'رواية حفص عن عاصم وبالهامش رواية يعقوب  اقرا  اونلاين القران مكتوب  مصحف مراجعة الشيخ توفيق ضمرة ضمره .pdf',
  },
  {
    id: 'mushaf-margin-duri-susi',
    category: 'comparative_qiraat',
    titleAr: 'مصحف الدوري وبالهامش ما خالفه فيه السوسي عن أبي عمرو البصري',
    titleEn: 'Al-Duri with Al-Susi Margin (Abu ‘Amr al-Basri Pair)',
    narrationAr: 'قراءة أبي عمرو البصري (الدوري + السوسي في الهامش)',
    narrationEn: 'Abu ‘Amr al-Basri (Al-Duri + Al-Susi Margin)',
    publisherAr: 'سلسلة المصاحف المعلّمة بالهامش (تحقيق أوجه البصري)',
    publisherEn: 'Marginal Series — Abu ‘Amr Comparative Print',
    featuresAr:
      'مصحف متخصّص يبرز اتفاق واختلاف الدوري والسوسي خصوصاً في الإدغام الكبير وإبدال الهمزات لتسريع إتقان القراءة البصرية.',
    featuresEn:
      'Pairs Al-Duri and Al-Susi in a focused marginal format emphasizing major assimilation and hamzah shifts.',
    bestUseAr: 'للمقارنة الدقيقة بين راويي الإمام أبي عمرو البصري',
    bestUseEn: 'Best for comparing Al-Duri and Al-Susi directly',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'السودان، الأردن، ومكتبات القراءات السبع',
    availabilityEn: 'Sudan, Jordan, and Seven Qira’at libraries',
    archiveIdentifier: 'pdfquranxxxxxxxxxxxxxxxxxxxx',
    pdfFileName: 'رواية الدوري وبالهامش ما خالفه فيه السوسي عن أبي عمرو البصري pdf quran    مصحف  .pdf',
  },
  {
    id: 'mushaf-margin-hafs-shubah',
    category: 'comparative_qiraat',
    titleAr: 'مصحف حفص عن عاصم وبالهامش رواية شعبة',
    titleEn: 'Hafs ‘an ‘Asim with Shu‘bah Margin Edition',
    narrationAr: 'قراءة الإمام عاصم الكوفي (حفص + شعبة في الهامش)',
    narrationEn: 'Imam ‘Asim (Hafs + Shu‘bah Margin)',
    publisherAr: 'سلسلة المصاحف المعلّمة بالهامش للقراءات',
    publisherEn: 'Annotated Marginal Quran Series',
    featuresAr:
      'بيان فوري على هامش مصحف حفص لكل مواضع خلاف شعبة بن عياش مع تمييز الكلمات المختلف فيها في نفس السطر.',
    featuresEn:
      'Marks every point where Shu‘bah differs from Hafs directly in the margin opposite the exact line.',
    bestUseAr: 'لجمع قراءة الإمام عاصم براوييه حفص وشعبة بسهولة',
    bestUseEn: 'Best for mastering Imam ‘Asim’s two narrations side by side',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'العراق، مصر، الأردن، والجامعات الإسلامية',
    availabilityEn: 'Iraq, Egypt, Jordan, and Islamic universities',
    archiveIdentifier: '20200228_20200228_2239',
    pdfFileName: 'رواية حفص عن عاصم وبالهامش رواية شعبة.pdf',
  },
  {
    id: 'mushaf-shamarly-abu-jafar',
    category: 'comparative_qiraat',
    titleAr: 'مصحف الشمرلي وبالهامش قراءة أبي جعفر المدني',
    titleEn: 'Al-Shamarly Mushaf with Abu Ja‘far Margin',
    narrationAr: 'رواية حفص + قراءة أبي جعفر في الهامش',
    narrationEn: 'Hafs + Abu Ja‘far Margin',
    publisherAr: 'الطبعة الشمرلية المعلّمة بالهامش',
    publisherEn: 'Shamarly Marginal Qira’at Edition',
    featuresAr:
      'يمزج بين رسم مصحف الشمرلي المحبوب لدى الحفاظ وبين تقييد فوارق قراءة أبي جعفر المدني من طريق الدرة في الهامش.',
    featuresEn:
      'Combines the beloved Shamarly page layout with complete marginal annotations for Abu Ja‘far al-Madani.',
    bestUseAr: 'للمقارنة بين خط الشمرلي وقراءة أبي جعفر المدني',
    bestUseEn: 'Best for memorizers using Shamarly who are adding Abu Ja‘far',
    bestUseGoal: 'qiraat_compare',
    availabilityAr: 'مصر، ليبيا، ومعاهد القراءات الأزهرية',
    availabilityEn: 'Egypt, Libya, and Azhari Qira’at institutes',
    archiveIdentifier: 'Shamarly_AbuJaffar',
    pdfFileName: 'مصحف الشمرلي - أبو جعفر.pdf',
  },
];

export interface HowToChooseAdvice {
  goal: MushafBestUseGoal;
  titleAr: string;
  titleEn: string;
  adviceAr: string;
  adviceEn: string;
  recommendedIds: string[];
}

export const HOW_TO_CHOOSE_GUIDES: HowToChooseAdvice[] = [
  {
    goal: 'memorization',
    titleAr: 'هدفي: الحفظ اليومي وتثبيت المتشابهات',
    titleEn: 'Goal: Daily Memorization & Retention',
    adviceAr:
      'اختر مصحفاً واحداً لا تغيّره طوال فترة حفظك لتنطبع صور الصفحات في ذهنك: يُنصح بـ «مصحف المدينة النبوية» (ينتهي كل وجه برأس آية) أو «مصحف الشمرلي» أو «مصحف قالون التونسي» في بلاد المغرب العربي.',
    adviceEn:
      'Stick to a single consistent layout so visual page memory locks in: the Madinah Mushaf (15 lines ending on ayah boundaries), Al-Shamarly, or Tunisian Qalun are top choices.',
    recommendedIds: ['mushaf-madinah-hafs', 'mushaf-shamarly-hafs', 'mushaf-qalun-tunisia'],
  },
  {
    goal: 'usul',
    titleAr: 'هدفي: إتقان أصول الرواية المفردة وضبطها',
    titleEn: 'Goal: Mastering Single-Narration Principles',
    adviceAr:
      'اعتمد الطبعة الرسمية المضبوطة لتلك الرواية من مجمع الملك فهد أو المؤسسات المعتمدة (كالمصحف المحمدي لورش، ومصحف قالون التونسي، ومصحف المدينة للدوري أو شعبة أو السوسي) لأنها تضبط علامات الإمالة والنقل والإدغام بدقة محكّمة.',
    adviceEn:
      'Use an officially proofread print dedicated to that narration (e.g., Al-Mushaf al-Muhammadi for Warsh, Tunisian Qalun, or King Fahd editions for Duri/Shu‘bah/Susi) for rigorous diacritics.',
    recommendedIds: [
      'mushaf-mohammedi-warsh',
      'mushaf-qalun-tunisia',
      'mushaf-madinah-duri',
      'mushaf-fahd-susi',
      'mushaf-madinah-shubah',
    ],
  },
  {
    goal: 'tajweed_color',
    titleAr: 'هدفي: تطبيق أحكام التجويد بصرياً عبر التلوين',
    titleEn: 'Goal: Visual Color-Coded Tajweed Application',
    adviceAr:
      'يُعد «مصحف التجويد الملون» (دار المعرفة) بالرواية التي تقرأ بها (حفص، ورش، أو قالون) الخيار الأنسب، إذ ينبّهك لحظياً بألوان ثابتة لمقادير المدود والغنن والقلقلة ومواضع الإدغام.',
    adviceEn:
      'Dar Al-Maarifah’s Tajweed Color-Coded Mushaf in your chosen narration (Hafs, Warsh, or Qalun) trains your eye immediately on elongation lengths, ghunnah, and qalqalah.',
    recommendedIds: ['mushaf-maarifa-hafs', 'mushaf-maarifa-warsh', 'mushaf-maarifa-qalun'],
  },
  {
    goal: 'qiraat_compare',
    titleAr: 'هدفي: دراسة القراءات المتواترة والمقارنة بالهامش',
    titleEn: 'Goal: Comparative Qira’at & Academic Study',
    adviceAr:
      'ابدأ بـ «المصاحف المعلّمة بالهامش» (كسلسلة الشيخ توفيق ضمرة للمقارنة الثنائية)، ثم انتقل إلى «مصحف التوافقات» و«مصحف القراءات العشر المتواترة» (الشاطبية والدرة) لضبط أوجه الجمع والخلاف.',
    adviceEn:
      'Start with two-narration marginal prints (such as Sheikh Tawfiq Damrah’s series), then progress to Al-Tawafuqat and full Ten Qira’at editions for comparative mastery.',
    recommendedIds: [
      'mushaf-qiraat-ashr-rajeh',
      'mushaf-tawafuqat-color',
      'mushaf-damrah-qalun-silah-makki-madani',
    ],
  },
];

export function filterMasahifDirectory(
  items: MushafDirectoryItem[],
  searchTerm: string,
  categoryFilter: 'all' | MushafCategory,
  bookmarkedOnly: boolean,
  bookmarkedIds: Set<string>
): MushafDirectoryItem[] {
  const q = searchTerm.trim().toLowerCase();
  return items.filter((item) => {
    if (bookmarkedOnly && !bookmarkedIds.has(item.id)) return false;
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (!q) return true;
    const haystack = [
      item.titleAr,
      item.titleEn,
      item.narrationAr,
      item.narrationEn,
      item.publisherAr,
      item.publisherEn,
      item.featuresAr,
      item.bestUseAr,
      item.availabilityAr,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function buildMushafEmbedUrl(identifier: string): string {
  return `https://archive.org/embed/${encodeURIComponent(identifier)}`;
}

export function buildMushafDirectPdfUrl(identifier: string, pdfFileName: string): string {
  return `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeURIComponent(pdfFileName)}`;
}

export function loadMasahifBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(MASAHIF_BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveMasahifBookmarks(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MASAHIF_BOOKMARKS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}
