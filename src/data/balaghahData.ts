export type BalaghahDomain = 'intro' | 'maani' | 'bayan' | 'badi';
export type BalaghahEvidenceDomain = 'maani' | 'bayan' | 'badi';

export interface BalaghahTafsirEntry {
  scholarAr: string;
  scholarEn: string;
  bookAr: string;
  summaryAr: string;
  summaryEn: string;
}

export interface BalaghahVerse {
  id: string;
  domain: BalaghahEvidenceDomain;
  surahRefAr: string;
  surahRefEn: string;
  rhetoricTopicAr: string;
  rhetoricTopicEn: string;
  ayahTextAr: string;
  tafsirs: BalaghahTafsirEntry[];
}

export interface BalaghahHadith {
  id: string;
  domain: BalaghahEvidenceDomain;
  topicAr: string;
  topicEn: string;
  hadithTextAr: string;
  narratorAr: string;
  sourceAr: string;
  sourceEn: string;
  rhetoricAnalysisAr: string;
  rhetoricAnalysisEn: string;
}

export interface BalaghahTableRow {
  col1Ar: string;
  col2Ar: string;
  col3Ar: string;
  col1En: string;
  col2En: string;
  col3En: string;
}

export interface BalaghahChapter {
  id: string;
  domain: BalaghahDomain;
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
    rows: BalaghahTableRow[];
  };
  sourceNoteAr: string;
  sourceNoteEn: string;
}

export interface BalaghahReferenceBook {
  id: string;
  category: 'balaghah_books' | 'tafsir' | 'hadith' | 'balaghah_mutun';
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  roleAr: string;
  roleEn: string;
}

export interface BalaghahQuizQuestion {
  id: string;
  domain: BalaghahDomain;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export const BALAGHAH_DOMAIN_META: Array<{
  id: BalaghahDomain;
  titleAr: string;
  titleEn: string;
}> = [
  { id: 'intro', titleAr: 'المقدمة والفصاحة والبلاغة', titleEn: 'Foundations & Eloquence' },
  { id: 'maani', titleAr: 'علم المعاني', titleEn: 'Ilm al-Ma’ani (Semantics)' },
  { id: 'bayan', titleAr: 'علم البيان', titleEn: 'Ilm al-Bayan (Figurative Expression)' },
  { id: 'badi', titleAr: 'علم البديع', titleEn: 'Ilm al-Badi’ (Ornamentation)' },
];

// ============================================================================
// 1. الآيات القرآنية والشواهد البلاغية وتفسيرها حسب أشهر التفاسير المعتمدة
//    (الزمخشري في الكشاف، الطبري، ابن كثير، القرطبي)
// ============================================================================
export const BALAGHAH_VERSES: BalaghahVerse[] = [
  {
    id: 'balv-baqarah-179',
    domain: 'maani',
    surahRefAr: 'سورة البقرة: الآية ١٧٩',
    surahRefEn: 'Surah Al-Baqarah: 179',
    rhetoricTopicAr: 'ذروة إيجاز القِصَر والطباق المعنوي بين القصاص والحياة',
    rhetoricTopicEn: 'Concise Brevity (Ijaz al-Qisar) & Conceptual Antithesis',
    ayahTextAr:
      '﴿وَلَكُمْ فِي الْقِصَاصِ حَيَاةٌ يَا أُولِي الْأَلْبَابِ لَعَلَّكُمْ تَتَّقُونَ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'أبرز أن هذه الآية فاقت ما عُرف في كلام العرب («القتل أنفى للقتل») في الفصاحة والإيجاز، إذ حوت معاني عظيمة في ألفاظ قليلة مع تنكير «حياة» للتعظيم والتنبيه إلى أن جعل القصاص ظرفاً للحياة أبلغ من جعل القتل مانعاً للقتل.',
        summaryEn:
          'Demonstrates how the verse surpasses the pre-Islamic proverb in conciseness and elevated framing, placing “life” inside retribution to emphasize social preservation.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'بيّن أن معنى «لكم في القصاص حياة»: أن القاتل إذا علم أنه يُقتل بمن يقتله ارتدع وكفّ عن القتل، فكان في شرع القصاص بقاءٌ لحياة الناس وصونٌ لدماء الأبرياء.',
        summaryEn:
          'Explains that knowing retribution awaits deters would-be killers, thereby protecting and sustaining human life across the community.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'أشار إلى عظيم الحكمة التشريعية في جعل القصاص سبباً لحفظ النفوس والانزجار عن التهاون بالدماء، ومخاطبة أصحاب العقول السليمة («أولي الألباب») لإدراك هذا المعنى الدقيق.',
        summaryEn:
          'Notes the legislative wisdom of addressing people of sound intellect (“ulu al-albab”) so they recognize how just deterrence preserves society.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'نقل موازنة البلاغيين بين الآية وقول العرب «القتل أنفى للقتل»، فذكر أن الآية أوجز لفظاً، وأسلم من تكرار لفظ القتل، وأشرف معنى بإبراز الحياة والمقصد لا القتل، ومطابقة بين ضدين في الظاهر.',
        summaryEn:
          'Relates the classical rhetorical comparison noting the verse avoids lexical repetition, is shorter, and highlights life rather than death.',
      },
    ],
  },
  {
    id: 'balv-hud-44',
    domain: 'maani',
    surahRefAr: 'سورة هود: الآية ٤٤',
    surahRefEn: 'Surah Hud: 44',
    rhetoricTopicAr: 'أجمع آية في فنون الإيجاز والنداء المجازي والاستعارة والطباق',
    rhetoricTopicEn: 'Supreme Rhetorical Convergence (Ijaz, Metaphorical Call & Antithesis)',
    ayahTextAr:
      '﴿وَقِيلَ يَا أَرْضُ ابْلَعِي مَاءَكِ وَيَا سَمَاءُ أَقْلِعِي وَغِيضَ الْمَاءُ وَقُضِيَ الْأَمْرُ وَاسْتَوَتْ عَلَى الْجُودِيِّ ۖ وَقِيلَ بُعْدًا لِّلْقَوْمِ الظَّالِمِينَ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'وقف عند روعة الإعجاز في الآية، وبيّن أن في نداء الأرض والسماء وأمرهما بالبلع والإقلاع استعارة مكنية وتصوراً لامتثال الكون بأسره لأمر الله، كما نبّه إلى البناء للمجهول («وقيل»، «وغيض»، «وقضي») تعظيماً للآمر جل وعلا.',
        summaryEn:
          'Highlights the majestic passive constructions (“It was said... decreed”) and figurative address to earth and sky showing effortless cosmic obedience.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'فسّر دلالات الألفاظ بدقة: «ابلعي ماءك» أي اشربي ما خرج منك ونزل عليك من الماء، و«أقلعي» أي أمسكي عن المطر، و«غيض الماء» نقص وغار في الأرض، و«قضي الأمر» تم هلاك المكذبين ونجاة المؤمنين.',
        summaryEn:
          'Details each lexical clause precisely: earth absorbing its waters, sky withholding rain, waters receding, and judgment completed.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'ذكر أن الله لما أهلك أهل الكفر وعفا عن المؤمنين في السفينة أمر الأرض بابتلاع مائها والسماء بالكف، فاستقرت السفينة على جبل الجودي بإيجاز بالغ يجمع أطراف القصة في سطر واحد.',
        summaryEn:
          'Explains how the verse summarizes the culmination of the Flood, the salvation of the believers, and the resting of the Ark upon Mount Judi.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'نقل أن أهل البلاغة عدّوا فيها نحواً من عشرين ضرباً من البديع والمعاني والبيان: كالمقابلة بين الأرض والسماء، والطباق بين البلع والإقلاع، والإيجاز، وصحة التقسيم في بيان انحسار الطوفان.',
        summaryEn:
          'Records that rhetoricians counted around twenty distinct rhetorical beauties packed seamlessly within seventeen concise words.',
      },
    ],
  },
  {
    id: 'balv-fatihah-5',
    domain: 'maani',
    surahRefAr: 'سورة الفاتحة: الآية ٥',
    surahRefEn: 'Surah Al-Fatihah: 5',
    rhetoricTopicAr: 'القصر بتقديم المعمول والالتفات من الغيبة إلى الخطاب',
    rhetoricTopicEn: 'Restriction via Fronting (Qasr) & Grammatical Shift (Iltifat)',
    ayahTextAr: '﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'قرّر أن تقديم الضمير المنفصل «إياك» على الفعل «نعبد» و«نستعين» أفاد القصر والاختصاص؛ أي نخصّك وحدك بالعبادة والاستعانة، كما شرح الالتفات من الغيبة في أول السورة إلى الخطاب هنا استشعاراً للقرب والمناجاة.',
        summaryEn:
          'Establishes that fronting the object pronoun (“You alone”) conveys exclusive devotion, while shifting from third to second person intensifies intimacy in prayer.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'بيّن أن المعنى: لك وحدك نخشع ونذل ونطيع، وإياك وحدك نسأل العون على طاعتك وسائر أمورنا، وفي إعادة «إياك» توكيد لاختصاص الله تعالى بالأمرين معاً.',
        summaryEn:
          'Clarifies that repeating “You alone” reinforces exclusivity for both humble worship and seeking divine assistance.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'نوّه بأن تقديم العبادة على الاستعانة من باب تقديم الغايات على الوسائل أو تقديم حق الله على سؤال العبد حاجته، وأن هذا الالتفات يحقق كمال التوجه القلبي بين العبد وربه.',
        summaryEn:
          'Notes that worship precedes seeking help because Allah’s right precedes the servant’s request, deepening spiritual presence in the direct address.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'عرض لأقوال النحاة والبلاغيين في إفادة التقديم للاهتمام والحصر، وأوضح أن هذه الآية تجمع سرّ الفاتحة كلها؛ إذ تبرأ من الشرك بالعبادة وتبرأ من الحول والقوة بالاستعانة.',
        summaryEn:
          'Summarizes grammarians’ and rhetoricians’ view that fronting conveys exclusivity—freeing the worshipper from idolatry and self-reliance.',
      },
    ],
  },
  {
    id: 'balv-inshirah-5-6',
    domain: 'maani',
    surahRefAr: 'سورة الشرح: الآيتان ٥–٦',
    surahRefEn: 'Surah Ash-Sharh: 5–6',
    rhetoricTopicAr: 'دلالة التعريف والتنكير وتكرار المعرفة والنكرة في علم المعاني',
    rhetoricTopicEn: 'Rhetorical Effect of Definiteness vs. Indefiniteness Upon Repetition',
    ayahTextAr: '﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'شرح اللطيفة البلاغية البديعة: «العسر» معرّف بأل العهدية فالثاني عين الأول، و«يسراً» منكّر فالثاني غير الأول، ولذا عُلّق يُسران بعُسر واحد تبشيراً للنبي ﷺ والمؤمنين.',
        summaryEn:
          'Expounds the classic rhetorical rule: the repeated definite “al-‘usr” denotes one hardship, whereas the repeated indefinite “yusran” signals two distinct eases.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'ساق آثار السلف عن الحسن البصري وابن مسعود في معنى الآيتين: أن الشدة التي يلقاها المؤمن معها فرج قريب ومضاعف، ولفظ «مع» يدل على مقارنة اليسر للعسر لا تأخره عنه.',
        summaryEn:
          'Cites early authorities showing that ease accompanies hardship rather than merely following far behind.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'أورد القاعدة المشهورة عن العلماء: إذا ذُكر الاسم المعرفة ثم أعيد معرفةً كان هو الأول، وإذا ذُكر نكرة ثم أعيد نكرةً كان غير الأول، فكان عُسر واحد بين يُسرين.',
        summaryEn:
          'States the celebrated Arabic linguistic principle explaining why one hardship can never overcome two reliefs.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'نقل القاعدة البيانية عن الفراء والزجاج، وبيّن أثر الإطناب بالتكرار في تثبيت القلب وتطمين النفس، وأنه بشارة بأن يسر الدنيا ويسر الآخرة يغلبان عسر الدنيا.',
        summaryEn:
          'Explains how rhetorical repetition strengthens the heart and promises relief in both this world and the Hereafter.',
      },
    ],
  },
  {
    id: 'balv-maryam-4',
    domain: 'bayan',
    surahRefAr: 'سورة مريم: الآية ٤',
    surahRefEn: 'Surah Maryam: 4',
    rhetoricTopicAr: 'الاستعارة المكنية والتبعية وإسناد الفعل للمكان للشمول',
    rhetoricTopicEn: 'Implicit Metaphor (Isti’arah Makniyyah) & Whole-Head Imagery',
    ayahTextAr:
      '﴿قَالَ رَبِّ إِنِّي وَهَنَ الْعَظْمُ مِنِّي وَاشْتَعَلَ الرَّأْسُ شَيْبًا وَلَمْ أَكُن بِدُعَائِكَ رَبِّ شَقِيًّا﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'استشهد بكلام الإمام عبد القاهر الجرجاني: إنما شرف «اشتعل الرأس شيباً» لأن الإسناد جُعل للرأس الذي هو مكان الشيب لا للشيب نفسه، ونُصب «شيباً» على التمييز، فصار المعنى أن الشيب قد عمّ الرأس كله كما تعمّ النارُ الهشيم.',
        summaryEn:
          'Draws on al-Jurjani’s insight: attributing ignition to “the head” with “greyness” as specification conveys total engulfment, like fire spreading across dry timber.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'بيّن أن زكريا عليه السلام وصف ضعف عظامه وانتشار بياض الشيب في شعر رأسه على وجه التذلل والتلطف في الدعاء ليرزقه الله الولد.',
        summaryEn:
          'Explains how Prophet Zakariyya tenderly describes his frailty and white hair as humble supplication before requesting an heir.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'فسّر «وهن العظم» أي ضعف وخار، و«اشتعل الرأس شيباً» أي غلب بياض الشيب على سواد الشعر وأضاء في الرأس كله، مع تذكّر سابق إجابة الله لدعائه.',
        summaryEn:
          'Interprets the bone frailty and bright spread of white hair alongside Zakariyya’s grateful recollection of past answered prayers.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'أفاد أن هذه الاستعارة من أبدع استعارات القرآن، فشبّه الشيب في بياضه وتفرقه بشواظ النار المشتعل في سرعة انتشاره واستحالة ردّه، ثم عطف «ولم أكن بدعائك رب شقياً» استعطافاً وبراعة استهلال في الطلب.',
        summaryEn:
          'Notes the brilliance of comparing white hair’s rapid, irreversible spread to glowing embers, followed by polite appeal.',
      },
    ],
  },
  {
    id: 'balv-ibrahim-1',
    domain: 'bayan',
    surahRefAr: 'سورة إبراهيم: الآية ١',
    surahRefEn: 'Surah Ibrahim: 1',
    rhetoricTopicAr: 'الاستعارة التصريحية الأصيلة والطباق بين الجمع والإفراد',
    rhetoricTopicEn: 'Explicit Metaphor (Isti’arah Tasrihiyyah) & Plural/Singular Antithesis',
    ayahTextAr:
      '﴿الر ۚ كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ لِتُخْرِجَ النَّاسَ مِنَ الظُّلُمَاتِ إِلَى النُّورِ بِإِذْنِ رَبِّهِمْ إِلَىٰ صِرَاطِ الْعَزِيزِ الْحَمِيدِ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'أوضح أن «الظلمات» استعارة تصريحية للكفر والضلال، و«النور» استعارة تصريحية للإيمان والهدى، بجامع التخبط والاضطراب في الأول، والاهتداء والوضوح في الثاني، ثم بيّن وجه جمع الظلمات وإفراد النور.',
        summaryEn:
          'Identifies explicit metaphors where “darknesses” signify error and “Light” signifies faith, highlighting why error is pluralized while truth is singular.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'ذكر أن الله أنزل القرآن على نبيه ليخرج الناس بدعوته من ظلمات الكفر والجهالة إلى نور الإيمان والعلم والبصيرة، إلى طريق الله العزيز الذي لا يُغالب.',
        summaryEn:
          'States that the Book guides humanity from the darkness of disbelief and ignorance into the clarity of faith and knowledge.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'نبّه إلى أن الحق واحد وصراط الله مستقيم لا يتعدد ولذلك أُفرد «النور»، بينما سبل الباطل والأهواء متفرقة كثيرة ولذلك جُمعت «الظلمات».',
        summaryEn:
          'Notes that truth is unified (“Light”) whereas paths of falsehood splinter into many (“darknesses”).',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'بيّن لطيفة البدل في قوله «إلى صراط العزيز الحميد» توضيحاً للمراد من «النور» وبياناً أن الهداية إنما هي بتوفيق الله وإذنه.',
        summaryEn:
          'Explains the appositive clarification defining “the Light” as the straight path of the Almighty, Praiseworthy Lord.',
      },
    ],
  },
  {
    id: 'balv-yusuf-82',
    domain: 'bayan',
    surahRefAr: 'سورة يوسف: الآية ٨٢',
    surahRefEn: 'Surah Yusuf: 82',
    rhetoricTopicAr: 'المجاز المرسل بالعلاقة المحلية (وإيجاز الحذف عند البلاغيين)',
    rhetoricTopicEn: 'Metonymy / Majaz Mursal (Local Relation & Ellipsis)',
    ayahTextAr:
      '﴿وَاسْأَلِ الْقَرْيَةَ الَّتِي كُنَّا فِيهَا وَالْعِيرَ الَّتِي أَقْبَلْنَا فِيهَا ۖ وَإِنَّا لَصَادِقُونَ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'تحدّث عن أن «اسأل القرية» و«العير» من مجاز اللغة الدائر على ألسنة العرب لإيجاز المضاف وإقامة المضاف إليه مقامه؛ أي اسأل أهل القرية وأصحاب العير، والقرينة العقلية تصرف المعنى عن سؤال الجماد والدواب.',
        summaryEn:
          'Analyzes “Ask the town and the caravan” as classic Arabic figurative usage referring to their inhabitants and companions via ellipsis and local relation.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'فسّر الآية: سل أهل القرية (مصر) التي كنا بها وأهل القافلة التي رافقناها يخبروك بصدق قولنا في سرقة الصاع وقصة أخينا، وهو من واضح كلام العرب.',
        summaryEn:
          'Interprets the phrasing naturally according to classical Arabic idiom: inquire of the townspeople and fellow travelers.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'بيّن أن إخوة يوسف استشهدوا على صدقهم بأمرين ملموسين: أهل المدينة التي شهدت الحادثة والقافلة المرافقة لهم في العودة، وهو مجاز مشهور معناه سؤال الأهل.',
        summaryEn:
          'Notes that Yusuf’s brothers invite their father to verify their account through both eyewitness townsfolk and caravan companions.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'استوفى الخلاف الأصولي والبلاغي: عدّه الجمهور من المجاز المرسل بعلاقة المحلية أو مجاز الحذف (حذف المضاف «أهل»)، واستدلوا به في مباحث الحقيقة والمجاز لإجماع السامعين على فهمه فوراً.',
        summaryEn:
          'Summarizes the classical scholars’ discussion classifying it as Majaz Mursal (place-for-inhabitants) or rhetorical ellipsis immediately grasped by listeners.',
      },
    ],
  },
  {
    id: 'balv-isra-24',
    domain: 'bayan',
    surahRefAr: 'سورة الإسراء: الآية ٢٤',
    surahRefEn: 'Surah Al-Isra: 24',
    rhetoricTopicAr: 'الاستعارة المكنية والتخييلية في «جناح الذل»',
    rhetoricTopicEn: 'Implicit & Imaginative Metaphor in “Lowering the Wing of Humility”',
    ayahTextAr:
      '﴿وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'حلّل بديع الاستعارة: شُبّه الذل (أو خفض الجانب للوالدين) بالطائر استعارةً مكنيةً وأُثبت له الجناح تخييلاً، ثم أُضيف الجناح إلى الذل، والمراد غاية التواضع والرفق ولين الجانب لهما.',
        summaryEn:
          'Breaks down the double trope: humility is implicitly compared to a bird given a lowered wing, portraying utmost gentleness toward parents.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'قال: تذلّل لهما رحمةً بهما، ولا ترفع نفسك عليهما في القول والفعل، وادعُ الله لهما بالرحمة كما عطفا عليك حال ضعفك وصغرك.',
        summaryEn:
          'Explains the command as gentle humility in speech and action alongside praying for parental mercy.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'أورد توجيه الآية في حسن الصحبة والتواضع التام للوالدين خاصة عند الكبر، وربط الدعاء بالرحمة بذكر إحسانهما في التربية حال الصغر.',
        summaryEn:
          'Connects total filial humility with reciprocal prayer acknowledging parents’ tender care during childhood.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'بيّن أن استعارة «خفض الجناح» مأخوذة من فعل الطائر حين يضم جناحيه رفقاً بفراخه أو سكينةً، وفي «من الرحمة» بيان الباعث القلبي على هذا الذل المحمود.',
        summaryEn:
          'Observes that the bird-wing imagery mirrors gentle sheltering, while “out of mercy” reveals the affectionate motive.',
      },
    ],
  },
  {
    id: 'balv-nahl-90',
    domain: 'badi',
    surahRefAr: 'سورة النحل: الآية ٩٠',
    surahRefEn: 'Surah An-Nahl: 90',
    rhetoricTopicAr: 'المقابلة التامة (ثلاثة بثلاثة) والإيجاز الجامع للأخلاق',
    rhetoricTopicEn: 'Symmetric Antithesis (Muqabalah 3-for-3) & Ethical Comprehensiveness',
    ayahTextAr:
      '﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ وَيَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ وَالْبَغْيِ ۚ يَعِظُكُمْ لَعَلَّكُمْ تَذَكَّرُونَ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'أشار إلى المقابلة التامة بين شطري الآية: الأمر بثلاثة أصول في المكارم يقابلها النهي عن ثلاثة أصول في القبائح، وإسناد الخطاب بعين الوعظ والتذكير في الختام تعظيماً للأثر في النفوس.',
        summaryEn:
          'Points out the exact rhetorical symmetry between three commanded virtues and three prohibited vices, crowned with persuasive admonition.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'فصّل معاني المفردات الست: العدل في القسط والإنصاف، والإحسان في التفضل والبر، وإيتاء ذي القربى صلة الرحم؛ وفي المقابل الفحشاء، والمنكر، والبغي والعدوان على الناس.',
        summaryEn:
          'Defines each of the six ethical terms covering justice, excellence, kinship ties, indecency, wrong, and aggression.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'نقل أثر عبد الله بن مسعود رضي الله عنه أن هذه أجمع آية في القرآن للخير والشر، وأشار إلى سبب إسلام عثمان بن مظعون لما سمعها لإحكام نظمها ووضوح هداها.',
        summaryEn:
          'Cites Ibn Mas’ud calling it the Quran’s most comprehensive verse for good and evil, noting its profound spiritual impact.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'أثبت أنها جمعت أمهات الأخلاق الشرعية بتناسق بديع في الطباق والمقابلة، وأنها من أجلّ آيات الإعجاز التشريعي والبياني التي يُذكّر بها الخطباء في آخر الجمع.',
        summaryEn:
          'Highlights its structural harmony and notes why Friday sermons traditionally conclude by reciting it.',
      },
    ],
  },
  {
    id: 'balv-rum-55',
    domain: 'badi',
    surahRefAr: 'سورة الروم: الآية ٥٥',
    surahRefEn: 'Surah Ar-Rum: 55',
    rhetoricTopicAr: 'الجناس التام في القرآن الكريم مع شرف المعنى وعدم التكلف',
    rhetoricTopicEn: 'Complete Paronomasia (Al-Jinas al-Tamm) in the Quran',
    ayahTextAr:
      '﴿وَيَوْمَ تَقُومُ السَّاعَةُ يُقْسِمُ الْمُجْرِمُونَ مَا لَبِثُوا غَيْرَ سَاعَةٍ ۚ كَذَٰلِكَ كَانُوا يُؤْفَكُونَ﴾',
    tafsirs: [
      {
        scholarAr: 'الإمام الزمخشري',
        scholarEn: 'Al-Zamakhshari',
        bookAr: 'الكشاف عن حقائق غوامض التنزيل',
        summaryAr:
          'أبرز الجناس التام البليغ بين لفظ «الساعة» الأولى بمعنى يوم القيامة ولفظ «ساعة» الثانية بمعنى الجزء القليل من الزمن، حيث جاء التجانس عفو الخاطر لخدمة المعنى في تهويل الآخرة وتحقير مدة الدنيا.',
        summaryEn:
          'Highlights the effortless complete jinas between “al-Sa’ah” (Resurrection Day) and “sa’ah” (a brief hour), sharpening the contrast between eternity and earthly life.',
      },
      {
        scholarAr: 'الإمام الطبري',
        scholarEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان عن تأويل آي القرآن',
        summaryAr:
          'فسّر أنهم إذا بُعثوا يوم القيامة أقسموا أنهم ما لبثوا في قبورهم أو دنياهم إلا ساعة قصيرة لهول ما يرون من قيام الساعة، وكذا كانوا يُصرفون عن الحق في الدنيا بالكذب.',
        summaryEn:
          'Explains that the shock of Resurrection makes culprits swear their previous existence felt like a fleeting hour.',
      },
      {
        scholarAr: 'الحافظ ابن كثير',
        scholarEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        summaryAr:
          'بيّن جهل المجرمين وتناقضهم يوم القيامة كما كانوا يضلّون في الدنيا، حيث يستقصرون مدة الدنيا عند معاينة أهوال الحساب.',
        summaryEn:
          'Notes how their misjudgment in the Hereafter mirrors their persistence in falsehood during worldly life.',
      },
      {
        scholarAr: 'الإمام القرطبي',
        scholarEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        summaryAr:
          'نقل أن هذه الآية من أبرز شواهد التجنيس المماثل (الجناس التام) في الكتاب العزيز لاتفاق اللفظين في الحروف والحركات والترتيب مع اختلاف المعنى تماماً.',
        summaryEn:
          'Cites this ayah as the quintessential Quranic specimen of identical-form paronomasia serving profound theological warning.',
      },
    ],
  },
];

// ============================================================================
// 2. الأحاديث النبوية في البلاغة والبيان النبوي (تخريج دقيق + تحليل بلاغي)
// ============================================================================
export const BALAGHAH_HADITHS: BalaghahHadith[] = [
  {
    id: 'balh-jawami-kalim',
    domain: 'maani',
    topicAr: 'أصل الفصاحة والبيان النبوي: أُوتيتُ جوامعَ الكَلِم',
    topicEn: 'Prophetic Mastery of Concise Expression (Jawami’ al-Kalim)',
    hadithTextAr:
      '«بُعِثْتُ بِجَوَامِعِ الْكَلِمِ، وَنُصِرْتُ بِالرُّعْبِ، وَبَيْنَا أَنَا نَائِمٌ أُتِيتُ بِمَفَاتِيحِ خَزَائِنِ الْأَرْضِ فَوُضِعَتْ فِي يَدِي»',
    narratorAr: 'أبو هريرة رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٢٩٧٧ و٧٠١٣)، صحيح مسلم (رقم ٥٢٣)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#2977, #7013) & Sahih Muslim (#523)',
    rhetoricAnalysisAr:
      'أصل إيجاز القِصَر في السنة: فسّر الزهري وابن حجر في «فتح الباري» جوامع الكلم بأن النبي ﷺ يجمع المعاني الكثيرة المتشعبة في الألفاظ القليلة المحكمة، كما يشمل القرآن الكريم وما تيسر له ﷺ من بديع الإيجاز دون تكلف.',
    rhetoricAnalysisEn:
      'Foundation of Prophetic conciseness (ijaz): classical scholars note he conveyed vast legal and spiritual meanings in remarkably brief, crystal-clear phrasing.',
  },
  {
    id: 'balh-bayan-sihr',
    domain: 'bayan',
    topicAr: 'منزلة البيان البليغ وتشبيهه بالسحر في أثره في القلوب',
    topicEn: '“Indeed, Within Eloquence Lies Enchantment”',
    hadithTextAr: '«إِنَّ مِنَ الْبَيَانِ لَسِحْرًا»',
    narratorAr: 'عبد الله بن عمر رضي الله عنهما',
    sourceAr: 'صحيح البخاري (رقم ٥١٤٦ و٥٧٦٧)',
    sourceEn: 'Sahih al-Bukhari (#5146, #5767)',
    rhetoricAnalysisAr:
      'تشبيه بليغ واستعارة، مؤكد بـ«إنّ» و«اللام المزحلقة» و«مِن» التبعيضية: أي إن بعض الكلام الفصيح البليغ يستهوي القلوب ويصرفها كما يصنع السحر، وهو عند ابن حجر والقرطبي محمول على المدح متى استُعمل في الحق، وعلى التحذير متى أُلْبِسَ الباطل ثوب الحق.',
    rhetoricAnalysisEn:
      'An emphatic simile likening eloquent speech’s captivating power over hearts to enchantment—praiseworthy when illuminating truth and cautioned against if masking falsehood.',
  },
  {
    id: 'balh-falyakul-khayran',
    domain: 'maani',
    topicAr: 'إيجاز القِصَر والتقسيم الحاصر والطباق في آداب اللسان',
    topicEn: 'Exhaustive Division & Antithesis in Speech Ethics',
    hadithTextAr:
      '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ»',
    narratorAr: 'أبو هريرة رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٦٠١٨ و٦١٣٦)، صحيح مسلم (رقم ٤٧)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#6018, #6136) & Sahih Muslim (#47)',
    rhetoricAnalysisAr:
      'من أجمع جوامع الكلم في المعاني: استهلّ بالشرط المعلّق بالإيمان تهييجاً للهمة، وقسّم حال اللسان إلى قسمين حاصرين لا ثالث لهما مع الطباق بين القول والصمت، وفيه قاعدة حفظ الكلام كله عند الإمام النووي وابن رجب.',
    rhetoricAnalysisEn:
      'Combines an inspiring faith-based conditional, exhaustive binary alternatives, and sharp antithesis between beneficial speech and silence.',
  },
  {
    id: 'balh-qasr-ghadab',
    domain: 'maani',
    topicAr: 'القصر الحقيقي بطريق النفي و«إنما» لتصحيح المفهوم',
    topicEn: 'Rhetorical Restriction (Qasr) via Negation & “Innama”',
    hadithTextAr:
      '«لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ»',
    narratorAr: 'أبو هريرة رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٦١١٤)، صحيح مسلم (رقم ٢٦٠٩)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#6114) & Sahih Muslim (#2609)',
    rhetoricAnalysisAr:
      'شاهد نبوي نفيس في علم المعاني: جمع بين نفي الحكم الشائع («ليس الشديد بالصرعة») ثم الإثبات بطريق «إنما» لقصر القوة الحقيقية على ضبط النفس، مع براعة التقابل بين القوة البدنية والقوة المعنوية.',
    rhetoricAnalysisEn:
      'A textbook Prophetic example of Qasr: negating the superficial definition before exclusively redefining true strength as self-restraint in anger.',
  },
  {
    id: 'balh-jasad-wahid',
    domain: 'bayan',
    topicAr: 'التشبيه التمثيلي البليغ لتماسك الأمة وتراحمها',
    topicEn: 'Composite Simile (Tashbih Tamthili) of the Single Body',
    hadithTextAr:
      '«مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ، وَتَرَاحُمِهِمْ، وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ؛ إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى»',
    narratorAr: 'النعمان بن بشير رضي الله عنهما',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٦٠١١)، صحيح مسلم (رقم ٢٥٨٦)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#6011) & Sahih Muslim (#2586)',
    rhetoricAnalysisAr:
      'من أروع أمثلة التشبيه التمثيلي في البيان العربي: انتزع وجه الشبه من هيئة مركبة — تآلف المؤمنين رغم تباعد بلدانهم، كأعضاء الجسد الواحد إذا تألّم عضوٌ تنادت سائر الأعضاء بالمشاركة والشعور، مع استعارة «تداعى» في تتابع الاستجابة.',
    rhetoricAnalysisEn:
      'A premier composite simile (tashbih tamthili) mapping spiritual solidarity across believers onto the organic empathy of a single body.',
  },
  {
    id: 'balh-utrujjah',
    domain: 'bayan',
    topicAr: 'التشبيه المتعدد المتدرج (المفصّل) في أحوال القارئ وغيره',
    topicEn: 'Detailed Ranked Similes Comparing Believers & the Quran',
    hadithTextAr:
      '«مَثَلُ الْمُؤْمِنِ الَّذِي يَقْرَأُ الْقُرْآنَ مَثَلُ الْأُتْرُجَّةِ، رِيحُهَا طَيِّبٌ وَطَعْمُهَا طَيِّبٌ، وَمَثَلُ الْمُؤْمِنِ الَّذِي لَا يَقْرَأُ الْقُرْآنَ مَثَلُ التَّمْرَةِ، لَا رِيحَ لَهَا وَطَعْمُهَا حُلْوٌ»',
    narratorAr: 'أبو موسى الأشعري رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٥٤٢٧)، صحيح مسلم (رقم ٧٩٧)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#5427) & Sahih Muslim (#797)',
    rhetoricAnalysisAr:
      'تشبيه مفصل متوازن في علم البيان: جعل «الطعم الحلو» نظيراً لثمرة الإيمان الباطنة، و«الريح الطيبة» نظيراً لأثر تلاوة القرآن الظاهرة في الآفاق، فبرزت الفوارق المعنوية بالصورة الحسية البديعة.',
    rhetoricAnalysisEn:
      'Maps hidden inner faith to sweet taste and outward Quranic recitation to pleasant fragrance in a balanced, memorable sensory comparison.',
  },
  {
    id: 'balh-qawarir',
    domain: 'bayan',
    topicAr: 'الاستعارة التصريحية اللطيفة في «القوارير»',
    topicEn: 'Delicate Explicit Metaphor: “Be Gentle with the Crystal Vessels”',
    hadithTextAr: '«يَا أَنْجَشَةُ، رُوَيْدَكَ سَوْقًا بِالْقَوَارِيرِ»',
    narratorAr: 'أنس بن مالك رضي الله عنه',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٦١٦١ و٦٢١١)، صحيح مسلم (رقم ٢٣٢٣)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#6161, #6211) & Sahih Muslim (#2323)',
    rhetoricAnalysisAr:
      'استعارة تصريحية أصلية في ذروة اللطف: حُذف المشبّه («النساء» الراكبات على الإبل) وصُرّح بالمشبّه به («القوارير» جمع قارورة من الزجاج)، بجامع الرقة واللطافة وسرعة التأثر بالحداء وسير الإبل، كما قرّره الشريف الرضي في «المجازات النبوية» وابن حجر في «الفتح».',
    rhetoricAnalysisEn:
      'Classic explicit metaphor substituting fragile crystal vessels (“qawarir”) for women riding camels to express tenderness and vulnerability.',
  },
  {
    id: 'balh-kullukum-rain',
    domain: 'bayan',
    topicAr: 'الاستعارة والتقسيم التربوي البليغ في تحمل الأمانة',
    topicEn: 'Sustained Metaphor of Shepherding & Moral Accountability',
    hadithTextAr:
      '«كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ؛ الْإِمَامُ رَاعٍ وَمَسْئُولٌ عَنْ رَعِيَّتِهِ، وَالرَّجُلُ رَاعٍ فِي أَهْلِهِ وَهُوَ مَسْئُولٌ عَنْ رَعِيَّتِهِ، وَالْمَرْأَةُ رَاعِيَةٌ فِي بَيْتِ زَوْجِهَا وَمَسْئُولَةٌ عَنْ رَعِيَّتِهَا»',
    narratorAr: 'عبد الله بن عمر رضي الله عنهما',
    sourceAr: 'متفق عليه: صحيح البخاري (رقم ٨٩٣ و٧١٣٨)، صحيح مسلم (رقم ١٨٢٩)',
    sourceEn: 'Agreed Upon: Sahih al-Bukhari (#893, #7138) & Sahih Muslim (#1829)',
    rhetoricAnalysisAr:
      'استعارة مصطلح «الراعي» و«الرعية» لكل من يتولى شأناً بحسن الحفظ والتدبير، مع الإطناب بالتفصيل بعد الإجمال («كلكم راع» ثم تفصيل الإمام والرجل والمرأة) لتثبيت المسؤولية الفردية في ذهن كل مكلف.',
    rhetoricAnalysisEn:
      'Uses the shepherd metaphor alongside classical rhetorical expansion after summary (“ijmal followed by tafsil”) to anchor personal accountability.',
  },
  {
    id: 'balh-zulm-zulumat',
    domain: 'badi',
    topicAr: 'الجناس الاشتقاقي والتهويل البلاغي بين الظلم والظلمات',
    topicEn: 'Derivational Paronomasia (Jinas Ishtiqaqi): Injustice & Darkness',
    hadithTextAr: '«اتَّقُوا الظُّلْمَ، فَإِنَّ الظُّلْمَ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ»',
    narratorAr: 'جابر بن عبد الله رضي الله عنهما',
    sourceAr: 'صحيح مسلم (رقم ٢٥٧٨)',
    sourceEn: 'Sahih Muslim (#2578)',
    rhetoricAnalysisAr:
      'جناس اشتقاقي بديع بين «الظلم» و«ظلمات» مع استعارة «الظلمات» أو حمل الظلم على نتيجته في الآخرة تعظيماً للتحذير منه؛ فجاء الإيقاع اللفظي منسجماً مع الترهيب المعنوي.',
    rhetoricAnalysisEn:
      'Shares a tri-consonantal root between “oppression” (zulm) and “darknesses” (zulumat), reinforcing moral warning with phonetic harmony.',
  },
  {
    id: 'balh-dunya-sijn',
    domain: 'badi',
    topicAr: 'المقابلة التامة والتشبيه البليغ في حقيقة الدنيا',
    topicEn: 'Exact Antithesis & Metaphoric Contrast Regarding Worldly Life',
    hadithTextAr: '«الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ»',
    narratorAr: 'أبو هريرة رضي الله عنه',
    sourceAr: 'صحيح مسلم (رقم ٢٩٥٦)',
    sourceEn: 'Sahih Muslim (#2956)',
    rhetoricAnalysisAr:
      'جمع بين التشبيه البليغ (حيث حُذفت الأداة ووجه الشبه) والمقابلة الدقيقة بين «سجن المؤمن» و«جنة الكافر»؛ أي أن الدنيا مهما اتسعت للمؤمن فهي كالسجن قياساً إلى نعيم الآخرة، ومهما ضاقت على الكافر فهي جنة قياساً إلى ما ينتظره من العذاب.',
    rhetoricAnalysisEn:
      'Unites direct metaphor (without “like”) and exact antithesis, showing how worldly limits compare to eternal reward and punishment.',
  },
  {
    id: 'balh-jannah-makarih',
    domain: 'badi',
    topicAr: 'المقابلة البديعة والاستعارة التخييلية في طريق الجنة والنار',
    topicEn: 'Rhetorical Symmetry: Paradise Veiled by Hardships & Fire by Desires',
    hadithTextAr: '«حُفَّتِ الْجَنَّةُ بِالْمَكَارِهِ، وَحُفَّتِ النَّارُ بِالشَّهَوَاتِ»',
    narratorAr: 'أنس بن مالك رضي الله عنه',
    sourceAr: 'صحيح مسلم (رقم ٢٨٢٢)؛ وروى البخاري نحوه (رقم ٦٤٨٧) عن أبي هريرة: «حُجِبَتِ النَّارُ بِالشَّهَوَاتِ...»',
    sourceEn: 'Sahih Muslim (#2822); cf. Sahih al-Bukhari (#6487)',
    rhetoricAnalysisAr:
      'مقابلة محكمة في البديع والبيان بين «الجنة / المكاره» و«النار / الشهوات»، مع استعارة «حُفّت» (أي أُحيطت كالشيء المحجوب بسياج) لبيان أن الوصول إلى كلٍّ منهما مشروط بتجاوز ما يكتنفه.',
    rhetoricAnalysisEn:
      'Constructs a mirror contrast between Paradise/hardship and Hellfire/desires, using “surrounded” figuratively for moral boundaries.',
  },
];

// ============================================================================
// 3. أبواب علم البلاغة المفصلة والمبوبة (المقدمة، المعاني، البيان، البديع)
// ============================================================================
export const BALAGHAH_CHAPTERS: BalaghahChapter[] = [
  // ---------- DOMAIN 1: المقدمة والفصاحة والبلاغة ----------
  {
    id: 'bal-intro-fasahah',
    domain: 'intro',
    order: 1,
    titleAr: 'مقدمة علم البلاغة والفرق الدقيق بين الفصاحة والبلاغة',
    titleEn: 'Introduction: Clarifying Fasahah (Clarity) vs. Balaghah (Eloquence)',
    summaryAr:
      'تعريف الفصاحة في الكلمة والكلام والمتكلم، وتعريف البلاغة بـ«مطابقة الكلام لمقتضى الحال مع فصاحته»، وتحرير الفرق الدقيق بينهما.',
    summaryEn:
      'Definitions of Fasahah at the word, sentence, and speaker levels, and Balaghah as speech fitting the exact situational context.',
    pointsAr: [
      'الفصاحة لغةً: البيان والظهور والانطلاق (يقال: أفصح الصبح إذا أضاء). واصطلاحاً عند السكاكي والقزويني: توصف بها الكلمة المفردة، والكلام المركب، والمتكلم.',
      'فصاحة الكلمة: خلوصها من ثلاث عيوب: (١) تنافر الحروف كلفظ «مُسْتَشْزِرات»، (٢) غرابة الاستعمال الوحشي الذي يحتاج تتبعاً بعيداً في المعاجم، (٣) مخالفة القياس الصرفي الشاذ (كجمع بوق على بوقات، أو فك المدغم بلا ضرورة).',
      'فصاحة الكلام: خلوصه مع فصاحة مفرداته من: (١) ضعف التأليف (خروج عن قواعد النحو)، (٢) تنافر الكلمات مجتمعة وإن صحّ كل مفرد في ذاته، (٣) التعقيد اللفظي (بسوء التقديم والتأخير والفصل) والتعقيد المعنوي (بإيهام المراد لفساد الانتقال الذهني).',
      'البلاغة في الكلام: «مطابقته لمقتضى الحال مع فصاحته». فمقتضى الحال هو الاعتبار المناسب للمقام: فمقام المدح غير مقام الرثاء، ومقام مخاطبة المنكر غير مخاطبة الخالي الذهن، ومقام الإيجاز غير مقام البسط.',
      'العلاقة بينهما: كل كلام بليغ لا بد أن يكون فصيحاً، وليس كل كلام فصيح بليغاً؛ لأن الفصاحة شرط في البلاغة وزائداً عليها مناسبة المقام وسمو المعنى.',
    ],
    pointsEn: [
      'Fasahah (clarity/purity) applies individually to a word, a composed utterance, and a speaker.',
      'A single word is fasih when free from awkward letter clusters, obscure unfamiliarity, and irregular morphological deviation.',
      'Speech is fasih when grammatically sound, harmonious in word sequence, and free from tangled syntax or opaque symbolism.',
      'Balaghah (eloquence) is fasih speech adapted precisely to the demands of the context and audience (muqtada al-hal).',
      'Every eloquent (baligh) statement is fasih, whereas not every clear statement reaches the contextual appropriateness of Balaghah.',
    ],
    table: {
      titleAr: 'الفرق الجامع بين الفصاحة والبلاغة وموانع كل منهما',
      titleEn: 'Distinction Between Fasahah & Balaghah',
      headersAr: ['المعيار', 'الفصاحة', 'البلاغة'],
      headersEn: ['Criterion', 'Fasahah', 'Balaghah'],
      rows: [
        {
          col1Ar: 'متعلّق الوصف',
          col2Ar: 'تُوصَف بها الكلمةُ المفردةُ، والكلامُ، والمتكلم.',
          col3Ar: 'يُوصَف بها الكلامُ المركبُ والمتكلمُ فقط، ولا تُوصف الكلمة المفردة وحدها بالبلاغة.',
          col1En: 'Scope',
          col2En: 'Words, sentences, and speakers.',
          col3En: 'Composed speech and speakers only (not isolated words).',
        },
        {
          col1Ar: 'الجهة المنظور إليها',
          col2Ar: 'سلامة اللفظ والتركيب من التنافر والغرابة وضعف التأليف والتعقيد.',
          col3Ar: 'مناسبة التركيب لمقتضى الحال وحال المخاطب مع تمام الفصاحة.',
          col1En: 'Focus',
          col2En: 'Phonetic ease, linguistic purity, and clean syntax.',
          col3En: 'Contextual suitability (muqtada al-hal) plus fasahah.',
        },
        {
          col1Ar: 'النسبة المنطقية',
          col2Ar: 'أعمّ: فقد يقع كلام فصيح في غير موضعه فلا يكون بليغاً.',
          col3Ar: 'أخصّ: تشترط الفصاحة أولاً ثم إصابة المحزّ في المعنى والمقام.',
          col1En: 'Relation',
          col2En: 'Broader baseline.',
          col3En: 'Higher tier requiring fasahah + situational precision.',
        },
      ],
    },
    sourceNoteAr: 'مفتاح العلوم للسكاكي، تلخيص المفتاح والإيضاح للخطيب القزويني، جواهر البلاغة للهاشمي.',
    sourceNoteEn: 'Miftah al-’Ulum (al-Sakkaki); al-Idah & Talkhis al-Miftah (al-Qazwini).',
  },
  {
    id: 'bal-intro-pillars',
    domain: 'intro',
    order: 2,
    titleAr: 'تقسيم علوم البلاغة الثلاثة ونظرية النظم والإعجاز البياني',
    titleEn: 'The Three Rhetorical Sciences & Al-Jurjani’s Theory of Nazm',
    summaryAr:
      'كيف استقرت علوم البلاغة في ثلاثة علوم متكاملة (المعاني، البيان، البديع) ودور الإمام عبد القاهر الجرجاني في الكشف عن سرّ الإعجاز القرآني.',
    summaryEn:
      'How Arabic rhetoric crystallized into Ma’ani, Bayan, and Badi’, and al-Jurjani’s breakthrough in Quranic Nazm.',
    pointsAr: [
      'مرّ علم البلاغة بمراحل التأسيس عند أبي عبيدة (مجاز القرآن) والجاحظ (البيان والتبيين) وابن المعتز (البديع) وأبي هلال العسكري (الصناعتين)، حتى بلغ نضجه التحليلي عند الإمام عبد القاهر الجرجاني (ت ٤٧١ هـ) في «دلائل الإعجاز» و«أسرار البلاغة».',
      'أثبت الإمام عبد القاهر الجرجاني أن الإعجاز والفصاحة لا ترجع إلى الألفاظ مفردةً مجردةً، بل إلى «النظم»: وهو توخّي معاني النحو وأحكامه في تأليف الكلم وربط بعضها ببعض بحسب المعاني في النفس.',
      'رتّب الإمام السكاكي (ت ٦٢٦ هـ) والخطيب القزويني (ت ٧٣٩ هـ) هذا التراث في الفنون الثلاثة: (١) علم المعاني: يبحث في مطابقة التراكيب لمقتضى الحال ورفع الخطأ في التأدية المعنوية.',
      '(٢) علم البيان: يبحث في إيراد المعنى الواحد بطرق متعددة في وضوح الدلالة (التشبيه، المجاز، الكناية).',
      '(٣) علم البديع: يبحث في وجوه تحسين الكلام وتزيينه بعد رعاية المطابقة ووضوح الدلالة، وينقسم إلى معنوي ولفظي.',
    ],
    pointsEn: [
      'Rhetorical thought progressed from Abu Ubaydah, al-Jahiz, and Ibn al-Mu’tazz to its philosophical peak under Abd al-Qahir al-Jurjani (d. 471 AH).',
      'Al-Jurjani proved that linguistic beauty stems from Nazm—arranging words according to precise syntactic and semantic relations rather than isolated sounds.',
      'Al-Sakkaki and al-Qazwini systematized the discipline into three branches: Ilm al-Ma’ani, Ilm al-Bayan, and Ilm al-Badi’.',
      'Together they serve the supreme purpose of Arabic rhetoric: understanding the inimitability (I’jaz) of the Quran and Sunnah.',
    ],
    table: {
      titleAr: 'خريطة علوم البلاغة الثلاثة ووظيفة كل علم',
      titleEn: 'Architecture of the Three Sciences of Balaghah',
      headersAr: ['العلم', 'موضوعه الأساسي', 'أبرز مباحثه وأبوابه'],
      headersEn: ['Science', 'Core Subject', 'Main Chapters'],
      rows: [
        {
          col1Ar: '١. علم المعاني',
          col2Ar: 'أحوال اللفظ العربي التي بها يطابق مقتضى الحال.',
          col3Ar: 'الخبر والإنشاء، المسند إليه والمسند، القصر، الفصل والوصل، الإيجاز والإطناب والمساواة.',
          col1En: '1. Ilm al-Ma’ani',
          col2En: 'Adapting grammatical structures to context.',
          col3En: 'Predicate/Subject states, Qasr, Command/Question, Wasl/Fasl, Brevity/Prolixity.',
        },
        {
          col1Ar: '٢. علم البيان',
          col2Ar: 'إيراد المعنى الواحد بطرق مختلفة في وضوح الدلالة عليه.',
          col3Ar: 'التشبيه، الحقيقة والمجاز (المجازات اللغوية والعقلية)، الاستعارة، الكناية.',
          col1En: '2. Ilm al-Bayan',
          col2En: 'Expressing a single idea through varied figurative clarity.',
          col3En: 'Simile (Tashbih), Metaphor (Isti’arah), Majaz Mursal/Aqli, Metonymy (Kinayah).',
        },
        {
          col1Ar: '٣. علم البديع',
          col2Ar: 'وجوه تحسين الكلام ذاتياً أو تبعياً بعد تحقق المعنى والمطابقة.',
          col3Ar: 'المحسنات المعنوية (الطباق، المقابلة، التورية) واللفظية (الجناس، السجع).',
          col1En: '3. Ilm al-Badi’',
          col2En: 'Semantic and phonetic ornamentation enhancing style.',
          col3En: 'Antithesis, Double entendre, Paronomasia (Jinas), Rhymed prose (Saj’).',
        },
      ],
    },
    sourceNoteAr: 'دلائل الإعجاز وأسرار البلاغة لعبد القاهر الجرجاني، البيان والتبيين للجاحظ، الإيضاح للقزويني.',
    sourceNoteEn: 'Dala’il al-I’jaz & Asrar al-Balaghah (al-Jurjani); al-Idah (al-Qazwini).',
  },

  // ---------- DOMAIN 2: علم المعاني ----------
  {
    id: 'bal-maani-khabar',
    domain: 'maani',
    order: 3,
    titleAr: 'الخبر وأغراضه وأضربه الثلاثة ومراتب التوكيد',
    titleEn: 'Declarative Statements (Al-Khabar): Purposes & Emphasis Tiers',
    summaryAr:
      'أول أبواب علم المعاني: الفرق بين الخبر والإنشاء، وفائدة الخبر ولازم الفائدة، وأحوال المخاطب الثلاث في الابتداء والطلب والإنكار.',
    summaryEn:
      'Distinguishing declarative claims from performatives, informational vs. interpersonal purposes, and tailoring emphasis to audience skepticism.',
    pointsAr: [
      'الخبر هو الكلام الذي يحتمل الصدق والكذب لذاته (أي بالنظر إلى مطابقته للواقع أو عدم مطابقته، بصرف النظر عن قائل الخبر كالقرآن المقطوع بصدقه).',
      'أصل غرضَي الخبر: (١) فائدة الخبر: إفادة المخاطب حكماً لم يكن يعلمه (مثل: فتح المسلمون مكة سنة ثمان). (٢) لازم الفائدة: إعلام المخاطب أن المتكلم عالمٌ بالحكم (مثل قولك لصديقك: قد حفظتَ السورة أمس).',
      'الأغراض البلاغية الفرعية للخبر: قد يخرج الخبر إلى الاسترحام (﴿رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ﴾)، أو إظهار الضعف، أو التحسر، أو الفخر، أو الوعظ والتنبيه.',
      'أضرب الخبر بحسب حال المخاطب: (١) الخبر الابتدائي: لخالي الذهن فيُلقى بلا توكيد، (٢) الخبر الطلبي: للمتردد الطالب لليَقين فيُحسن توكيده بمؤكد واحد، (٣) الخبر الإنكاري: للمنكر الجاحد فيجب توكيده بمؤكدين فأكثر بحسب قوة إنكاره.',
      'من أشهر أدوات التوكيد: إنّ، أنّ، لام الابتداء أو المزحلقة، قد، نونا التوكيد، القسم، أحرف التنبيه، وأما الشرطية، والحروف الزائدة، وتكرير الكلام.',
    ],
    pointsEn: [
      'A khabar is any statement capable of truth-value assessment in form.',
      'Primary purposes: imparting new knowledge (fa’idat al-khabar) or signaling that the speaker also knows it (lazim al-fa’idah).',
      'Secondary rhetorical purposes include humble appeal for mercy, grief, admonition, and gentle reminder.',
      'Listeners fall into three stances: open-minded (no emphasis), hesitant (one marker), and denying (two or more emphasis markers).',
      'Key emphasis tools include inna, lam al-ibtida’, oaths, qad, and energetic nun.',
    ],
    table: {
      titleAr: 'أضرب الخبر الثلاثة وشواهدها في القرآن الكريم',
      titleEn: 'Three Degrees of Declarative Emphasis in the Quran',
      headersAr: ['ضرب الخبر', 'حال المخاطب وحكمه', 'الشاهد القرآني'],
      headersEn: ['Degree', 'Audience State & Rule', 'Quranic Example'],
      rows: [
        {
          col1Ar: '١. الابتدائي',
          col2Ar: 'خالي الذهن من الحكم: يُلقى الكلام خالياً من أدوات التوكيد.',
          col3Ar: '﴿الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا﴾ [الكهف: ٤٦].',
          col1En: '1. Ibtida’i',
          col2En: 'Unbiased/Unaware: stated without emphasis markers.',
          col3En: 'Al-Kahf: 46.',
        },
        {
          col1Ar: '٢. الطلبي',
          col2Ar: 'شاك متردد في الحكم: يُستحسن تقويته بمؤكد واحد.',
          col3Ar: '﴿وَمَا أُبَرِّئُ نَفْسِي ۚ إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ﴾ (وُكّد بـ«إنّ» ثم أُكد أكثر في سياق الحجة).',
          col1En: '2. Talabi',
          col2En: 'Doubtful/Seeking clarity: one emphasis particle.',
          col3En: 'Yusuf: 53; cf. Ya-Sin: 14 («إِنَّا إِلَيْكُم مُّرْسَلُونَ»).',
        },
        {
          col1Ar: '٣. الإنكاري',
          col2Ar: 'منكر جاحد للحكم: يُؤكّد بمؤكدين أو ثلاثة أو أكثر بحسب درجة الإنكار.',
          col3Ar: '﴿قَالُوا رَبُّنَا يَعْلَمُ إِنَّا إِلَيْكُمْ لَمُرْسَلُونَ﴾ [يس: ١٦] — أُكد بـ(ربنا يعلم) + (إنّ) + (اللام) + (الجملة الاسمية).',
          col1En: '3. Inkari',
          col2En: 'Denying: multiple stacked emphasis particles.',
          col3En: 'Ya-Sin: 16 (oath-like appeal + inna + lam + nominal sentence).',
        },
      ],
    },
    sourceNoteAr: 'الإيضاح للقزويني، الكشاف للزمخشري (تفسير سورة يس: ١٤–١٦)، البلاغة الواضحة.',
    sourceNoteEn: 'Al-Idah (al-Qazwini); al-Kashshaf on Ya-Sin: 14–16; al-Balaghah al-Wadihah.',
  },
  {
    id: 'bal-maani-insha',
    domain: 'maani',
    order: 4,
    titleAr: 'الإنشاء الطلبي وغير الطلبي ومعاني الأمر والنهي والاستفهام',
    titleEn: 'Performative Speech (Al-Insha’): Commands, Prohibitions & Questions',
    summaryAr:
      'دراسة الإنشاء الطلبي بأقسامه الخمسة (الأمر، النهي، الاستفهام، التمني، النداء) وخروج صيغها عن أصل وضعها إلى معانٍ بلاغية ثرية.',
    summaryEn:
      'Command, prohibition, interrogation, wishing, and vocative—and how context shifts literal imperatives into prayers, rebukes, or awe.',
    pointsAr: [
      'الإنشاء هو الكلام الذي لا يصح وصفه بالصدق أو الكذب لذاته لأنه ينشئ طلباً أو شعوراً لحظة النطق به. وينقسم إلى غير طلبي (كالتعجب والمدح والذم والقسم والرجاء) وطلبي.',
      'أركان الإنشاء الطلبي خمسة: الأمر، النهي، الاستفهام، التمني، والنداء.',
      'صيغ الأمر الأربع: فعل الأمر (﴿أَقِيمُوا الصَّلَاةَ﴾)، والمضارع المقرون بلام الأمر (﴿لِيُنفِقْ ذُو سَعَةٍ﴾)، واسم فعل الأمر (﴿عَلَيْكُمْ أَنفُسَكُمْ﴾)، والمصدر النائب عن فعل الأمر (﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾). وقد يخرج للدعاء (﴿رَبَّنَا اغْفِرْ لَنَا﴾)، أو الالتماس، أو التعجيز (﴿فَأْتُوا بِسُورَةٍ مِّن مِّثْلِهِ﴾)، أو التخيير، أو الإباحة.',
      'النهي له صيغة واحدة أصلية: المضارع المسبوق بـ«لا» الناهية، ويخرج للدعاء (﴿رَبَّنَا لَا تُزِغْ قُلُوبَنَا﴾)، أو الالتماس، أو التحقير، أو التهديد، أو بيان العاقبة.',
      'الاستفهام أدواته (الهمزة، هل، ما، من، متى، أيان، كيف، أين، أنى، كم، أيّ)، ويخرج إلى النفي والإنكار (﴿هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ﴾)، أو التقرير، أو التعجب، أو التوبيخ، أو التشويق.',
    ],
    pointsEn: [
      'Insha’ generates an action or stance rather than stating an external truth claim.',
      'The five requesting forms are Command, Prohibition, Question, Wish, and Call.',
      'Imperatives shift contextually into supplication, incapacitation (ta’jiz), permission, or choice.',
      'Questions frequently express rhetorical negation, confirmation (taqrir), astonishment, or reproach.',
    ],
    table: {
      titleAr: 'خروج صيغ الإنشاء الطلبي إلى معانيها البلاغية في القرآن',
      titleEn: 'Rhetorical Shifts in Quranic Performatives',
      headersAr: ['النوع', 'المعنى البلاغي', 'الشاهد القرآني'],
      headersEn: ['Form', 'Rhetorical Meaning', 'Quranic Example'],
      rows: [
        {
          col1Ar: 'الأمر للدعاء',
          col2Ar: 'توجه الأدنى إلى الله الأعلى على جهة التضرع.',
          col3Ar: '﴿رَبِّ اشْرَحْ لِي صَدْرِي﴾ [طه: ٢٥].',
          col1En: 'Command -> Prayer',
          col2En: 'Humility before the Creator.',
          col3En: 'Taha: 25.',
        },
        {
          col1Ar: 'الأمر للتعجيز',
          col2Ar: 'إظهار عجز المخاطب وتحدّيه فيما لا يقدر عليه.',
          col3Ar: '﴿فَأْتُوا بِسُورَةٍ مِّن مِّثْلِهِ﴾ [البقرة: ٢٣].',
          col1En: 'Command -> Challenge',
          col2En: 'Exposing human inability.',
          col3En: 'Al-Baqarah: 23.',
        },
        {
          col1Ar: 'الاستفهام التقريري',
          col2Ar: 'حمل المخاطب على الإقرار والاعتراف بما يعرفه.',
          col3Ar: '﴿أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ﴾ [الشرح: ١].',
          col1En: 'Question -> Affirmation',
          col2En: 'Prompting grateful acknowledgment.',
          col3En: 'Ash-Sharh: 1.',
        },
        {
          col1Ar: 'الاستفهام النفيي/الإنكاري',
          col2Ar: 'إفادة النفي القاطع بأسلوب التفاعل العقلي.',
          col3Ar: '﴿هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ﴾ [الرحمن: ٦٠].',
          col1En: 'Question -> Negation',
          col2En: 'Emphatic denial/reproach.',
          col3En: 'Ar-Rahman: 60.',
        },
      ],
    },
    sourceNoteAr: 'تلخيص المفتاح والإيضاح للقزويني، التحرير والتنوير لابن عاشور، علم المعاني لعبد العزيز عتيق.',
    sourceNoteEn: 'Talkhis al-Miftah & al-Idah (al-Qazwini); al-Tahrir wal-Tanwir (Ibn Ashur).',
  },
  {
    id: 'bal-maani-ahwal',
    domain: 'maani',
    order: 5,
    titleAr: 'أحوال المسند إليه والمسند: التقديم والتأخير والذكر والحذف والتنكير',
    titleEn: 'Subject & Predicate States: Word Order, Omission & Definiteness',
    summaryAr:
      'جوهر «نظرية النظم» عند عبد القاهر الجرجاني: متى يُذكر المسند إليه أو يُحذف، ولماذا يُقدّم أو يُؤخّر، وأسرار التعريف والتنكير والالتفات.',
    summaryEn:
      'Core of al-Jurjani’s Nazm: why grammatical elements are mentioned, omitted, fronted, made definite/indefinite, or shifted in person.',
    pointsAr: [
      'أهم أسرار الذكر: زيادة التقرير والإيضاح (﴿أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ﴾)، أو التعظيم، أو التلذذ بذكر المحبوب، أو تسجيل الحكم.',
      'أهم أسرار الحذف: صون اللسان عن الذكر تعظيماً أو تحقيراً، أو لضيق المقام عن التصريح، أو لظهور المحذوف بقرينة فتشتد فاعلية ذهن السامع (كحذف المفعول به لإرادة التعميم أو التهويل).',
      'أسرار التقديم والتأخير: عند الجرجاني لا يُقدّم لفظ في الكلام العربي عبثاً، بل يُقدّم لتعجيل المسرة، أو تعجيل المساءة، أو للتخصيص والقصر (﴿لِلَّهِ الْأَمْرُ مِن قَبْلُ وَمِن بَعْدُ﴾)، أو لأن المتقدم أهمّ في المقام (كـ«إياك نعبد»).',
      'التنكير قد يأتي للتعظيم (﴿وَلَكُمْ فِي الْقِصَاصِ حَيَاةٌ﴾)، أو للتحقير، أو للتكثير، أو للنوعية، أو للإخفاء؛ والتعريف يتنوّع بحسب الإضمار والعلمية والإشارة والموصولية وأل العهدية أو الجنسية.',
      'الالتفات: نقل الكلام من ضمير إلى آخر (من الغيبة إلى الخطاب، أو الخطاب إلى الغيبة، أو التكلم إلى الغيبة) لتجديد نشاط السامع وإيقاظ ذهنه كما في فاتحة الكتاب.',
    ],
    pointsEn: [
      'Explicit repetition deepens affirmation, solemnity, or affection.',
      'Ellipsis respects context, avoids redundancy, or amplifies generalization (such as omitting a verb’s direct object).',
      'Fronting (Taqdim) never happens arbitrarily; it indicates priority, urgency, joy, or exclusive restriction.',
      'Indefiniteness often signals magnification (ta’zim), while shifts in pronoun person (Iltifat) re-engage attention.',
    ],
    sourceNoteAr: 'دلائل الإعجاز لعبد القاهر الجرجاني (باب التقديم والتأخير وباب الحذف)، مفتاح العلوم للسكاكي.',
    sourceNoteEn: 'Dala’il al-I’jaz (al-Jurjani — chapters on Word Order & Ellipsis); Miftah al-’Ulum.',
  },
  {
    id: 'bal-maani-qasr',
    domain: 'maani',
    order: 6,
    titleAr: 'القصر البلاغي: حقيقته، طرقه الأربع، وأقسامه',
    titleEn: 'Rhetorical Restriction (Al-Qasr): Four Techniques & Types',
    summaryAr:
      'تخصيص أمر بآخر بطريق مخصوص، مع بيان طرق القصر المشهورة والفرق الدقيق بين القصر الحقيقي والقصر الإضافي، وقصر الصفة على الموصوف وعكسه.',
    summaryEn:
      'Restricting an attribute to a subject or vice versa via four grammatical structures, distinguishing absolute vs. relative restriction.',
    pointsAr: [
      'القصر اصطلاحاً: تخصيص شيء بشيء بطريق مخصوص؛ مثل تخصيص صفة الرسالة أو القوة أو العبادة بموصوف معين ونفيها عما سواه.',
      'أشهر طرق القصر الأربع: (١) النفي والاستثناء (﴿وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ﴾)، (٢) «إنما» (﴿إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ﴾)، (٣) العطف بـ«لا» أو «بل» أو «لكن»، (٤) تقديم ما حقه التأخير (﴿إِيَّاكَ نَعْبُدُ﴾).',
      'ينقسم القصر باعتبار الحقيقة والواقع إلى: قصر حقيقي (يكون المختص مقصوراً على المقصور عليه في الواقع مطلقاً)، وقصر إضافي (يكون التخصيص بالنسبة إلى شيء معين يعتقد المخاطب اشتراكه، لا في كل شيء).',
      'وينقسم باعتبار طرفيه إلى: قصر صفة على موصوف (لا يتجاوز الموصوف إلى غيره، نحو: لا كريم إلا الله / ما شوقي إلا شاعر)، وقصر موصوف على صفة (لا يتصف الموصوف بغيرها في المقام، نحو: ﴿وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ﴾ أي مقصور على التبليغ لا الخلود الأبدي في الدنيا).',
    ],
    pointsEn: [
      'Qasr exclusively binds one element (subject or quality) to another using specific grammatical markers.',
      'Four main mechanisms: Negation + Exception, “Innama”, Contrastive Conjunctions (la/bal/lakin), and Fronting.',
      'Real Qasr holds universally in reality; Relative Qasr counters a specific misconception held by the listener.',
      'Directional forms: restricting an attribute to a subject, or restricting a subject to a role.',
    ],
    table: {
      titleAr: 'طرق القصر الأربع وأمثلتها القرآنية الدقيقة',
      titleEn: 'The Four Methods of Qasr in the Quran',
      headersAr: ['طريقة القصر', 'موضع المقصور عليه', 'الشاهد القرآني'],
      headersEn: ['Method', 'Restricted Focus Position', 'Quranic Example'],
      rows: [
        {
          col1Ar: '١. النفي والاستثناء',
          col2Ar: 'يكون المقصور عليه ما بعد أداة الاستثناء (إلا).',
          col3Ar: '﴿وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ﴾ [آل عمران: ١٤٤].',
          col1En: '1. Negation + Exception',
          col2En: 'Immediately after illa.',
          col3En: 'Ali Imran: 144.',
        },
        {
          col1Ar: '٢. إنما',
          col2Ar: 'يكون المقصور عليه مؤخراً في آخر الجملة وجوباً.',
          col3Ar: '﴿إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ﴾ [فاطر: ٢٨] (أخر «العلماء» لأنهم المقصور عليه).',
          col1En: '2. Innama',
          col2En: 'Always placed last in the clause.',
          col3En: 'Fatir: 28.',
        },
        {
          col1Ar: '٣. العطف بـ(لا، بل، لكن)',
          col2Ar: 'مع «لا»: ما قبلها؛ ومع «بل/لكن»: ما بعدهما.',
          col3Ar: '﴿وَمَا كَفَرَ سُلَيْمَانُ وَلَٰكِنَّ الشَّيَاطِينَ كَفَرُوا﴾ [البقرة: ١٠٢].',
          col1En: '3. Contrastive Conjunctions',
          col2En: 'Before la; after bal / lakin.',
          col3En: 'Al-Baqarah: 102.',
        },
        {
          col1Ar: '٤. تقديم ما حقه التأخير',
          col2Ar: 'يكون المقصور عليه هو اللفظ المقدّم في صدر الجملة.',
          col3Ar: '﴿لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ﴾ [التغابن: ١] و﴿إِيَّاكَ نَعْبُدُ﴾ [الفاتحة: ٥].',
          col1En: '4. Fronting',
          col2En: 'The fronted item itself.',
          col3En: 'Al-Fatihah: 5; At-Taghabun: 1.',
        },
      ],
    },
    sourceNoteAr: 'الإيضاح للقزويني (باب القصر)، الطراز ليحيى بن حمزة العلوي، جواهر البلاغة للهاشمي.',
    sourceNoteEn: 'Al-Idah (al-Qazwini); al-Tiraz (al-Alawi); Jawahir al-Balaghah.',
  },
  {
    id: 'bal-maani-fasl-ijaz',
    domain: 'maani',
    order: 7,
    titleAr: 'الفصل والوصل، والإيجاز والإطناب والمساواة',
    titleEn: 'Conjunction/Disjunction (Wasl/Fasl) & Brevity, Prolixity, Equivalence',
    summaryAr:
      'أدق أبواب علم المعاني (معرفة مواضع عطف الجمل بالواو أو تركه)، والموازنة بين أداء المعنى بقدر الأصل أو بأقلّ منه أو بأزيد لفائدة.',
    summaryEn:
      'Rules governing joining or separating clauses with “wa”, plus the balance between concise ellipsis, detailed expansion, and plain equivalence.',
    pointsAr: [
      'عرّف العلماء البلاغة في بابها الدقيق بأنها «معرفة الفصل والوصل»؛ والوصل عطف جملة على أخرى بالواو، والفصل ترك العطف بينهما.',
      'أهم مواضع الفصل (ترك الواو): (١) كمال الاتصال: إذا كانت الثانية توكيداً للأولى أو بدلاً منها أو بياناً لها (﴿ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ﴾). (٢) كمال الانقطاع: إذا اختلفت الجملتان خبراً وإنشاءً، أو لم يكن بينهما جامع معنوي. (٣) شبه كمال الاتصال: أن تكون الثانية جواباً لسؤال مقدر يثيره السياق (﴿وَمَا أُبَرِّئُ نَفْسِي ۚ إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ﴾).',
      'أهم مواضع الوصل (العطف بالواو): إذا اتفقت الجملتان خبراً وإنشاءً مع وجود جهة جامعة، أو قصد تشريكهما في الحكم الإعرابي، أو لدفع إيهام خلاف المقصود (كإجابتك: «لا، وعافاك الله» بدلاً من «لا عافاك الله»!).',
      'المساواة: تأدية المعنى بألفاظ مساوية له لا تزيد ولا تنقص (﴿وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ﴾).',
      'الإيجاز نوعان: إيجاز قِصَر (تضمين العبارات القصيرة معاني كثيرة بلا حذف، مثل ﴿وَلَكُمْ فِي الْقِصَاصِ حَيَاةٌ﴾ و﴿خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ﴾)، وإيجاز حذف (بحذف كلمة أو جملة تدل عليها القرينة، مثل ﴿وَاسْأَلِ الْقَرْيَةَ﴾).',
      'الإطناب: زيادة اللفظ على المعنى لفائدة؛ ومن أجمل أنواعه: ذكر الخاص بعد العام تنبيهاً على فضله (﴿تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا﴾)، وذكر العام بعد الخاص للشمول (﴿رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ﴾)، والاعتراض، والتذييل.',
    ],
    pointsEn: [
      'Mastery of Fasl (omitting “wa”) and Wasl (including “wa”) distinguishes great prose from clumsy style.',
      'Clauses stay unjoined when the second clarifies or substitutes the first, differs in mood, or answers an implicit question.',
      'Musawah matches words 1:1 with intended meaning; Ijaz compacts rich meaning cleanly via brevity or ellipsis.',
      'Itnab expands phrasing intentionally for reverence (like naming Jibril alongside all angels) or universal inclusion.',
    ],
    sourceNoteAr: 'دلائل الإعجاز للجرجاني، الإيضاح للقزويني (أبواب الفصل والوصل والإيجاز والإطناب).',
    sourceNoteEn: 'Dala’il al-I’jaz; al-Idah (Chapters on Fasl/Wasl & Ijaz/Itnab).',
  },

  // ---------- DOMAIN 3: علم البيان ----------
  {
    id: 'bal-bayan-tashbih',
    domain: 'bayan',
    order: 8,
    titleAr: 'التشبيه: أركانه الأربعة، وأقسامه، وأغراضه البلاغية',
    titleEn: 'Simile (Al-Tashbih): Pillars, Classifications & Aesthetic Goals',
    summaryAr:
      'أول أبواب علم البيان: بيان الأركان الأربعة للتشبيه، وتدرّج قوته حتى «التشبيه البليغ»، والتشبيه التمثيلي والضمني.',
    summaryEn:
      'Studying the four pillars of simile, progressive intensity up to direct Tashbih Baligh, composite similes, and implicit analogies.',
    pointsAr: [
      'التشبيه: الدلالة على مشاركة أمر لأمر في معنى مشترك بأداة ملفوظة أو مقدرة. وأركانه أربعة: (١) المشبّه، (٢) المشبّه به (وهما طرفا التشبيه ولا يجوز حذف أحدهما وإلا صار استعارة)، (٣) أداة التشبيه (كالكاف وكأنّ ومثل)، (٤) وجه الشبه (الصفة المشتركة بينهما وتكون في المشبه به أقوى غالباً).',
      'أقسام التشبيه باعتبار الأداة والوجه: التام/المرسل المفصل (ذكرت الأركان الأربعة)، المؤكد (حُذفت الأداة)، المجمل (حُذف وجه الشبه)، والتشبيه البليغ (حُذفت الأداة ووجه الشبه معاً، مثل: «الدنيا سجن المؤمن»، أو «هو بحر في الكرم» بالتركيب الإسنادي أو الإضافي).',
      'التشبيه التمثيلي: ما كان وجه الشبه فيه صورة منتزعة من متعدد، مثل قوله تعالى: ﴿مَثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ﴾ [البقرة: ٢٦١]، وقول بشار: «كأنّ مُثارَ النقعِ فوقَ رؤوسِنا * وأسيافَنا ليلٌ تَهاوَى كواكبُهْ».',
      'التشبيه الضمني: تشبيه لا يوضع فيه المشبّه والمشبّه به في صورة التشبيه المعروفة، بل يُلمحان في التركيب دليلاً وبرهاناً على الحكم، ويُستحسن مع المعاني النفسية والحكمية.',
      'من أغراض التشبيه: بيان حال المشبه، أو بيان مقدار حاله، أو تقرير حاله في نفس السامع، أو تزيينه، أو تقبيحه، أو بيان إمكانه.',
    ],
    pointsEn: [
      'Tashbih connects a subject and target through a shared quality using an explicit or implied particle.',
      'Keeping both parties distinguishes simile from metaphor (isti’arah); dropping particle and trait creates forceful Tashbih Baligh.',
      'Composite similes (Tamthili) draw an entire tableau—like Surah al-Baqarah: 261 or Bashshar’s battle dust and falling stars.',
      'Implicit similes (Dimni) embed analogies subtly as supporting evidence without overt particles.',
    ],
    table: {
      titleAr: 'مراتب التشبيه من التام إلى البليغ والتمثيلي',
      titleEn: 'Spectrum of Simile Intensity',
      headersAr: ['نوع التشبيه', 'ما يُذكر وما يُحذف', 'مثال تطبيقي موثق'],
      headersEn: ['Simile Type', 'Present vs. Omitted', 'Verified Example'],
      rows: [
        {
          col1Ar: 'مرسل مفصّل (تام)',
          col2Ar: 'تُذكر فيه الأركان الأربعة كاملة.',
          col3Ar: 'حديث: «مثل المؤمن... مثل الأترجة، ريحها طيب وطعمها طيب» [البخاري ٥٤٢٧].',
          col1En: 'Complete (Mursal Mufassal)',
          col2En: 'All 4 pillars explicit.',
          col3En: 'Hadith of al-Utrujjah (Bukhari #5427).',
        },
        {
          col1Ar: 'تشبيه بليغ',
          col2Ar: 'يُذكر الطرفان فقط وتُحذف الأداة ووجه الشبه ادّعاءً لاتحادهما.',
          col3Ar: '﴿وَجَعَلْنَا اللَّيْلَ لِبَاسًا﴾ [النبأ: ١٠]، وحديث: «الدنيا سجن المؤمن» [مسلم ٢٩٥٦].',
          col1En: 'Tashbih Baligh',
          col2En: 'Particle & shared trait omitted.',
          col3En: 'An-Naba: 10 (“Night as a garment”); Muslim #2956.',
        },
        {
          col1Ar: 'تشبيه تمثيلي',
          col2Ar: 'وجه الشبه هيئة مركّبة من أجزاء متعددة مترابطة.',
          col3Ar: 'قول الخنساء: «كأنّه عَلمٌ في رأسِهِ نارُ»، وحديث: «مثل الجسد» [مسلم ٢٥٨٦].',
          col1En: 'Composite (Tamthili)',
          col2En: 'Multi-part image as trait.',
          col3En: 'Al-Khansa’s beacon simile; Hadith of One Body.',
        },
      ],
    },
    sourceNoteAr: 'أسرار البلاغة للجرجاني، الإيضاح للقزويني، البلاغة الواضحة لعلي الجارم ومصطفى أمين.',
    sourceNoteEn: 'Asrar al-Balaghah (al-Jurjani); al-Idah; al-Balaghah al-Wadihah.',
  },
  {
    id: 'bal-bayan-haqiqah-majaz',
    domain: 'bayan',
    order: 9,
    titleAr: 'الحقيقة والمجاز اللغوي والمجاز المرسل والمجاز العقلي',
    titleEn: 'Literal Speech, Majaz Mursal (Non-Resemblance) & Intellectual Trope',
    summaryAr:
      'الفرق الدقيق بين الحقيقة والمجاز، وعلاقات المجاز المرسل الثماني المشهورة، وطبيعة المجاز العقلي في الإسناد.',
    summaryEn:
      'Literal meaning vs. figurative shift, the eight classical relations of Majaz Mursal, and figurative attribution (Majaz Aqli).',
    pointsAr: [
      'الحقيقة اللغوية: اللفظ المستعمل فيما وُضع له في أصل التخاطب. والمجاز اللغوي: اللفظ المستعمل في غير ما وُضع له لعلاقة بين المعنيين مع قرينة مانعة من إرادة المعنى الأصلي.',
      'إن كانت العلاقة بين المعنى الحقيقي والمجازي هي المشابهة فهو «الاستعارة»، وإن كانت علاقةً غير المشابهة فهو «المجاز المرسل».',
      'أشهر علاقات المجاز المرسل في القرآن والحديث وكلام العرب: السببية، المسببية، الجزئية، الكلية، اعتبار ما كان، اعتبار ما يكون، المحلية، والحالية.',
      'المجاز العقلي (الإسنادي): إسناد الفعل أو ما في معناه إلى غير ما هو له عند المتكلم في الظاهر لعلاقة (زمانية، مكانية، سببية، مصدرية، أو مفعولية) مع قرينة؛ مثل قوله تعالى: ﴿وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا﴾ [الأنفال: ٢]، أي أُسنِدت الزيادة للآيات لكونها سبباً، والهادي والزائد حقيقةً هو الله تعالى.',
    ],
    pointsEn: [
      'Literal words retain their original lexical placement; figurative usage transfers them based on a clear link plus a contextual clue.',
      'When the link is non-similarity, it is Majaz Mursal; when based on resemblance, it is Isti’arah.',
      'Classical relations of Majaz Mursal include part/whole, cause/effect, past/future state, and place/occupant.',
      'Majaz Aqli shifts verb attribution to a cause, time, or place (e.g., “His verses increased them in faith” — Allah grants the increase via the verses).',
    ],
    table: {
      titleAr: 'أشهر علاقات المجاز المرسل بشواهدها القرآنية المحققة',
      titleEn: 'Key Relations of Majaz Mursal with Quranic Examples',
      headersAr: ['العلاقة', 'الضابط الدقيق', 'الشاهد القرآني'],
      headersEn: ['Relation', 'Exact Rule', 'Quranic Proof'],
      rows: [
        {
          col1Ar: 'الجزئية',
          col2Ar: 'إطلاق الجزء وإرادة الكل (المقصود به الكل).',
          col3Ar: '﴿فَتَحْرِيرُ رَقَبَةٍ مُّؤْمِنَةٍ﴾ [النساء: ٩٢] (أطلق الرقبة وأراد الإنسان كاملاً).',
          col1En: 'Part-for-Whole',
          col2En: 'Naming part to signify the whole person.',
          col3En: 'An-Nisa: 92 (“freeing a neck” = enslaved person).',
        },
        {
          col1Ar: 'الكلية',
          col2Ar: 'إطلاق الكل وإرادة الجزء منه.',
          col3Ar: '﴿يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِم﴾ [البقرة: ١٩] (وإنما يُجعل الأنامل أي رؤوس الأصابع).',
          col1En: 'Whole-for-Part',
          col2En: 'Naming whole to mean part.',
          col3En: 'Al-Baqarah: 19 (“fingers” = fingertips).',
        },
        {
          col1Ar: 'المحلية',
          col2Ar: 'ذكر المكان وإرادة من يحلّ فيه.',
          col3Ar: '﴿وَاسْأَلِ الْقَرْيَةَ﴾ [يوسف: ٨٢] و﴿فَلْيَدْعُ نَادِيَهُ﴾ [العلق: ١٧] (أهل النادي).',
          col1En: 'Place-for-People',
          col2En: 'Naming location for inhabitants.',
          col3En: 'Yusuf: 82; al-Alaq: 17.',
        },
        {
          col1Ar: 'اعتبار ما كان / يكون',
          col2Ar: 'تسمية الشيء باسمه الماضي أو بمآله المستقبلي.',
          col3Ar: '﴿وَآتُوا الْيَتَامَىٰ أَمْوَالَهُمْ﴾ [النساء: ٢] (بعد البلوغ باعتبار ما كانوا)، و﴿إِنِّي أَرَانِي أَعْصِرُ خَمْرًا﴾ [يوسف: ٣٦] (عصيراً يؤول خمراً).',
          col1En: 'Past / Future State',
          col2En: 'Naming via former or resulting state.',
          col3En: 'An-Nisa: 2 (“orphans” once grown); Yusuf: 36.',
        },
      ],
    },
    sourceNoteAr: 'أسرار البلاغة للجرجاني، الإيضاح للقزويني، التحرير والتنوير لابن عاشور.',
    sourceNoteEn: 'Asrar al-Balaghah; al-Idah; al-Tahrir wal-Tanwir.',
  },
  {
    id: 'bal-bayan-istiarah',
    domain: 'bayan',
    order: 10,
    titleAr: 'الاستعارة: حقيقتها وأقسامها (التصريحية، المكنية، التمثيلية)',
    titleEn: 'Metaphor (Al-Isti’arah): Explicit, Implicit & Proverbial Forms',
    summaryAr:
      'تشبيه حُذف أحد طرفيه؛ بيان أركان الاستعارة، والتصريحية والمكنية والتبعية، والمرشحة والمجردة والمطلقة، وأسرار جمالها عند الجرجاني.',
    summaryEn:
      'Simile compressed by omitting one party: explicit, implicit, derivative, proverbial, and sustained metaphors.',
    pointsAr: [
      'الاستعارة في حقيقتها تشبيه حُذف أحد طرفيه (المشبّه أو المشبّه به) والأداة ووجه الشبه، فهي أبلغ من التشبيه الصريح لأنها تدّعي دخول المشبه في جنس المشبه به ادّعاءً.',
      'الاستعارة التصريحية: ما صُرّح فيها بلفظ المشبّه به وحُذف المشبّه؛ مثل قوله تعالى: ﴿لِتُخْرِجَ النَّاسَ مِنَ الظُّلُمَاتِ إِلَى النُّورِ﴾ (شُبّه الكفر بالظلمات والإيمان بالنور، وحُذف المشبهان)، ومثل حديث «رويدك سوقاً بالقوارير».',
      'الاستعارة المكنية: ما حُذف فيها المشبّه به ورُمز له بشيء من لوازمه (وهذا اللازم هو الاستعارة التخييلية عند السكاكي والخطيب)؛ مثل قوله تعالى: ﴿وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ﴾ وقوله: ﴿وَاشْتَعَلَ الرَّأْسُ شَيْبًا﴾.',
      'الاستعارة التمثيلية: تركيب استُعمل في غير ما وُضع له لعلاقة المشابهة مع قرينة مانعة، وتجري في الأمثال السائرة (مثل قول العرب للمتردد: «أراك تقدّم رِجلاً وتؤخّر أخرى»).',
      'تقسيمها باعتبار الملائم: المرشحة (يُذكر معها ملائم المشبه به، وهي أبلغها، نحو: ﴿أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ فَمَا رَبِحَت تِّجَارَتُهُمْ﴾)، والمجردة (يُذكر ملائم المشبه)، والمطلقة (خالية منهما).',
    ],
    pointsEn: [
      'Metaphor omits either the target or vehicle, claiming complete identification rather than mere likeness.',
      'Tasrihiyyah retains the vehicle (“darknesses” for error; “crystal vessels” for women).',
      'Makniyyah suppresses the vehicle while retaining a signature attribute (“wing of humility”; “head ignited”).',
      'Sustained metaphors (Murashshahah) reinforce the borrowed image—such as “bought misguidance... their trade yielded no profit”.',
    ],
    sourceNoteAr: 'أسرار البلاغة للجرجاني، تلخيص المفتاح والإيضاح للقزويني، جواهر البلاغة.',
    sourceNoteEn: 'Asrar al-Balaghah; al-Idah; Jawahir al-Balaghah.',
  },
  {
    id: 'bal-bayan-kinayah',
    domain: 'bayan',
    order: 11,
    titleAr: 'الكناية: حقيقتها، أقسامها الثلاثة، والفرق بينها وبين المجاز',
    titleEn: 'Indirect Expression (Al-Kinayah): Types & Contrast with Majaz',
    summaryAr:
      'لفظ أُريد به لازم معناه مع جواز إرادة المعنى الأصلي: أقسامها (عن صفة، عن موصوف، عن نسبة) ومزاياها الأدبية.',
    summaryEn:
      'Conveying an implied trait, referent, or attribution without ruling out literal sense—unlike figurative Majaz.',
    pointsAr: [
      'الكناية: لفظ أُطلق وأُريد به لازم معناه، مع جواز إرادة المعنى الأصلي لعدم وجود قرينة مانعة تمنع إرادته؛ وهذا هو الفرق الجوهري بينها وبين المجاز (فالمجاز تمتنع فيه إرادة المعنى الحقيقي، أما الكناية فيجوز اجتماع الحقيقة واللازم).',
      'أقسام الكناية باعتبار المكنيّ عنه ثلاثة: (١) كناية عن صفة: كقول الخنساء في وصف جود أخيها: «طويلُ النِّجادِ، رفيعُ العمادِ، كثيرُ الرَّمادِ إذا ما شَتا» كنايةً عن طول القامة والسيادة والكرم.',
      '(٢) كناية عن موصوف: كقوله تعالى: ﴿وَحَمَلْنَاهُ عَلَىٰ ذَاتِ أَلْوَاحٍ وَدُسُرٍ﴾ [القمر: ١٣] كنايةً عن السفينة، وقوله: ﴿أَوَمَن يُنَشَّأُ فِي الْحِلْيَةِ﴾ [الزخرف: ١٨].',
      '(٣) كناية عن نسبة: أن يُصرح بالصفة والموصوف، ولكن تُنسب الصفة لشيء متصل بالموصوف، كقولهم: «المجدُ بين ثوبيه، والكرمُ ملءُ بُرديه».',
      'مزايا الكناية البلاغية: تعطي السامع الحقيقة مصحوبة بالدليل عليها (فكثرة الرماد دليل حسي على إكرام الضيف)، كما تُستعمل في القرآن للتأدب والتنزيه وصون الألفاظ (مثل كناية «أو لامستم النساء» و«أو جاء أحد منكم من الغائط»).',
    ],
    pointsEn: [
      'Unlike Majaz (which blocks literal meaning), Kinayah communicates an implied truth while leaving literal sense physically possible.',
      'Three types: implying a trait (“abundant ashes” = generosity), a referent (“vessel of planks and nails” = Noah’s Ark), or an attribution.',
      'Rhetorical power: presents claims accompanied by sensory proof and preserves Quranic refinement in delicate topics.',
    ],
    sourceNoteAr: 'الإيضاح للقزويني (باب الكناية)، دلائل الإعجاز للجرجاني، الكشاف للزمخشري.',
    sourceNoteEn: 'Al-Idah (Chapter on Kinayah); Dala’il al-I’jaz; al-Kashshaf.',
  },

  // ---------- DOMAIN 4: علم البديع ----------
  {
    id: 'bal-badi-intro',
    domain: 'badi',
    order: 12,
    titleAr: 'ضوابط الحُسن في علم البديع والفرق بين الأصالة والتكلّف',
    titleEn: 'Principles of Excellence in Al-Badi’: Authenticity vs. Affectation',
    summaryAr:
      'لماذا جعل أئمة البلاغة علم البديع تابعاً للمعاني والبيان، وضابط الجرجاني والقزويني في تمييز البديع الفطري البليغ عن التصنّع المتكلف.',
    summaryEn:
      'Why classical masters subordinated ornamentation to clarity and meaning, distinguishing natural elegance from forced artifice.',
    pointsAr: [
      'علم البديع (ومؤسسه المصنّف فيه الخليفة الشاعر عبد الله بن المعتز ت ٢٩٦ هـ في كتاب «البديع»): علمٌ يُعرَف به وجوهُ تحسين الكلام بعد رعاية تطبيقه على مقتضى الحال ووضوح الدلالة.',
      'قاعدة عبد القاهر الجرجاني الذهبية: إنما يُستحسن الجناس والطباق والسجع إذا جاءت عفواً استدعاها المعنى ولم يُجلب اللفظ من أجلها؛ فإذا ساق اللفظ المعنى صار ذلك تكلّفاً مستكرهاً، وإن ساق المعنى اللفظ ازداد بهاءً وجلالاً.',
      'قسّم الخطيب القزويني المحسنات البديعية إلى ضربين رئيسيين: (١) المحسنات المعنوية (راجع تحسينها إلى المعنى أصالةً)، (٢) المحسنات اللفظية (راجع تحسينها إلى اللفظ والموسيقى الصوتية مع التبعية للمعنى).',
    ],
    pointsEn: [
      'Pioneered as a standalone work by Ibn al-Mu’tazz (d. 296 AH), Ilm al-Badi’ catalogs stylistic enhancements after meaning and context are already secured.',
      'Al-Jurjani’s golden standard: wordplay is praised only when meaning summons the sound naturally, never when meaning is twisted for empty rhyme.',
      'Divided cleanly by al-Qazwini into semantic embellishments (Ma’nawi) and phonetic/verbal ones (Lafzi).',
    ],
    sourceNoteAr: 'كتاب البديع لابن المعتز، أسرار البلاغة للجرجاني، الإيضاح للقزويني.',
    sourceNoteEn: 'Kitab al-Badi’ (Ibn al-Mu’tazz); Asrar al-Balaghah; al-Idah.',
  },
  {
    id: 'bal-badi-manawi',
    domain: 'badi',
    order: 13,
    titleAr: 'المحسنات المعنوية: الطباق، المقابلة، التورية، وحسن التعليل',
    titleEn: 'Semantic Ornamentation: Antithesis, Double Entendre & Poetic Etiology',
    summaryAr:
      'تفصيل أشهر الفنون المعنوية في علم البديع بشواهدها القرآنية والنبوية والشعرية الموثقة.',
    summaryEn:
      'Detailed study of major meaning-based figures with verified Quranic, Prophetic, and poetic evidence.',
    pointsAr: [
      'الطباق: الجمع بين الشيء وضده في الكلام؛ وينقسم إلى طباق الإيجاب (﴿وَتَحْسَبُهُمْ أَيْقَاظًا وَهُمْ رُقُودٌ﴾ [الكهف: ١٨]، و﴿يُحْيِي وَيُمِيتُ﴾) وطباق السلب (الجمع بين فعلين من مادة واحدة أحدهما مثبت والآخر منفي، مثل: ﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾ [الزمر: ٩]).',
      'المقابلة: أن يؤتى بمعنيين متوافقين أو أكثر، ثم يؤتى بما يقابلهما على الترتيب (اثنين باثنين أو ثلاثة بثلاثة أو أكثر)، مثل: ﴿فَلْيَضْحَكُوا قَلِيلًا وَلْيَبْكُوا كَثِيرًا﴾ [التوبة: ٨٢]، وآية النحل (٩٠)، وحديث: «حفت الجنة بالمكاره وحفت النار بالشهوات».',
      'التورية (الإيهام): أن يذكر المتكلم لفظاً مفرداً له معنيان: قريب ظاهر غير مراد، وبعيد خفي هو المراد؛ مثل قول الصديق رضي الله عنه يوم الهجرة عن رسول الله ﷺ: «هذا هادٍ يهديني السبيل» يريد السائلُ طريق القوافل ويريد الصديقُ هدايةَ الإسلام (رواه البخاري رقم ٣٩١١ عن أنس نحوه: يَهْدِينِي السَّبِيلَ).',
      'حسن التعليل: أن يدّعي الأديب لوصفٍ علةً غير حقيقية تناسب المقام تظرفاً ولطفاً. ومراعاة النظير (التناسب): جمع أمر وما يناسبه لا بالتضاد (مثل: ﴿الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ ۝ وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ﴾). وتأكيد المدح بما يشبه الذم: كالاستثناء المنقطع الحسن: «ولا عيبَ فيهم غيرَ أنّ سيوفَهم * بهنّ فلولٌ من قراعِ الكتائبِ».',
    ],
    pointsEn: [
      'Tibaq pairs two opposites, either positive (“awake / asleep”) or polarity-based (“those who know / those who do not know”).',
      'Muqabalah aligns multiple ordered concepts with their ordered counterparts (“laugh a little / weep much”).',
      'Tawriyah employs a word with a surface meaning and a hidden true meaning—such as Abu Bakr’s famous protective remark during the Hijrah.',
      'Mura’at al-Nazir clusters harmonious imagery, and Ta’kid al-Madh praises through a feigned exception.',
    ],
    table: {
      titleAr: 'جدول أبرز المحسنات المعنوية والتمييز بينها',
      titleEn: 'Comparison of Semantic Figures of Speech',
      headersAr: ['الفن البديعي', 'ضابطه الدقيق', 'الشاهد الموثق'],
      headersEn: ['Figure', 'Definition', 'Verified Proof'],
      rows: [
        {
          col1Ar: 'الطباق',
          col2Ar: 'الجمع بين ضدين مفردين فقط (مثبتين أو مثبت ومنفي).',
          col3Ar: '﴿وَمَا يَسْتَوِي الْأَعْمَىٰ وَالْبَصِيرُ ۝ وَلَا الظُّلُمَاتُ وَلَا النُّورُ﴾ [فاطر: ١٩–٢٠].',
          col1En: 'Tibaq (Antithesis)',
          col2En: 'Pairing a single pair of opposites.',
          col3En: 'Fatir: 19–20 (Blind vs. Seeing; Darkness vs. Light).',
        },
        {
          col1Ar: 'المقابلة',
          col2Ar: 'تتابع معنيين فأكثر ثم مقابلتها بأضدادها على الترتيب.',
          col3Ar: '﴿يُحِلُّ لَهُمُ الطَّيِّبَاتِ وَيُحَرِّمُ عَلَيْهِمُ الْخَبَائِثَ﴾ [الأعراف: ١٥٧].',
          col1En: 'Muqabalah (Parallel Contrast)',
          col2En: 'Ordered multi-item contrast.',
          col3En: 'Al-A’raf: 157.',
        },
        {
          col1Ar: 'اللف والنشر',
          col2Ar: 'ذكر متعدد ثم ذكر ما لكلٍّ منه غير معيّن اعتماداً على فهم السامع.',
          col3Ar: '﴿وَمِن رَّحْمَتِهِ جَعَلَ لَكُمُ اللَّيْلَ وَالنَّهَارَ لِتَسْكُنُوا فِيهِ وَلِتَبْتَغُوا مِن فَضْلِهِ﴾ [القصص: ٧٣].',
          col1En: 'Laff wal-Nashr',
          col2En: 'Paired enumeration followed by ordered outcomes.',
          col3En: 'Al-Qasas: 73 (Night->rest, Day->seek bounty).',
        },
      ],
    },
    sourceNoteAr: 'الإيضاح للقزويني (قسم البديع المعنوي)، صحيح البخاري (رقم ٣٩١١)، تحرير التحبير لابن أبي الإصبع.',
    sourceNoteEn: 'Al-Idah (Semantic Badi’); Sahih al-Bukhari (#3911); Tahrir al-Tahbir.',
  },
  {
    id: 'bal-badi-lafzi',
    domain: 'badi',
    order: 14,
    titleAr: 'المحسنات اللفظية: الجناس، السجع، وردّ العجز على الصدر',
    titleEn: 'Phonetic Ornamentation: Paronomasia (Jinas), Rhymed Prose & Echoing',
    summaryAr:
      'تفصيل المحسنات اللفظية التي تُكسب الكلام جرساً وإيقاعاً رصيناً دون تكلّف: الجناس التام والناقص، السجع وموقعه من القرآن والنثر، ورد العجز على الصدر.',
    summaryEn:
      'Phonetic aesthetics that enrich rhythm naturally: complete and partial Jinas, prose rhyme (Saj’/Fawasil), and terminal-initial echoing.',
    pointsAr: [
      'الجناس: تشابه لفظين في النطق واختلافهما في المعنى. فإن اتفقا في نوع الحروف وعددها وشكلها وترتيبها فهو الجناس التام (مثل ﴿وَيَوْمَ تَقُومُ السَّاعَةُ يُقْسِمُ الْمُجْرِمُونَ مَا لَبِثُوا غَيْرَ سَاعَةٍ﴾ [الروم: ٥٥]).',
      'وإن اختلف اللفظان في واحد من الأربعة (النوع، أو الهيئة والحركات، أو العدد، أو الترتيب) فهو الجناس غير التام (الناقص)، مثل ﴿فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ۝ وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ﴾ [الضحى: ٩–١٠]، وقول أبي تمام: «السيفُ أصدقُ أنباءً من الكتبِ * في حدِّهِ الحدُّ بين الجِدِّ واللّعِبِ»، وحديث: «اتقوا الظلم فإن الظلم ظلمات».',
      'السجع: توافق الفاصلتين في الحرف الأخير من النثر (ويحترز أهل العلم عن تسمية آي القرآن «سجعاً» تأدباً وإنما يسمونها «الفواصل» لأن القرآن معجز بنظمه غير متكلف كسجع الكهان المذموم في الحديث الصحيح).',
      'أجود السجع ما تساوت فقراته وارتبط بالحجة دون إقحام، وأقسامه ثلاثة: المطرف، والمرصع، والمتوازي؛ وشرط جماله استسلام الفواصل للمعنى لا استعباد المعنى للفاصلة.',
      'ردّ العجز على الصدر: أن يُجعل أحد اللفظين المكررين أو المتجانسين في أول الفقرة أو البيت والآخر في آخره، نحو قوله تعالى: ﴿وَتَخْشَى النَّاسَ وَاللَّهُ أَحَقُّ أَن تَخْشَاهُ﴾ [الأحزاب: ٣٧].',
    ],
    pointsEn: [
      'Complete Jinas matches letters, order, count, and vowels across different meanings (Ar-Rum: 55).',
      'Partial Jinas varies one phonetic feature, as in Ad-Duha: 9–10 (“taqhar / tanhar”) and Abu Tammam’s famous verse.',
      'Scholars call Quranic verse endings “Fawasil” rather than “Saj’” out of reverence and to distinguish inspired clarity from forced rhyme.',
      'Radd al-’Ajuz ala al-Sadr echoes a key root word at both beginning and end of a clause (Al-Ahzab: 37).',
    ],
    sourceNoteAr: 'الإيضاح للقزويني (البديع اللفظي)، المعترك للأقران للسيوطي، الإتقان في علوم القرآن.',
    sourceNoteEn: 'Al-Idah (Verbal Badi’); al-Itqan fi Ulum al-Quran (al-Suyuti).',
  },
];

// ============================================================================
// 4. المراجع المعتمدة في علم البلاغة والتفسير والبيان النبوي
// ============================================================================
export const BALAGHAH_REFERENCES: BalaghahReferenceBook[] = [
  {
    id: 'ref-jurjani-dalail',
    category: 'balaghah_books',
    titleAr: 'دلائل الإعجاز في علم المعاني',
    titleEn: 'Dala’il al-I’jaz (Proofs of Inimitability)',
    authorAr: 'الإمام عبد القاهر الجرجاني (ت ٤٧١ هـ)',
    authorEn: 'Imam Abd al-Qahir al-Jurjani (d. 471 AH)',
    roleAr:
      'أصل علم المعاني ونظرية النظم القرآني؛ قرّر فيه أن الإعجاز راجع إلى توخي معاني النحو في تركيب الكلام.',
    roleEn: 'Foundational masterpiece on Ilm al-Ma’ani and syntactic coherence (Nazm).',
  },
  {
    id: 'ref-jurjani-asrar',
    category: 'balaghah_books',
    titleAr: 'أسرار البلاغة في علم البيان',
    titleEn: 'Asrar al-Balaghah (Secrets of Rhetoric)',
    authorAr: 'الإمام عبد القاهر الجرجاني (ت ٤٧١ هـ)',
    authorEn: 'Imam Abd al-Qahir al-Jurjani (d. 471 AH)',
    roleAr:
      'المصدر الأساس في تحليل التشبيه والتمثيل والاستعارة والمجاز العقلي والكشف عن الدلالات النفسية والفنية.',
    roleEn: 'Classic analytical treatise on simile, metaphor, and imaginative tropes.',
  },
  {
    id: 'ref-sakkaki-miftah',
    category: 'balaghah_books',
    titleAr: 'مفتاح العلوم',
    titleEn: 'Miftah al-’Ulum (Key to the Sciences)',
    authorAr: 'الإمام أبو يعقوب يوسف السكاكي (ت ٦٢٦ هـ)',
    authorEn: 'Imam Abu Ya’qub al-Sakkaki (d. 626 AH)',
    roleAr:
      'أول كتاب جمع الصرف والنحو وعلمي المعاني والبيان في نسق تعليمي منضبط حُدّدت فيه المصطلحات والتعاريف.',
    roleEn: 'Codified rhetoric into structured chapters alongside grammar and morphology.',
  },
  {
    id: 'ref-qazwini-idah',
    category: 'balaghah_books',
    titleAr: 'الإيضاح في علوم البلاغة وتلخيص المفتاح',
    titleEn: 'Al-Idah fi Ulum al-Balaghah & Talkhis al-Miftah',
    authorAr: 'الإمام جلال الدين الخطيب القزويني (ت ٧٣٩ هـ)',
    authorEn: 'Al-Khatib al-Qazwini (d. 739 AH)',
    roleAr:
      'العمدة التعليمية المقررة التي أقرّت تبويب علوم البلاغة الثلاثة (المعاني والبيان والبديع) وعليها شروح المفسرين والعلماء.',
    roleEn: 'Standard classical curriculum establishing the tripartite division of Balaghah.',
  },
  {
    id: 'ref-alawi-tiraz',
    category: 'balaghah_books',
    titleAr: 'الطراز لأسرار البلاغة وعلوم حقائق الإعجاز',
    titleEn: 'Al-Tiraz li-Asrar al-Balaghah',
    authorAr: 'الإمام يحيى بن حمزة العلوي (ت ٧٤٩ هـ)',
    authorEn: 'Yahya ibn Hamzah al-Alawi (d. 749 AH)',
    roleAr:
      'موسوعة بلاغية معمّقة مستوعبة لأقوال المتقدمين ومقارنات الإعجاز البياني في القرآن والسنة.',
    roleEn: 'Encyclopedic classical synthesis examining rhetorical subtleties in scripture.',
  },
  {
    id: 'ref-hashimi-jarim',
    category: 'balaghah_books',
    titleAr: 'جواهر البلاغة (أحمد الهاشمي) والبلاغة الواضحة (الجارم وأمين)',
    titleEn: 'Jawahir al-Balaghah & Al-Balaghah al-Wadihah',
    authorAr: 'السيد أحمد الهاشمي (ت ١٣٦٢ هـ) · علي الجارم ومصطفى أمين',
    authorEn: 'Al-Hashimi; Ali al-Jarim & Mustafa Amin',
    roleAr:
      'أشهر المراجع الحديثة الميسرة التي قرّبت أبواب «الإيضاح» و«المفتاح» بالتدريبات والجداول التطبيقية لطلاب العلم.',
    roleEn: 'Leading modern pedagogical textbooks organizing classical chapters with clear exercises.',
  },
  {
    id: 'ref-bal-kashshaf',
    category: 'tafsir',
    titleAr: 'الكشاف عن حقائق غوامض التنزيل',
    titleEn: 'Al-Kashshaf (Rhetorical Exegesis)',
    authorAr: 'أبو القاسم محمود بن عمر الزمخشري (ت ٥٣٨ هـ)',
    authorEn: 'Al-Zamakhshari (d. 538 AH)',
    roleAr:
      'عماد التفاسير البلاغية في الكشف عن لطائف النظم والمعاني والبيان في القرآن (مع تنبيه أهل السنة على مسائله الاعتزالية في باب الصفات).',
    roleEn: 'Premier rhetorical Quranic commentary (noted by Sunni scholars for doctrinal caution alongside rhetorical mastery).',
  },
  {
    id: 'ref-bal-tabari',
    category: 'tafsir',
    titleAr: 'جامع البيان عن تأويل آي القرآن (تفسير الطبري)',
    titleEn: 'Tafsir al-Tabari (Jami’ al-Bayan)',
    authorAr: 'الإمام محمد بن جرير الطبري (ت ٣١٠ هـ)',
    authorEn: 'Imam Ibn Jarir al-Tabari (d. 310 AH)',
    roleAr:
      'إمام التفسير بالمأثور وشيخ المفسرين؛ يجمع الروايات المسندة مع تحرير معاني اللغة ومجاز كلام العرب.',
    roleEn: 'Foundational narration-based tafsir grounding meanings in classical Arabic idiom.',
  },
  {
    id: 'ref-bal-ibnkathir',
    category: 'tafsir',
    titleAr: 'تفسير القرآن العظيم',
    titleEn: 'Tafsir Ibn Kathir',
    authorAr: 'الحافظ عماد الدين إسماعيل بن كثير (ت ٧٧٤ هـ)',
    authorEn: 'Al-Hafiz Ibn Kathir (d. 774 AH)',
    roleAr:
      'أصح تفاسير الأثر في ربط القرآن بالقرآن وصحيح السنة وتقرير المقاصد الشرعية والتربوية للآيات.',
    roleEn: 'Foremost Hadith-grounded commentary explaining Quran through Quran and authentic Sunnah.',
  },
  {
    id: 'ref-bal-qurtubi-ashur',
    category: 'tafsir',
    titleAr: 'الجامع لأحكام القرآن (القرطبي) والتحرير والتنوير (ابن عاشور)',
    titleEn: 'Al-Jami’ li-Ahkam al-Quran & Al-Tahrir wal-Tanwir',
    authorAr: 'الإمام القرطبي (ت ٦٧١ هـ) · الإمام محمد الطاهر بن عاشور (ت ١٣٩٣ هـ)',
    authorEn: 'Imam al-Qurtubi & Imam Ibn Ashur',
    roleAr:
      'أصلان جليلان في الجمع بين البيان اللغوي والأحكام والوقوف على مقاصد النظم والخطاب القرآني.',
    roleEn: 'Masterworks bridging linguistic elegance, legal insights, and structural coherence.',
  },
  {
    id: 'ref-bal-sahihain',
    category: 'hadith',
    titleAr: 'الجامع المسند الصحيح (البخاري) والمسند الصحيح (مسلم)',
    titleEn: 'Sahih al-Bukhari & Sahih Muslim',
    authorAr: 'الإمام البخاري (ت ٢٥٦ هـ) · الإمام مسلم (ت ٢٦١ هـ)',
    authorEn: 'Imam al-Bukhari & Imam Muslim',
    roleAr:
      'المصدران الموثقان للأحاديث النبوية المذكورة بأرقامها الدقيقة في قسم الشواهد النبوية.',
    roleEn: 'Primary verified collections supplying exact authenticated Prophetic texts and numbering.',
  },
  {
    id: 'ref-bal-majazat',
    category: 'hadith',
    titleAr: 'المجازات النبوية وفتح الباري (ابن حجر) وشرح مسلم (النووي)',
    titleEn: 'Al-Majazat al-Nabawiyyah, Fath al-Bari & Sharh Muslim',
    authorAr: 'الشريف الرضي · الحافظ ابن حجر العسقلاني · الإمام النووي',
    authorEn: 'Al-Sharif al-Radi; Ibn Hajar al-Asqalani; al-Nawawi',
    roleAr:
      'أمهات شروح البيان النبوي وتخريج استعارات الأحاديث وتشبيهاتها وأسرار «جوامع الكلم».',
    roleEn: 'Key commentaries analyzing the metaphors, similes, and concise eloquence of Hadith.',
  },
  {
    id: 'ref-bal-uqud',
    category: 'balaghah_mutun',
    titleAr: 'عقود الجمان في علم المعاني والبيان',
    titleEn: 'Uqud al-Juman (Versified Compendium of Balaghah)',
    authorAr: 'الإمام جلال الدين عبد الرحمن السيوطي (ت ٩١١ هـ)',
    authorEn: 'Imam Jalal al-Din al-Suyuti (d. 911 AH)',
    roleAr:
      'ألفية بلاغية جامعة نظم فيها الإمام السيوطي «تلخيص المفتاح» مع زيادات مهمة في الفصاحة والبديع.',
    roleEn: '1,000-verse poetic rendition of al-Qazwini’s Talkhis with key scholarly additions.',
  },
  {
    id: 'ref-bal-jawhar',
    category: 'balaghah_mutun',
    titleAr: 'الجوهر المكنون في صدف الثلاثة فنون',
    titleEn: 'Al-Jawhar al-Maknun (The Hidden Pearl)',
    authorAr: 'الإمام عبد الرحمن الأخضري (ت ٩٨٣ هـ)',
    authorEn: 'Imam Abd al-Rahman al-Akhdari (d. 983 AH)',
    roleAr:
      'أشهر منظومة بلاغية معتمدة في المعاهد العلمية والأزهرية لحفظ قواعد المعاني والبيان والبديع.',
    roleEn: 'Celebrated didactic poem memorized across traditional seminaries for all three rhetorical branches.',
  },
];

// ============================================================================
// 5. بنك الاختبارات العلمية في علم البلاغة
// ============================================================================
export const BALAGHAH_QUIZ_QUESTIONS: BalaghahQuizQuestion[] = [
  {
    id: 'balq-1',
    domain: 'intro',
    questionAr: 'ما الحدّ الصحيح للبلاغة عند الخطيب القزويني وأهل المعاني؟',
    questionEn: 'What is the classical definition of Balaghah according to al-Qazwini?',
    optionsAr: [
      'مطابقة الكلام لمقتضى الحال مع فصاحته',
      'كثرة السجع والجناس في كل جملة',
      'استعمال الألفاظ الغريبة المهجورة',
      'إعراب أواخر الكلم فقط',
    ],
    optionsEn: [
      'Fasih speech suited precisely to the context (muqtada al-hal)',
      'Heavy use of rhyme in every clause',
      'Choosing obscure archaic words',
      'Case endings of words alone',
    ],
    correctIndex: 0,
    explanationAr:
      'البلاغة في الكلام هي مطابقته لمقتضى الحال مع فصاحته، أي اختيار التركيب المناسب لحال السامع والمقام.',
    explanationEn:
      'Balaghah combines linguistic purity (fasahah) with exact alignment to situational context.',
  },
  {
    id: 'balq-2',
    domain: 'maani',
    questionAr: 'في قوله تعالى ﴿قَالُوا رَبُّنَا يَعْلَمُ إِنَّا إِلَيْكُمْ لَمُرْسَلُونَ﴾، ما ضرب الخبر هنا؟',
    questionEn: 'In “Our Lord knows that we are indeed messengers to you” (Ya-Sin: 16), which khabar degree is used?',
    optionsAr: [
      'الخبر الابتدائي لخلوّه من التوكيد',
      'الخبر الإنكاري لتعدّد المؤكدات في وجه المنكرين',
      'إنشاء طلبي للتمني',
      'تورية لفظية',
    ],
    optionsEn: [
      'Ibtida’i (unemphatic)',
      'Inkari (multiple emphasis markers addressing denial)',
      'Requestive wishing',
      'Double entendre',
    ],
    correctIndex: 1,
    explanationAr:
      'اجتمعت عدة مؤكدات («ربنا يعلم» + «إنّ» + «اللام» + الجملة الاسمية) لأن القوم قابلوا الرسل بالتكذيب والإنكار الشديد.',
    explanationEn:
      'Multiple emphasis layers are stacked because the audience actively rejected the message.',
  },
  {
    id: 'balq-3',
    domain: 'maani',
    questionAr: 'بأيّ طريق من طرق القصر جاء حديث: «لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ»؟',
    questionEn: 'Which Qasr tool defines true strength in the famous hadith on controlling anger?',
    optionsAr: [
      'النفي والاستثناء فقط',
      'تقديم المفعول به',
      'أداة الحصر «إنما» (مع نفي ما قبلها)',
      'العطف بـ«لا» النافية',
    ],
    optionsEn: [
      'Negation + exception alone',
      'Fronting an object',
      'The restriction particle “innama” (preceded by negation)',
      'Conjunction with “la”',
    ],
    correctIndex: 2,
    explanationAr:
      'قُصر مفهوم الشدة الحقيقية على ملك النفس عند الغضب بأداة «إنما» بعد إبطال التصور الظاهري بـ«ليس».',
    explanationEn:
      '“Innama” restricts true strength to self-control after negating physical wrestling prowess.',
  },
  {
    id: 'balq-4',
    domain: 'bayan',
    questionAr: 'في قوله تعالى ﴿وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ﴾، ما نوع الصورة في إضافة الجناح إلى الذل؟',
    questionEn: 'What rhetorical trope appears in “Lower the wing of humility” (Al-Isra: 24)?',
    optionsAr: [
      'استعارة مكنية (شُبّه الذل بالطائر وحُذف وأُثبت لازمه الجناح)',
      'تشبيه مفصل بأداة الكاف',
      'جناس تام بين لفظين',
      'سجع مرصّع',
    ],
    optionsEn: [
      'Implicit metaphor (Isti’arah Makniyyah) giving humility a bird’s wing',
      'Explicit simile with “like”',
      'Complete paronomasia',
      'Parallel rhyme',
    ],
    correctIndex: 0,
    explanationAr:
      'استعارة مكنية وتخييلية كما قرّره الزمخشري والقزويني؛ شُبّه الذل بطائر وحُذف المشبه به ورُمز له بلوازمه وهو الجناح.',
    explanationEn:
      'Humility is implicitly likened to a bird whose lowered wing symbolizes tender care.',
  },
  {
    id: 'balq-5',
    domain: 'bayan',
    questionAr: 'ما العلاقة في المجاز المرسل في قوله تعالى ﴿فَتَحْرِيرُ رَقَبَةٍ مُّؤْمِنَةٍ﴾؟',
    questionEn: 'Which Majaz Mursal relation governs “freeing a believing neck” (An-Nisa: 92)?',
    optionsAr: [
      'العلاقة الكلية',
      'العلاقة الجزئية (إطلاق الجزء وإرادة الإنسان الكامل)',
      'العلاقة الزمانية',
      'علاقة السببية',
    ],
    optionsEn: [
      'Whole-for-part',
      'Part-for-whole (naming the neck to signify the whole person)',
      'Temporal relation',
      'Causal relation',
    ],
    correctIndex: 1,
    explanationAr:
      'أطلق الجزء («رقبة») وأراد الكل («الإنسان المملوك») لأن الرقبة موضع الغُلّ والرقّ في العتق.',
    explanationEn:
      'The part (“neck”) denotes the whole person being emancipated.',
  },
  {
    id: 'balq-6',
    domain: 'bayan',
    questionAr: 'ما الفرق الجوهري بين الكناية والمجاز عند البلاغيين؟',
    questionEn: 'What is the essential difference between Kinayah and Majaz?',
    optionsAr: [
      'الكناية لا تُستعمل في النثر أبداً',
      'الكناية يجوز معها إرادة المعنى الأصلي مع اللازم، أما المجاز ففيه قرينة تمنع إرادة المعنى الحقيقي',
      'المجاز خاص بالشعر الجاهلي فقط',
      'لا فرق بينهما إطلاقاً',
    ],
    optionsEn: [
      'Kinayah never appears in prose',
      'Kinayah allows the literal sense alongside the implied meaning; Majaz excludes literal sense via a contextual clue',
      'Majaz is only for pre-Islamic poetry',
      'There is no difference',
    ],
    correctIndex: 1,
    explanationAr:
      'في قولهم «فلان كثير الرماد» يصح أن يكون رماده كثيراً حقيقةً، بخلاف «رأيت أسداً يرمي بالسهام» حيث تمنع القرينة إرادة الأسد الحقيقي.',
    explanationEn:
      'Kinayah preserves literal plausibility (“abundant ashes”) while pointing to an implied trait (generosity).',
  },
  {
    id: 'balq-7',
    domain: 'badi',
    questionAr: 'ما المحسّن البديعي اللفظي في قوله تعالى ﴿وَيَوْمَ تَقُومُ السَّاعَةُ يُقْسِمُ الْمُجْرِمُونَ مَا لَبِثُوا غَيْرَ سَاعَةٍ﴾؟',
    questionEn: 'Which phonetic ornament graces “the Hour... an hour” in Surah Ar-Rum: 55?',
    optionsAr: [
      'الجناس الناقص',
      'الجناس التام (اتفاق اللفظين نطقاً واختلافهما معنىً)',
      'طباق السلب',
      'حسن التعليل',
    ],
    optionsEn: [
      'Partial paronomasia',
      'Complete paronomasia (Jinas Tamm)',
      'Polarity antithesis',
      'Poetic etiology',
    ],
    correctIndex: 1,
    explanationAr:
      'لفظ «الساعة» الأولى يعني يوم القيامة و«ساعة» الثانية تعني المدة اليسيرة من الوقت، فاتفق اللفظان في الحروف والشكل مع اختلاف المعنى.',
    explanationEn:
      'Identical form across “Day of Judgment” and “brief hour” exemplifies complete Jinas.',
  },
  {
    id: 'balq-8',
    domain: 'badi',
    questionAr: 'ما المحسّن المعنوي في الحديث الصحيح: «حُفَّتِ الْجَنَّةُ بِالْمَكَارِهِ، وَحُفَّتِ النَّارُ بِالشَّهَوَاتِ»؟',
    questionEn: 'Which semantic device structures “Paradise is surrounded by hardships, and Hellfire by desires”?',
    optionsAr: [
      'المقابلة (ترتيب ضدّين مقابل ضدّين)',
      'السجع المتوازي',
      'التورية',
      'المجاز المرسل بالكلية',
    ],
    optionsEn: [
      'Muqabalah (ordered multi-term contrast)',
      'Parallel rhyme',
      'Double entendre',
      'Whole-for-part metonymy',
    ],
    correctIndex: 0,
    explanationAr:
      'قوبلت «الجنة والمكاره» بـ«النار والشهوات» على الترتيب المحكم، وهي من أبدع شواهد المقابلة في السنة النبوية.',
    explanationEn:
      'Pairs Paradise/hardships cleanly against Hellfire/desires in exact symmetric contrast.',
  },
];

// ============================================================================
// Pure Search & Filter Helpers (Unit-tested independently)
// ============================================================================
export function filterBalaghahChapters(
  chapters: BalaghahChapter[],
  domainFilter: 'all' | BalaghahDomain,
  query: string
): BalaghahChapter[] {
  const q = query.trim().toLowerCase();
  return chapters.filter((ch) => {
    if (domainFilter !== 'all' && ch.domain !== domainFilter) return false;
    if (!q) return true;
    const tableText = ch.table
      ? [
          ch.table.titleAr,
          ch.table.titleEn,
          ...ch.table.rows.map(
            (r) => `${r.col1Ar} ${r.col2Ar} ${r.col3Ar} ${r.col1En} ${r.col2En} ${r.col3En}`
          ),
        ].join(' ')
      : '';
    const hay = [
      ch.titleAr,
      ch.titleEn,
      ch.summaryAr,
      ch.summaryEn,
      ...ch.pointsAr,
      ...ch.pointsEn,
      ch.sourceNoteAr,
      ch.sourceNoteEn,
      tableText,
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function filterBalaghahVerses(
  verses: BalaghahVerse[],
  domainFilter: 'all' | BalaghahEvidenceDomain,
  query: string
): BalaghahVerse[] {
  const q = query.trim().toLowerCase();
  return verses.filter((v) => {
    if (domainFilter !== 'all' && v.domain !== domainFilter) return false;
    if (!q) return true;
    const hay = [
      v.surahRefAr,
      v.surahRefEn,
      v.rhetoricTopicAr,
      v.rhetoricTopicEn,
      v.ayahTextAr,
      ...v.tafsirs.map((t) => `${t.scholarAr} ${t.bookAr} ${t.summaryAr} ${t.summaryEn}`),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function filterBalaghahHadiths(
  hadiths: BalaghahHadith[],
  domainFilter: 'all' | BalaghahEvidenceDomain,
  query: string
): BalaghahHadith[] {
  const q = query.trim().toLowerCase();
  return hadiths.filter((h) => {
    if (domainFilter !== 'all' && h.domain !== domainFilter) return false;
    if (!q) return true;
    const hay = [
      h.topicAr,
      h.topicEn,
      h.hadithTextAr,
      h.narratorAr,
      h.sourceAr,
      h.sourceEn,
      h.rhetoricAnalysisAr,
      h.rhetoricAnalysisEn,
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function filterBalaghahReferences(
  refs: BalaghahReferenceBook[],
  query: string
): BalaghahReferenceBook[] {
  const q = query.trim().toLowerCase();
  if (!q) return refs;
  return refs.filter((r) =>
    `${r.titleAr} ${r.titleEn} ${r.authorAr} ${r.authorEn} ${r.roleAr} ${r.roleEn}`
      .toLowerCase()
      .includes(q)
  );
}
