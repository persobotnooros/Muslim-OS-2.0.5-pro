export type AqidahDomain = 'tawheed' | 'arkan';

export interface AqidahTafsirEntry {
  scholarAr: string;
  scholarEn: string;
  bookAr: string;
  summaryAr: string;
  summaryEn: string;
}

export interface AqidahVerse {
  id: string;
  domain: AqidahDomain;
  surahRefAr: string;
  surahRefEn: string;
  ayahTextAr: string;
  topicAr: string;
  topicEn: string;
  tafsirs: AqidahTafsirEntry[];
}

export interface AqidahHadith {
  id: string;
  domain: AqidahDomain;
  topicAr: string;
  topicEn: string;
  hadithTextAr: string;
  narratorAr: string;
  sourceAr: string;
  sourceEn: string;
  benefitSummaryAr: string;
  benefitSummaryEn: string;
}

export interface AqidahTableRow {
  col1Ar: string;
  col2Ar: string;
  col3Ar: string;
  col1En: string;
  col2En: string;
  col3En: string;
}

export interface AqidahChapter {
  id: string;
  domain: AqidahDomain;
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
    rows: AqidahTableRow[];
  };
  sourceNoteAr: string;
  sourceNoteEn: string;
}

export interface AqidahReferenceBook {
  id: string;
  category: 'tafsir' | 'hadith' | 'aqidah_mutun' | 'aqidah_books';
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
export const AQIDAH_VERSES: AqidahVerse[] = [
  {
    id: 'aqv-dhariyat-56',
    domain: 'tawheed',
    surahRefAr: 'سورة الذاريات: الآية ٥٦',
    surahRefEn: 'Surah Adh-Dhariyat: 56',
    topicAr: 'الغاية الكبرى من خلق الجن والإنس (توحيد الألوهية)',
    topicEn: 'The Supreme Purpose of Creation (Tawheed al-Uluhiyyah)',
    ayahTextAr: '﴿وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'أي ما خلقت الجن والإنس إلا ليقرّوا لي بالعبودية ويذلّوا لي بالطاعة والتوحيد، فيفعلوا ما أمرتهم به ويجتنبوا ما نهيتهم عنه، فالله غنيّ عنهم وهم المحتاجون إليه.',
        summaryEn:
          'Allah created jinn and mankind to submit to Him in obedience and single Him out in worship, while He remains utterly free of need.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'معنى الآية: إنما خلقتهم لآمرهم بعبادتي لا لاحتياجي إليهم؛ والعبادة هي توحيده وطاعته. ونقل عن ابن عباس أن المعنى: إلا ليقرّوا بعبادتي طوعاً أو كرهاً.',
        summaryEn:
          'He created them to command them to worship Him—not out of any need for them—centering worship on monotheism and obedience.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'نبّه على أن الآية تبيّن الحكمة الشرعية من الخلق وهي التوحيد والعبادة، وأن ما يعقبها من قوله ﴿مَا أُرِيدُ مِنْهُم مِّن رِّزْقٍ﴾ يدفع توهم حاجة الخالق للخلق.',
        summaryEn:
          'Clarifies the legislative wisdom of creation (monotheistic worship) and refutes any notion that the Creator needs provision from creatures.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'هذه هي الغاية التي خلق الله لأجلها الثقلين، والعبادة اسم جامع لكل ما يحبه الله ويرضاه من الأقوال والأعمال الباطنة والظاهرة، وذلك بمعرفة الله ومحبته والإنابة إليه.',
        summaryEn:
          'States the unifying purpose behind humanity and jinn: comprehensive worship encompassing inward and outward acts loved by Allah.',
      },
    ],
  },
  {
    id: 'aqv-ikhlas-1-4',
    domain: 'tawheed',
    surahRefAr: 'سورة الإخلاص: الآيات ١–٤',
    surahRefEn: 'Surah Al-Ikhlas: 1–4',
    topicAr: 'إخلاص التوحيد ونفي الولد والنظير وتعديل ثلث القرآن',
    topicEn: 'Pure Monotheism & Divine Transcendence',
    ayahTextAr:
      '﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'أحد: الذي لا شريك له ولا مثل ولا نظير؛ والصمد: السيد الذي يُصمد إليه في الحوائج، لا جوف له ولا يحتاج إلى غيره؛ ونفى عنه الولد والوالد والمكافئ.',
        summaryEn:
          'Ahad means uniquely One without partner; As-Samad is the Master upon whom all creation depends; free from offspring, parent, or equal.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'أورد سبب النزول في سؤال المشركين: انسب لنا ربك، وأن السورة تعدل ثلث القرآن لأن القرآن توحيد وأحكام وقصص، فخلصت هذه السورة لبيان صفة الرحمن وتنزيهه.',
        summaryEn:
          'Records the context of revelation and notes it equals one-third of the Quran because it encapsulates pure theology regarding Allah.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'جمعت السورة أصول العقيدة: إثبات الوحدانية المطلقة، وكمال الغنى والسيادة، ونفي التشبيه والتركيب والانفصال والولادة.',
        summaryEn:
          'Summarizes core creed: absolute oneness, self-sufficient sovereignty, and complete negation of likeness, division, or generation.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'الأحدية تنفي الشريك والنظير، والصمدية تثبت له جميع صفات الكمال الذي تفتقر إليه الخلائق كلها، والآيتان الأخيرتان تنفيان كل نقص أو مماثلة.',
        summaryEn:
          'Uniqueness negates any rival; As-Samad affirms total perfection sought by all beings; the final verses negate deficiency or similarity.',
      },
    ],
  },
  {
    id: 'aqv-shura-11',
    domain: 'tawheed',
    surahRefAr: 'سورة الشورى: الآية ١١',
    surahRefEn: 'Surah Ash-Shura: 11',
    topicAr: 'القاعدة الجامعة في الأسماء والصفات (التنزيه مع الإثبات)',
    topicEn: 'Foundational Rule of Divine Names & Attributes',
    ayahTextAr:
      '﴿لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'لا شبه لربنا تعالى ولا مثل في ذاته ولا صفاته ولا أفعاله، ومع ذلك فهو السميع لكل مسموع، البصير لكل مبصر، فلا يُشبه خلقه ولا يُنكر ما سمّى به نفسه.',
        summaryEn:
          'Nothing resembles Allah in essence, attributes, or acts, yet He truly hears all that is audible and sees all that is visible.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'أي ليس كخالق الأزواج كلها شيء من خلقه، فإنه الفرد الصمد الذي لا نظير له، وهو السميع لأصوات عباده البصير بأعمالهم وحركاتهم.',
        summaryEn:
          'Confirms utter dissimilarity from all created beings while affirming perfect hearing and sight over all servants and actions.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'ذكر أن الكاف زائدة لتأكيد النفي على الأصح، وأن هذه الآية أصل عظيم في تنزيه الباري عن صفات الحوادث مع إثبات السمع والبصر على ما يليق بجلاله.',
        summaryEn:
          'Treats the verse as a master anchor for declaring Allah transcendent above created traits while affirming His fitting hearing and sight.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'جمع الله في هذه الآية بين نفي التمثيل في قوله ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ﴾، وإثبات صفات الكمال في قوله ﴿وَهُوَ السَّمِيعُ الْبَصِيرُ﴾، ففيها رد على المعطلة والمشبهة معاً.',
        summaryEn:
          'Unites negation of likeness with affirmation of perfect attributes, refuting both denial of attributes and anthropomorphism.',
      },
    ],
  },
  {
    id: 'aqv-baqarah-255',
    domain: 'tawheed',
    surahRefAr: 'سورة البقرة: الآية ٢٥٥ (آية الكرسي)',
    surahRefEn: 'Surah Al-Baqarah: 255 (Ayat al-Kursi)',
    topicAr: 'أعظم آية في كتاب الله (القيومية والملك والعلم المطلق)',
    topicEn: 'The Greatest Verse in the Quran (Ayat al-Kursi)',
    ayahTextAr:
      '﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'بيّن أنها أفردت الله بالإلهية، وبالحياة الدائمة، والقيام بتدبير كل مخلوق، وتنزّهه عن النعاس والنوم، وإحاطة علمه وملكه بالسماوات والأرض.',
        summaryEn:
          'Expounds exclusive deity, eternal life, sustaining governance of all creation, freedom from slumber, and all-encompassing knowledge.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'افتتح تفسيرها بحديث أُبيّ بن كعب (صحيح مسلم: 810) في أنها أعظم آية في كتاب الله، وأنها اشتملت على عشر جمل مستقلات في التوحيد والملك والصفات العلى.',
        summaryEn:
          'Cites Sahih Muslim (810) confirming it is the greatest verse, containing ten independent statements of divine majesty and oneness.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'شرح معاني الأسماء الحسنى فيها (الحي، القيوم، العلي، العظيم)، وأن الكرسي مخلوق عظيم أمام العرش، مع التحقق من إثبات الشفاعة بشرط إذن الله.',
        summaryEn:
          'Explains the divine names therein, the vastness of the Kursi, and that intercession occurs solely by Allah’s permission.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'حوت أصول الأسماء الحسنى وصفاته الذاتية والفعلية، وتُقرّر انفراده بالتدبير والحفظ والشفاعة والعلو والعظمة، وهي أعظم تحصين للمؤمن.',
        summaryEn:
          'Encompasses foundational names and attributes establishing exclusive sovereignty, preservation, elevation, and spiritual protection.',
      },
    ],
  },
  {
    id: 'aqv-nisa-48',
    domain: 'tawheed',
    surahRefAr: 'سورة النساء: الآية ٤٨',
    surahRefEn: 'Surah An-Nisa: 48',
    topicAr: 'خطورة الشرك الأكبر وسعة مغفرة الله فيما دونه',
    topicEn: 'Gravity of Shirk & Allah’s Mercy for Lesser Sins',
    ayahTextAr:
      '﴿إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَاءُ ۚ وَمَن يُشْرِكْ بِاللَّهِ فَقَدِ افْتَرَىٰ إِثْمًا عَظِيمًا﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'أخبر الله أن من مات مشركاً به غير تائب فلا يُغفر له أبداً، وأما ما دون الشرك من المعاصي والكبائر فمشيئة الله فيه نافذة: يغفر لمن يشاء ويعذّب من يشاء.',
        summaryEn:
          'One who dies upon unrepentant shirk is never forgiven, whereas all sins below shirk remain under Allah’s sovereign will.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'نصّ قاطع في أن الشرك أعظم الذنوب ولا يُغفر إلا بالتوبة قبل الموت، وفي الآية حجة أهل السنة على الخوارج والمعتزلة في عدم تخليد صاحب الكبيرة في النار.',
        summaryEn:
          'Establishes shirk as unforgivable without prior repentance and serves as a major proof against declaring sinners eternally damned.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'قرّر أن الآية من أرجى آيات القرآن لأهل التوحيد، لأن ما سوى الشرك داخل تحت المشيئة والرجاء، بخلاف الموت على الكفر والشرك.',
        summaryEn:
          'Considered one of the most hopeful verses for monotheists because every lesser sin remains open to divine forgiveness.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'الشرك ظلم عظيم لأنه تسوية المخلوق الناقص بالخالق الكامل، أما التوبة النصوح فإنها تمحو الذنوب كلها حتى الشرك لقوله تعالى ﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا﴾.',
        summaryEn:
          'Shirk equates the imperfect with the Perfect; yet sincere repentance before death erases even shirk itself.',
      },
    ],
  },
  {
    id: 'aqv-nahl-36',
    domain: 'tawheed',
    surahRefAr: 'سورة النحل: الآية ٣٦',
    surahRefEn: 'Surah An-Nahl: 36',
    topicAr: 'إجماع الرسل عليهم السلام على الدعوة إلى التوحيد',
    topicEn: 'Unity of All Prophets on the Call to Tawheed',
    ayahTextAr:
      '﴿وَلَقَدْ بَعَثْنَا فِي كُلِّ أُمَّةٍ رَّسُولًا أَنِ اعْبُدُوا اللَّهَ وَاجْتَنِبُوا الطَّاغُوتَ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'أقام الله الحجة على كل أمة ببعثة رسول يأمرهم بإفراد الله بالعبادة واجتناب كل ما يُعبد من دون الله أو يصدّ عن طاعته.',
        summaryEn:
          'Allah sent messengers to every nation with one core command: worship Allah alone and shun all false deities.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'تواترت دعوة الأنبياء من نوح إلى محمد ﷺ على أصل التوحيد وإن تنوعت الشرائع الفرعية، فلا عذر لأحد في الاحتجاج بالقدر على الشرك.',
        summaryEn:
          'All prophets from Noah to Muhammad ﷺ shared the same foundational creed despite differences in secondary legal codes.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'الطاغوت يشمل كل معبود من دون الله راضٍ بعبادته، أو الشيطان أو الساحر أو الكاهن، فلا يتم التوحيد إلا بالجمع بين إثبات العبادة لله ونفيها عن سواه.',
        summaryEn:
          'Taghut covers anything worshipped besides Allah; true Tawheed pairs affirming worship for Allah with rejecting rivals.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'هي مطابقة تماماً لمعنى «لا إله إلا الله»: إثبات العبادة لله وحده، ونفيها واجتناب كل ما يُصرف له شيء من العبادة من دونه.',
        summaryEn:
          'Directly mirrors the twin pillars of La ilaha illa Allah: exclusive devotion to Allah and rejection of false objects of worship.',
      },
    ],
  },
  {
    id: 'aqv-baqarah-285',
    domain: 'arkan',
    surahRefAr: 'سورة البقرة: الآية ٢٨٥',
    surahRefEn: 'Surah Al-Baqarah: 285',
    topicAr: 'أركان الإيمان الأصول والتسليم الكامل لأمر الله',
    topicEn: 'Pillars of Iman & Wholehearted Submission',
    ayahTextAr:
      '﴿آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'يصدّق الرسول والمؤمنون بكل ما أنزل الله، ويجمعون بين الإيمان بالله وملائكته وكتبه ورسله دون تفريق بين نبي وآخر في أصل الرسالة، مع التسليم والطاعة.',
        summaryEn:
          'Affirms comprehensive faith in Allah, angels, scriptures, and all messengers without denying any prophet’s core mission.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'الآية من خواتيم البقرة التي أُعطيت للنبي ﷺ، وذكرت أصول الإيمان والإقرار بالبعث والمصير (وإليك المصير) وطلب المغفرة والسمع والطاعة.',
        summaryEn:
          'Part of the closing verses of Al-Baqarah uniting the pillars of faith, return to Allah, humble obedience, and seeking forgiveness.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'من آمن ببعض الرسل وكفر ببعض فهو كافر بهم جميعاً لأن تكذيب واحد تكذيب للوحي، وإن كان الله فضّل بعضهم على بعض في الدرجات.',
        summaryEn:
          'Rejecting even one messenger negates faith in revelation itself, even though Allah elevated some prophets in rank.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'فيها وصف المؤمنين الصادقين بالجمع بين الاعتقاد الجازم (أصول الإيمان)، والانقياد العملي (سمعنا وأطعنا)، والافتقار إلى عفو الله (غفرانك ربنا).',
        summaryEn:
          'Defines true believers by uniting firm creed, practical obedience, and humble reliance on divine forgiveness.',
      },
    ],
  },
  {
    id: 'aqv-qamar-49',
    domain: 'arkan',
    surahRefAr: 'سورة القمر: الآية ٤٩',
    surahRefEn: 'Surah Al-Qamar: 49',
    topicAr: 'الإيمان بالقضاء والقدر وإحكام خلق الله',
    topicEn: 'Belief in Divine Decree (Al-Qadar)',
    ayahTextAr: '﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'كل مخلوق أوجده الله فقد قدّره وعلمه قبل كونه وكتبه في أم الكتاب، فلا يقع في الكون شيء إلا بعلم الله وتقديره وحكمته.',
        summaryEn:
          'Every created thing is brought forth according to Allah’s eternal knowledge, decree, and precise wisdom.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'استدل أئمة أهل السنة بهذه الآية على إثبات قدر الله السابق لخلقه، وعلمه بالأشياء وكتابتها قبل أن يخلقها، خلافاً لغلاة القدرية النفاة للقدر.',
        summaryEn:
          'A primary proof cited by Sunni imams affirming Allah’s eternal decree, foreknowledge, and recording prior to creation.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'القدر يشمل التقدير المحكم والمقياس الدقيق والمشيئة السابقة، وكل ذلك يقتضي الرضا بقضاء الله مع بذل الأسباب المشروعة التي أمر بها الشرع.',
        summaryEn:
          'Signifies exact measure and prior will, calling believers to contentment with decree while actively taking lawful means.',
      },
      {
        scholarAr: 'الشيخ السعدي',
        scholarEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        summaryAr:
          'شملت الآية عموم الخلق والقدر معاً: فكل ما في العالم العلوي والسفلي مخلوق لله، جارٍ على تقديره الذي سبق به علمه وجرى به قلمه ونفذت فيه مشيئته.',
        summaryEn:
          'Encompasses all upper and lower realms: created by Allah and governed by His prior knowledge, pen, and operative will.',
      },
    ],
  },
];

// ============================================================================
// 2. الأحاديث النبوية الصحيحة في العقيدة مع التخريج وأرقامها الدقيقة
// ============================================================================
export const AQIDAH_HADITHS: AqidahHadith[] = [
  {
    id: 'aqh-jibril',
    domain: 'arkan',
    topicAr: 'حديث جبريل عليه السلام (مراتب الدين وأركان الإيمان الستة)',
    topicEn: 'Hadith of Jibril (Islam, Iman & Ihsan)',
    hadithTextAr:
      '«فَأَخْبِرْنِي عَنِ الْإِيمَانِ، قَالَ: أَنْ تُؤْمِنَ بِاللَّهِ، وَمَلَائِكَتِهِ، وَكُتُبِهِ، وَرُسُلِهِ، وَالْيَوْمِ الْآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ. قَالَ: صَدَقْتَ»',
    narratorAr: 'عمر بن الخطاب رضي الله عنه',
    sourceAr: 'صحيح مسلم (رقم ٨)، وفي البخاري نحوه من حديث أبي هريرة (رقم ٥٠)',
    sourceEn: 'Sahih Muslim (#8); similar narration in Sahih al-Bukhari (#50)',
    benefitSummaryAr:
      'هو أمّ السنة في بيان الدين بمراتبه الثلاث: الإسلام (الأعمال الظاهرة)، الإيمان (أركانه الستة الباطنة)، والإحسان (أن تعبد الله كأنك تراه).',
    benefitSummaryEn:
      'The foundational hadith mapping the three dimensions of the religion: Islam, the six pillars of Iman, and Ihsan.',
  },
  {
    id: 'aqh-haqq-allah',
    domain: 'tawheed',
    topicAr: 'حق الله على العباد وحق العباد على الله',
    topicEn: 'The Right of Allah Upon His Servants',
    hadithTextAr:
      '«يَا مُعَاذُ، أَتَدْرِي مَا حَقُّ اللَّهِ عَلَى الْعِبَادِ؟ قُلْتُ: اللَّهُ وَرَسُولُهُ أَعْلَمُ. قَالَ: أَنْ يَعْبُدُوهُ وَلَا يُشْرِكُوا بِهِ شَيْئًا، أَتَدْرِي مَا حَقُّهُمْ عَلَيْهِ؟ أَلَّا يُعَذِّبَ مَنْ لَا يُشْرِكُ بِهِ شَيْئًا»',
    narratorAr: 'معاذ بن جبل رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٢٨٥٦)، صحيح مسلم (رقم ٣٠)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#2856) & Sahih Muslim (#30)',
    benefitSummaryAr:
      'يبيّن أعظم واجب على العبد وهو توحيد العبادة واجتناب الشرك، وأن من حقق ذلك نال وعد الله بالنجاة من الخلود في النار.',
    benefitSummaryEn:
      'Defines the greatest duty—worshipping Allah alone without partners—and the resulting promise of salvation.',
  },
  {
    id: 'aqh-tawheed-fire',
    domain: 'tawheed',
    topicAr: 'فضل كلمة التوحيد الخالصة لوجه الله',
    topicEn: 'Protection Through Sincere Tawheed',
    hadithTextAr:
      '«فَإِنَّ اللَّهَ قَدْ حَرَّمَ عَلَى النَّارِ مَنْ قَالَ: لَا إِلَٰهَ إِلَّا اللَّهُ، يَبْتَغِي بِذَٰلِكَ وَجْهَ اللَّهِ»',
    narratorAr: 'عتبان بن مالك رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٤٢٥)، صحيح مسلم (رقم ٣٣)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#425) & Sahih Muslim (#33)',
    benefitSummaryAr:
      'يقيّد النجاة بالإخلاص والصدق («يبتغي بذلك وجه الله»)، فلا يكفي التلفظ بها باللسان مع الشرك أو النفاق الاعتقادي.',
    benefitSummaryEn:
      'Links the testimony of faith strictly to sincerity of heart seeking Allah’s countenance.',
  },
  {
    id: 'aqh-iman-branches',
    domain: 'tawheed',
    topicAr: 'شعب الإيمان ودخول العمل في مسمى الإيمان',
    topicEn: 'Branches of Faith (Iman Includes Action)',
    hadithTextAr:
      '«الْإِيمَانُ بِضْعٌ وَسَبْعُونَ — أَوْ بِضْعٌ وَسِتُّونَ — شُعْبَةً، فَأَفْضَلُهَا قَوْلُ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَدْنَاهَا إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ، وَالْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ»',
    narratorAr: 'أبو هريرة رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٩)، صحيح مسلم (رقم ٣٥)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#9) & Sahih Muslim (#35)',
    benefitSummaryAr:
      'يدل على أن الإيمان يتفاضل ويشمل قول اللسان (التوحيد)، وأعمال القلوب (الحياء)، وأعمال الجوارح (إماطة الأذى).',
    benefitSummaryEn:
      'Proves faith spans multiple levels uniting spoken testimony, inward virtues, and outward righteous deeds.',
  },
  {
    id: 'aqh-99-names',
    domain: 'tawheed',
    topicAr: 'إحصاء أسماء الله الحسنى ودخول الجنة',
    topicEn: 'The Ninety-Nine Beautiful Names of Allah',
    hadithTextAr:
      '«إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمًا، مِائَةً إِلَّا وَاحِدًا، مَنْ أَحْصَاهَا دَخَلَ الْجَنَّةَ»',
    narratorAr: 'أبو هريرة رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٢٧٣٦)، صحيح مسلم (رقم ٢٦٧٧)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#2736) & Sahih Muslim (#2677)',
    benefitSummaryAr:
      'الإحصاء يشمل حفظها، وفهم معانيها، ودعاء الله بها والتعبد بمقتضاها. ولا يحصر الحديث أسماء الله الحسنى في تسعة وتسعين اسماً فقط.',
    benefitSummaryEn:
      'Comprehending, memorizing, calling upon Allah by, and living according to these Names leads to Paradise (without limiting all His Names to 99).',
  },
  {
    id: 'aqh-die-no-shirk',
    domain: 'tawheed',
    topicAr: 'عاقبة التوحيد وعاقبة الشرك عند الوفاة',
    topicEn: 'Ultimate Outcome of Tawheed vs. Shirk',
    hadithTextAr:
      '«مَنْ مَاتَ لَا يُشْرِكُ بِاللَّهِ شَيْئًا دَخَلَ الْجَنَّةَ، وَمَنْ مَاتَ يُشْرِكُ بِاللَّهِ شَيْئًا دَخَلَ النَّارَ»',
    narratorAr: 'جابر بن عبد الله رضي الله عنهما',
    sourceAr: 'صحيح مسلم (رقم ٩٣)',
    sourceEn: 'Sahih Muslim (#93)',
    benefitSummaryAr:
      'العبرة بالخاتمة؛ فالتوحيد الخالص يوجب دخول الجنة وإن عُذّب بعض العصاة بمقدار ذنوبهم، والموت على الشرك الأكبر يوجب الخلود في النار.',
    benefitSummaryEn:
      'Highlights the decisive weight of one’s final state: pure monotheism guarantees eventual Paradise, while unrepentant shirk leads to Hell.',
  },
  {
    id: 'aqh-qadar-embryo',
    domain: 'arkan',
    topicAr: 'كتابة المقادير الأربعة للإنسان في بطن أمه',
    topicEn: 'The Decree Written for Every Human Being',
    hadithTextAr:
      '«إِنَّ أَحَدَكُمْ يُجْمَعُ خَلْقُهُ فِي بَطْنِ أُمِّهِ أَرْبَعِينَ يَوْمًا... ثُمَّ يُرْسَلُ الْمَلَكُ فَيَنْفُخُ فِيهِ الرُّوحَ وَيُؤْمَرُ بِأَرْبَعِ كَلِمَاتٍ: بِكَتْبِ رِزْقِهِ وَأَجَلِهِ وَعَمَلِهِ وَشَقِيٌّ أَوْ سَعِيدٌ»',
    narratorAr: 'عبد الله بن مسعود رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٣٢٠٨)، صحيح مسلم (رقم ٢٦٤٣)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#3208) & Sahih Muslim (#2643)',
    benefitSummaryAr:
      'يثبت التقدير العُمري المرتبط بعلم الله السابق، مع التأكيد في تمام الحديث على أهمية العمل الصالح وحسن الخاتمة.',
    benefitSummaryEn:
      'Establishes the lifetime decree while underscoring the decisive value of striving for righteous deeds and a good ending.',
  },
  {
    id: 'aqh-ruyah',
    domain: 'arkan',
    topicAr: 'رؤية المؤمنين لربهم تبارك وتعالى يوم القيامة',
    topicEn: 'The Believers’ Vision of Allah in the Hereafter',
    hadithTextAr:
      '«إِنَّكُمْ سَتَرَوْنَ رَبَّكُمْ كَمَا تَرَوْنَ هَٰذَا الْقَمَرَ، لَا تُضَامُّونَ فِي رُؤْيَتِهِ»',
    narratorAr: 'جرير بن عبد الله رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٥٥٤)، صحيح مسلم (رقم ٦٣٣)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#554) & Sahih Muslim (#633)',
    benefitSummaryAr:
      'التشبيه للرؤية بالرؤية لا للمرئي بالمرئي؛ وهي أعظم نعيم أهل الجنة كما اتفق عليه أهل السنة استناداً لقوله تعالى ﴿وُجُوهٌ يَوْمَئِذٍ نَّاضِرَةٌ ۝ إِلَىٰ رَبِّهَا نَاظِرَةٌ﴾.',
    benefitSummaryEn:
      'Likens the clarity of seeing (not Allah Himself) to viewing the full moon—the supreme bliss of Paradise.',
  },
  {
    id: 'aqh-ibn-abbas',
    domain: 'arkan',
    topicAr: 'وصية النبي ﷺ لابن عباس في التوكل والإيمان بالقدر',
    topicEn: 'Prophetic Counsel on Reliance & Decree',
    hadithTextAr:
      '«احْفَظِ اللَّهَ يَحْفَظْكَ، احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ، إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ، وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ، وَاعْلَمْ أَنَّ الْأُمَّةَ لَوِ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوكَ بِشَيْءٍ لَمْ يَنْفَعُوكَ إِلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَكَ...»',
    narratorAr: 'عبد الله بن عباس رضي الله عنهما',
    sourceAr: 'جامع الترمذي (رقم ٢٥١٦)، وقال: حسن صحيح',
    sourceEn: 'Jami at-Tirmidhi (#2516, graded Hasan Sahih)',
    benefitSummaryAr:
      'أصل عظيم في إفراد الله بالدعاء والاستعانة، وتحرير قلب المؤمن من الخوف من المخلوقين باليقين التام بقدر الله المكتوب.',
    benefitSummaryEn:
      'Cornerstone teaching on directing supplication and reliance exclusively to Allah with serene trust in His decree.',
  },
  {
    id: 'aqh-sunnah-bidah',
    domain: 'tawheed',
    topicAr: 'وجوب الاتباع والنهي عن الإحداث في الدين',
    topicEn: 'Adhering to Sunnah & Guarding Against Innovation',
    hadithTextAr: '«مَنْ أَحْدَثَ فِي أَمْرِنَا هَٰذَا مَا لَيْسَ فِيهِ فَهُوَ رَدٌّ»',
    narratorAr: 'عائشة رضي الله عنها',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٢٦٩٧)، صحيح مسلم (رقم ١٧١٨)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#2697) & Sahih Muslim (#1718)',
    benefitSummaryAr:
      'ميزان قبول الأعمال الظاهرة: أن تكون خالصة لله تعالى، وموافقة لهدي النبي ﷺ غير محدثة في أصل الدين وعباداته.',
    benefitSummaryEn:
      'Sets the outward standard for accepted worship: grounding in authentic Prophetic guidance alongside inward sincerity.',
  },
  {
    id: 'aqh-sahabah',
    domain: 'arkan',
    topicAr: 'فضل الصحابة رضي الله عنهم وتحريم سبّهم',
    topicEn: 'Honor of the Companions (Sahabah)',
    hadithTextAr:
      '«لَا تَسُبُّوا أَصْحَابِي، فَلَوْ أَنَّ أَحَدَكُمْ أَنْفَقَ مِثْلَ أُحُدٍ ذَهَبًا مَا بَلَغَ مُدَّ أَحَدِهِمْ وَلَا نَصِيفَهُ»',
    narratorAr: 'أبو سعيد الخدري رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٣٦٧٣)، صحيح مسلم (رقم ٢٥٤١)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#3673) & Sahih Muslim (#2541)',
    benefitSummaryAr:
      'من أصول أهل السنة سلامة قلوبهم وألسنتهم لأصحاب رسول الله ﷺ، ومحبتهم والترضي عنهم مع الكف عما شجر بينهم.',
    benefitSummaryEn:
      'Affirms love, respect, and refraining from reviling the Companions who preserved and transmitted the religion.',
  },
];

// ============================================================================
// 3. أبواب العقيدة المفصلة والمبوبة (أصول التوحيد وأركان الإيمان)
// ============================================================================
export const AQIDAH_CHAPTERS: AqidahChapter[] = [
  // ---------- DOMAIN 1: التوحيد والإيمان بالله ----------
  {
    id: 'aq-intro',
    domain: 'tawheed',
    order: 1,
    titleAr: 'مقدمة في علم العقيدة ومنزلتها ومصادر التلقي',
    titleEn: 'Introduction, Status & Sources of Islamic Creed',
    summaryAr:
      'تعريف العقيدة لغةً واصطلاحاً، ومكانتها كأصل الدين، ومصادر التلقي المعتمدة عند أهل السنة والجماعة.',
    summaryEn:
      'Linguistic and technical definitions of Aqidah, its foundational rank, and authentic sources of belief.',
    pointsAr: [
      'العقيدة لغةً من العَقد: الربط والإبرام والشد بقوة. واصطلاحاً: الإيمان الجازم الذي لا يتطرق إليه شكّ بالله تعالى وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره، وسائر ما ثبت في الوحي من الغيبيات وأصول الدين.',
      'تُسمّى في كتب السلف والأئمة بأسماء عدة متقاربة: التوحيد، الإيمان، أصول الدين، السنة، الشريعة، والفقه الأكبر (كما سمّاه الإمام أبو حنيفة رحمه الله).',
      'مصادر التلقي في العقيدة توقيفية: لا يجوز إثبات عقيدة باطنية أو غيبية إلا بالقرآن الكريم، وصحيح السنة النبوية بفهم سلف الأمة من الصحابة والتابعين، وإجماعهم المعتبر.',
      'دور العقل الصريح: العقل أداة للفهم والتدبر والاستدلال وإقامة الحجة، لكنه لا يستقل بإدراك تفاصيل الغيب، ولا يعارض النقل الصحيح؛ إذ النقل الصحيح والعقل الصريح لا يتناقضان أبداً.',
      'تمتاز العقيدة الإسلامية بالوضوح، وموافقة الفطرة السليمة، والثبات عبر العصور، وترابطها المباشر بصلاح القلوب والأعمال والسلوك.',
    ],
    pointsEn: [
      'Aqidah linguistically derives from binding firmly; technically, it is certain faith free of doubt in Allah, His angels, books, messengers, Last Day, and decree.',
      'Classical scholars also named it Tawheed, Iman, Usul al-Din, al-Sunnah, and al-Fiqh al-Akbar.',
      'Primary sources are strictly revelation-based: the Quran, authentic Sunnah understood through the early generations, and established consensus.',
      'Sound reason reflects on and confirms revelation rather than overriding authentic revealed reports about the unseen.',
      'Islamic creed is characterized by clarity, harmony with innate nature (fitrah), permanence, and direct moral impact.',
    ],
    sourceNoteAr: 'العقيدة الطحاوية وشرحها لابن أبي العز، شرح أصول اعتقاد أهل السنة للالكائي، الشريعة للآجري.',
    sourceNoteEn: 'Al-Aqidah al-Tahawiyyah (with Ibn Abi al-Izz commentary), Sharh Usul I’tiqad by al-Lalaka’i.',
  },
  {
    id: 'aq-tawheed-3',
    domain: 'tawheed',
    order: 2,
    titleAr: 'أقسام التوحيد الثلاثة ومقتضياتها العملية',
    titleEn: 'The Three Categories of Tawheed',
    summaryAr:
      'تقسيم استقرائي لنصوص الكتاب والسنة (توحيد الربوبية، توحيد الألوهية، توحيد الأسماء والصفات) مع بيان الترابط بينها.',
    summaryEn:
      'Inductive classification drawn from scripture: Lordship, Exclusive Worship, and Divine Names & Attributes.',
    pointsAr: [
      'هذا التقسيم الثلاثي استقرائي تتبّعه العلماء من نصوص القرآن (كالآية الأولى من سورة الفاتحة وسورة الناس وقوله تعالى ﴿رَّبُّ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا فَاعْبُدْهُ وَاصْطَبِرْ لِعِبَادَتِهِ ۚ هَلْ تَعْلَمُ لَهُ سَمِيًّا﴾ مريم: 65).',
      'توحيد الربوبية وحده لا يكفي للنجاة والدخول في الإسلام؛ فقد أقرّ به مشركو قريش (لقمان: 25) ومع ذلك قاتلهم النبي ﷺ لأنهم أشركوا في العبادة.',
      'توحيد الألوهية هو الغاية التي بعث الله بها الرسل وأنزل لأجلها الكتب، ويسمّى أيضاً «توحيد الطلب والقصد» لأنه يتعلق بعمل العبد وتوجهه إلى الله.',
      'توحيد الأسماء والصفات يُثمر خشية الله ومحبته ورجاءه والتعبد له بمقتضى أسمائه الحسنى (مثل الرحمن، السميع، البصير، الرقيب).',
    ],
    pointsEn: [
      'An inductive framework grounded directly in verses uniting Lordship, worship, and uniqueness (e.g., Maryam: 65).',
      'Affirming Lordship alone is insufficient for salvation; pre-Islamic Arabs affirmed Allah as Creator yet directed worship to intermediaries.',
      'Tawheed al-Uluhiyyah is the central mission of all prophets, requiring every act of worship to be directed exclusively to Allah.',
      'Knowing Divine Names and Attributes nurtures love, awe, hope, and mindful devotion.',
    ],
    table: {
      titleAr: 'مقارنة دقيقة بين أقسام التوحيد الثلاثة',
      titleEn: 'Comparison of the Three Categories of Tawheed',
      headersAr: ['القسم', 'التعريف المختصر', 'أبرز الأمثلة والأدلة'],
      headersEn: ['Category', 'Definition', 'Examples & Proofs'],
      rows: [
        {
          col1Ar: 'توحيد الربوبية',
          col2Ar: 'إفراد الله تعالى بأفعاله المطلقة (الخلق، الملك، الرزق، التدبير، الإحياء والإماتة).',
          col3Ar: '﴿الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ﴾ [الفاتحة: ٢]، ﴿أَلَا لَهُ الْخَلْقُ وَالْأَمْرُ﴾ [الأعراف: ٥٤].',
          col1En: 'Rububiyyah (Lordship)',
          col2En: 'Singling out Allah in His exclusive actions: creation, sovereignty, provision, life, death.',
          col3En: 'Al-Fatihah: 2; Al-A’raf: 54.',
        },
        {
          col1Ar: 'توحيد الألوهية',
          col2Ar: 'إفراد الله تعالى بجميع أنواع العبادة الظاهرة والباطنة (الدعاء، الصلاة، النذر، الخوف، التوكل).',
          col3Ar: '﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾ [الفاتحة: ٥]، ﴿وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ﴾ [الذاريات: ٥٦].',
          col1En: 'Uluhiyyah (Worship)',
          col2En: 'Directing every inward and outward act of worship exclusively to Allah.',
          col3En: 'Al-Fatihah: 5; Adh-Dhariyat: 56.',
        },
        {
          col1Ar: 'توحيد الأسماء والصفات',
          col2Ar: 'إثبات ما أثبته الله لنفسه أو أثبته رسوله ﷺ من الأسماء والصفات على وجه يليق بجلاله دون تمثيل أو تعطيل.',
          col3Ar: '﴿لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾ [الشورى: ١١]، ﴿وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ﴾ [الأعراف: ١٨٠].',
          col1En: 'Asma wa Sifat',
          col2En: 'Affirming Names and Attributes established in revelation without likeness or denial.',
          col3En: 'Ash-Shura: 11; Al-A’raf: 180.',
        },
      ],
    },
    sourceNoteAr: 'العقيدة الواسطية لابن تيمية، معارج القبول وأعلام السنة المنشورة للشيخ حافظ الحكمي.',
    sourceNoteEn: 'Al-Aqidah al-Wasitiyyah; Ma’arij al-Qabul by al-Hakami.',
  },
  {
    id: 'aq-kalimat-tawheed',
    domain: 'tawheed',
    order: 3,
    titleAr: 'كلمة التوحيد «لا إله إلا الله»: ركناها وشروطها السبعة',
    titleEn: 'Pillars & Seven Conditions of “La ilaha illa Allah”',
    summaryAr:
      'المعنى الصحيح للشهادة (لا معبود بحق إلا الله)، وركنا النفي والإثبات، والشروط السبعة المستقرأة من الكتاب والسنة.',
    summaryEn:
      'True meaning of the testimony of faith, its twin pillars of negation and affirmation, and its seven conditions.',
    pointsAr: [
      'معناها الصحيح: «لا معبود بحق إلا الله»، لا مجرد «لا خالق إلا الله» أو «لا موجود إلا الله»، لأن الإله هو المألوه المعبود محبةً وتعظيماً وذلاً.',
      'تقوم على ركنين متلازمين: الأول (النفي): «لا إله» لنفي الألوهية والعبادة عن كل ما سوى الله. الثاني (الإثبات): «إلا الله» لإثبات العبادة خالصة لله وحده.',
      'نبّه أهل العلم (كوهب بن منبه والحسن البصري وغيرهما) إلى أن للشهادة شروطاً مستخرجة من النصوص كما أن للصلاة شروطاً، فلا ينتفع قائلها بها إلا بتحقيقها.',
    ],
    pointsEn: [
      'Correct meaning: none has the right to be worshipped except Allah.',
      'Built on two pillars: negation (“no deity”) of all false objects of worship, and affirmation (“except Allah”) of exclusive worship.',
      'Scholars extracted seven scriptural conditions analogous to the prerequisites of valid prayer.',
    ],
    table: {
      titleAr: 'الشروط السبعة لكلمة التوحيد مع أدلتها',
      titleEn: 'Seven Conditions of the Testimony of Faith',
      headersAr: ['الشرط', 'المراد به', 'الدليل من الكتاب أو السنة'],
      headersEn: ['Condition', 'Meaning', 'Proof'],
      rows: [
        {
          col1Ar: '١. العلم المنافي للجهل',
          col2Ar: 'معرفة معناها نفياً وإثباتاً وما تقتضيه.',
          col3Ar: '﴿فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ﴾ [محمد: ١٩].',
          col1En: '1. Knowledge',
          col2En: 'Knowing its meaning (negation & affirmation).',
          col3En: 'Muhammad: 19.',
        },
        {
          col1Ar: '٢. اليقين المنافي للشك',
          col2Ar: 'الجزم بصدقها دون ريب أو تردد.',
          col3Ar: '﴿إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ آمَنُوا بِاللَّهِ وَرَسُولِهِ ثُمَّ لَمْ يَرْتَابُوا﴾ [الحجرات: ١٥].',
          col1En: '2. Certainty',
          col2En: 'Unwavering conviction without doubt.',
          col3En: 'Al-Hujurat: 15.',
        },
        {
          col1Ar: '٣. القبول المنافي للرد',
          col2Ar: 'قبول ما تقتضيه بالقلب واللسان دون استكبار.',
          col3Ar: '﴿إِنَّهُمْ كَانُوا إِذَا قِيلَ لَهُمْ لَا إِلَٰهَ إِلَّا اللَّهُ يَسْتَكْبِرُونَ﴾ [الصافات: ٣٥].',
          col1En: '3. Acceptance',
          col2En: 'Accepting its implications without arrogance.',
          col3En: 'As-Saffat: 35.',
        },
        {
          col1Ar: '٤. الانقياد المنافي للترك',
          col2Ar: 'العمل بمقتضاها ظاهراً وباطناً طاعةً لله.',
          col3Ar: '﴿وَمَن يُسْلِمْ وَجْهَهُ إِلَى اللَّهِ وَهُوَ مُحْسِنٌ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ﴾ [لقمان: ٢٢].',
          col1En: '4. Submission',
          col2En: 'Complying practically with its commands.',
          col3En: 'Luqman: 22.',
        },
        {
          col1Ar: '٥. الصدق المنافي للكذب',
          col2Ar: 'أن يقولها مصدّقاً بها قلبه، بخلاف المنافق.',
          col3Ar: 'حديث: «ما من أحد يشهد أن لا إله إلا الله... صدقاً من قلبه» [البخاري ١٢٨، مسلم ٣٢].',
          col1En: '5. Truthfulness',
          col2En: 'Heart affirms what the tongue utters.',
          col3En: 'Bukhari #128; Muslim #32.',
        },
        {
          col1Ar: '٦. الإخلاص المنافي للشرك',
          col2Ar: 'تصفية العمل من شوائب الشرك والرياء.',
          col3Ar: '﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾ [البينة: ٥].',
          col1En: '6. Sincerity',
          col2En: 'Purifying worship from shirk and showing off.',
          col3En: 'Al-Bayyinah: 5.',
        },
        {
          col1Ar: '٧. المحبة المنافية للبغض',
          col2Ar: 'محبة هذه الكلمة وأهلها ومقتضاها وبغض ما يناقضها.',
          col3Ar: '﴿وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِّلَّهِ﴾ [البقرة: ١٦٥].',
          col1En: '7. Love',
          col2En: 'Loving this testimony, Allah, and those upon it.',
          col3En: 'Al-Baqarah: 165.',
        },
      ],
    },
    sourceNoteAr: 'معارج القبول للشيخ حافظ الحكمي، فتح المجيد شرح كتاب التوحيد، صحيح البخاري ومسلم.',
    sourceNoteEn: 'Ma’arij al-Qabul by al-Hakami; Sahih al-Bukhari & Muslim.',
  },
  {
    id: 'aq-asma-sifat',
    domain: 'tawheed',
    order: 4,
    titleAr: 'قواعد الأسماء والصفات الإلهية ومناهج العلماء فيها',
    titleEn: 'Rules of Divine Names & Attributes',
    summaryAr:
      'الضوابط الشرعية المستقاة من سورة الشورى (١١) والأعراف (١٨٠)، مع بيان منهج السلف وأهل الحديث وما خالف فيه بعض المتكلمين بأمانة وإنصاف.',
    summaryEn:
      'Scriptural principles governing Divine Names and Attributes, presented accurately alongside classical schools.',
    pointsAr: [
      'الأصل الجامع عند جميع أئمة الإسلام: تنزيه الله تعالى عن مشابهة المخلوقين (﴿لَيْسَ كَمِثْلِهِ شَيْءٌ﴾)، وإثبات ما أثبته لنفسه ورسوله من الكمال المطلق (﴿وَهُوَ السَّمِيعُ الْبَصِيرُ﴾).',
      'أسماء الله تعالى كلها حسنى (أي بالغة غاية الحسن والكمال)، وهي أعلام وأوصاف في آن واحد، وهي توقيفية لا يُسمّى الله إلا بما ورد في الكتاب والسنة.',
      'منهج السلف الصالح وأهل الحديث (وهو المقرر في الطحاوية وكتب الأئمة الأربعة): إمرار نصوص الصفات كما جاءت على ظاهرها اللائق بالله من غير تحريف ولا تعطيل، ومن غير تكييف ولا تمثيل؛ فالمعنى معلوم والكيف مجهول.',
      'تنوعت عبارات بعض مدارس أهل السنة الكلامية (كالأشاعرة والماتريدية) في بعض الصفات الخبرية بين التفويض أو التأويل السائغ في اللغة، واتفق الجميع على تنزيه الله عن الجسمية والتشبيه، وإثبات الحياة والعلم والقدرة والإرادة والسمع والبصر والكلام، وعدم التسرع في تكفير المخالف المتأول.',
      'أسماء الله غير محصورة في ٩٩ اسماً؛ لقوله ﷺ في حديث ابن مسعود: «أو استأثرت به في علم الغيب عندك» (أخرجه أحمد، رقم ٣٧١٢).',
    ],
    pointsEn: [
      'Universal anchor: Allah transcends any likeness to creation while possessing all perfection affirmed in revelation.',
      'Divine Names are both proper names and attributes of absolute perfection, established strictly by revelation.',
      'Early generations and Hadith scholars affirm attributes in a manner befitting Allah without distortion, denial, inquiry into modality, or likening.',
      'Classical Sunni schools (such as Ash’aris and Maturidis) shared total transcendence above physical likeness while differing on whether to interpret certain figurative-seeming texts; scholars warned against hastily declaring differing interpreters disbelievers.',
      'Allah’s Names are not strictly capped at 99, per the well-known supplication narrated by Ibn Mas’ud (Musnad Ahmad #3712).',
    ],
    sourceNoteAr: 'العقيدة الطحاوية وشرحها، الإبانة للأشعري، العقيدة الواسطية لابن تيمية، القواعد المثلى.',
    sourceNoteEn: 'Al-Aqidah al-Tahawiyyah, Al-Ibanah (al-Ash’ari), Al-Aqidah al-Wasitiyyah.',
  },
  {
    id: 'aq-shirk-nawaqid',
    domain: 'tawheed',
    order: 5,
    titleAr: 'الشرك وأنواعه وضوابط التحذير منه وموانع التكفير',
    titleEn: 'Types of Shirk & Safeguards Against Takfir',
    summaryAr:
      'الفرق الدقيق بين الشرك الأكبر والشرك الأصغر، ووجوب حفظ الألسنة من التسرع في تكفير المسلمين.',
    summaryEn:
      'Distinguishing major vs. minor shirk, alongside classical safeguards forbidding reckless excommunication.',
    pointsAr: [
      'الشرك الأكبر: صرف نوع من أنواع العبادة لغير الله تعالى (كالدعاء، والذبح، والنذر، والاستغاثة فيما لا يقدر عليه إلا الله). وهو مخرج من الملة، محبط للعمل، ولا يُغفر إلا بالتوبة قبل الموت.',
      'الشرك الأصغر: ما ورد في النصوص تسميته شركاً دون أن يبلغ حد العبادة المستقلة أو إخراج صاحبه من الملة، مثل يسير الرياء، والحلف بغير الله (دون تعظيم المحلوف به كتعظيم الله)، وقول «ما شاء الله وشئت».',
      'قال النبي ﷺ محذراً من الرياء: «إِنَّ أَخْوَفَ مَا أَخَافُ عَلَيْكُمُ الشِّرْكُ الْأَصْغَرُ، قَالُوا: وَمَا الشِّرْكُ الْأَصْغَرُ يَا رَسُولَ اللَّهِ؟ قَالَ: الرِّيَاءُ» (مسند أحمد رقم ٢٣٦٣٠، وحسّنه/صحّحه جمع من المحدثين).',
      'ضابط أهل السنة في التكفير: ليس كل من وقع في قول أو فعل مكفر يكون كافراً بعينه؛ إذ يشترط اجتماع الشروط (العلم والبلوغ والقصد والاختيار) وانتفاء الموانع (الجهل، والتأويل السائغ، والإكراه، والخطأ). ولا يتولى الحكم بذلك إلا القضاة وأهل العلم الراسخون.',
      'يحرم الغلو والتكفير بغير برهان؛ لحديث: «أيما رجل قال لأخيه يا كافر فقد باء بها أحدهما» (متفق عليه: البخاري ٦١٠٤، مسلم ٦٠).',
    ],
    pointsEn: [
      'Major shirk directs worship exclusively belonging to Allah to others, expelling from faith unless repented before death.',
      'Minor shirk includes subtle showing off (riya), swearing by other than Allah, or phrasing that equates created will with Allah’s.',
      'The Prophet ﷺ specifically cautioned against showing off as the most feared minor shirk (Musnad Ahmad #23630).',
      'Classical safeguard: falling into an erroneous statement/act does not automatically render an individual a disbeliever; ignorance, coercion, honest misinterpretation, and lack of intent excuse individuals until properly clarified by qualified scholars.',
    ],
    sourceNoteAr: 'العقيدة الطحاوية، صحيح البخاري (6104) ومسلم (60)، كتاب الإيمان لابن تيمية.',
    sourceNoteEn: 'Al-Aqidah al-Tahawiyyah; Sahih al-Bukhari (#6104), Muslim (#60).',
  },

  // ---------- DOMAIN 2: أركان الإيمان والسمعيات ----------
  {
    id: 'aq-malaikah',
    domain: 'arkan',
    order: 6,
    titleAr: 'الإيمان بالملائكة عليهم السلام وأعمالهم',
    titleEn: 'Belief in the Angels',
    summaryAr:
      'الركن الثاني من أركان الإيمان: حقيقة الملائكة وصفاتهم وأسماؤهم الثابتة في الوحي ووظائفهم العظيمة.',
    summaryEn:
      'Second pillar of Iman: nature, attributes, and revealed names/duties of the angels.',
    pointsAr: [
      'الملائكة عالم غيبي مخلوق من نور؛ لحديث عائشة رضي الله عنها: «خُلِقَتِ الْمَلَائِكَةُ مِنْ نُورٍ» (صحيح مسلم: رقم ٢٩٩٦).',
      'وصفهم الله بأنهم عباد مكرمون لا يعصون الله ما أمرهم ويفعلون ما يؤمرون، يسبحون الليل والنهار لا يفترون، ولهم أجنحة مثنى وثلاث ورباع، لا يتصفون بذكورة ولا أنوثة ولا يأكلون ولا يشربون.',
      'يتضمن الإيمان بهم أربعة أمور: الإيمان بوجودهم، وبمن علمنا اسمه (كجبريل وميكائيل وإسرافيل)، وبما علمنا من صفاتهم، وبما علمنا من أعمالهم.',
      'لم يثبت تسمية ملك الموت بـ«عزرائيل» في القرآن ولا في صحيح السنة، وإنما سمّاه القرآن «مَلَكَ الْمَوْتِ» (السجدة: ١١). كما شاع اسم «رضوان» لخازن الجنة عند المفسرين، وأما القرآن فذكر «خَزَنَتُهَا» (الزمر: ٧٣).',
    ],
    pointsEn: [
      'Created from light (Sahih Muslim #2996), belonging to the unseen realm.',
      'They possess wings, neither eat nor drink, never disobey Allah, and glorify Him ceaselessly.',
      'Faith entails affirming their existence, known names, revealed traits, and appointed duties.',
      'Scriptural honesty: the Quran calls the angel of death “Malak al-Mawt” (As-Sajdah: 11); “Azrael” is not verified in Quran or Sahih Hadith.',
    ],
    table: {
      titleAr: 'أبرز الملائكة المذكورين في الوحي ووظائفهم',
      titleEn: 'Angels Named in Revelation & Their Duties',
      headersAr: ['الملَك / الصنف', 'المهمة الموكلة إليه', 'الدليل'],
      headersEn: ['Angel / Group', 'Appointed Duty', 'Proof'],
      rows: [
        {
          col1Ar: 'جبريل عليه السلام',
          col2Ar: 'النزول بالوحي من الله إلى الأنبياء والرسل.',
          col3Ar: '﴿نَزَلَ بِهِ الرُّوحُ الْأَمِينُ﴾ [الشعراء: ١٩٣].',
          col1En: 'Jibril',
          col2En: 'Delivering divine revelation to prophets.',
          col3En: 'Ash-Shu’ara: 193.',
        },
        {
          col1Ar: 'ميكائيل عليه السلام',
          col2Ar: 'موكّل بالقطر (المطر) والنبات والأرزاق.',
          col3Ar: '﴿مَن كَانَ عَدُوًّا لِّلَّهِ وَمَلَائِكَتِهِ وَرُسُلِهِ وَجِبْرِيلَ وَمِيكَالَ﴾ [البقرة: ٩٨].',
          col1En: 'Mika’il',
          col2En: 'Entrusted with rain, vegetation, and sustenance.',
          col3En: 'Al-Baqarah: 98.',
        },
        {
          col1Ar: 'إسرافيل عليه السلام',
          col2Ar: 'موكّل بالنفخ في الصور عند قيام الساعة والبعث.',
          col3Ar: 'دعاء الاستفتاح الثابت: «رب جبرائيل وميكائيل وإسرافيل» [مسلم ٧٧٠].',
          col1En: 'Israfil',
          col2En: 'Sounding the Trumpet at the Hour & Resurrection.',
          col3En: 'Sahih Muslim #770.',
        },
        {
          col1Ar: 'ملك الموت وأعوانه',
          col2Ar: 'قبض أرواح العباد عند انقضاء آجالهم.',
          col3Ar: '﴿قُلْ يَتَوَفَّاكُم مَّلَكُ الْمَوْتِ﴾ [السجدة: ١١].',
          col1En: 'Angel of Death',
          col2En: 'Taking souls at the appointed term.',
          col3En: 'As-Sajdah: 11.',
        },
        {
          col1Ar: 'مالك وخزنة النار',
          col2Ar: 'خازن جهنم والقائمون عليها (تسعة عشر).',
          col3Ar: '﴿وَنَادَوْا يَا مَالِكُ﴾ [الزخرف: ٧٧].',
          col1En: 'Malik & Guards',
          col2En: 'Keeper of Hellfire and its guardians.',
          col3En: 'Az-Zukhruf: 77.',
        },
        {
          col1Ar: 'الكرام الكاتبون',
          col2Ar: 'إحصاء أعمال العباد وأقوالهم (رقيب عتيد).',
          col3Ar: '﴿كِرَامًا كَاتِبِينَ﴾ [الانفطار: ١١].',
          col1En: 'Noble Scribes',
          col2En: 'Recording all words and deeds.',
          col3En: 'Al-Infitar: 11.',
        },
        {
          col1Ar: 'منكر ونكير',
          col2Ar: 'سؤال العبد في القبر عن ربه ودينه ونبيه.',
          col3Ar: 'أخرجه الترمذي (رقم ١٠٧١) وحسّنه، وأصله في الصحيحين دون تسميتهما.',
          col1En: 'Munkar & Nakir',
          col2En: 'Questioning the deceased in the grave.',
          col3En: 'At-Tirmidhi #1071; Sahihayn.',
        },
      ],
    },
    sourceNoteAr: 'تفسير ابن كثير، صحيح مسلم، شرح العقيدة الطحاوية.',
    sourceNoteEn: 'Tafsir Ibn Kathir; Sahih Muslim; Sharh al-Tahawiyyah.',
  },
  {
    id: 'aq-kutub',
    domain: 'arkan',
    order: 7,
    titleAr: 'الإيمان بالكتب السماوية وخصائص القرآن الكريم',
    titleEn: 'Belief in the Divine Scriptures',
    summaryAr:
      'الركن الثالث من أركان الإيمان: الكتب المذكورة في القرآن، والموقف من الكتب السابقة، وخصائص القرآن الكريم.',
    summaryEn:
      'Third pillar of Iman: revealed books named in the Quran and the preserved finality of the Quran.',
    pointsAr: [
      'الكتب السماوية التي سمّاها الله في القرآن الكريم: صحف إبراهيم وموسى، التوراة (لموسى)، الزبور (لداود)، الإنجيل (لعيسى)، والقرآن الكريم (لمحمد ﷺ).',
      'نؤمن أن جميعها كلام الله المنزل على رسله بالحق، وبأخبارها الصحيحة التي لم تُبدّل، ونعمل بأحكام القرآن الكريم لأنه ناسخ ومهيمن على ما سبقه (المائدة: ٤٨).',
      'القرآن الكريم محفوظ بحفظ الله من التحريف والتبديل: ﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾ (الحجر: ٩).',
      'الموقف الشرعي من أخبار أهل الكتاب (الإسرائيليات): قسّمها العلماء إلى ثلاثة أقسام: ما صدّقه شرعنا نصدّقه، وما كذّبه شرعنا نكذّبه، وما سكت عنه لا نصدّقه ولا نكذّبه (صحيح البخاري: رقم ٤٤٨٥).',
    ],
    pointsEn: [
      'Named scriptures: Scrolls of Ibrahim & Musa, Torah (Musa), Psalms/Zabur (Dawud), Gospel/Injil (Isa), and the Quran (Muhammad ﷺ).',
      'The Quran abrogates and watches over prior scriptures as the final preserved law (Al-Ma’idah: 48).',
      'Allah guarantees preservation of the Quran from corruption (Al-Hijr: 9).',
      'Rule on earlier scriptural reports: confirm what our revelation confirms, reject what it contradicts, and suspend judgment on the rest (Bukhari #4485).',
    ],
    sourceNoteAr: 'تفسير الطبري وابن كثير، صحيح البخاري (4485)، شرح الطحاوية.',
    sourceNoteEn: 'Tafsir al-Tabari & Ibn Kathir; Sahih al-Bukhari (#4485).',
  },
  {
    id: 'aq-rusul',
    domain: 'arkan',
    order: 8,
    titleAr: 'الإيمان بالأنبياء والرسل وختم النبوة بمحمد ﷺ',
    titleEn: 'Belief in the Prophets & Messengers',
    summaryAr:
      'الركن الرابع: التفريق بين النبي والرسول، عصمة الرسل، أولو العزم الخمسة، وخصائص نبوة محمد ﷺ.',
    summaryEn:
      'Fourth pillar: prophets vs. messengers, infallibility in revelation, the Five Arch-Prophets, and finality of Muhammad ﷺ.',
    pointsAr: [
      'سمّى الله في القرآن خمسة وعشرين نبياً ورسولاً (منهم ١٨ في سورة الأنعام، و٧ متفرقة)، ونؤمن إجمالاً بمن لم يُقصّ علينا خبره: ﴿وَرُسُلًا لَّمْ نَقْصُصْهُمْ عَلَيْكَ﴾ (النساء: ١٦٤).',
      'من أشهر الفروق بين النبي والرسول: أن الرسول مبعوث بشرع جديد أو لأمة مخالفة مكلّف بالتبليغ، والنبي يجدد شريعة رسول قبله. وقيل: كل رسول نبي ولا عكس.',
      'أولو العزم من الرسل خمسة بالاتفاق: نوح، إبراهيم، موسى، عيسى، ومحمد ﷺ (الأحزاب: ٧، الشورى: ١٣).',
      'الأنبياء معصومون في تبليغ الوحي عن الله تعالى بالإجماع، ومنزّهون عن الكبائر، وقد تقع منهم بعض الزلات أو ترك الأولى التي ينبههم الله عليها فيتوبون فوراً وترتفع درجاتهم.',
      'محمد ﷺ خاتم النبيين لا نبي بعده (الأحزاب: ٤٠)، ورسالته عامة للثقلين الجن والإنس، وإيمان العبد لا يصح إلا بتصديقه وطاعته ومحبته.',
    ],
    pointsEn: [
      'Twenty-five prophets/messengers are named in the Quran; we affirm all others generally (An-Nisa: 164).',
      'A messenger brings renewed or new law to a people, while a prophet revives existing revealed law.',
      'The Five Arch-Prophets (Ulu al-Azm): Nuh, Ibrahim, Musa, Isa, and Muhammad ﷺ (Al-Ahzab: 7; Ash-Shura: 13).',
      'Unanimous consensus affirms their infallibility in conveying divine revelation.',
      'Muhammad ﷺ is the final Seal of the Prophets sent universally to all jinn and mankind (Al-Ahzab: 40).',
    ],
    sourceNoteAr: 'تفسير ابن كثير، أضواء البيان للشنقيطي، شرح العقيدة الطحاوية.',
    sourceNoteEn: 'Tafsir Ibn Kathir; Adwa al-Bayan; Sharh al-Tahawiyyah.',
  },
  {
    id: 'aq-yawm-akhir',
    domain: 'arkan',
    order: 9,
    titleAr: 'الإيمان باليوم الآخر والبرزخ والبعث والجنة والنار',
    titleEn: 'Belief in the Last Day & Hereafter',
    summaryAr:
      'الركن الخامس: ترتيب مراحل الآخرة من الموت والبرزخ إلى البعث والحشر والميزان والصراط والخلود.',
    summaryEn:
      'Fifth pillar: ordered stages from death and Barzakh through Resurrection, reckoning, and eternal abode.',
    pointsAr: [
      'الإيمان باليوم الآخر يشمل كل ما أخبر به الله ورسوله مما يكون بعد الموت: من فتنة القبر ونعيمه وعذابه، وأشراط الساعة الصغرى والكبرى، والبعث، والحساب، والشفاعة، والجنة والنار.',
      'عذاب القبر ونعيمه حق ثابت بنصوص الكتاب (غافر: ٤٦) والأحاديث المتواترة (مثل البخاري: ١٣٧٢، مسلم: ٢٨٦٧).',
      'الجنة والنار مخلوقتان وموجودتان الآن لا تفنيان أبداً ولا تبيدان بإجماع أهل السنة.',
      'تتحقق الشفاعة العظمى لنبينا محمد ﷺ في الموقف لفصل القضاء بين العباد، وهناك شفاعة لأهل الكبائر من الموحدين بإذن الله تعالى.',
    ],
    pointsEn: [
      'Encompasses all revealed events after death: grave trial, signs of the Hour, Resurrection, reckoning, intercession, Paradise, and Hell.',
      'Reward and punishment in the grave (Barzakh) are firmly established by Quran (Ghafir: 46) and mutawatir hadiths.',
      'Sunni consensus affirms Paradise and Hell already exist and abide eternally.',
      'The Supreme Intercession belongs to Prophet Muhammad ﷺ to commence judgment, alongside permitted intercession for believing sinners.',
    ],
    table: {
      titleAr: 'مراحل اليوم الآخر بالترتيب الثابت في النصوص',
      titleEn: 'Stages of the Hereafter',
      headersAr: ['المرحلة', 'حقيقتها', 'دليلها'],
      headersEn: ['Stage', 'Description', 'Proof'],
      rows: [
        {
          col1Ar: '١. البرزخ (القبر)',
          col2Ar: 'سؤال الملكين ثم نعيم للمؤمنين أو عذاب للعصاة إلى البعث.',
          col3Ar: '﴿النَّارُ يُعْرَضُونَ عَلَيْهَا غُدُوًّا وَعَشِيًّا﴾ [غافر: ٤٦].',
          col1En: '1. Al-Barzakh',
          col2En: 'Questioning in the grave followed by bliss or torment.',
          col3En: 'Ghafir: 46.',
        },
        {
          col1Ar: '٢. النفخ في الصور والبعث',
          col2Ar: 'نفخة الصعق ثم نفخة البعث، فيقوم الناس لرب العالمين.',
          col3Ar: '﴿ثُمَّ نُفِخَ فِيهِ أُخْرَىٰ فَإِذَا هُمْ قِيَامٌ يَنظُرُونَ﴾ [الزمر: ٦٨].',
          col1En: '2. Trumpet & Resurrection',
          col2En: 'Souls return to bodies and humanity stands before Allah.',
          col3En: 'Az-Zumar: 68.',
        },
        {
          col1Ar: '٣. الحشر والحوض والشفاعة',
          col2Ar: 'جمع الخلائق حفاة عراة، وحوض النبي ﷺ، والشفاعة العظمى.',
          col3Ar: 'متفق عليه: البخاري (٦٥٢٧) ومسلم (٢٨٥٩).',
          col1En: '3. Gathering & Hawd',
          col2En: 'Assembly of all creatures, the Prophet’s Basin, and intercession.',
          col3En: 'Bukhari #6527; Muslim #2859.',
        },
        {
          col1Ar: '٤. تطاير الصحف والميزان',
          col2Ar: 'أخذ الكتاب باليمين أو الشمال، ووزن الأعمال بميزان حقيقي له كفتان.',
          col3Ar: '﴿وَالْوَزْنُ يَوْمَئِذٍ الْحَقُّ﴾ [الأعراف: ٨].',
          col1En: '4. Records & Scales',
          col2En: 'Books handed right or left; real scales weigh deeds.',
          col3En: 'Al-A’raf: 8.',
        },
        {
          col1Ar: '٥. الصراط والجنة أو النار',
          col2Ar: 'جسر منصوب على متن جهنم، يمر الناس على قدر أعمالهم إلى دار القرار.',
          col3Ar: '﴿وَإِن مِّنكُمْ إِلَّا وَارِدُهَا﴾ [مريم: ٧١]، البخاري (٧٤٣٧).',
          col1En: '5. Sirat & Final Abode',
          col2En: 'Bridge over Hell crossed according to deeds toward Paradise or Fire.',
          col3En: 'Maryam: 71; Bukhari #7437.',
        },
      ],
    },
    sourceNoteAr: 'شرح العقيدة الطحاوية، صحيح البخاري ومسلم، التذكرة للقرطبي.',
    sourceNoteEn: 'Sharh al-Tahawiyyah; Al-Tadhkirah by al-Qurtubi.',
  },
  {
    id: 'aq-qadar',
    domain: 'arkan',
    order: 10,
    titleAr: 'الإيمان بالقضاء والقدر ومراتبه الأربع',
    titleEn: 'Belief in Divine Decree & Its 4 Levels',
    summaryAr:
      'الركن السادس: المراتب الأربع الجامعة لإيمان المسلم بالقدر، وحل الإشكال بين القدر وكسب العبد واختياره.',
    summaryEn:
      'Sixth pillar: the four levels of Qadar and reconciling eternal decree with human choice and responsibility.',
    pointsAr: [
      'لا يتم إيمان العبد بالقدر حتى يؤمن بمراتبه الأربع التي قررها أئمة أهل السنة من نصوص الوحي: العلم، والكتابة، والمشيئة، والخلق.',
      'للعبد مشيئة حقيقية وقدرة واختيار (﴿لِمَن شَاءَ مِنكُمْ أَن يَسْتَقِيمَ﴾ التكوير: ٢٨)، غير أن مشيئته تابعة لمشيئة الله تعالى (﴿وَمَا تَشَاءُونَ إِلَّا أَن يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ﴾ التكوير: ٢٩).',
      'لا يجوز الاحتجاج بالقدر على فعل المعاصي وترك الواجبات (فذلك مسلك المشركين في الأنعام: ١٤٨)، بل يُحتج به في المصائب للرضا والصبر والتسليم، مع الأخذ بالأسباب المشروعة.',
      'نسبة الشر إلى القدر من جهة المفعول المخلوق الحكيم لا من جهة فعل الله؛ قال ﷺ: «والشر ليس إليك» (صحيح مسلم: ٧٧١)؛ فأفعال الله كلها خير وحكمة وعدل.',
    ],
    pointsEn: [
      'Sound belief affirms all four revealed ranks: Knowledge, Writing, Will, and Creation.',
      'Humans hold real will and accountability (At-Takwir: 28), subordinate to Allah’s supreme will (At-Takwir: 29).',
      'Decree cannot excuse sinning (cf. Al-An’am: 148), yet it comforts the heart during trials alongside lawful action.',
      'Evil never attaches to Allah’s perfect action itself (Sahih Muslim #771); His decree is always wise and just.',
    ],
    table: {
      titleAr: 'مراتب الإيمان بالقدر الأربع',
      titleEn: 'The Four Levels of Qadar',
      headersAr: ['المرتبة', 'المعنى المراد', 'الدليل'],
      headersEn: ['Level', 'Core Meaning', 'Proof'],
      rows: [
        {
          col1Ar: '١. العلم',
          col2Ar: 'أن الله علم كل شيء أزلاً وأبداً: جملةً وتفصيلاً، ما كان وما يكون وما لم يكن.',
          col3Ar: '﴿وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ﴾ [الحديد: ٣].',
          col1En: '1. Knowledge (Al-Ilm)',
          col2En: 'Eternal, complete knowledge of all past, present, and possible events.',
          col3En: 'Al-Hadid: 3.',
        },
        {
          col1Ar: '٢. الكتابة',
          col2Ar: 'أنه كتب مقادير الخلائق في اللوح المحفوظ قبل خلق السماوات والأرض بخمسين ألف سنة.',
          col3Ar: '﴿وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ فِي إِمَامٍ مُّبِينٍ﴾ [يس: ١٢]، مسلم (٢٦٥٣).',
          col1En: '2. Writing (Al-Kitabah)',
          col2En: 'All decrees recorded in the Preserved Tablet 50,000 years before creation.',
          col3En: 'Ya-Sin: 12; Muslim #2653.',
        },
        {
          col1Ar: '٣. المشيئة',
          col2Ar: 'أن ما شاء الله كان وما لم يشأ لم يكن، لا يقع شيء في ملكه إلا بإرادته الكونية.',
          col3Ar: '﴿إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ﴾ [يس: ٨٢].',
          col1En: '3. Will (Al-Mashi’ah)',
          col2En: 'Whatever Allah wills occurs; nothing happens outside His sovereign will.',
          col3En: 'Ya-Sin: 82.',
        },
        {
          col1Ar: '٤. الخلق',
          col2Ar: 'أن الله خالق كل عامل وعمله، وكل متحرك وحركته، فلا خالق سواه.',
          col3Ar: '﴿اللَّهُ خَالِقُ كُلِّ شَيْءٍ﴾ [الزمر: ٦٢].',
          col1En: '4. Creation (Al-Khalq)',
          col2En: 'Allah alone brings every creature and every action into existence.',
          col3En: 'Az-Zumar: 62.',
        },
      ],
    },
    sourceNoteAr: 'صحيح مسلم (2653 و771)، العقيدة الواسطية، شرح العقيدة الطحاوية.',
    sourceNoteEn: 'Sahih Muslim (#2653, #771); Sharh al-Tahawiyyah.',
  },
  {
    id: 'aq-sahabah-walayah',
    domain: 'arkan',
    order: 11,
    titleAr: 'مسائل الإيمان والعمل وموقف أهل السنة من الصحابة والأئمة',
    titleEn: 'Faith, Deeds & Attitude Toward Companions',
    summaryAr:
      'الجمع بين الاعتقاد والقول والعمل، وحكم مرتكب الكبيرة، ومنهج المحبة والإنصاف مع الصحابة وأئمة الإسلام.',
    summaryEn:
      'Integrating heart, tongue, and deeds; ruling on major sinners; and upholding honor for the Companions.',
    pointsAr: [
      'الإيمان عند جمهور أهل السنة (السلف والأئمة مالك والشافعي وأحمد وغيرهم): قول باللسان، واعتقاد بالجنان، وعمل بالأركان؛ يزيد بالطاعة وينقص بالمعصية. (وذهب الإمام أبو حنيفة ومرجئة الفقهاء إلى أن العمل شرط كمال لا يندرج في مسمى الإيمان مع اتفاقهم على وجوب العمل واستحقاق العقاب على تركه، والخلاف مع أهل السنة من هذه الجهة قريب).',
      'لا يُكفّر المسلم الموحد بمجرد ارتكاب كبيرة من الكبائر (كالزنا والسرقة وشرب الخمر) ما لم يستحلّها؛ بل هو مؤمن ناقص الإيمان أو فاسق، وأمره إلى الله إن مات غير تائب: إن شاء غفر له وإن شاء عذبه ثم أخرجه من النار إلى الجنة.',
      'خير القرون قرن الصحابة، وأفضلهم الخلفاء الراشدون على ترتيبهم في الخلافة: أبو بكر، ثم عمر، ثم عثمان، ثم علي رضي الله عنهم أجمعين. وتُحفظ لهم سابقتهم، ويُكفّ عن الطعن فيهم أو الخوض بالباطل فيما شجر بينهم.',
      'محبة آل بيت النبي ﷺ وإكرامهم وصية نبوية، وأزواج النبي ﷺ أمهات المؤمنين في الدنيا والآخرة.',
      'الالتزام بلزوم الجماعة والرفق والإنصاف وتقدير أئمة الفقه والحديث والترحم عليهم وعدم التعصب المذموم الذي يفرق الأمة.',
    ],
    pointsEn: [
      'Majority Sunni view (Malik, Shafi’i, Ahmad): faith comprises belief of heart, speech of tongue, and deeds of limbs, increasing with obedience and decreasing with sin. (Abu Hanifa defined deeds as perfection rather than constituent while agreeing fully on their obligation.)',
      'Major sins (short of shirk or deeming the forbidden lawful) do not expel a believer from Islam; such a person remains under Allah’s will if unrepentant.',
      'Best generation: the Companions, led by Abu Bakr, Umar, Uthman, and Ali (may Allah be pleased with them all), refraining from maligning any of them.',
      'Honoring the Prophet’s household (Ahl al-Bayt) and his wives (Mothers of the Believers) is integral to sound faith.',
      'Upholding community unity, gentleness, fairness, and respect for scholars without divisive fanaticism.',
    ],
    sourceNoteAr: 'العقيدة الطحاوية، شرح أصول اعتقاد أهل السنة للالكائي، فتح الباري لابن حجر.',
    sourceNoteEn: 'Al-Aqidah al-Tahawiyyah; Al-Lalaka’i; Fath al-Bari by Ibn Hajar.',
  },
];

// ============================================================================
// 4. قائمة المراجع العلمية المعتمدة بعد التدقيق
// ============================================================================
export const AQIDAH_REFERENCES: AqidahReferenceBook[] = [
  {
    id: 'ref-tabari',
    category: 'tafsir',
    titleAr: 'جامع البيان عن تأويل آي القرآن',
    titleEn: 'Jami al-Bayan (Tafsir al-Tabari)',
    authorAr: 'الإمام أبو جعفر محمد بن جرير الطبري (ت ٣١٠ هـ)',
    authorEn: 'Imam Muhammad ibn Jarir al-Tabari (d. 310 AH)',
    roleAr: 'شيخ المفسرين وأوثق مرجع في التفسير بالمأثور وبيان معاني آيات التوحيد والقدر.',
    roleEn: 'Foremost authority on classical narration-based exegesis.',
  },
  {
    id: 'ref-ibn-kathir',
    category: 'tafsir',
    titleAr: 'تفسير القرآن العظيم',
    titleEn: 'Tafsir al-Quran al-Azim',
    authorAr: 'الحافظ إسماعيل بن عمر بن كثير (ت ٧٧٤ هـ)',
    authorEn: 'Hafiz Ibn Kathir (d. 774 AH)',
    roleAr: 'أشهر تفاسير الأثر، يفسر القرآن بالقرآن والسنة وأقوال الصحابة والتابعين.',
    roleEn: 'Premier scriptural tafsir cross-referencing Quran, Sunnah, and Sahabah.',
  },
  {
    id: 'ref-qurtubi',
    category: 'tafsir',
    titleAr: 'الجامع لأحكام القرآن',
    titleEn: 'Al-Jami li-Ahkam al-Quran',
    authorAr: 'الإمام أبو عبد الله محمد بن أحمد القرطبي (ت ٦٧١ هـ)',
    authorEn: 'Imam al-Qurtubi (d. 671 AH)',
    roleAr: 'جامع للأحكام والمسائل الاعتقادية واللغوية مع أمانة نقل أقوال العلماء.',
    roleEn: 'Comprehensive legal, linguistic, and theological exegesis.',
  },
  {
    id: 'ref-sadi',
    category: 'tafsir',
    titleAr: 'تيسير الكريم الرحمن في تفسير كلام المنان',
    titleEn: 'Taysir al-Karim al-Rahman',
    authorAr: 'العلامة عبد الرحمن بن ناصر السعدي (ت ١٣٧٦ هـ)',
    authorEn: 'Shaykh Abd al-Rahman al-Sa’di (d. 1376 AH)',
    roleAr: 'تفسير معاصر محرر يعتني بمقاصد الآيات وتقريب معاني التوحيد والأسماء الحسنى.',
    roleEn: 'Clear modern tafsir emphasizing Tawheed, Names, and practical guidance.',
  },
  {
    id: 'ref-shinqiti',
    category: 'tafsir',
    titleAr: 'أضواء البيان في إيضاح القرآن بالقرآن',
    titleEn: 'Adwa al-Bayan',
    authorAr: 'العلامة محمد الأمين الشنقيطي (ت ١٣٩٣ هـ)',
    authorEn: 'Shaykh Muhammad al-Amin al-Shinqiti (d. 1393 AH)',
    roleAr: 'تحقيق دقيق لآيات الأسماء والصفات والنبوات بإيضاح القرآن بالقرآن.',
    roleEn: 'Rigorous inter-Quranic analysis of theological and legal verses.',
  },
  {
    id: 'ref-bukhari',
    category: 'hadith',
    titleAr: 'صحيح البخاري (مع شرح فتح الباري)',
    titleEn: 'Sahih al-Bukhari (with Fath al-Bari)',
    authorAr: 'الإمام البخاري (ت ٢٥٦ هـ) / ابن حجر العسقلاني (ت ٨٥٢ هـ)',
    authorEn: 'Imam al-Bukhari (d. 256 AH) / Ibn Hajar (d. 852 AH)',
    roleAr: 'أصح كتاب بعد كتاب الله؛ كتاب الإيمان وكتاب التوحيد والقدر والفتن.',
    roleEn: 'Most authentic hadith collection (Books of Iman, Tawheed, and Decree).',
  },
  {
    id: 'ref-muslim',
    category: 'hadith',
    titleAr: 'صحيح مسلم',
    titleEn: 'Sahih Muslim',
    authorAr: 'الإمام مسلم بن الحجاج النيسابوري (ت ٢٦١ هـ)',
    authorEn: 'Imam Muslim ibn al-Hajjaj (d. 261 AH)',
    roleAr: 'مرجع أساس لحديث جبريل عليه السلام وأحاديث الإيمان والشفاعة والقدر.',
    roleEn: 'Primary source for Hadith of Jibril, faith, intercession, and decree.',
  },
  {
    id: 'ref-tirmidhi',
    category: 'hadith',
    titleAr: 'جامع الترمذي',
    titleEn: 'Jami at-Tirmidhi',
    authorAr: 'الإمام أبو عيسى الترمذي (ت ٢٧٩ هـ)',
    authorEn: 'Imam at-Tirmidhi (d. 279 AH)',
    roleAr: 'تخريج حديث وصية ابن عباس وأبواب الإيمان والقدر والصفة.',
    roleEn: 'Source for Ibn Abbas counsel and chapters on faith and decree.',
  },
  {
    id: 'ref-tahawiyyah',
    category: 'aqidah_mutun',
    titleAr: 'العقيدة الطحاوية وشرحها',
    titleEn: 'Al-Aqidah al-Tahawiyyah & Commentary',
    authorAr: 'الإمام الطحاوي (ت ٣٢١ هـ) / شارحها ابن أبي العز الحنفي (ت ٧٩٢ هـ)',
    authorEn: 'Imam al-Tahawi (d. 321 AH) / Ibn Abi al-Izz (d. 792 AH)',
    roleAr: 'متن جامع اتفقت الأمة على جلالته وتلقّيه بالقبول في أصول اعتقاد أهل السنة.',
    roleEn: 'Universally respected classical creed summary across Sunni schools.',
  },
  {
    id: 'ref-wasitiyyah',
    category: 'aqidah_mutun',
    titleAr: 'العقيدة الواسطية',
    titleEn: 'Al-Aqidah al-Wasitiyyah',
    authorAr: 'شيخ الإسلام ابن تيمية (ت ٧٢٨ هـ)',
    authorEn: 'Shaykh al-Islam Ibn Taymiyyah (d. 728 AH)',
    roleAr: 'تحرير موجز ومؤصل لقواعد الأسماء والصفات والإيمان باليوم الآخر والقدر والصحابة.',
    roleEn: 'Concise treatise on Names, Attributes, Last Day, Qadar, and Sahabah.',
  },
  {
    id: 'ref-ibanah',
    category: 'aqidah_books',
    titleAr: 'الإبانة عن أصول الديانة',
    titleEn: 'Al-Ibanah an Usul al-Diyanah',
    authorAr: 'الإمام أبو الحسن الأشعري (ت ٣٢٤ هـ)',
    authorEn: 'Imam Abu al-Hasan al-Ash’ari (d. 324 AH)',
    roleAr: 'مصدر تاريخي وعقدي أصيل في عرض عقيدة أهل السنة والأئمة المتقدمين.',
    roleEn: 'Key historical treatise presenting classical Sunni foundations.',
  },
  {
    id: 'ref-lalakai',
    category: 'aqidah_books',
    titleAr: 'شرح أصول اعتقاد أهل السنة والجماعة',
    titleEn: 'Sharh Usul I’tiqad Ahl al-Sunnah',
    authorAr: 'الإمام هبة الله بن الحسن اللالكائي (ت ٤١٨ هـ)',
    authorEn: 'Imam al-Lalaka’i (d. 418 AH)',
    roleAr: 'موسوعة مسندة تنقل إجماعات السلف وأقوال الصحابة والأئمة بالأسانيد.',
    roleEn: 'Encyclopedic narrated compendium of early Sunni consensus.',
  },
  {
    id: 'ref-shariah-ajurri',
    category: 'aqidah_books',
    titleAr: 'الشريعة',
    titleEn: 'Al-Shari’ah',
    authorAr: 'الإمام أبو بكر محمد بن الحسين الآجري (ت ٣٦٠ هـ)',
    authorEn: 'Imam al-Ajurri (d. 360 AH)',
    roleAr: 'كتاب مسند ومبارك يربي المؤمن على أصول الإيمان واتباع السنة ولزوم الجماعة.',
    roleEn: 'Narrated classical work grounding faith, Sunnah, and unity.',
  },
  {
    id: 'ref-maarij',
    category: 'aqidah_books',
    titleAr: 'معارج القبول بشرح سلم الوصول',
    titleEn: 'Ma’arij al-Qabul',
    authorAr: 'الشيخ حافظ بن أحمد الحكمي (ت ١٣٧٧ هـ)',
    authorEn: 'Shaykh Hafiz al-Hakami (d. 1377 AH)',
    roleAr: 'مرجع شامل محرر لأقسام التوحيد وشروط لا إله إلا الله ومراتب القدر.',
    roleEn: 'Comprehensive modern reference on Tawheed and conditions of faith.',
  },
];
