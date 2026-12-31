export type ZakatMawarithDomain = 'zakat' | 'mawarith';

export interface TafsirEntry {
  scholarAr: string;
  scholarEn: string;
  bookAr: string;
  summaryAr: string;
  summaryEn: string;
}

export interface ScholarlyVerse {
  id: string;
  domain: ZakatMawarithDomain;
  surahRefAr: string;
  surahRefEn: string;
  ayahTextAr: string;
  topicAr: string;
  topicEn: string;
  tafsirs: TafsirEntry[];
}

export interface ScholarlyHadith {
  id: string;
  domain: ZakatMawarithDomain;
  topicAr: string;
  topicEn: string;
  hadithTextAr: string;
  narratorAr: string;
  sourceAr: string;
  sourceEn: string;
  rulingSummaryAr: string;
  rulingSummaryEn: string;
}

export interface StructuredTableRow {
  col1Ar: string;
  col2Ar: string;
  col3Ar: string;
  col1En: string;
  col2En: string;
  col3En: string;
}

export interface ScholarlyChapter {
  id: string;
  domain: ZakatMawarithDomain;
  order: number;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  pointsAr: string[];
  pointsEn: string[];
  table?: {
    titleAr: string;
    titleEn: string;
    headersAr: [string, string, string];
    headersEn: [string, string, string];
    rows: StructuredTableRow[];
  };
  sourceNoteAr: string;
  sourceNoteEn: string;
}

export interface ReferenceBook {
  id: string;
  category: 'tafsir' | 'hadith' | 'fiqh_zakat' | 'mawarith';
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  roleAr: string;
  roleEn: string;
}

// ============================================================================
// 1. الآيات القرآنية وتفسيرها حسب أشهر التفاسير المعتمدة
//    (الطبري، ابن كثير، القرطبي، السعدي)
// ============================================================================
export const ZAKAT_MAWARITH_VERSES: ScholarlyVerse[] = [
  {
    id: 'zv-tawbah-103',
    domain: 'zakat',
    surahRefAr: 'سورة التوبة: الآية ١٠٣',
    surahRefEn: 'Surah At-Tawbah: 103',
    topicAr: 'حكمة مشروعية الزكاة وتزكية النفوس',
    topicEn: 'Wisdom & Purification of Zakat',
    ayahTextAr:
      '﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا وَصَلِّ عَلَيْهِمْ ۖ إِنَّ صَلَاتَكَ سَكَنٌ لَّهُمْ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'أمر الله نبيه ﷺ بأخذ صدقة من أموالهم تطهرهم من دنس الذنوب وآثار الشح والبخل، وترفع شأنهم وتنمي أخلاقهم، مع الدعاء لهم الذي يطمئن نفوسهم.',
        summaryEn:
          'Allah commands taking charity to cleanse givers from sins and stinginess, elevate their character, and comfort them through the Prophet’s supplication.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'الآية عامة في وجوب الزكاة وإن كان سبب نزولها في أبي لبابة ومن تاب معه، وتدل على أن الصدقة تطهير للمال والنفس واستحقاق لدعاء الإمام أو العامل بالبركة.',
        summaryEn:
          'Establishes the general obligation of Zakat purifying both wealth and soul, and supports praying for the giver’s blessing.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'استنبط الفقهاء منها أن للسلطان أو ولي الأمر أخذ الزكاة وجبايتها من الأغنياء وتوزيعها في مصارفها، كما استُحب الدعاء للمُخرج بالبركة.',
        summaryEn:
          'Jurists infer the authority of the ruler to collect and distribute Zakat, and the recommendation to pray for donors.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'الزكاة تطهر العبد من الأخلاق الرذيلة والشح، وتزكيه بالصفات الحميدة والبركة في ماله ونمائه، والصلاة عليهم تعني الدعاء لهم والثناء عليهم بالخير.',
        summaryEn:
          'Zakat purifies from miserliness and nurtures noble virtues and blessed increase in wealth.',
      },
    ],
  },
  {
    id: 'zv-tawbah-60',
    domain: 'zakat',
    surahRefAr: 'سورة التوبة: الآية ٦٠',
    surahRefEn: 'Surah At-Tawbah: 60',
    topicAr: 'مصارف الزكاة الثمانية المنصوص عليها',
    topicEn: 'The Eight Prescribed Recipients of Zakat',
    ayahTextAr:
      '﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ ۖ فَرِيضَةً مِّنَ اللَّهِ ۗ وَاللَّهُ عَلِيمٌ حَكِيمٌ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان',
        summaryAr:
          'صرّح أن لفظ (إنما) يفيد الحصر؛ فلا تُصرف الزكاة الواجبة إلا في هذه الأصناف الثمانية التي فرضها الله بعلمه وحكمته.',
        summaryEn:
          'Explains that “innama” restricts obligatory Zakat solely to these eight divinely designated categories.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'بيّن أن الله تولّى قسمة الصدقات بنفسه ولم يكلها إلى نبي مرسل ولا ملك مقرب، وذكر اختلاف العلماء في الفرق بين الفقير والمسكين (أيهما أشد حاجة) وفي استيعاب الأصناف الثمانية أم الاقتصار على بعضها عند الحاجة.',
        summaryEn:
          'Notes Allah Himself fixed the recipients, summarizes scholarly views on Faqir vs. Miskin, and whether all eight must receive a share simultaneously.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'فصّل أحكام كل مصرف، وبيّن أن (العاملين عليها) يأخذون أجر عملهم ولو كانوا أغنياء، و(الغارمين) يشمل من استدان لنفسه في مباح أو لإصلاح ذات البين، و(في سبيل الله) المراد به عند الجمهور الجهاد وما يخدمه.',
        summaryEn:
          'Details each category: collectors are paid even if rich, debtors include peacemakers, and “fi sabilillah” refers per majority to defense/jihad.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'أوضح أن المصارف نوعان: ما يرجع إلى حاجة المسلم ومنفعته الشخصية (الفقير، المسكين، الغارم لنفسه، ابن السبيل، الرقاب)، وما يرجع إلى مصلحة الإسلام والمسلمين (العاملون عليها، المؤلفة قلوبهم، الغارم للإصلاح، وفي سبيل الله).',
        summaryEn:
          'Groups the eight categories into those fulfilling personal need and those supporting public Muslim welfare.',
      },
    ],
  },
  {
    id: 'zv-tawbah-34',
    domain: 'zakat',
    surahRefAr: 'سورة التوبة: الآية ٣٤',
    surahRefEn: 'Surah At-Tawbah: 34',
    topicAr: 'وعيد كنز المال ومنع الزكاة الواجبة',
    topicEn: 'Warning Against Hoarding & Withholding Zakat',
    ayahTextAr:
      '﴿وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ وَلَا يُنفِقُونَهَا فِي سَبِيلِ اللَّهِ فَبَشِّرْهُم بِعَذَابٍ أَلِيمٍ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان',
        summaryAr:
          'الكنز المذموم هو كل مال لم تُؤدَّ زكاته الواجبة ولو كان على ظهر الأرض، كما رُوي عن ابن عمر رضي الله عنهما: كل ما أُديت زكاته فليس بكنز وإن كان مدفوناً تحت سبع أرضين.',
        summaryEn:
          'Hoarding denotes any wealth whose obligatory Zakat is withheld; wealth on which Zakat is paid is not condemned hoarding.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'ذكر ما رواه ابن عمر وأبو أمامة وغيرهما من السلف أن الزكاة تخرج المال من حدّ الكنز المحرم، وأورد وعيد الآية التالية (٣٥) بتحميـة الصفائح وكيّ الجباه والجنوب والظهور.',
        summaryEn:
          'Connects this verse to the punishment described in verse 35 and authentic reports defining unpaid Zakat as hoarding.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'قرّر أن الآية أصل في وجوب الزكاة في النقدين (الذهب والفضة) وما يقوم مقامهما من الأثمان، وأن الوعيد متوجه إلى مانع الحق الواجب فيهما.',
        summaryEn:
          'Establishes this ayah as a core proof for Zakat on gold, silver, and equivalent currency.',
      },
    ],
  },
  {
    id: 'mv-nisa-11',
    domain: 'mawarith',
    surahRefAr: 'سورة النساء: الآية ١١',
    surahRefEn: 'Surah An-Nisa: 11',
    topicAr: 'آية المواريث الأولى: الأولاد والأبوان',
    topicEn: 'First Inheritance Verse: Children & Parents',
    ayahTextAr:
      '﴿يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ ۚ فَإِن كُنَّ نِسَاءً فَوْقَ اثْنَتَيْنِ فَلَهُنَّ ثُلُثَا مَا تَرَكَ ۖ وَإِن كَانَتْ وَاحِدَةً فَلَهَا النِّصْفُ ۚ وَلِأَبَوَيْهِ لِكُلِّ وَاحِدٍ مِّنْهُمَا السُّدُسُ مِمَّا تَرَكَ إِن كَانَ لَهُ وَلَدٌ ۚ فَإِن لَّمْ يَكُن لَّهُ وَلَدٌ وَوَرِثَهُ أَبَوَاهُ فَلِأُمِّهِ الثُّلُثُ ۚ فَإِن كَانَ لَهُ إِخْوَةٌ فَلِأُمِّهِ السُّدُسُ ۚ مِن بَعْدِ وَصِيَّةٍ يُوصِي بِهَا أَوْ دَيْنٍ ۗ آبَاؤُكُمْ وَأَبْنَاؤُكُمْ لَا تَدْرُونَ أَيُّهُمْ أَقْرَبُ لَكُمْ نَفْعًا ۚ فَرِيضَةً مِّنَ اللَّهِ ۗ إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان',
        summaryAr:
          'أبطلت الآية عادة الجاهلية في حرمان النساء والصغار، وجعلت التفضيل بين الذكر والأنثى من الأولاد مرتبطاً بتحمل الذكر للمهر والنفقة وأعباء الأسرة.',
        summaryEn:
          'Abolishes pre-Islamic deprivation of women and children, linking the male’s double share to financial responsibilities.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'بيّن إجماع الجمهور على أن للبنتين الثلثين كالثلاث فأكثر استدلالاً بقصة ابنتَي سعد بن الربيع (سنن أبي داود والترمذي)، وأن الدَّيْن يُقدَّم في التنفيذ على الوصية بالإجماع وإن ذُكرت الوصية قبله عنايةً بشأنها.',
        summaryEn:
          'Notes two daughters share two-thirds just like three+, and debts are legally settled before bequests despite linguistic order.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'فصّل مسألة (العمريتين) في قوله ﴿وَوَرِثَهُ أَبَوَاهُ فَلِأُمِّهِ الثُّلُثُ﴾ حيث تأخذ الأم ثلث الباقي بعد فرض أحد الزوجين عند الجمهور حتى لا يزيد نصيبها على ضعف نصيب الأب، وأورد حجب الأم من الثلث إلى السدس باثنين من الإخوة فأكثر.',
        summaryEn:
          'Explains the Umariyyatan cases (mother taking 1/3 of remainder) and her reduction from 1/3 to 1/6 with 2+ siblings.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'أبرز ختم الآية بقوله ﴿آبَاؤُكُمْ وَأَبْنَاؤُكُمْ لَا تَدْرُونَ أَيُّهُمْ أَقْرَبُ لَكُمْ نَفْعًا﴾ تأكيداً بأن تقدير الأنصبة صادر من العليم الحكيم لا من أهواء البشر وتوقعاتهم.',
        summaryEn:
          'Highlights that Allah’s fixed shares transcend human guesses about which relative brings greater benefit.',
      },
    ],
  },
  {
    id: 'mv-nisa-12',
    domain: 'mawarith',
    surahRefAr: 'سورة النساء: الآية ١٢',
    surahRefEn: 'Surah An-Nisa: 12',
    topicAr: 'آية المواريث الثانية: الزوجان والإخوة لأم',
    topicEn: 'Second Inheritance Verse: Spouses & Maternal Siblings',
    ayahTextAr:
      '﴿وَلَكُمْ نِصْفُ مَا تَرَكَ أَزْوَاجُكُمْ إِن لَّمْ يَكُن لَّهُنَّ وَلَدٌ ۚ فَإِن كَانَ لَهُنَّ وَلَدٌ فَلَكُمُ الرُّبُعُ مِمَّا تَرَكْنَ ۚ مِن بَعْدِ وَصِيَّةٍ يُوصِينَ بِهَا أَوْ دَيْنٍ ۚ وَلَهُنَّ الرُّبُعُ مِمَّا تَرَكْتُمْ إِن لَّمْ يَكُن لَّكُمْ وَلَدٌ ۚ فَإِن كَانَ لَكُمْ وَلَدٌ فَلَهُنَّ الثُّمُنُ مِمَّا تَرَكْتُمْ ۚ مِن بَعْدِ وَصِيَّةٍ تُوصُونَ بِهَا أَوْ دَيْنٍ ۗ وَإِن كَانَ رَجُلٌ يُورَثُ كَلَالَةً أَوِ امْرَأَةٌ وَلَهُ أَخٌ أَوْ أُخْتٌ فَلِكُلِّ وَاحِدٍ مِّنْهُمَا السُّدُسُ ۚ فَإِن كَانُوا أَكْثَرَ مِن ذَٰلِكَ فَهُمْ شُرَكَاءُ فِي الثُّلُثِ ۚ مِن بَعْدِ وَصِيَّةٍ يُوصَىٰ بِهَا أَوْ دَيْنٍ غَيْرَ مُضَارٍّ ۚ وَصِيَّةً مِّنَ اللَّهِ ۗ وَاللَّهُ عَلِيمٌ حَلِيمٌ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان',
        summaryAr:
          'أوضح أن الزوجات يشتركن جميعاً في الربع أو الثمن بالتساوي إن كن أكثر من واحدة، وأن الإخوة المذكورين في آخر الآية هم الإخوة لأم بإجماع أهل العلم.',
        summaryEn:
          'Explains multiple wives share the 1/4 or 1/8 equally, and the siblings here are maternal half-siblings by scholarly consensus.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'بيّن أن الإخوة لأم يخالفون سائر الورثة في أمرين: أن الذكر والأنثى منهم سواء في السدس أو الاشتراك في الثلث، وأنهم يرثون مع من أدلوا به (الأم) ولا ترث أمهم بحجبهم لهم بل تنقص هي من الثلث إلى السدس مع اثنين منهم فأكثر.',
        summaryEn:
          'Maternal siblings uniquely share equally regardless of gender and inherit alongside the mother.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'نقل التحذير الشديد من المضارّة في الوصية أو الإقرار بدين كاذب لحرمان الورثة، مستدلاً بقوله تعالى ﴿غَيْرَ مُضَارٍّ﴾.',
        summaryEn:
          'Emphasizes the strict prohibition of harmful bequests or false debt claims intended to deprive heirs.',
      },
    ],
  },
  {
    id: 'mv-nisa-176',
    domain: 'mawarith',
    surahRefAr: 'سورة النساء: الآية ١٧٦',
    surahRefEn: 'Surah An-Nisa: 176',
    topicAr: 'آية الكلالة: الإخوة الأشقاء ولأب',
    topicEn: 'Verse of Kalalah: Full & Paternal Siblings',
    ayahTextAr:
      '﴿يَسْتَفْتُونَكَ قُلِ اللَّهُ يُفْتِيكُمْ فِي الْكَلَالَةِ ۚ إِنِ امْرُؤٌ هَلَكَ لَيْسَ لَهُ وَلَدٌ وَلَهُ أُخْتٌ فَلَهَا نِصْفُ مَا تَرَكَ ۚ وَهُوَ يَرِثُهَا إِن لَّمْ يَكُن لَّهَا وَلَدٌ ۚ فَإِن كَانَتَا اثْنَتَيْنِ فَلَهُمَا الثُّلُثَانِ مِمَّا تَرَكَ ۚ وَإِن كَانُوا إِخْوَةً رِّجَالًا وَنِسَاءً فَلِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ ۗ يُبَيِّنُ اللَّهُ لَكُمْ أَن تَضِلُّوا ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان',
        summaryAr:
          'الكلالة في أصح أقوال أهل العلم (وهو قول أبي بكر والجمهور): من مات وليس له ولد (فرع وارث) ولا والد (أب أو جد وإن علا).',
        summaryEn:
          'Kalalah means a deceased leaving neither descendant nor male ascendant (father/grandfather).',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'تتعلق هذه الآية بميراث الإخوة الأشقاء أو لأب: فللأخت الواحدة النصف، وللاثنتين فأكثر الثلثان، والأخ يرث جميع المال تعصيباً إن انفرد، وإذا اجتمع الإخوة والأخوات فللذكر مثل حظ الأنثيين.',
        summaryEn:
          'Covers full or paternal siblings: 1 sister gets 1/2, 2+ get 2/3, a lone brother inherits residually, mixed siblings divide 2:1.',
      },
    ],
  },
];

// ============================================================================
// 2. الأحاديث النبوية الصحيحة الموثقة بأرقامها من أمهات كتب السنة
// ============================================================================
export const ZAKAT_MAWARITH_HADITHS: ScholarlyHadith[] = [
  {
    id: 'zh-muadh',
    domain: 'zakat',
    topicAr: 'فرضية الزكاة ومصرفها المحلي',
    topicEn: 'Obligation & Local Distribution of Zakat',
    hadithTextAr:
      '«فَأَعْلِمْهُمْ أَنَّ اللَّهَ افْتَرَضَ عَلَيْهِمْ صَدَقَةً فِي أَمْوَالِهِمْ تُؤْخَذُ مِنْ أَغْنِيَائِهِمْ وَتُرَدُّ عَلَى فُقَرَائِهِمْ»',
    narratorAr: 'عبد الله بن عباس رضي الله عنهما (في بعث معاذ إلى اليمن)',
    sourceAr: 'صحيح البخاري (١٤٢٥ / ١٤٥٨) وصحيح مسلم (١٩)',
    sourceEn: 'Sahih al-Bukhari (1425/1458) & Sahih Muslim (19)',
    rulingSummaryAr:
      'أصل في وجوب الزكاة على الأغنياء، واستحباب صرفها في فقراء البلد الذي فيه المال قبل نقلها إلا لمصلحة راجحة أو حاجة أشد.',
    rulingSummaryEn:
      'Establishes Zakat as mandatory on the wealthy and prioritizes local needy recipients before transferring elsewhere.',
  },
  {
    id: 'zh-withholder',
    domain: 'zakat',
    topicAr: 'عقوبة مانع الزكاة',
    topicEn: 'Punishment for Withholding Zakat',
    hadithTextAr:
      '«مَنْ آتَاهُ اللَّهُ مَالًا، فَلَمْ يُؤَدِّ زَكَاتَهُ مُثِّلَ لَهُ يَوْمَ الْقِيَامَةِ شُجَاعًا أَقْرَعَ لَهُ زَبِيبَتَانِ يُطَوَّقُهُ يَوْمَ الْقِيَامَةِ، ثُمَّ يَأْخُذُ بِلِهْزِمَتَيْهِ... ثُمَّ يَقُولُ: أَنَا مَالُكَ أَنَا كَنْزُكَ»',
    narratorAr: 'أبو هريرة رضي الله عنه',
    sourceAr: 'صحيح البخاري (١٤٠٣ / ٤٥٦٥)',
    sourceEn: 'Sahih al-Bukhari (1403 / 4565)',
    rulingSummaryAr:
      'دليل قطعي على أن منع الزكاة من كبائر الذنوب العظيمة المستوجبة للوعيد الشديد يوم القيامة.',
    rulingSummaryEn:
      'Confirms that deliberately refusing Zakat is a major sin carrying severe accountability.',
  },
  {
    id: 'zh-nisab-three',
    domain: 'zakat',
    topicAr: 'قاعدة الأنصبة الثلاثة (الفضة، الإبل، الزروع)',
    topicEn: 'Three Foundational Nisab Thresholds',
    hadithTextAr:
      '«لَيْسَ فِيمَا دُونَ خَمْسِ أَوَاقٍ صَدَقَةٌ، وَلَيْسَ فِيمَا دُونَ خَمْسِ ذَوْدٍ صَدَقَةٌ، وَلَيْسَ فِيمَا دُونَ خَمْسَةِ أَوْسُقٍ صَدَقَةٌ»',
    narratorAr: 'أبو سعيد الخدري رضي الله عنه',
    sourceAr: 'صحيح البخاري (١٤٠٥) وصحيح مسلم (٩٧٩)',
    sourceEn: 'Sahih al-Bukhari (1405) & Sahih Muslim (979)',
    rulingSummaryAr:
      'يضبط أدنى نصاب: ٥ أواقٍ من الفضة (٢٠٠ درهم)، ٥ من الإبل، و٥ أوسق من الزروع والثمار (٣٠٠ صاع نبوي).',
    rulingSummaryEn:
      'Sets minimum thresholds: 5 uqiyahs silver (200 dirhams), 5 camels, and 5 wasqs (300 sa’) of crops/fruits.',
  },
  {
    id: 'zh-abubakr-letter',
    domain: 'zakat',
    topicAr: 'كتاب أبي بكر الصديق في فرائض الصدقة (الإبل والغنم والفضة)',
    topicEn: 'Abu Bakr’s Official Zakat Decree (Camels, Sheep & Silver)',
    hadithTextAr:
      '«هَذِهِ فَرِيضَةُ الصَّدَقَةِ الَّتِي فَرَضَ رَسُولُ اللَّهِ ﷺ عَلَى الْمُسْلِمِينَ... فَمَنْ سُئِلَهَا مِنَ الْمُسْلِمِينَ عَلَى وَجْهِهَا فَلْيُعْطِهَا، وَمَنْ سُئِلَ فَوْقَهَا فَلَا يُعْطِ... وَفِي الرِّقَةِ رُبْعُ الْعُشْرِ»',
    narratorAr: 'أنس بن مالك رضي الله عنه',
    sourceAr: 'صحيح البخاري (١٤٥٤)',
    sourceEn: 'Sahih al-Bukhari (1454)',
    rulingSummaryAr:
      'الوثيقة النبوية الجامعة لمقادير زكاة الإبل والغنم السائمة والفضة (ربع العشر = ٢.٥٪)، وتقرير منع الظلم والجور في الجباية.',
    rulingSummaryEn:
      'Core prophetic charter detailing exact brackets for camels, grazing sheep, and 2.5% on silver.',
  },
  {
    id: 'zh-cattle',
    domain: 'zakat',
    topicAr: 'أنصبة زكاة البقر',
    topicEn: 'Cattle Zakat Thresholds',
    hadithTextAr:
      '«فَأَمَرَهُ أَنْ يَأْخُذَ مِنْ كُلِّ ثَلَاثِينَ بَقَرَةً تَبِيعًا أَوْ تَبِيعَةً، وَمِنْ كُلِّ أَرْبَعِينَ مُسِنَّةً»',
    narratorAr: 'معاذ بن جبل رضي الله عنه',
    sourceAr: 'سنن أبي داود (١٥٧٦) وجامع الترمذي (٦٢٣)',
    sourceEn: 'Sunan Abi Dawud (1576) & Jami’ al-Tirmidhi (623)',
    rulingSummaryAr:
      'التبيع ما أتمّ سنةً ودخل في الثانية، والمسنّة ما أتمّت سنتين ودخلت في الثالثة.',
    rulingSummaryEn:
      'Tabi’ is a 1-year calf (in its 2nd year); Musinnah is a 2-year cow (in its 3rd year).',
  },
  {
    id: 'zh-crops',
    domain: 'zakat',
    topicAr: 'مقدار زكاة الزروع والثمار',
    topicEn: 'Agricultural Produce Zakat Rates',
    hadithTextAr:
      '«فِيمَا سَقَتِ السَّمَاءُ وَالْعُيُونُ أَوْ كَانَ عَثَرِيًّا الْعُشْرُ، وَمَا سُقِيَ بِالنَّضْحِ نِصْفُ الْعُشْرِ»',
    narratorAr: 'عبد الله بن عمر رضي الله عنهما',
    sourceAr: 'صحيح البخاري (١٤٨٣)',
    sourceEn: 'Sahih al-Bukhari (1483)',
    rulingSummaryAr:
      'تجب فيها الزكاة يوم الحصاد إذا بلغت النصاب (٥ أوسق) دون اشتراط حول: ١٠٪ لما سُقي بلا كُلفة، و٥٪ لما سُقي بالآلة أو النضح.',
    rulingSummaryEn:
      'Due at harvest (no year-wait) if reaching 5 wasqs: 10% for rain/spring-fed, 5% for irrigated with cost.',
  },
  {
    id: 'zh-rikaz',
    domain: 'zakat',
    topicAr: 'الركاز (الكنز المدفون من الجاهلية)',
    topicEn: 'Rikaz (Buried Pre-Islamic Treasure)',
    hadithTextAr: '«الْعَجْمَاءُ جُبَارٌ، وَالْبِئْرُ جُبَارٌ، وَالْمَعْدِنُ جُبَارٌ، وَفِي الرِّكَازِ الْخُمُسُ»',
    narratorAr: 'أبو هريرة رضي الله عنه',
    sourceAr: 'صحيح البخاري (١٤٩٩) وصحيح مسلم (١٧١٠)',
    sourceEn: 'Sahih al-Bukhari (1499) & Sahih Muslim (1710)',
    rulingSummaryAr:
      'يجب في الركاز الخُمس (٢٠٪) فوراً عند العثور عليه ولا يُشترط فيه حولان الحول ولا النصاب عند الجمهور.',
    rulingSummaryEn:
      'One-fifth (20%) is immediately due upon finding Rikaz with no year waiting period.',
  },
  {
    id: 'zh-fitr',
    domain: 'zakat',
    topicAr: 'زكاة الفطر ومقدارها',
    topicEn: 'Zakat al-Fitr Obligation & Measure',
    hadithTextAr:
      '«فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ أَوْ صَاعًا مِنْ شَعِيرٍ عَلَى الْعَبْدِ وَالْحُرِّ وَالذَّكَرِ وَالْأُنْثَى وَالصَّغِيرِ وَالْكَبِيرِ مِنَ الْمُسْلِمِينَ، وَأَمَرَ بِهَا أَنْ تُؤَدَّى قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلَاةِ»',
    narratorAr: 'عبد الله بن عمر رضي الله عنهما',
    sourceAr: 'صحيح البخاري (١٥٠٣) وصحيح مسلم (٩٨٤)',
    sourceEn: 'Sahih al-Bukhari (1503) & Sahih Muslim (984)',
    rulingSummaryAr:
      'تجب على كل مسلم قادر، ومقدارها صاع نبوي من غالب قوت البلد قبل صلاة العيد، ويُجيز إخراجها قبل العيد بيوم أو يومين.',
    rulingSummaryEn:
      'One Prophetic Sa’ of staple food per Muslim, payable before the Eid prayer (permitted 1–2 days earlier).',
  },
  {
    id: 'mh-ilhaq',
    domain: 'mawarith',
    topicAr: 'القاعدة الجامعة لقسمة الفرائض والتعصيب',
    topicEn: 'Universal Rule of Fixed Shares & Residuary Heirs',
    hadithTextAr: '«أَلْحِقُوا الْفَرَائِضَ بِأَهْلِهَا، فَمَا بَقِيَ فَلِأَوْلَى رَجُلٍ ذَكَرٍ»',
    narratorAr: 'عبد الله بن عباس رضي الله عنهما',
    sourceAr: 'صحيح البخاري (٦٧٣٧ / ٦٧٣٢) وصحيح مسلم (١٦١٥)',
    sourceEn: 'Sahih al-Bukhari (6737/6732) & Sahih Muslim (1615)',
    rulingSummaryAr:
      'أعظم قاعدة في علم المواريث: يُعطى أصحاب الفروض المقدرة أنصبتهم أولاً، ثم يُردّ الباقي لأقرب عاصب ذكر من جهة القرابة.',
    rulingSummaryEn:
      'Fixed-share heirs receive their shares first; the remaining estate passes to the nearest male residuary heir.',
  },
  {
    id: 'mh-religion',
    domain: 'mawarith',
    topicAr: 'مانع اختلاف الدين في الميراث',
    topicEn: 'Difference of Religion as an Impediment',
    hadithTextAr: '«لَا يَرِثُ الْمُسْلِمُ الْكَافِرَ، وَلَا الْكَافِرُ الْمُسْلِمَ»',
    narratorAr: 'أسامة بن زيد رضي الله عنهما',
    sourceAr: 'صحيح البخاري (٦٧٦٤) وصحيح مسلم (١٦١٤)',
    sourceEn: 'Sahih al-Bukhari (6764) & Sahih Muslim (1614)',
    rulingSummaryAr:
      'من موانع الإرث المتفق عليها عند جماهير الفقهاء؛ لكن يجوز لكل منهما الوصية للآخر في حدود الثلث عند الجمهور.',
    rulingSummaryEn:
      'Establishes difference of religion as an impediment to statutory inheritance (bequest within 1/3 remains allowed).',
  },
  {
    id: 'mh-wasiyyah-third',
    domain: 'mawarith',
    topicAr: 'حد الوصية الشرعية بالثلث',
    topicEn: 'One-Third Cap on Voluntary Bequests',
    hadithTextAr:
      '«قُلْتُ: فَالثُّلُثُ يَا رَسُولَ اللَّهِ؟ قَالَ: الثُّلُثُ، وَالثُّلُثُ كَثِيرٌ، إِنَّكَ أَنْ تَذَرَ وَرَثَتَكَ أَغْنِيَاءَ خَيْرٌ مِنْ أَنْ تَذَرَهُمْ عَالَةً يَتَكَفَّفُونَ النَّاسَ»',
    narratorAr: 'سعد بن أبي وقاص رضي الله عنه',
    sourceAr: 'صحيح البخاري (٢٧٤٣) وصحيح مسلم (١٦٢٨)',
    sourceEn: 'Sahih al-Bukhari (2743) & Sahih Muslim (1628)',
    rulingSummaryAr:
      'لا تنفذ الوصية بأكثر من ثلث التركة إلا بإجازة الورثة الراشدين بعد الوفاة، حمايةً لحق الورثة.',
    rulingSummaryEn:
      'Bequests may not exceed one-third of the net estate without consent of eligible heirs after death.',
  },
];

// ============================================================================
// 3. الأبواب الفقهية المفصلة للزكاة (مبوبة بدقة دون حاسبة)
// ============================================================================
export const ZAKAT_CHAPTERS: ScholarlyChapter[] = [
  {
    id: 'z-ch1-def',
    domain: 'zakat',
    order: 1,
    titleAr: 'تعريف الزكاة وحكمها ومكانتها في الإسلام',
    titleEn: 'Definition, Ruling & Rank of Zakat',
    summaryAr: 'المعنى اللغوي والشرعي، وكونها الركن الثالث من أركان الإسلام.',
    summaryEn: 'Linguistic & legal meaning as the third pillar of Islam.',
    pointsAr: [
      'الزكاة لغةً: النماء والزيادة والطهارة والبركة والصلاح.',
      'شرعاً: حقٌ واجبٌ في مالٍ مخصوصٍ، لطائفةٍ مخصوصةٍ، في وقتٍ مخصوصٍ.',
      'حكمها: ركنٌ من أركان الإسلام الخمسة، وفرض عين على كل من توفرت فيه شروطها، وجاحد فرضيتها كافر بإجماع المسلمين، ومانعها بخلاً آثمٌ كبيرةً عظيمة ويُؤخذ منه قهراً إن امتنع.',
      'فرضت الزكاة في أصلها بمكة، وفُصّلت أنصبتها ومقاديرها ومصارفها في المدينة في السنة الثانية للهجرة.',
    ],
    pointsEn: [
      'Linguistically: growth, increase, purification, and blessing.',
      'Legally: a fixed obligatory right due from specific wealth to specific recipients at a specific time.',
      'Ruling: third pillar of Islam; denying its obligation is disbelief by consensus, withholding out of stinginess is a major sin.',
      'Ordained in Makkah in principle; detailed brackets and recipients revealed in Madinah (2 AH).',
    ],
    sourceNoteAr: 'المراجع: المغني لابن قدامة، المجموع للنووي، بداية المجتهد لابن رشد.',
    sourceNoteEn: 'Sources: Al-Mughni, Al-Majmu’, Bidayat al-Mujtahid.',
  },
  {
    id: 'z-ch2-conditions',
    domain: 'zakat',
    order: 2,
    titleAr: 'شروط وجوب الزكاة',
    titleEn: 'Conditions for Zakat Obligation',
    summaryAr: 'الشروط الخمسة الأساسية لوجوب الزكاة في الأموال.',
    summaryEn: 'The five foundational prerequisites for obligatory Zakat.',
    pointsAr: [
      '١. الإسلام: لا تجب الزكاة على الكافر لعدم قبول العبادة منه.',
      '٢. الحرية: لا تجب على الرقيق لأنه لا يملك ملكاً تاماً.',
      '٣. الملك التام المستقر: بأن يكون المال مملوكاً لصاحبه ملكاً تاماً يتصرف فيه باختياره (وليس ديناً غير مرجوّ السداد أو مالاً مغصوباً لا يُدرى مكانه).',
      '٤. بلوغ النصاب: القدر الأدنى المحدد شرعاً لكل نوع من الأموال الزكوية، ولا يُشترط النصاب في الركاز عند الجمهور.',
      '٥. تمام الحول (مرور سنة قمرية كاملة على النصاب): ويُستثنى منه الزروع والثمار (تجب يوم الحصاد) والركاز (فوراً عند العثور عليه) ونتاج السائمة وأرباح التجارة عند الجمهور فإنها تتبع حول أصلها.',
      'مسألة خلافية موثقة: هل تجب في مال الصبي والمجنون؟ أوجبها الجمهور (المالكية والشافعية والحنابلة) لأنها حق في المال، ولم يوجبها الحنفية إلا في الزروع والثمار وزكاة الفطر لأنها عبادة.',
    ],
    pointsEn: [
      '1. Islam; 2. Freedom; 3. Complete, stable ownership; 4. Reaching the minimum threshold (Nisab); 5. Passing of one lunar year (Hawl), except crops (at harvest), Rikaz (immediately), and profits/offspring following principal.',
      'Recorded disagreement: Majority (Maliki, Shafi’i, Hanbali) obligate Zakat on wealth of minors/incapacitated via guardian; Hanafis exempt it except crops and Fitr.',
    ],
    sourceNoteAr: 'المراجع: المغني (كتاب الزكاة)، بداية المجتهد لابن رشد، الشرح الممتع.',
    sourceNoteEn: 'Sources: Al-Mughni, Bidayat al-Mujtahid, Al-Sharh al-Mumti’.',
  },
  {
    id: 'z-ch3-wealth',
    domain: 'zakat',
    order: 3,
    titleAr: 'الأموال الزكوية وأنصبتها ومقاديرها الشرعية',
    titleEn: 'Zakatable Assets, Thresholds & Rates',
    summaryAr: 'التفصيل الكامل للنقدين والأنعام والزروع وعروض التجارة والركاز.',
    summaryEn: 'Exact brackets for precious metals, livestock, crops, trade goods, and Rikaz.',
    pointsAr: [
      '١. الذهب والفضة والأوراق النقدية: نصاب الذهب ٢٠ ديناراً (مثقالاً) = نحو ٨٥ غراماً من الذهب الخالص (عيار ٢٤). نصاب الفضة ٢٠٠ درهم (٥ أواقٍ) = نحو ٥٩٥ غراماً. الواجب: ربع العُشر (٢.٥٪).',
      '٢. عروض التجارة: كل ما أُعدّ للبيع والشراء بقصد الربح، وتُقوَّم بسعرها عند تمام الحول، ونصابها نصاب النقدين، والواجب ٢.٥٪.',
      '٣. الزروع والثمار (ما يُقتات ويُدّخر من الحبوب والثمار عند الجمهور): نصابها ٥ أوسق = ٣٠٠ صاع نبوي (نحو ٦١٢–٦٥٣ كجم حسب تقدير الصاع). الواجب: ١٠٪ لما سُقي بلا كلفة، و٥٪ لما سُقي بآلة وكلفة، و٧.٥٪ لما سُقي بهما بالتساوي.',
      '٤. الركاز (الكنز المدفون من عهد الجاهلية): الواجب الخُمس (٢٠٪) فوراً عند العثور عليه.',
      '٥. بهيمة الأنعام السائمة (التي ترعى أكثر العام عند الجمهور، وبلا شرط السوم عند المالكية): تُضبط بجداولها النبوية الموثقة أدناه.',
    ],
    pointsEn: [
      'Gold: 20 dinars (~85g pure 24k). Silver: 200 dirhams (~595g). Rate: 2.5%.',
      'Trade goods: valued at market price at Hawl completion; rate 2.5%.',
      'Crops: 5 wasqs (300 Prophetic sa’); 10% natural rain/spring, 5% mechanical irrigation, 7.5% mixed.',
      'Rikaz: 20% due immediately.',
      'Livestock tables follow Abu Bakr’s letter (Sahih al-Bukhari 1454) and Mu’adh’s hadith (Abi Dawud 1576 / Tirmidhi 623).',
    ],
    table: {
      titleAr: 'الأنصبة النبوية الموثقة لبهيمة الأنعام (الإبل، البقر، الغنم)',
      titleEn: 'Authenticated Prophetic Livestock Zakat Brackets',
      headersAr: ['النوع / العدد', 'الواجب إخراجه', 'ملاحظة عمرية / مرجع'],
      headersEn: ['Type / Count', 'Due Zakat', 'Age / Source Note'],
      rows: [
        {
          col1Ar: 'الإبل: ٥ – ٩',
          col2Ar: 'شاة واحدة',
          col3Ar: 'البخاري ١٤٥٤',
          col1En: 'Camels: 5–9',
          col2En: '1 sheep/goat',
          col3En: 'Bukhari 1454',
        },
        {
          col1Ar: 'الإبل: ١٠ – ١٤ | ١٥ – ١٩ | ٢٠ – ٢٤',
          col2Ar: 'شاتان | ٣ شياه | ٤ شياه',
          col3Ar: 'في كل ٥ شاة',
          col1En: 'Camels: 10–14 | 15–19 | 20–24',
          col2En: '2 | 3 | 4 sheep',
          col3En: '1 per 5 camels',
        },
        {
          col1Ar: 'الإبل: ٢٥ – ٣٥',
          col2Ar: 'بنت مخاض (أتمت سنة)',
          col3Ar: 'أنثى من الإبل',
          col1En: 'Camels: 25–35',
          col2En: 'Bint Makhad (1 yr female)',
          col3En: 'Completed 1st year',
        },
        {
          col1Ar: 'الإبل: ٣٦ – ٤٥',
          col2Ar: 'بنت لبون (أتمت سنتين)',
          col3Ar: 'أنثى من الإبل',
          col1En: 'Camels: 36–45',
          col2En: 'Bint Labun (2 yr female)',
          col3En: 'Completed 2nd year',
        },
        {
          col1Ar: 'الإبل: ٤٦ – ٦٠',
          col2Ar: 'حِقّة (أتمت ٣ سنوات)',
          col3Ar: 'طروقة الجمل',
          col1En: 'Camels: 46–60',
          col2En: 'Hiqqah (3 yr female)',
          col3En: 'Completed 3rd year',
        },
        {
          col1Ar: 'الإبل: ٦١ – ٧٥',
          col2Ar: 'جَذَعة (أتمت ٤ سنوات)',
          col3Ar: 'أنثى من الإبل',
          col1En: 'Camels: 61–75',
          col2En: 'Jadha’ah (4 yr female)',
          col3En: 'Completed 4th year',
        },
        {
          col1Ar: 'الإبل: ٧٦ – ٩٠ | ٩١ – ١٢٠',
          col2Ar: 'بنتا لبون | حِقّتان',
          col3Ar: 'وما زاد على ١٢٠: في كل ٤٠ بنت لبون وفي كل ٥٠ حقة',
          col1En: 'Camels: 76–90 | 91–120',
          col2En: '2 Bint Labun | 2 Hiqqah',
          col3En: 'Above 120: 1 Bint Labun per 40 & 1 Hiqqah per 50',
        },
        {
          col1Ar: 'البقر: ٣٠ – ٣٩ | ٤٠ – ٥٩ | ٦٠',
          col2Ar: 'تبيع (سنة) | مسنة (سنتان) | تبيعان',
          col3Ar: 'أبو داود ١٥٧٦ والترمذي ٦٢٣',
          col1En: 'Cattle: 30–39 | 40–59 | 60',
          col2En: 'Tabi’ (1yr) | Musinnah (2yr) | 2 Tabi’',
          col3En: 'Abu Dawud 1576, Tirmidhi 623',
        },
        {
          col1Ar: 'الغنم: ٤٠ – ١٢٠ | ١٢١ – ٢٠٠ | ٢٠١ – ٣٠٠',
          col2Ar: 'شاة | شاتان | ٣ شياه',
          col3Ar: 'وما زاد على ٣٠٠: في كل ١٠٠ شاة (البخاري ١٤٥٤)',
          col1En: 'Sheep: 40–120 | 121–200 | 201–300',
          col2En: '1 | 2 | 3 sheep',
          col3En: 'Above 300: 1 per 100 (Bukhari 1454)',
        },
      ],
    },
    sourceNoteAr: 'المراجع: صحيح البخاري (١٤٠٥، ١٤٥٤، ١٤٨٣، ١٤٩٩)، أبو داود (١٥٧٦)، الترمذي (٦٢٣).',
    sourceNoteEn: 'Sources: Sahih al-Bukhari (1405, 1454, 1483, 1499), Abu Dawud (1576), Tirmidhi (623).',
  },
  {
    id: 'z-ch4-recipients',
    domain: 'zakat',
    order: 4,
    titleAr: 'مصارف الزكاة الثمانية (التوبة: ٦٠)',
    titleEn: 'The Eight Zakat Recipients (At-Tawbah: 60)',
    summaryAr: 'التعريف الفقهي الدقيق لكل صنف من الأصناف الثمانية الحصرية.',
    summaryEn: 'Classical definitions of each of the eight exclusive Zakat categories.',
    pointsAr: [
      '١. الفقراء: من لا يجدون كفايتهم ولا نصفها (أو دون ذلك عند الجمهور، وعند الحنفية الفقير أيسر حالاً من المسكين).',
      '٢. المساكين: من يجدون أكثر من النصف ولا تكتمل كفايتهم (والمجموع عند دفع الزكاة كلا الصنفين يُكفى حاجته لسنة أو ما يسد خلّته).',
      '٣. العاملون عليها: الجُباة والسعاة والكتّاب والموزعون الذين ينصبهم ولي الأمر لأخذ الزكاة وحفظها، ويُعطون أجر عملهم.',
      '٤. المؤلفة قلوبهم: من يُرجى إسلامهم أو تثبيت إيمانهم أو كفّ شرهم عن المسلمين.',
      '٥. في الرقاب: تحرير الأرقاء والمكاتبين وفكّ أسرى المسلمين.',
      '٦. الغارمون: قسمان — غارم لنفسه في أمر مباح يعجز عن سداده، وغارم لإصلاح ذات البين (يُعطى ولو كان غنياً).',
      '٧. في سبيل الله: ذهب الأئمة الأربعة (الجمهور) إلى أن المراد الجهاد لحماية بيضة الإسلام وما يتعلق به من تجهيز، وتوسّع بعض المعاصرين في إدخال مصالح الدعوة والتعليم الشرعي مع خلاف مشهور.',
      '٨. ابن السبيل: المسافر الذي انقطعت به النفقة عن بلده فيُعطى ما يوصله إليه ولو كان غنياً في وطنه.',
    ],
    pointsEn: [
      '1. Al-Fuqara (the destitute); 2. Al-Masakin (the needy); 3. Authorized collectors; 4. Those whose hearts are reconciled; 5. Freeing captives/enslaved; 6. Debtors (personal lawful debt or peacemaking); 7. Fi sabilillah (majority: defense/jihad); 8. Stranded travelers.',
    ],
    sourceNoteAr: 'المراجع: تفسير الطبري، ابن كثير، القرطبي (التوبة: ٦٠)، المغني.',
    sourceNoteEn: 'Sources: Tafsir al-Tabari, Ibn Kathir, al-Qurtubi (9:60), Al-Mughni.',
  },
  {
    id: 'z-ch5-ineligible-fitr',
    domain: 'zakat',
    order: 5,
    titleAr: 'من لا تجوز لهم الزكاة وأحكام زكاة الفطر',
    titleEn: 'Ineligible Recipients & Zakat al-Fitr',
    summaryAr: 'الأصناف الممنوعة من أخذ الزكاة وتفصيل زكاة الفطر.',
    summaryEn: 'Who cannot receive Zakat, plus complete rules of Zakat al-Fitr.',
    pointsAr: [
      'لا تُدفع الزكاة إلى: الغني القادر على الكسب (إلا في مصارف محددة كالعامل وابن السبيل والغارم للإصلاح)، ولا إلى الكافر (عدا المؤلفة قلوبهم)، ولا إلى آل البيت النبوي (بني هاشم) تعظيماً لمقامهم، ولا إلى الأصول والفروع ممن تجب على المزكي نفقتهم (كالأبوين والأبناء والزوجة).',
      'زكاة الفطر: فرض عين على كل مسلم يملك قوت يوم العيد وليلته زائداً عن حاجته، ويخرجها رب الأسرة عمن تلزمه نفقتهم.',
      'مقدارها: صاع نبوي (٤ أمداد بيدي الرجل المعتدل، ويُقدّر بنحو ٢.٥ إلى ٣ كجم تقريباً من غالب قوت البلد كالقمح أو التمر أو الأرز).',
      'وقتها: تجب بغروب شمس آخر يوم من رمضان (أو بطلوع فجر العيد عند الحنفية)، ويجوز تعجيلها قبل العيد بيوم أو يومين كما ثبت عن الصحابة، ووقت الفضيلة قبل صلاة العيد، ولا يجوز تأخيرها عن الصلاة بلا عذر.',
    ],
    pointsEn: [
      'Ineligible: the wealthy/able-bodied (except collectors/stranded/peacemakers), non-Muslims (except reconciled hearts), Ahl al-Bayt (Banu Hashim), and dependents whose maintenance is obligatory (parents, children, wife).',
      'Zakat al-Fitr: 1 Prophetic Sa’ (~2.5–3 kg staple grain/dates/rice) per Muslim; permitted 1–2 days before Eid, best before Eid prayer.',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري (١٥٠٣)، صحيح مسلم (٩٨٤)، المجموع للنووي.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari (1503), Sahih Muslim (984), Al-Majmu’.',
  },
  {
    id: 'z-ch6-disputes',
    domain: 'zakat',
    order: 6,
    titleAr: 'مسائل خلافية مشهورة في الزكاة (مع ذكر الأقوال بأمانة)',
    titleEn: 'Notable Scholarly Differences in Zakat',
    summaryAr: 'بيان المسائل المعتبر فيها الخلاف دون ترجيح متعصب.',
    summaryEn: 'Key areas of respected juristic divergence.',
    pointsAr: [
      'زكاة الحُليّ المباح (المعدّ للزينة): لا تجب عند الجمهور (المالكية والشافعية والحنابلة)، وتجب عند الحنفية إذا بلغت النصاب.',
      'نصاب الأوراق النقدية المعاصرة: ذهب فريق من العلماء إلى اعتبار الأقل منهما (الفضة ٥٩٥ جم) حظاً للفقراء، وذهب فريق آخر إلى اعتبار الذهب (٨٥ جم) لقوة استقراره النسبي.',
      'إخراج القيمة النقدية في زكاة الفطر: أوجب الجمهور إخراج الطعام (صاع من قوت البلد) تمسكاً بظاهر الحديث، وأجاز الحنفية إخراج القيمة النقدية إذا كان ذلك أنفع للفقير.',
    ],
    pointsEn: [
      'Worn gold/silver jewelry: exempt per majority (Maliki, Shafi’i, Hanbali); zakatable per Hanafis.',
      'Fiat currency Nisab: scholars divide between silver (595g, favoring the poor) and gold (85g, for price stability).',
      'Cash equivalent in Zakat al-Fitr: majority require staple food; Hanafis permit cash value when more beneficial.',
    ],
    sourceNoteAr: 'المراجع: بداية المجتهد لابن رشد، المغني لابن قدامة، فتاوى المجامع الفقهية.',
    sourceNoteEn: 'Sources: Bidayat al-Mujtahid, Al-Mughni, Fiqh Academy resolutions.',
  },
];

// ============================================================================
// 4. الأبواب الفقهية المفصلة لعلم المواريث والفرائض
// ============================================================================
export const MAWARITH_CHAPTERS: ScholarlyChapter[] = [
  {
    id: 'm-ch1-def',
    domain: 'mawarith',
    order: 1,
    titleAr: 'تعريف علم الفرائض ومكانته وحكم تعلمه',
    titleEn: 'Definition, Importance & Ruling of Inheritance Law',
    summaryAr: 'لماذا تولّى الله تعالى تقدير أنصبة الورثة بنفسه في كتابه الكريم.',
    summaryEn: 'Why Allah directly fixed inheritance shares in the Quran.',
    pointsAr: [
      'الفرائض: جمع فريضة، وهي النصيب المقدَّر شرعاً للوارث.',
      'علم الفرائض: علمٌ بأصولٍ فقهيةٍ وحسابيةٍ يُعرف بها نصيب كل وارث من التركة.',
      'حكمه: تعلّمه فرض كفاية على الأمة، وإذا قام به من يكفي سقط الإثم عن الباقين، وهو من أعظم العلوم خطراً لأن الله فصّله في ثلاث آيات محكمات من سورة النساء (١١، ١٢، ١٧٦).',
    ],
    pointsEn: [
      'Fara’id refers to divinely fixed shares; its science combines jurisprudence and arithmetic to calculate each heir’s portion.',
      'Learning it is a collective obligation (Fard Kifayah), anchored in Surah An-Nisa 11, 12, and 176.',
    ],
    sourceNoteAr: 'المراجع: الرحبية للإمام الرحبي، السراجية للسجاوندي، المغني لابن قدامة.',
    sourceNoteEn: 'Sources: Al-Rahbiyyah, Al-Sirajiyyah, Al-Mughni.',
  },
  {
    id: 'm-ch2-rights',
    domain: 'mawarith',
    order: 2,
    titleAr: 'الحقوق المتعلقة بالتركة بالترتيب الواجب',
    titleEn: 'Ordered Rights Attached to an Estate',
    summaryAr: 'لا يُقسم الميراث حتى تُؤدى الحقوق السابقة عليه بالترتيب الشرعي.',
    summaryEn: 'Mandatory sequence settled before dividing inheritance.',
    pointsAr: [
      '١. مؤن تجهيز الميت وتكفينه ودفنه بالمعروف دون إسراف ولا تقتير.',
      '٢. الحقوق المتعلقة بعين التركة (كالرهن والزكاة الواجبة التي حلت قبل الوفاة عند الجمهور).',
      '٣. الديون المرسلة في الذمة (حقوق العباد الموثقة؛ وتُقدَّم على الوصية بالإجماع).',
      '٤. تنفيذ الوصية الشرعية في حدود الثلث لغير وارث (وما زاد عن الثلث أو كان لوارث فلا ينفذ إلا برضا بقية الورثة الراشدين بعد الوفاة).',
      '٥. قسمة الباقي على الورثة الشرعيين بالفرض والتعصيب والرد عند الحاجة.',
    ],
    pointsEn: [
      '1. Funeral & burial expenses (moderate); 2. Asset-linked obligations (pledges/due Zakat); 3. Debts owed by the deceased (prior to bequests by consensus); 4. Valid bequest within 1/3 to non-heirs; 5. Distribution of remainder to legal heirs.',
    ],
    sourceNoteAr: 'المراجع: المغني (كتاب الفرائض)، المجموع للنووي، صحيح البخاري (٢٧٤٣).',
    sourceNoteEn: 'Sources: Al-Mughni, Al-Majmu’, Sahih al-Bukhari (2743).',
  },
  {
    id: 'm-ch3-pillars',
    domain: 'mawarith',
    order: 3,
    titleAr: 'أركان الإرث وأسبابه وشروطه وموانعه',
    titleEn: 'Pillars, Causes, Conditions & Impediments',
    summaryAr: 'الأركان الثلاثة والأسباب الثلاثة والشروط الثلاثة والموانع الثلاثة.',
    summaryEn: 'The classic 3×4 framework of Islamic inheritance.',
    pointsAr: [
      'أركان الإرث (٣): المورِّث (الميت)، الوارث، والموروث (التركة).',
      'أسباب الإرث (٣): النسب (القرابة)، النكاح الصحيح (الزوجية)، والولاء (عتق الرقيق سابقاً).',
      'شروط الإرث (٣): تحقق موت المورث (حقيقة أو حكماً)، تحقق حياة الوارث بعده ولو لحظة، ومعرفة جهة المقتضي للإرث.',
      'موانع الإرث (٣ متفق عليها): القتل (لا يرث القاتل من مقتوله)، اختلاف الدين (البخاري ٦٧٦٤ ومسلم ١٦١٤)، والرق.',
    ],
    pointsEn: [
      'Pillars (3): Deceased, Heir, Estate. Causes (3): Kinship, Valid Marriage, Wala’.',
      'Conditions (3): Confirmed death of deceased, confirmed survival of heir, known basis of entitlement.',
      'Impediments (3): Homicide, Difference of Religion (Bukhari 6764 / Muslim 1614), Slavery.',
    ],
    sourceNoteAr: 'المراجع: بغية الباحث (الرحبية)، السراجية، صحيح البخاري (٦٧٦٤).',
    sourceNoteEn: 'Sources: Al-Rahbiyyah, Al-Sirajiyyah, Sahih al-Bukhari (6764).',
  },
  {
    id: 'm-ch4-shares',
    domain: 'mawarith',
    order: 4,
    titleAr: 'أصحاب الفروض المقدرة الستة في القرآن والسنة',
    titleEn: 'The Six Fixed Quranic Shares (Al-Furud)',
    summaryAr: 'النصف، الربع، الثمن، الثلثان، الثلث، السدس مع شروط كل وارث بدقة.',
    summaryEn: 'Complete table of the 6 fixed shares and exact eligibility conditions.',
    pointsAr: [
      'الفروض المقدرة في كتاب الله ستة لا سابع لها: النصف (١/٢)، الربع (١/٤)، الثمن (١/٨)، الثلثان (٢/٣)، الثلث (١/٣)، والسدس (١/٦).',
      'تنبيه: هناك فرض سابع ثبت بالاجتهاد في مسألتي العمريتين وهو (ثلث الباقي للأم).',
      'راجع الجدول المفصل أدناه لحصر مستحقي كل فرض وشروطهم الدقيقة.',
    ],
    pointsEn: [
      'The six Quranic fixed shares are 1/2, 1/4, 1/8, 2/3, 1/3, and 1/6 (plus 1/3 of remainder in the two Umariyyatan cases).',
    ],
    table: {
      titleAr: 'جدول أصحاب الفروض المقدرة الستة وشروط استحقاقهم',
      titleEn: 'Complete Table of Fixed-Share Heirs & Conditions',
      headersAr: ['الفرض المقدر', 'المستحقون له', 'الشرط الأساسي'],
      headersEn: ['Fixed Share', 'Eligible Heirs', 'Required Condition'],
      rows: [
        {
          col1Ar: 'النصف (١/٢)',
          col2Ar: 'الزوج، البنت، بنت الابن، الأخت الشقيقة، الأخت لأب',
          col3Ar: 'الزوج عند عدم الفرع الوارث؛ والبنات والأخوات عند الانفراد وعدم المعصّب أو الحاجب',
          col1En: '1/2 (Half)',
          col2En: 'Husband, Daughter, Son’s Daughter, Full Sister, Paternal Sister',
          col3En: 'Husband if no child; females if sole heir with no residuary partner or blocker',
        },
        {
          col1Ar: 'الربع (١/٤)',
          col2Ar: 'الزوج، الزوجة (أو الزوجات)',
          col3Ar: 'الزوج عند وجود فرع وارث؛ الزوجة/الزوجات عند عدم الفرع الوارث',
          col1En: '1/4 (Quarter)',
          col2En: 'Husband, Wife (or Wives)',
          col3En: 'Husband if child exists; Wife/Wives if no child exists',
        },
        {
          col1Ar: 'الثمن (١/٨)',
          col2Ar: 'الزوجة (أو الزوجات بالتساوي)',
          col3Ar: 'عند وجود فرع وارث للزوج (منها أو من غيرها)',
          col1En: '1/8 (Eighth)',
          col2En: 'Wife (or Wives equally)',
          col3En: 'When husband leaves any inheriting descendant',
        },
        {
          col1Ar: 'الثلثان (٢/٣)',
          col2Ar: 'البنتان فأكثر، بنتا الابن فأكثر، الأختان الشقيقتان فأكثر، الأختان لأب فأكثر',
          col3Ar: 'التعدد (اثنتان فأكثر) وعدم المعصّب وعدم الفرع أو الأصل الحاجب',
          col1En: '2/3 (Two-Thirds)',
          col2En: '2+ Daughters, 2+ Son’s Daughters, 2+ Full Sisters, 2+ Paternal Sisters',
          col3En: 'Two or more with no male counterpart or blocking heir',
        },
        {
          col1Ar: 'الثلث (١/٣)',
          col2Ar: 'الأم، الإخوة لأم (اثنان فأكثر بالتساوي)',
          col3Ar: 'الأم عند عدم الفرع الوارث وعدم تعدد الإخوة؛ الإخوة لأم في الكلالة',
          col1En: '1/3 (Third)',
          col2En: 'Mother, 2+ Maternal Siblings (equally)',
          col3En: 'Mother with no descendant and <2 siblings; maternal siblings in Kalalah',
        },
        {
          col1Ar: 'السدس (١/٦)',
          col2Ar: 'الأب، الأم، الجد الصحيح، الجدة الصحيحة، بنت الابن، الأخت لأب، الأخ/الأخت لأم (الواحد)',
          col3Ar: 'الأب/الجد مع فرع وارث؛ الأم مع فرع أو جمع إخوة؛ بنت الابن مع بنت؛ الأخت لأب مع شقيقة؛ واحد لأم في الكلالة',
          col1En: '1/6 (Sixth)',
          col2En: 'Father, Mother, Paternal Grandfather, True Grandmother, Son’s Daughter, Paternal Sister, 1 Maternal Sibling',
          col3En: 'Specific pairing/blocking conditions per Surah An-Nisa 11–12 & Sunnah',
        },
      ],
    },
    sourceNoteAr: 'المراجع: سورة النساء (١١، ١٢، ١٧٦)، الرحبية، بداية المجتهد.',
    sourceNoteEn: 'Sources: Surah An-Nisa (11, 12, 176), Al-Rahbiyyah, Bidayat al-Mujtahid.',
  },
  {
    id: 'm-ch5-asabah',
    domain: 'mawarith',
    order: 5,
    titleAr: 'التعصيب وأنواعه وترتيب جهات العصبة',
    titleEn: 'Residuary Heirs (Asabah) & Priority Order',
    summaryAr: 'العصبة بالنفس، بالغير، ومع الغير، وقاعدة التقديم بالجهة ثم الدرجة ثم القوة.',
    summaryEn: 'The three types of Asabah and exact rules of priority.',
    pointsAr: [
      'العاصب يأخذ جميع المال إذا انفرد، وما بقي بعد أصحاب الفروض، ويسقط إن استغرقت الفروض التركة (إلا الابن والأب والجد فلهم قواعد خاصة).',
      '١. العصبة بالنفس (الذكور الوارثون بلا أنثى): تُرتَّب جهاتهم عند الجمهور: البنوة (الابن وابنه وإن نزل) ← الأبوة (الأب والجد وإن علا) ← الأخوة (الشقيق ثم لأب ثم أبناؤهما) ← العمومة (العم الشقيق ثم لأب ثم أبناؤهما).',
      '٢. العصبة بالغير (٤ من الإناث يعصّبهن إخوانهن فيُقسم الباقي للذكر مثل حظ الأنثيين): البنت مع الابن، بنت الابن مع ابن الابن، الأخت الشقيقة مع الأخ الشقيق، الأخت لأب مع الأخ لأب.',
      '٣. العصبة مع الغير: الأخت الشقيقة أو لأب مع البنت أو بنت الابن (فتأخذ الأخت ما بقي بعد فرض البنات).',
      'قاعدة التقديم عند التزاحم: التقديم بالجهة أولاً، ثم بقرب الدرجة (الأقرب يحجب الأبعد)، ثم بقوة القرابة (الشقيق يُقدَّم على من هو لأب).',
    ],
    pointsEn: [
      'Three types: Asabah bi-nafsihi (male lineage ordered: Sons → Father/Grandfather → Brothers/nephews → Uncles/cousins), bi-ghayrihi (females paired with matching brothers 2:1), ma’a ghayrihi (sisters inheriting residue alongside daughters).',
      'Priority order: Class → Degree of proximity → Strength of bloodline (full over paternal).',
    ],
    sourceNoteAr: 'المراجع: صحيح البخاري (٦٧٣٧)، صحيح مسلم (١٦١٥)، الرحبية، السراجية.',
    sourceNoteEn: 'Sources: Sahih al-Bukhari (6737), Sahih Muslim (1615), Al-Rahbiyyah, Al-Sirajiyyah.',
  },
  {
    id: 'm-ch6-hajb',
    domain: 'mawarith',
    order: 6,
    titleAr: 'أحكام الحجب والورثة الذين لا يسقطون أبداً',
    titleEn: 'Blocking (Hajb) & Heirs Never Excluded',
    summaryAr: 'الفرق بين حجب الحرمان وحجب النقصان، وحصر الستة الذين لا يحجبهم أحد.',
    summaryEn: 'Total vs. partial exclusion, and the 6 heirs who can never be fully blocked.',
    pointsAr: [
      'حجب النقصان: انتقال الوارث من فرض أكبر إلى فرض أقل (كالزوج من النصف إلى الربع، والأم من الثلث إلى السدس).',
      'حجب الحرمان: منع وارث من الإرث بالكلية لوجود من هو أقرب منه (كالابن يحجب الإخوة والأعمام، والأب يحجب الجد والإخوة).',
      'قواعد عامة: كل من أدلى إلى الميت بواسطة حجبته تلك الواسطة (عدا الإخوة لأم مع الأم، والجدات في خلاف معروف)؛ والأقرب من كل جهة يحجب الأبعد فيها.',
      'الستة الذين لا يُحجبون حجب حرمان أبداً (بل ينقص سهمهم فقط): الزوج، الزوجة، الأب، الأم، الابن، البنت.',
    ],
    pointsEn: [
      'Partial Hajb reduces a share (e.g., husband 1/2 → 1/4). Total Hajb fully excludes a remoter relative (e.g., son excludes brothers/uncles).',
      'Six heirs are never totally blocked: Husband, Wife, Father, Mother, Son, Daughter.',
    ],
    sourceNoteAr: 'المراجع: الرحبية، المغني لابن قدامة، السراجية.',
    sourceNoteEn: 'Sources: Al-Rahbiyyah, Al-Mughni, Al-Sirajiyyah.',
  },
  {
    id: 'm-ch7-famous-cases',
    domain: 'mawarith',
    order: 7,
    titleAr: 'مسائل مشهورة في الفرائض (العمريتان، العول، الرد، المشتركة)',
    titleEn: 'Landmark Inheritance Cases',
    summaryAr: 'أهم القواعد التطبيقية التي لا غنى لطالب الفرائض عن معرفتها.',
    summaryEn: 'Essential special doctrines in classical Fara’id.',
    pointsAr: [
      '١. العمريتان (الغراويتان): زوج وأم وأب — أو زوجة وأم وأب. قضى فيها عمر بن الخطاب رضي الله عنه وتابعه الجمهور بأن للأم ثلث الباقي بعد فرض أحد الزوجين (لا ثلث كامل المال) لئلا ترث أكثر من الأب.',
      '٢. العَول: زيادة مجموع سهام أصحاب الفروض على أصل المسألة (فمثلاً: زوج وأختان شقيقتان: ١/٢ + ٢/٣ = ٣ + ٤ = ٧ من ٦)، فيدخل النقص على جميع أصحاب الفروض بالتساوي النسبي.',
      '٣. الردّ: نقص مجموع سهام أصحاب الفروض عن أصل المسألة مع عدم وجود عاصب؛ فيُردّ الباقي على أصحاب الفروض (عدا الزوجين عند الجمهور) بنسبة فروضهم.',
      '٤. المشتركة (الحمارية): زوج وأم وإخوة لأم وأخ شقيق فأكثر — شَرَك فيها عمر بن الخطاب (في قضائه الثاني) والمالكية والشافعية الإخوة الأشقاء مع الإخوة لأم في الثلث، بينما أسقط الحنفية والحنابلة الأشقاء لاستغراق الفروض.',
      '٥. الجد مع الإخوة الأشقاء أو لأب: ذهب أبو بكر والحنفية إلى أن الجد يحجب الإخوة كالأب، وذهب الجمهور (المالكية والشافعية والحنابلة) تبعاً لزيد بن ثابت إلى مقاسمتهم على تفصيل معروف في كتب الفرائض.',
    ],
    pointsEn: [
      'Umariyyatan: Mother receives 1/3 of remainder after spouse’s share. Awl: proportional scaling when shares exceed the denominator. Radd: returning surplus to fixed-share heirs (excl. spouses per majority) when no residuary exists.',
      'Recorded classic disagreements: Musharrakah (sharing 1/3 between full & maternal siblings) and Grandfather alongside siblings (Abu Bakr/Hanafi vs. Zayd/majority).',
    ],
    sourceNoteAr: 'المراجع: المغني لابن قدامة، بداية المجتهد لابن رشد، السراجية.',
    sourceNoteEn: 'Sources: Al-Mughni, Bidayat al-Mujtahid, Al-Sirajiyyah.',
  },
];

// ============================================================================
// 5. أمهات الكتب والمراجع المعتمدة بعد التدقيق
// ============================================================================
export const ZAKAT_MAWARITH_REFERENCES: ReferenceBook[] = [
  {
    id: 'ref-tabari',
    category: 'tafsir',
    titleAr: 'جامع البيان عن تأويل آي القرآن',
    titleEn: 'Jami’ al-Bayan (Tafsir al-Tabari)',
    authorAr: 'الإمام محمد بن جرير الطبري (ت ٣١٠ هـ)',
    authorEn: 'Imam al-Tabari (d. 310 AH)',
    roleAr: 'أصل تفاسير المأثور ومرجع آيات الزكاة والكلالة والمواريث.',
    roleEn: 'Foundational transmission-based tafsir.',
  },
  {
    id: 'ref-ibnkathir',
    category: 'tafsir',
    titleAr: 'تفسير القرآن العظيم',
    titleEn: 'Tafsir al-Qur’an al-Azim',
    authorAr: 'الحافظ عماد الدين إسماعيل بن كثير (ت ٧٧٤ هـ)',
    authorEn: 'Ibn Kathir (d. 774 AH)',
    roleAr: 'تفسير الآيات بالأحاديث الصحيحة وأقوال الصحابة والتابعين.',
    roleEn: 'Classic commentary linking verses to authentic hadiths.',
  },
  {
    id: 'ref-qurtubi',
    category: 'tafsir',
    titleAr: 'الجامع لأحكام القرآن',
    titleEn: 'Al-Jami’ li-Ahkam al-Qur’an',
    authorAr: 'الإمام محمد بن أحمد القرطبي (ت ٦٧١ هـ)',
    authorEn: 'Imam al-Qurtubi (d. 671 AH)',
    roleAr: 'أعظم مراجع آيات الأحكام الفقهية في الزكاة والمواريث.',
    roleEn: 'Premier juristic commentary on legal verses.',
  },
  {
    id: 'ref-saadi',
    category: 'tafsir',
    titleAr: 'تيسير الكريم الرحمن في تفسير كلام المنان',
    titleEn: 'Taysir al-Karim al-Rahman',
    authorAr: 'الشيخ عبد الرحمن بن ناصر السعدي (ت ١٣٧٦ هـ)',
    authorEn: 'Shaykh al-Sa’di (d. 1376 AH)',
    roleAr: 'تقريب معاني الآيات ومقاصدها التشريعية بأسلوب واضح.',
    roleEn: 'Clear modern exposition of Quranic meanings and objectives.',
  },
  {
    id: 'ref-bukhari-muslim',
    category: 'hadith',
    titleAr: 'صحيح البخاري وصحيح مسلم (الصحيحان)',
    titleEn: 'Sahih al-Bukhari & Sahih Muslim',
    authorAr: 'الإمام البخاري (ت ٢٥٦ هـ) والإمام مسلم (ت ٢٦١ هـ)',
    authorEn: 'Al-Bukhari (d. 256 AH) & Muslim (d. 261 AH)',
    roleAr: 'أصح الكتب بعد كتاب الله؛ مصدر أحاديث الأنصبة وزكاة الفطر والفرائض.',
    roleEn: 'Most authentic hadith collections covering Zakat & Fara’id.',
  },
  {
    id: 'ref-sunan',
    category: 'hadith',
    titleAr: 'سنن أبي داود وجامع الترمذي',
    titleEn: 'Sunan Abi Dawud & Jami’ al-Tirmidhi',
    authorAr: 'أبو داود السجستاني (ت ٢٧٥ هـ) والترمذي (ت ٢٧٩ هـ)',
    authorEn: 'Abu Dawud & al-Tirmidhi',
    roleAr: 'توثيق أحاديث زكاة البقر (أبو داود ١٥٧٦، الترمذي ٦٢٣) وتتمة السنن.',
    roleEn: 'Primary Sunan references for cattle Zakat and legal rulings.',
  },
  {
    id: 'ref-mughni',
    category: 'fiqh_zakat',
    titleAr: 'المغني',
    titleEn: 'Al-Mughni',
    authorAr: 'الإمام موفق الدين بن قدامة المقدسي (ت ٦٢٠ هـ)',
    authorEn: 'Ibn Qudamah (d. 620 AH)',
    roleAr: 'مرجع الفقه المقارن الموسوعي في الزكاة والفرائض.',
    roleEn: 'Encyclopedic comparative jurisprudence text.',
  },
  {
    id: 'ref-bidayah',
    category: 'fiqh_zakat',
    titleAr: 'بداية المجتهد ونهاية المقتصد',
    titleEn: 'Bidayat al-Mujtahid',
    authorAr: 'القاضي أبو الوليد بن رشد الحفيد (ت ٥٩٥ هـ)',
    authorEn: 'Ibn Rushd (d. 595 AH)',
    roleAr: 'تحرير أسباب خلاف الأئمة الأربعة في مسائل الزكاة والمواريث.',
    roleEn: 'Analytical guide to causes of juristic disagreement.',
  },
  {
    id: 'ref-majmu',
    category: 'fiqh_zakat',
    titleAr: 'المجموع شرح المهذب',
    titleEn: 'Al-Majmu’ Sharh al-Muhadhdhab',
    authorAr: 'الإمام يحيى بن شرف النووي (ت ٦٧٦ هـ)',
    authorEn: 'Imam al-Nawawi (d. 676 AH)',
    roleAr: 'التفصيل الحديثي والفقهي في أبواب الزكاة ومصارفها.',
    roleEn: 'Detailed hadith-backed Shafi’i and comparative reference.',
  },
  {
    id: 'ref-rahbiyyah',
    category: 'mawarith',
    titleAr: 'متن الرحبية (بغية الباحث عن جمل الموارث)',
    titleEn: 'Al-Rahbiyyah',
    authorAr: 'الإمام محمد بن علي الرحبي (ت ٥٧٧ هـ)',
    authorEn: 'Imam al-Rahbi (d. 577 AH)',
    roleAr: 'المتن الكلاسيكي المعتمد في ضبط الفروض والتعصيب والحجب.',
    roleEn: 'Classical didactic text on inheritance rules.',
  },
  {
    id: 'ref-sirajiyyah',
    category: 'mawarith',
    titleAr: 'السراجية في علم الفرائض',
    titleEn: 'Al-Sirajiyyah',
    authorAr: 'الإمام سراج الدين محمد السجاوندي (ت ٦٠٠ هـ)',
    authorEn: 'Al-Sajawandi (d. 600 AH)',
    roleAr: 'المرجع المعتمد في تأصيل المسائل والعول والرد والحساب.',
    roleEn: 'Foundational text on estate calculation, Awl, and Radd.',
  },
];
