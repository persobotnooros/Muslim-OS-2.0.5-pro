export type NahwGroupId =
  | 'intro_irab'
  | 'verbs'
  | 'marfuat'
  | 'tawabi'
  | 'mansubat'
  | 'makhfudat';

export interface NahwGroupMeta {
  id: NahwGroupId;
  titleAr: string;
  titleEn: string;
  rangeAr: string;
  rangeEn: string;
}

export interface NahwExample {
  sentenceAr: string;
  irabBreakdownAr: string;
  irabBreakdownEn: string;
}

export interface NahwRuleSection {
  id: string;
  subtitleAr: string;
  subtitleEn: string;
  matnQuoteAr: string;
  explanationAr: string;
  explanationEn: string;
  summaryPointsAr: string[];
  summaryPointsEn: string[];
  examples: NahwExample[];
}

export interface NahwChapter {
  id: string;
  order: number;
  groupId: NahwGroupId;
  titleAr: string;
  titleEn: string;
  ajurrumiyyahChapterAr: string;
  ajurrumiyyahChapterEn: string;
  sections: NahwRuleSection[];
}

export interface NahwQuizQuestion {
  id: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export const NAHW_GROUPS: NahwGroupMeta[] = [
  {
    id: 'intro_irab',
    titleAr: 'المقدمات والإعراب',
    titleEn: 'Foundations & I’rab',
    rangeAr: 'الأبواب 1–4',
    rangeEn: 'Ch. 1–4',
  },
  {
    id: 'verbs',
    titleAr: 'الأفعال وعواملها',
    titleEn: 'Verbs & Modifiers',
    rangeAr: 'الباب 5',
    rangeEn: 'Ch. 5',
  },
  {
    id: 'marfuat',
    titleAr: 'مرفوعات الأسماء',
    titleEn: 'Nominatives (Marfu’at)',
    rangeAr: 'الأبواب 6–10',
    rangeEn: 'Ch. 6–10',
  },
  {
    id: 'tawabi',
    titleAr: 'التوابع الأربعة',
    titleEn: 'Followers (Tawabi’)',
    rangeAr: 'الأبواب 11–14',
    rangeEn: 'Ch. 11–14',
  },
  {
    id: 'mansubat',
    titleAr: 'منصوبات الأسماء',
    titleEn: 'Accusatives (Mansubat)',
    rangeAr: 'الأبواب 15–25',
    rangeEn: 'Ch. 15–25',
  },
  {
    id: 'makhfudat',
    titleAr: 'المخفوضات',
    titleEn: 'Genitives (Makhfudat)',
    rangeAr: 'الباب 26',
    rangeEn: 'Ch. 26',
  },
];

export const NAHW_AJURRUMIYYAH_CHAPTERS: NahwChapter[] = [
  {
    id: 'ch01-kalam',
    order: 1,
    groupId: 'intro_irab',
    titleAr: 'باب الكلام وأقسامه وعلامات الاسم والفعل والحرف',
    titleEn: 'Al-Kalam & Signs of Nouns, Verbs, Particles',
    ajurrumiyyahChapterAr: 'الباب 1 — باب الكلام',
    ajurrumiyyahChapterEn: 'Ch. 1 — Al-Kalam',
    sections: [
      {
        id: 'kalam-conditions',
        subtitleAr: 'تعريف الكلام وشروطه الأربعة وأقسامه',
        subtitleEn: 'Definition, Four Conditions & Three Word Classes',
        matnQuoteAr:
          '«الْكَلَامُ: هُوَ اللَّفْظُ الْمُرَكَّبُ، الْمُفِيدُ بِالْوَضْعِ. وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى.»',
        explanationAr:
          'يُشترط في الكلام النحوي أربعة قيود: اللفظ (صوت مشتمل على بعض الحروف الهجائية)، التركيب (كلمتان فأكثر)، الإفادة (يصح السكوت عليها)، والوضع (بالقصد أو بالوضع العربي).',
        explanationEn:
          'Technical speech (Al-Kalam) requires spoken sound (Lafz), two or more words (Murakkab), complete meaning (Mufid), and conventional Arabic usage (Wad’).',
        summaryPointsAr: [
          'الاسم: يدل على معنى في نفسه غير مقترن بزمان.',
          'الفعل: يدل على معنى في نفسه مقترن بزمان (ماضٍ، مضارع، أمر).',
          'الحرف: جاء لمعنى في غيره كحروف الجر والعطف والنفي.',
        ],
        summaryPointsEn: [
          'Ism (Noun): independent meaning with no tense.',
          'Fi’l (Verb): meaning attached to past, present, or command time.',
          'Harf (Particle): meaning realized only with nouns or verbs.',
        ],
        examples: [
          {
            sentenceAr: 'قَامَ زَيْدٌ فِي الْمَسْجِدِ',
            irabBreakdownAr: 'قامَ: فعل ماضٍ مبني على الفتح • زيدٌ: فاعل مرفوع بالضمة (اسم) • في: حرف جر • المسجدِ: اسم مجرور بفي وعلامة جره الكسرة.',
            irabBreakdownEn: 'Qama (past verb), Zaydun (subject noun), fi (preposition), al-masjidi (genitive noun).',
          },
        ],
      },
      {
        id: 'word-signs',
        subtitleAr: 'علامات الاسم والفعل والحرف',
        subtitleEn: 'Identifying Markers for Each Class',
        matnQuoteAr:
          '«فَالِاسْمُ يُعْرَفُ: بِالْخَفْضِ، وَالتَّنْوِينِ، وَدُخُولِ الْأَلِفِ وَاللَّامِ، وَحُرُوفِ الْخَفْضِ وَهِيَ: مِنْ، وَإِلَى، وَعَنْ، وَعَلَى، وَفِي، وَرُبَّ، وَالْبَاءُ، وَالْكَافُ، وَاللَّامُ، وَحُرُوفُ الْقَسَمِ وَهِيَ: الْوَاوُ، وَالْبَاءُ، وَالتَّاءُ. وَالْفِعْلُ يُعْرَفُ بِقَدْ، وَالسِّينِ، وَسَوْفَ، وَتَاءِ التَّأْنِيثِ السَّاكِنَةِ. وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الِاسْمِ وَلَا دَلِيلُ الْفِعْلِ.»',
        explanationAr:
          'يكفي قبول علامة واحدة للتمييز؛ فـ(قد) تدخل على الماضي والمضارع، و(السين وسوف) تختصان بالمضارع، و(تاء التأنيث الساكنة) تختص بالماضي، والحرف علامته عدمية.',
        explanationEn:
          'One valid marker suffices: Khafd, Tanwin, Al-, or prepositions mark nouns; Qad, Sa-, Sawfa, or silent feminine Ta mark verbs; particles accept neither.',
        summaryPointsAr: [
          'التنوين: نون ساكنة تلحق آخر الاسم لفظاً وتفارقه خطاً ووقفاً.',
          'حروف القسم الثلاثة: الواو (واللهِ)، الباء (باللهِ)، التاء (تاللهِ).',
          'الفرق بين السين وسوف: السين للتنفيس القريب وسوف للتسويف البعيد.',
        ],
        summaryPointsEn: [
          'Tanwin is a spoken trailing Nun dropped in writing and pausing.',
          'Oath prepositions are Waw, Ba, and Ta (all govern genitive).',
          'Sa- signals near future; Sawfa signals distant future.',
        ],
        examples: [
          {
            sentenceAr: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ',
            irabBreakdownAr: 'قد: حرف تحقيق مبني على السكون • أفلحَ: فعل ماضٍ مبني على الفتح • المؤمنون: فاعل مرفوع بالواو لأنه جمع مذكر سالم (ومعرَّف بـ أل).',
            irabBreakdownEn: 'Qad verifies past verb Aflaha; Al-Mu’minun is a noun marked by Al-.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch02-irab',
    order: 2,
    groupId: 'intro_irab',
    titleAr: 'باب الإعراب وأقسامه الأربعة',
    titleEn: 'Definition of I’rab & Its Four States',
    ajurrumiyyahChapterAr: 'الباب 2 — باب الإعراب',
    ajurrumiyyahChapterEn: 'Ch. 2 — Al-I’rab',
    sections: [
      {
        id: 'irab-def',
        subtitleAr: 'التغيير اللفظي والتقديري وما يختص به الاسم والفعل',
        subtitleEn: 'Explicit vs. Implied Change & Distribution',
        matnQuoteAr:
          '«الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظًا أَوْ تَقْدِيرًا. وَأَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ، وَنَصْبٌ، وَخَفْضٌ، وَجَزْمٌ. فَلِلْأَسْمَاءِ مِنْ ذَلِكَ الرَّفْعُ وَالنَّصْبُ وَالْخَفْضُ، وَلَا جَزْمَ فِيهَا. وَلِلْأَفْعَالِ مِنْ ذَلِكَ الرَّفْعُ وَالنَّصْبُ وَالْجَزْمُ، وَلَا خَفْضَ فِيهَا.»',
        explanationAr:
          'التغيير اللفظي ما لا يمنع من النطق به مانع، والتقديري يكون إما للتعذر (الألف المقصورة كالفتى)، أو للثقل (الواو والياء كالقاضي ويدعو)، أو لمناسبة ياء المتكلم (غلامي).',
        explanationEn:
          'Explicit inflection is pronounced directly; implied (Taqdiri) occurs due to impossibility (Alif), heaviness (Waw/Ya), or first-person suffix (-i).',
        summaryPointsAr: [
          'المشترك بين الاسم والفعل المضارع: الرفع والنصب.',
          'المختص بالاسم فقط: الخفض (الجر).',
          'المختص بالفعل المضارع فقط: الجزم.',
        ],
        summaryPointsEn: [
          'Shared by nouns and present verbs: Raf’ and Nasb.',
          'Exclusive to nouns: Khafd (genitive).',
          'Exclusive to present verbs: Jazm (jussive).',
        ],
        examples: [
          {
            sentenceAr: 'جَاءَ الْفَتَى وَالْقَاضِي',
            irabBreakdownAr: 'الفتى: فاعل مرفوع بضمة مقدرة للتعذر • القاضي: معطوف مرفوع بضمة مقدرة للثقل.',
            irabBreakdownEn: 'Al-Fata takes implied Damma (impossibility); Al-Qadi takes implied Damma (heaviness).',
          },
        ],
      },
    ],
  },
  {
    id: 'ch03-irab-signs',
    order: 3,
    groupId: 'intro_irab',
    titleAr: 'باب معرفة علامات الإعراب (الأصلية والفرعية)',
    titleEn: 'Markers of Raf’, Nasb, Khafd & Jazm',
    ajurrumiyyahChapterAr: 'الباب 3 — باب معرفة علامات الإعراب',
    ajurrumiyyahChapterEn: 'Ch. 3 — Signs of I’rab',
    sections: [
      {
        id: 'signs-all',
        subtitleAr: 'حصر العلامات: 4 للرفع • 5 للنصب • 3 للخفض • 2 للجزم',
        subtitleEn: 'Exact Count: 4 Raf’ · 5 Nasb · 3 Khafd · 2 Jazm',
        matnQuoteAr:
          '«لِلرَّفْعِ أَرْبَعُ عَلَامَاتٍ: الضَّمَّةُ، وَالْوَاوُ، وَالْأَلِفُ، وَالنُّونُ... وَلِلنَّصْبِ خَمْسُ عَلَامَاتٍ: الْفَتْحَةُ، وَالْأَلِفُ، وَالْكَسْرَةُ، وَالْيَاءُ، وَحَذْفُ النُّونِ... وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٍ: الْكَسْرَةُ، وَالْيَاءُ، وَالْفَتْحَةُ... وَلِلْجَزْمِ عَلَامَتَانِ: السُّكُونُ، وَالْحَذْفُ.»',
        explanationAr:
          'الأصل في الرفع الضمة، وفي النصب الفتحة، وفي الخفض الكسرة، وفي الجزم السكون؛ وما عدا ذلك علامات فرعية تنوب عنها في أبواب محددة (الأسماء الخمسة، المثنى، جمع المذكر السالم، جمع المؤنث السالم، الأفعال الخمسة، الممنوع من الصرف، والفعل المعتل الآخر).',
        explanationEn:
          'Primary signs are Damma, Fatha, Kasra, and Sukun. Secondary signs substitute them in Five Nouns, duals, sound plurals, Five Verbs, diptotes, and weak verbs.',
        summaryPointsAr: [
          'الأسماء الخمسة: أبوك، أخوك، حموك، فوك، ذو مال — تُرفع بالواو وتُنصب بالألف وتُجر بالياء.',
          'الممنوع من الصرف يُخفض بالفتحة نيابة عن الكسرة ما لم يُضف أو تقترن به (أل).',
          'الأفعال الخمسة: كل مضارع اتصلت به ألف الاثنين أو واو الجماعة أو ياء المخاطبة.',
        ],
        summaryPointsEn: [
          'Five Nouns (ab, akh, ham, fu, dhu) inflect via Waw/Alif/Ya.',
          'Diptotes take Fatha in genitive when indefinite and unannexed.',
          'Five Verbs keep Nun in Raf’ and drop Nun in Nasb/Jazm.',
        ],
        examples: [
          {
            sentenceAr: 'إِنَّ أَبَاكَ وَأَخَاكَ مَرَّا بِإِبْرَاهِيمَ',
            irabBreakdownAr: 'أباك: اسم إنّ منصوب بالألف (الأسماء الخمسة) • إبراهيمَ: مجرور بالباء وعلامة جره الفتحة نيابة عن الكسرة (ممنوع من الصرف).',
            irabBreakdownEn: 'Abaka takes Alif in Nasb; Ibrahima takes Fatha in Khafd (diptote).',
          },
        ],
      },
    ],
  },
  {
    id: 'ch04-murabat',
    order: 4,
    groupId: 'intro_irab',
    titleAr: 'فصل: المعربات بالحركات والمعربات بالحروف',
    titleEn: 'Words Inflected by Vowels vs. Letters',
    ajurrumiyyahChapterAr: 'الباب 4 — فصل المعربات',
    ajurrumiyyahChapterEn: 'Ch. 4 — Section on Inflected Classes',
    sections: [
      {
        id: 'murabat-division',
        subtitleAr: 'تقسيم المعربات قسمين واستثناءاتهما الثلاثة',
        subtitleEn: 'Two Divisions & The Three Notable Exceptions',
        matnQuoteAr:
          '«الْمُعْرَبَاتُ قِسْمَانِ: قِسْمٌ يُعْرَبُ بِالْحَرَكَاتِ، وَقِسْمٌ يُعْرَبُ بِالْحُرُوفِ. فَالَّذِي يُعْرَبُ بِالْحَرَكَاتِ أَرْبَعَةُ أَنْوَاعٍ: الِاسْمُ الْمُفْرَدُ، وَجَمْعُ التَّكْسِيرِ، وَجَمْعُ الْمُؤَنَّثِ السَّالِمُ، وَالْفِعْلُ الْمُضَارِعُ الَّذِي لَمْ يَتَّصِلْ بِآخِرِهِ شَيْءٌ.»',
        explanationAr:
          'خرج عن الأصل في المعربات بالحركات ثلاثة أشياء: جمع المؤنث السالم يُنصب بالكسرة، والاسم الذي لا ينصرف يُخفض بالفتحة، والمضارع المعتل الآخر يُجزم بحذف آخره. وأما المعربات بالحروف فأربعة: التثنية، جمع المذكر السالم، الأسماء الخمسة، والأفعال الخمسة.',
        explanationEn:
          'Four classes inflect by vowels (with three exceptions: fem. sound plural Nasb with Kasra, diptote Khafd with Fatha, defective verb Jazm by dropping weak letter). Four classes inflect by letters.',
        summaryPointsAr: [
          'المعربات بالحركات: المفرد، جمع التكسير، جمع المؤنث السالم، المضارع المجرد.',
          'المعربات بالحروف: المثنى، جمع المذكر السالم، الأسماء الخمسة، الأفعال الخمسة.',
          'جمع المؤنث السالم: يُرفع بالضمة ويُنصب ويُخفض بالكسرة.',
        ],
        summaryPointsEn: [
          'By vowels: singular, broken plural, fem. sound plural, plain present verb.',
          'By letters: dual, masc. sound plural, Five Nouns, Five Verbs.',
          'Fem. sound plural uses Kasra for both Nasb and Khafd.',
        ],
        examples: [
          {
            sentenceAr: 'خَلَقَ اللَّهُ السَّمَاوَاتِ وَالْأَرْضَ',
            irabBreakdownAr: 'السماواتِ: مفعول به منصوب وعلامة نصبه الكسرة نيابة عن الفتحة لأنه جمع مؤنث سالم.',
            irabBreakdownEn: 'Al-Samawati is accusative marked by Kasra (sound feminine plural).',
          },
        ],
      },
    ],
  },
  {
    id: 'ch05-afal',
    order: 5,
    groupId: 'verbs',
    titleAr: 'باب الأفعال (ونواصب المضارع وجوازمه)',
    titleEn: 'Verbs, Ten Nawasib & Eighteen Jawazim',
    ajurrumiyyahChapterAr: 'الباب 5 — باب الأفعال',
    ajurrumiyyahChapterEn: 'Ch. 5 — Verbs',
    sections: [
      {
        id: 'verbs-nawasib-jawazim',
        subtitleAr: 'أحكام الماضي والأمر والمضارع وعوامله',
        subtitleEn: 'Past, Imperative, Present, Subjunctive & Jussive',
        matnQuoteAr:
          '«الْأَفْعَالُ ثَلَاثَةٌ: مَاضٍ، وَمُضَارِعٌ، وَأَمْرٌ... فَالْمَاضِي مَفْتُوحُ الْآخِرِ أَبَدًا. وَالْأَمْرُ مَجْزُومٌ أَبَدًا. وَالْمُضَارِعُ مَا كَانَ فِي أَوَّلِهِ إِحْدَى الزَّوَائِدِ الْأَرْبَعِ يَجْمَعُهَا قَوْلُكَ (أَنَيْتُ)، وَهُوَ مَرْفُوعٌ أَبَدًا حَتَّى يَدْخُلَ عَلَيْهِ نَاصِبٌ أَوْ جَازِمٌ.»',
        explanationAr:
          'النواصب عشرة عند ابن آجروم: أنْ، لنْ، إذنْ، كَيْ، لام كي، لام الجحود، حتى، الجواب بالفاء والواو وأو. والجوازم ثمانية عشر: لم، لمّا، ألم، ألمّا، لام الأمر والدعاء، لا في النهي والدعاء، إنْ، ما، من، مهما، إذما، أيّ، متى، أيان، أين، أنى، حيثما، كيفما (وإذا في الشعر خاصة).',
        explanationEn:
          'Ibn Ajurrum enumerates 10 Nawasib particles and 18 Jawazim particles governing either one present verb (lam, la nahiyah...) or two verbs in conditional clauses (in, man, mata...).',
        summaryPointsAr: [
          'أشهر النواصب الظاهرة: أنْ، لنْ، إذنْ، كي.',
          'لام الجحود تُسبق بكون منفي نحو: (ما كانَ اللهُ ليُعذِّبَهم).',
          'من جوازم الفعلين: إنْ، مَن، ما، مهما، متى، أين (الأول فعل الشرط والثاني جوابه).',
        ],
        summaryPointsEn: [
          'Direct Nawasib: an, lan, idhan, kay.',
          'Lam al-Juhud follows negated kana.',
          'Conditional Jawazim govern both protasis and apodosis verbs.',
        ],
        examples: [
          {
            sentenceAr: 'إِنْ تَتَّقُوا اللَّهَ يَجْعَلْ لَكُمْ فُرْقَانًا',
            irabBreakdownAr: 'إنْ: أداة شرط جازمة • تتقوا: فعل الشرط مجزوم بحذف النون • يجعلْ: جواب الشرط مجزوم بالسكون.',
            irabBreakdownEn: 'In governs two verbs: tattaqu (drop Nun) and yaj’al (Sukun).',
          },
        ],
      },
    ],
  },
  {
    id: 'ch06-marfuat-intro',
    order: 6,
    groupId: 'marfuat',
    titleAr: 'باب مرفوعات الأسماء (تعداد السبعة)',
    titleEn: 'Overview of the Seven Nominative Nouns',
    ajurrumiyyahChapterAr: 'الباب 6 — باب مرفوعات الأسماء',
    ajurrumiyyahChapterEn: 'Ch. 6 — Nominative Nouns List',
    sections: [
      {
        id: 'seven-marfuat',
        subtitleAr: 'حصر مرفوعات الأسماء في سبعة أبواب',
        subtitleEn: 'Enumeration of All Seven Categories',
        matnQuoteAr:
          '«الْمَرْفُوعَاتُ سَبْعَةٌ وَهِيَ: الْفَاعِلُ، وَالْمَفْعُولُ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ، وَالْمُبْتَدَأُ وَخَبَرُهُ، وَاسْمُ كَانَ وَأَخَوَاتِهَا، وَخَبَرُ إِنَّ وَأَخَوَاتِهَا، وَالتَّابِعُ لِلْمَرْفُوعِ وَهُوَ أَرْبَعَةُ أَشْيَاءَ: النَّعْتُ، وَالْعَطْفُ، وَالتَّوْكِيدُ، وَالْبَدَلُ.»',
        explanationAr:
          'يدخل في هذا الإجمال أصول الجملة الفعلية والاسمية وما يلحق بهما من النواسخ والتوابع، ثم يفصّل المصنف كل باب على حدة بالترتيب.',
        explanationEn:
          'This chapter maps the seven nominative slots across verbal and nominal clauses before treating each in its own dedicated chapter.',
        summaryPointsAr: [
          'مرفوعات الجملة الفعلية: الفاعل ونائب الفاعل.',
          'مرفوعات الجملة الاسمية ونواسخها: المبتدأ، الخبر، اسم كان، خبر إنّ.',
          'التابع للمرفوع: النعت، العطف، التوكيد، البدل.',
        ],
        summaryPointsEn: [
          'Verbal slots: subject (Fa’il) and deputy subject.',
          'Nominal slots: topic, predicate, Kana-subject, Inna-predicate.',
          'Followers: adjective, conjunction, emphasis, apposition.',
        ],
        examples: [
          {
            sentenceAr: 'جَاءَ الطَّالِبُ الْمُجْتَهِدُ نَفْسُهُ',
            irabBreakdownAr: 'الطالبُ: فاعل مرفوع بالضمة • المجتهدُ: نعت مرفوع • نفسُه: توكيد معنوي مرفوع بالضمة.',
            irabBreakdownEn: 'Al-Talibu (subject), al-mujtahidu (adjective), nafsuhu (emphasis) are all nominative.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch07-fail',
    order: 7,
    groupId: 'marfuat',
    titleAr: 'باب الفاعل (الظاهر والمضمر)',
    titleEn: 'The Subject (Al-Fa’il): Apparent & Pronoun',
    ajurrumiyyahChapterAr: 'الباب 7 — باب الفاعل',
    ajurrumiyyahChapterEn: 'Ch. 7 — Al-Fa’il',
    sections: [
      {
        id: 'fail-rules',
        subtitleAr: 'تعريف الفاعل وأقسامه الظاهرة والمضمرة الاثني عشر',
        subtitleEn: 'Explicit Nouns & Twelve Subject Pronouns',
        matnQuoteAr:
          '«الْفَاعِلُ: هُوَ الِاسْمُ الْمَرْفُوعُ الْمَذْكُورُ قَبْلَهُ فِعْلُهُ. وَهُوَ عَلَى قِسْمَيْنِ: ظَاهِرٌ، وَمُضْمَرٌ... وَالْمُضْمَرُ اثْنَا عَشَرَ نَحْوَ قَوْلِكَ: ضَرَبْتُ، وَضَرَبْنَا، وَضَرَبْتَ، وَضَرَبْتِ، وَضَرَبْتُمَا، وَضَرَبْتُمْ، وَضَرَبْتُنَّ، وَضَرَبَ، وَضَرَبَتْ، وَضَرَبَا، وَضَرَبُوا، وَضَرَبْنَ.»',
        explanationAr:
          'الفاعل يتأخر وجوباً عن فعله؛ فإن تقدّم الاسم صار مبتدأً والجملة بعده خبره. والفعل معه يظل مفرداً ولو كان الفاعل مثنى أو جمعاً (قام الزيدان، قام الزيدون).',
        explanationEn:
          'The subject must follow its verb. If placed first, it becomes a Mubtada. The verb remains singular even before dual or plural apparent subjects.',
        summaryPointsAr: [
          'الفاعل الظاهر: 8 صور (المفرد، المثنى، جمع المذكر/المؤنث/التكسير، الأسماء الخمسة).',
          'الفاعل المضمر: 12 ضميراً (متكلمان، 5 مخاطبين، 5 غائبين).',
          'التاء في (ضربتُ) ضمير متصل فاعل؛ أما في (ضربَتْ) فحرف تأنيث لا محل له.',
        ],
        summaryPointsEn: [
          '8 apparent noun forms across singular, dual, and plural.',
          '12 attached or hidden pronouns across 1st, 2nd, and 3rd person.',
          'Voweled -tu/-ta/-ti are subject pronouns; silent -t marks femininity.',
        ],
        examples: [
          {
            sentenceAr: 'قَامَ الزَّيْدَانِ وَقَامُوا',
            irabBreakdownAr: 'الزيدانِ: فاعل مرفوع بالألف (مثنى) • والواو في (قاموا): ضمير متصل مبني على السكون في محل رفع فاعل.',
            irabBreakdownEn: 'Al-Zaydani is apparent dual subject; Waw in qamu is attached pronoun subject.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch08-naib-fail',
    order: 8,
    groupId: 'marfuat',
    titleAr: 'باب المفعول الذي لم يُسمَّ فاعله (نائب الفاعل)',
    titleEn: 'The Deputy Subject (Passive Voice)',
    ajurrumiyyahChapterAr: 'الباب 8 — باب نائب الفاعل',
    ajurrumiyyahChapterEn: 'Ch. 8 — Deputy Subject',
    sections: [
      {
        id: 'passive-rules',
        subtitleAr: 'صياغة المبني للمجهول في الماضي والمضارع',
        subtitleEn: 'Forming Passive Past & Present Verbs',
        matnQuoteAr:
          '«وَهُوَ الِاسْمُ الْمَرْفُوعُ الَّذِي لَمْ يُذْكَرْ مَعَهُ فَاعِلُهُ. فَإِنْ كَانَ الْفِعْلُ مَاضِيًا ضُمَّ أَوَّلُهُ وَكُسِرَ مَا قَبْلَ آخِرِهِ، وَإِنْ كَانَ مُضَارِعًا ضُمَّ أَوَّلُهُ وَفُتِحَ مَا قَبْلَ آخِرِهِ.»',
        explanationAr:
          'إذا حُذف الفاعل (لعلم به، أو جهله، أو إيجاز، أو خوف)، أقيم المفعول به مقامه فأخذ حكمه في الرفع ويُسمّى نائب الفاعل، وهو ظاهر ومضمر اثنا عشر كالفاعل.',
        explanationEn:
          'When the subject is omitted, the direct object steps in as nominative deputy subject. Past passive takes Damma+Kasra; present passive takes Damma+Fatha.',
        summaryPointsAr: [
          'الماضي المبني للمجهول: يُضمّ أوله ويُكسر ما قبل آخره (ضُرِبَ، أُكْرِمَ).',
          'المضارع المبني للمجهول: يُضمّ أوله ويُفتح ما قبل آخره (يُضْرَبُ، يُكْرَمُ).',
          'ينوب عن الفاعل المفعول به، أو الجار والمجرور، أو الظرف، أو المصدر عند عدم المفعول.',
        ],
        summaryPointsEn: [
          'Past passive: duriba / ukrima (u–i pattern).',
          'Present passive: yudrabu / yukramu (u–a pattern).',
          'Takes the same 12 pronoun patterns as Fa’il.',
        ],
        examples: [
          {
            sentenceAr: 'وَقُضِيَ الْأَمْرُ • يُعْرَفُ الْمُجْرِمُونَ بِسِيمَاهُمْ',
            irabBreakdownAr: 'الأمرُ: نائب فاعل مرفوع بالضمة • المجرمون: نائب فاعل مرفوع بالواو (جمع مذكر سالم).',
            irabBreakdownEn: 'Al-Amru (Damma) and Al-Mujrimun (Waw) act as passive deputy subjects.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch09-mubtada-khabar',
    order: 9,
    groupId: 'marfuat',
    titleAr: 'باب المبتدأ والخبر وأقسامهما',
    titleEn: 'Topic (Mubtada) & Predicate (Khabar)',
    ajurrumiyyahChapterAr: 'الباب 9 — باب المبتدأ والخبر',
    ajurrumiyyahChapterEn: 'Ch. 9 — Mubtada & Khabar',
    sections: [
      {
        id: 'mubtada-khabar-types',
        subtitleAr: 'المبتدأ الظاهر والمضمر، وأنواع الخبر المفرد وغير المفرد',
        subtitleEn: 'Apparent/Pronoun Topic & Four Types of Non-Single Predicate',
        matnQuoteAr:
          '«الْمُبْتَدَأُ هُوَ الِاسْمُ الْمَرْفُوعُ الْعَارِي عَنِ الْعَوَامِلِ اللَّفْظِيَّةِ. وَالْخَبَرُ هُوَ الِاسْمُ الْمَرْفُوعُ الْمُسْنَدُ إِلَيْهِ... وَالْخَبَرُ قِسْمَانِ: مُفْرَدٌ، وَغَيْرُ مُفْرَدٍ... وَغَيْرُ الْمُفْرَدِ أَرْبَعَةُ أَشْيَاءَ: الْجَارُّ وَالْمَجْرُورُ، وَالظَّرْفُ، وَالْفِعْلُ مَعَ فَاعِلِهِ، وَالْمُبْتَدَأُ مَعَ خَبَرِهِ.»',
        explanationAr:
          'الضمير المنفصل المرفوع اثنا عشر (أنا، نحن، أنتَ، أنتِ، أنتما، أنتم، أنتن، هو، هي، هما، هم، هن). ويُشترط في الجملة الخبرية رابط يعود على المبتدأ.',
        explanationEn:
          'Mubtada is free from verbal governors and may be an apparent noun or one of 12 independent pronouns. Khabar is either single-word (Mufrad) or non-single (prepositional phrase, adverb, verbal clause, or nominal clause).',
        summaryPointsAr: [
          'المبتدأ مرفوع بالابتداء (عامل معنوي).',
          'الخبر المفرد هنا: ما ليس جملة ولا شبه جملة (ولو كان مثنى أو جمعاً).',
          'أقسام الخبر غير المفرد: جار ومجرور، ظرف، جملة فعلية، جملة اسمية.',
        ],
        summaryPointsEn: [
          'Mubtada is nominative by virtue of initiation (Ibtida).',
          'Mufrad here means single term (even if dual or plural).',
          'Non-single Khabar comprises semi-sentences or full clauses.',
        ],
        examples: [
          {
            sentenceAr: 'زَيْدٌ فِي الدَّارِ • زَيْدٌ قَامَ أَبُوهُ • زَيْدٌ جَارِيَتُهُ ذَاهِبَةٌ',
            irabBreakdownAr: 'في الدار: شبه جملة في محل رفع خبر • قام أبوه: جملة فعلية خبر • جاريته ذاهبة: جملة اسمية خبر (والهاء رابط).',
            irabBreakdownEn: 'Illustrates prepositional, verbal-clause, and nominal-clause predicates.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch10-nawasikh',
    order: 10,
    groupId: 'marfuat',
    titleAr: 'باب العوامل الداخلة على المبتدأ والخبر (النواسخ)',
    titleEn: 'Modifiers: Kana, Inna & Zanna Sisters',
    ajurrumiyyahChapterAr: 'الباب 10 — النواسخ الثلاثة',
    ajurrumiyyahChapterEn: 'Ch. 10 — Kana, Inna & Zanna',
    sections: [
      {
        id: 'kana-inna-zanna',
        subtitleAr: 'كان وأخواتها • إنَّ وأخواتها • ظننتُ وأخواتها',
        subtitleEn: 'Exact Lists & Governing Rules',
        matnQuoteAr:
          '«فَأَمَّا كَانَ وَأَخَوَاتُهَا فَإِنَّهَا تَرْفَعُ الِاسْمَ وَتَنْصِبُ الْخَبَرَ... وَأَمَّا إِنَّ وَأَخَوَاتُهَا فَإِنَّهَا تَنْصِبُ الِاسْمَ وَتَرْفَعُ الْخَبَرَ... وَأَمَّا ظَنَنْتُ وَأَخَوَاتُهَا فَإِنَّهَا تَنْصِبُ الْمُبْتَدَأَ وَالْخَبَرَ عَلَى أَنَّهُمَا مَفْعُولَانِ لَهَا.»',
        explanationAr:
          'أخوات كان (13): كان، أمسى، أصبح، أضحى، ظل، بات، صار، ليس، ما زال، ما انفك، ما فتئ، ما برح، ما دام. أخوات إنّ (6): إنّ، أنّ، لكنّ، كأنّ، ليت، لعلّ. أخوات ظنّ (10): ظننتُ، حسبتُ، خلتُ، زعمتُ، رأيتُ، علمتُ، وجدتُ، اتخذتُ، جعلتُ، سمعتُ.',
        explanationEn:
          'Kana & 12 sisters raise subject / lower predicate. Inna & 5 sisters lower subject / raise predicate. Zanna & 9 sisters place both into Nasb as two direct objects.',
        summaryPointsAr: [
          'إنَّ وأنّ للتوكيد، لكنّ للاستدراك، كأنّ للتشبيه، ليت للتمني، لعلّ للترجي والتوقع.',
          'ما تصرّف من أخوات كان (يكون، كن، يصبح) يعمل عمل الماضي منها.',
          'ظنّ وحسب وخال وزعم: أفعال رجحان؛ رأى وعلم ووجد: أفعال يقين.',
        ],
        summaryPointsEn: [
          'Inna/Anna (emphasis), Lakinna (contrast), Ka’anna (simile), Layta (wish), La’alla (hope).',
          'Conjugated forms of Kana sisters carry the same governance.',
          'Zanna verbs govern two accusative objects simultaneously.',
        ],
        examples: [
          {
            sentenceAr: 'كَانَ اللَّهُ غَفُورًا رَحِيمًا • ظَنَنْتُ الْأَمْرَ سَهْلًا',
            irabBreakdownAr: 'اللهُ: اسم كان مرفوع • غفوراً: خبر كان منصوب • الأمرَ: مفعول به أول منصوب • سهلاً: مفعول به ثانٍ منصوب.',
            irabBreakdownEn: 'Allahu (Raf’)/Ghafuran (Nasb) after Kana; al-amra & sahlan both Nasb after Zanantu.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch11-nat',
    order: 11,
    groupId: 'tawabi',
    titleAr: 'باب النعت (والمعرفة والنكرة)',
    titleEn: 'Adjective (Na’t), Definite & Indefinite Nouns',
    ajurrumiyyahChapterAr: 'الباب 11 — باب النعت',
    ajurrumiyyahChapterEn: 'Ch. 11 — Al-Na’t',
    sections: [
      {
        id: 'nat-marifah',
        subtitleAr: 'مطابقة النعت للمنعوت وأقسام المعارف الخمسة',
        subtitleEn: 'Agreement Rules & Five Classes of Definite Nouns',
        matnQuoteAr:
          '«النَّعْتُ تَابِعٌ لِلْمَنْعُوتِ فِي رَفْعِهِ وَنَصْبِهِ وَخَفْضِهِ، وَتَعْرِيفِهِ وَتَنْكِيرِهِ... وَالْمَعْرِفَةُ خَمْسَةُ أَشْيَاءَ: الِاسْمُ الْمُضْمَرُ، وَالِاسْمُ الْعَلَمُ، وَالِاسْمُ الْمُبْهَمُ، وَالِاسْمُ الَّذِي فِيهِ الْأَلِفُ وَاللَّامُ، وَمَا أُضِيفَ إِلَى وَاحِدٍ مِنْ هَذِهِ الْأَرْبَعَةِ.»',
        explanationAr:
          'النعت الحقيقي يطابق منعوته في الإعراب والتعريف والتنكير والتذكير والتأنيث والإفراد والتثنية والجمع. والنكرة كل اسم شائع في جنسه لا يختص به واحد دون آخر، وتقريبها: كل ما صلح دخول (أل) عليه.',
        explanationEn:
          'The adjective follows its noun in case and definiteness. Definite nouns in Al-Ajurrumiyyah fall into five classes: pronouns, proper names, demonstratives/relatives, Al-prefixed nouns, and nouns annexed to any of the four.',
        summaryPointsAr: [
          'الاسم المبهم: أسماء الإشارة (هذا، هذه، هؤلاء) والأسماء الموصولة.',
          'أعرف المعارف: لفظ الجلالة، ثم الضمير، ثم العلم.',
          'الإضافة إلى معرفة تكسب النكرة تعريفاً.',
        ],
        summaryPointsEn: [
          'Mubham covers demonstratives like hadha/hadhihi.',
          'Definiteness scale begins with pronouns and proper names.',
          'Constructing Idafah onto a definite noun makes the first definite.',
        ],
        examples: [
          {
            sentenceAr: 'جَاءَ زَيْدٌ الْعَاقِلُ • رَأَيْتُ رَجُلًا صَالِحًا',
            irabBreakdownAr: 'العاقلُ: نعت مرفوع تابع لزيد (معرفة) • صالحاً: نعت منصوب تابع لرجلاً (نكرة).',
            irabBreakdownEn: 'Al-Aqilu matches definite nominative Zaydun; Salihan matches indefinite accusative rajulan.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch12-atf',
    order: 12,
    groupId: 'tawabi',
    titleAr: 'باب العطف وحروفه العشرة',
    titleEn: 'Conjunction (Al-Atf) & Ten Particles',
    ajurrumiyyahChapterAr: 'الباب 12 — باب العطف',
    ajurrumiyyahChapterEn: 'Ch. 12 — Al-Atf',
    sections: [
      {
        id: 'atf-particles',
        subtitleAr: 'حروف العطف العشرة ومعانيها',
        subtitleEn: 'Ten Coordinating Conjunctions',
        matnQuoteAr:
          '«وَحُرُوفُ الْعَطْفِ عَشَرَةٌ وَهِيَ: الْوَاوُ، وَالْفَاءُ، وَثُمَّ، وَأَوْ، وَأَمْ، وَإِمَّا، وَبَلْ، وَلَا، وَلَكِنْ، وَحَتَّى فِي بَعْضِ الْمَوَاضِعِ.»',
        explanationAr:
          'يتبع المعطوفُ المعطوفَ عليه في الرفع والنصب والخفض والجزم (في الأفعال). وتُفيد الواو مطلق الجمع، والفاء الترتيب والتعقيب، وثم الترتيب والتراخي.',
        explanationEn:
          'The conjunct matches the antecedent in all four inflectional states. Waw joins unconditionally; Fa gives immediate sequence; Thumma gives delayed sequence.',
        summaryPointsAr: [
          'أو: للتخيير أو الشك؛ أم: للمعادلة بعد همزة الاستفهام.',
          'بل: للإضراب؛ لا: لإثبات الحكم لما قبلها ونفيه عما بعدها؛ لكنْ: للاستدراك.',
          'حتى: يُعطف بها بشرط أن يكون المعطوف اسماً ظاهراً جزءاً مما قبله.',
        ],
        summaryPointsEn: [
          'Aw (choice/doubt), Am (paired alternative).',
          'Bal (correction), La (negation of second), Lakin (contrast).',
          'Hatta conjoins a visible noun that is part of the antecedent.',
        ],
        examples: [
          {
            sentenceAr: 'قَامَ زَيْدٌ ثُمَّ عَمْرٌو • مَا مَرَرْتُ بِخَالِدٍ لَكِنْ سَعِيدٍ',
            irabBreakdownAr: 'عمروٌ: معطوف على زيد مرفوع بالضمة • سعيدٍ: معطوف على خالد مجرور بالكسرة.',
            irabBreakdownEn: 'Amrun follows nominative Zaydun; Sa’idin follows genitive Khalidin.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch13-tawkid',
    order: 13,
    groupId: 'tawabi',
    titleAr: 'باب التوكيد وألفاظه المعنوية',
    titleEn: 'Emphasis (Al-Tawkid)',
    ajurrumiyyahChapterAr: 'الباب 13 — باب التوكيد',
    ajurrumiyyahChapterEn: 'Ch. 13 — Al-Tawkid',
    sections: [
      {
        id: 'tawkid-words',
        subtitleAr: 'التوكيد المعنوي وألفاظه الأربعة المشهورة',
        subtitleEn: 'Moral Emphasis Words & Pronoun Linkage',
        matnQuoteAr:
          '«التَّوْكِيدُ تَابِعٌ لِلْمُؤَكَّدِ فِي رَفْعِهِ وَنَصْبِهِ وَخَفْضِهِ وَتَعْرِيفِهِ. وَيَكُونُ بِأَلْفَاظٍ مَعْلُومَةٍ وَهِيَ: النَّفْسُ، وَالْعَيْنُ، وَكُلٌّ، وَأَجْمَعُ، وَتَوَابِعُ أَجْمَعَ وَهِيَ: أَكْتَعُ، وَأَبْتَعُ، وَأَبْصَعُ.»',
        explanationAr:
          'يُضاف النفس والعين وكل إلى ضمير يطابق المؤكَّد في الإفراد والتثنية والجمع والتذكير والتأنيث، ولا يؤكَّد بهذا التوكيد إلا المعارف غالباً.',
        explanationEn:
          'Core emphasis nouns (nafs, ayn, kull) attach to a pronoun matching the emphasized definite noun in number and gender; ajma’ is used for totality.',
        summaryPointsAr: [
          'النفس والعين: لدفع توهم المجاز أو غير المقصود.',
          'كلّ وأجمع: لدفع توهم عدم الشمول والعموم.',
          'موافقة التوكيد للمؤكد في الرفع والنصب والجر والتعريف.',
        ],
        summaryPointsEn: [
          'Nafs/Ayn confirm identity itself.',
          'Kull/Ajma’ confirm totality with no exclusion.',
          'Matches antecedent in case and definiteness.',
        ],
        examples: [
          {
            sentenceAr: 'جَاءَ زَيْدٌ نَفْسُهُ • فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ',
            irabBreakdownAr: 'نفسُه: توكيد معنوي مرفوع بالضمة • كلّهم: توكيد أول مرفوع • أجمعون: توكيد ثانٍ مرفوع بالواو.',
            irabBreakdownEn: 'Nafsuhu emphasizes Zaydun; kulluhum and ajma’un emphasize al-mala’ikah.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch14-badal',
    order: 14,
    groupId: 'tawabi',
    titleAr: 'باب البدل وأقسامه الأربعة',
    titleEn: 'Apposition / Substitution (Al-Badal)',
    ajurrumiyyahChapterAr: 'الباب 14 — باب البدل',
    ajurrumiyyahChapterEn: 'Ch. 14 — Al-Badal',
    sections: [
      {
        id: 'badal-four',
        subtitleAr: 'الشيء من الشيء، البعض من الكل، الاشتمال، والغلط',
        subtitleEn: 'Four Classical Categories of Badal',
        matnQuoteAr:
          '«إِذَا أُبْدِلَ اسْمٌ مِنْ اسْمٍ أَوْ فِعْلٌ مِنْ فِعْلٍ تَبِعَهُ فِي جَمِيعِ إِعْرَابِهِ. وَهُوَ عَلَى أَرْبَعَةِ أَقْسَامٍ: بَدَلُ الشَّيْءِ مِنَ الشَّيْءِ، وَبَدَلُ الْبَعْضِ مِنَ الْكُلِّ، وَبَدَلُ الِاشْتِمَالِ، وَبَدَلُ الْغَلَطِ.»',
        explanationAr:
          'البدل هو التابع المقصود بالحكم بلا واسطة بينه وبين متبوعه. ويُشترط في بدل البعض وبدل الاشتمال اتصال ضمير يعود على المبدل منه (ظاهراً أو مقدراً).',
        explanationEn:
          'Badal stands directly as the intended referent without a conjunction. Both part-of-whole and inclusive Badal require a linking pronoun.',
        summaryPointsAr: [
          'بدل مطابق (الكل من الكل): قام زيدٌ أخوكَ.',
          'بدل بعض من كل: أكلتُ الرغيفَ ثلثَهُ.',
          'بدل اشتمال: نفعني زيدٌ علمُهُ.',
          'بدل غلط (لتصحيح اللسان): رأيتُ زيداً الفرسَ.',
        ],
        summaryPointsEn: [
          'Identical: Zayd, your brother.',
          'Part-of-whole: the loaf, a third of it.',
          'Inclusive trait: Zayd, his knowledge.',
          'Slip-of-tongue correction (Ghalat).',
        ],
        examples: [
          {
            sentenceAr: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
            irabBreakdownAr: 'صراطَ (الثانية): بدل مطابق (الشيء من الشيء) من الصراط الأولى منصوب وعلامة نصبه الفتحة.',
            irabBreakdownEn: 'The second Sirata is an identical Badal matching the first in Nasb.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch15-mansubat-intro',
    order: 15,
    groupId: 'mansubat',
    titleAr: 'باب منصوبات الأسماء (تعداد الخمسة عشر)',
    titleEn: 'Overview of the Fifteen Accusatives',
    ajurrumiyyahChapterAr: 'الباب 15 — باب منصوبات الأسماء',
    ajurrumiyyahChapterEn: 'Ch. 15 — Accusative Nouns List',
    sections: [
      {
        id: 'mansubat-15',
        subtitleAr: 'حصر المنصوبات الخمسة عشر في المتن',
        subtitleEn: 'Complete List of All 15 Accusative Positions',
        matnQuoteAr:
          '«الْمَنْصُوبَاتُ خَمْسَةَ عَشَرَ وَهِيَ: الْمَفْعُولُ بِهِ، وَالْمَصْدَرُ، وَظَرْفُ الزَّمَانِ، وَظَرْفُ الْمَكَانِ، وَالْحَالُ، وَالتَّمْيِيزُ، وَالْمُسْتَثْنَى، وَاسْمُ لَا، وَالْمُنَادَى، وَالْمَفْعُولُ مِنْ أَجْلِهِ، وَالْمَفْعُولُ مَعَهُ، وَخَبَرُ كَانَ وَأَخَوَاتِهَا، وَاسْمُ إِنَّ وَأَخَوَاتِهَا، وَالتَّابِعُ لِلْمَنْصُوبِ وَهُوَ أَرْبَعَةُ أَشْيَاءَ: النَّعْتُ، وَالْعَطْفُ، وَالتَّوْكِيدُ، وَالْبَدَلُ.»',
        explanationAr:
          'أورد المصنف رحمه الله الخمسة عشر كلها هنا إجمالاً، وقد سبق خبر كان واسم إنّ والتوابع، وتأتي سائر الأبواب العشرة مفصلةً في الأبواب التالية (16–25).',
        explanationEn:
          'Groups all fifteen accusative positions (including the previously covered Kana-predicate, Inna-subject, and four followers).',
        summaryPointsAr: [
          'المفاعيل الخمسة: المفعول به، المطلق (المصدر)، فيه (الظرفان)، لأجله، معه.',
          'فضلات البيان: الحال، التمييز، المستثنى، اسم لا، المنادى.',
          'ما تقدم ذكره: خبر كان، اسم إنّ، التابع للمنصوب.',
        ],
        summaryPointsEn: [
          'Five objects: direct, cognate, time/place, purpose, accompaniment.',
          'Additional accusatives: Hal, Tamyiz, exception, La-noun, vocative.',
          'Previously covered: Kana predicate, Inna noun, follower of Nasb.',
        ],
        examples: [
          {
            sentenceAr: 'حَفِظَ الطَّالِبُ الْقُرْآنَ حِفْظًا مُتْقَنًا صَبَاحًا',
            irabBreakdownAr: 'القرآنَ: مفعول به • حفظاً: مفعول مطلق • متقناً: نعت منصوب • صباحاً: ظرف زمان منصوب.',
            irabBreakdownEn: 'Shows direct object, cognate accusative, accusative adjective, and time adverb together.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch16-maful-bihi',
    order: 16,
    groupId: 'mansubat',
    titleAr: 'باب المفعول به (الظاهر والمضمر)',
    titleEn: 'The Direct Object (Al-Maf’ul Bihi)',
    ajurrumiyyahChapterAr: 'الباب 16 — باب المفعول به',
    ajurrumiyyahChapterEn: 'Ch. 16 — Al-Maf’ul Bihi',
    sections: [
      {
        id: 'maful-bihi-types',
        subtitleAr: 'المفعول به الظاهر، والمضمر المتصل والمنفصل',
        subtitleEn: 'Apparent Nouns, 12 Attached & 12 Detached Pronouns',
        matnQuoteAr:
          '«وَهُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يَقَعُ بِهِ الْفِعْلُ، نَحْوُ قَوْلِكَ: ضَرَبْتُ زَيْدًا، وَرَكِبْتُ الْفَرَسَ. وَهُوَ قِسْمَانِ: ظَاهِرٌ، وَمُضْمَرٌ... وَالْمُضْمَرُ قِسْمَانِ: مُتَّصِلٌ، وَمُنْفَصِلٌ.»',
        explanationAr:
          'المتصل اثنا عشر (ضربني، ضربنا، ضربك...). والمنفصل اثنا عشر (إيّاي، إيّانا، إيّاك، إيّاكِ، إيّاكما، إيّاكم، إيّاكنّ، إيّاه، إيّاها، إيّاهما، إيّاهم، إيّاهنّ).',
        explanationEn:
          'Divides into apparent nouns and 24 pronoun forms (12 attached to verbs, 12 independent starting with iyya-).',
        summaryPointsAr: [
          'المفعول به يقع عليه فعل الفاعل (لا يعني دائماً التأثر المادي مثل: ما ضربتُ زيداً).',
          'الضمير المنفصل للنصب يُستعمل عند التقديم نحو: ﴿إيّاكَ نعبدُ﴾.',
        ],
        summaryPointsEn: [
          'Independent pronoun iyya- allows fronting the object for exclusivity.',
          'Attached object pronouns: -ni, -na, -ka, -ki, -hu, -ha, etc.',
        ],
        examples: [
          {
            sentenceAr: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
            irabBreakdownAr: 'إيّاكَ: ضمير منفصل مبني في محل نصب مفعول به مقدم (يفيد الحصر والقصر) • نعبدُ: فعل مضارع مرفوع وفاعله مستتر تقديره نحن.',
            irabBreakdownEn: 'Iyyaka is a fronted detached object pronoun conveying exclusivity.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch17-masdar',
    order: 17,
    groupId: 'mansubat',
    titleAr: 'باب المصدر (المفعول المطلق)',
    titleEn: 'The Verbal Noun / Cognate Accusative',
    ajurrumiyyahChapterAr: 'الباب 17 — باب المصدر',
    ajurrumiyyahChapterEn: 'Ch. 17 — Al-Masdar',
    sections: [
      {
        id: 'masdar-lafzi-manawi',
        subtitleAr: 'المفعول المطلق اللفظي والمعنوي',
        subtitleEn: 'Verbal Match vs. Meaning Match',
        matnQuoteAr:
          '«الْمَصْدَرُ: هُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يَجِيءُ ثَالِثًا فِي تَصْرِيفِ الْفِعْلِ... وَهُوَ قِسْمَانِ: لَفْظِيٌّ، وَمَعْنَوِيٌّ. فَإِنْ وَافَقَ لَفْظُهُ لَفْظَ فِعْلِهِ فَهُوَ لَفْظِيٌّ... وَإِنْ وَافَقَ مَعْنَى فِعْلِهِ دُونَ لَفْظِهِ فَهُوَ مَعْنَوِيٌّ.»',
        explanationAr:
          'يُذكر المفعول المطلق لتوكيد الفعل (قتلته قتلاً)، أو بيان نوعه (صرتُ سيراً حسناً)، أو عدده (سجدتُ سجدتين).',
        explanationEn:
          'Third principal part of a verb (past → present → masdar). Matches either both wording and meaning (Lafzi) or meaning only (Ma’nawi, like jalastu qu’udan).',
        summaryPointsAr: [
          'لفظي: يوافق لفظ الفعل نحو: قتلتُه قتلاً / قرأتُ قراءةً.',
          'معنوي: يوافق المعنى فقط نحو: جلستُ قعوداً، وقمتُ وقوفاً.',
        ],
        summaryPointsEn: [
          'Lafzi repeats the verb root.',
          'Ma’nawi uses a synonymous verbal noun.',
        ],
        examples: [
          {
            sentenceAr: 'وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا',
            irabBreakdownAr: 'تكليماً: مفعول مطلق (مصدر لفظي) منصوب وعلامة نصبه الفتحة للتوكيد.',
            irabBreakdownEn: 'Taklima is an emphatic Lafzi cognate accusative.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch18-zuruf',
    order: 18,
    groupId: 'mansubat',
    titleAr: 'باب ظرف الزمان وظرف المكان (المفعول فيه)',
    titleEn: 'Adverbs of Time & Place (Zarf)',
    ajurrumiyyahChapterAr: 'الباب 18 — باب ظرف الزمان وظرف المكان',
    ajurrumiyyahChapterEn: 'Ch. 18 — Time & Place Adverbs',
    sections: [
      {
        id: 'zuruf-list',
        subtitleAr: 'تعريف الظرفين بتقدير (في) وألفاظهما في المتن',
        subtitleEn: 'Implied "fi" Condition & Classic Examples',
        matnQuoteAr:
          '«ظَرْفُ الزَّمَانِ هُوَ: اسْمُ الزَّمَانِ الْمَنْصُوبُ بِتَقْدِيرِ (فِي) نَحْوُ: الْيَوْمِ، وَاللَّيْلَةِ، وَغَدْوَةً، وَبُكْرَةً، وَسَحَرًا، وَغَدًا، وَعَتَمَةً، وَصَبَاحًا، وَمَسَاءً، وَأَبَدًا، وَأَمَدًا، وَحِينًا... وَظَرْفُ الْمَكَانِ هُوَ: اسْمُ الْمَكَانِ الْمَنْصُوبُ بِتَقْدِيرِ (فِي) نَحْوُ: أَمَامَ، وَخَلْفَ، وَقُدَّامَ، وَوَرَاءَ، وَفَوْقَ، وَتَحْتَ، وَعِنْدَ، وَمَعَ، وَإِزَاءَ، وَحِذَاءَ، وَتِلْقَاءَ، وَهُنَا، وَثَمَّ.»',
        explanationAr:
          'يُشترط لنصب الظرف على الظرفية تضمُّن معنى (في)؛ فإن لم يقدّر بـ(في) أُعرب بحسب موقعه (مثل: يومُ الجمعةِ يومٌ مباركٌ).',
        explanationEn:
          'Must carry the implied sense of "in/at" (fi); otherwise it inflects normally by sentence role.',
        summaryPointsAr: [
          'أمثلة ظرف الزمان: اليوم، الليلة، غداً، صباحاً، مساءً، حيناً، أبداً.',
          'أمثلة ظرف المكان المبهم: أمام، خلف، فوق، تحت، عند، مع، تلقاء.',
          'ثَمَّ (بفتح الثاء): ظرف مكان مبني في محل نصب بمعنى هناك.',
        ],
        summaryPointsEn: [
          'Time nouns: today, night, tomorrow, morning, evening, forever.',
          'Place nouns: front, behind, above, below, beside, with.',
          'Thamma (with Fatha) means "there" (place adverb).',
        ],
        examples: [
          {
            sentenceAr: 'جَلَسْتُ أَمَامَ الشَّيْخِ صَبَاحًا',
            irabBreakdownAr: 'أمامَ: ظرف مكان منصوب بالفتحة وهو مضاف • الشيخِ: مضاف إليه مجرور • صباحاً: ظرف زمان منصوب بالفتحة.',
            irabBreakdownEn: 'Amama (place) and sabahan (time) are both accusative adverbs.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch19-hal',
    order: 19,
    groupId: 'mansubat',
    titleAr: 'باب الحال وشروطها',
    titleEn: 'Circumstantial Accusative (Al-Hal)',
    ajurrumiyyahChapterAr: 'الباب 19 — باب الحال',
    ajurrumiyyahChapterEn: 'Ch. 19 — Al-Hal',
    sections: [
      {
        id: 'hal-conditions',
        subtitleAr: 'تعريف الحال وشروطها الثلاثة عند ابن آجروم',
        subtitleEn: 'Three Core Rules of Hal',
        matnQuoteAr:
          '«الْحَالُ هُوَ: الِاسْمُ الْمَنْصُوبُ الْمُفَسِّرُ لِمَا انْبَهَمَ مِنَ الْهَيْئَاتِ... وَلَا يَكُونُ إِلَّا نَكِرَةً، وَلَا يَكُونُ إِلَّا بَعْدَ تَمَامِ الْكَلَامِ، وَلَا يَكُونُ صَاحِبُهَا إِلَّا مَعْرِفَةً.»',
        explanationAr:
          'تُبين الحال هيئة صاحبها وقت وقوع الفعل، وتصلح جواباً لسؤال (كيف؟)، وتأتي بعد تمام الكلام (استيفاء الفعل فاعله أو المبتدأ خبره).',
        explanationEn:
          'Hal describes manner/state answering "How?". Classic rules: indefinite, follows a complete sentence, and modifies a definite noun.',
        summaryPointsAr: [
          'الحال تكون نكرة (وإن جاءت معرفة أُوِّلت بنكرة نحو: ادخلوا الأول فالأول).',
          'تقع بعد تمام الكلام؛ أي فضلة لا عمدة.',
          'صاحب الحال يكون معرفة في الغالب (وقد يُنكَّر بمسوِّغ).',
        ],
        summaryPointsEn: [
          'Indefinite adjective/participle describing condition.',
          'Occurs after the core clause is complete.',
          'Modifies a definite subject or object.',
        ],
        examples: [
          {
            sentenceAr: 'جَاءَ زَيْدٌ رَاكِبًا • رَكِبْتُ الْفَرَسَ مُسْرَجًا',
            irabBreakdownAr: 'راكباً: حال منصوبة من الفاعل (زيد) • مسرجاً: حال منصوبة من المفعول به (الفرس).',
            irabBreakdownEn: 'Rakiban clarifies Zayd’s state; musrajan clarifies the horse’s state.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch20-tamyiz',
    order: 20,
    groupId: 'mansubat',
    titleAr: 'باب التمييز',
    titleEn: 'Specification Accusative (Al-Tamyiz)',
    ajurrumiyyahChapterAr: 'الباب 20 — باب التمييز',
    ajurrumiyyahChapterEn: 'Ch. 20 — Al-Tamyiz',
    sections: [
      {
        id: 'tamyiz-rules',
        subtitleAr: 'التمييز المفسِّر للذوات والنِّسب وشروطه',
        subtitleEn: 'Clarifying Ambiguous Entities & Relations',
        matnQuoteAr:
          '«التَّمْيِيزُ هُوَ: الِاسْمُ الْمَنْصُوبُ الْمُفَسِّرُ لِمَا انْبَهَمَ مِنَ الذَّوَاتِ... وَلَا يَكُونُ إِلَّا نَكِرَةً، وَلَا يَكُونُ إِلَّا بَعْدَ تَمَامِ الْكَلَامِ.»',
        explanationAr:
          'يزيل التمييز إبهام كلمة قبلَه (ذات: كالعدد والكيل والوزن والمساحة نحو: اشتريتُ عشرين غلاماً) أو نسبة جملة كاملة (نحو: تصبّبَ زيدٌ عرقاً، وطابَ محمدٌ نفساً).',
        explanationEn:
          'Tamyiz resolves ambiguity of a measured noun/number (Dhat) or a whole clause relation (Nisbah). Always indefinite and after a complete clause.',
        summaryPointsAr: [
          'أشهر الفروق بين الحال والتمييز: الحال مبيّن للهيئات (مشتق غالباً)، والتمييز مبيّن للذوات أو النسب (جامد غالباً).',
          'العدد من 11 إلى 99 تمييزه مفرد منصوب.',
        ],
        summaryPointsEn: [
          'Hal = manner/state; Tamyiz = quantity/relation specification.',
          'Numbers 11–99 take singular accusative Tamyiz.',
        ],
        examples: [
          {
            sentenceAr: 'إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا • وَاشْتَعَلَ الرَّأْسُ شَيْبًا',
            irabBreakdownAr: 'كوكباً: تمييز ذات منصوب (بعد العدد) • شيباً: تمييز نسبة محوّل عن الفاعل منصوب بالفتحة.',
            irabBreakdownEn: 'Kawkaban clarifies number; shayban clarifies the clause relation.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch21-istithna',
    order: 21,
    groupId: 'mansubat',
    titleAr: 'باب الاستثناء وحروفه الثمانية',
    titleEn: 'Exception (Al-Istithna) & Eight Tools',
    ajurrumiyyahChapterAr: 'الباب 21 — باب الاستثناء',
    ajurrumiyyahChapterEn: 'Ch. 21 — Al-Istithna',
    sections: [
      {
        id: 'istithna-rules',
        subtitleAr: 'حكم المستثنى بـ(إلا) وبغير وسوى وعدا وخلا وحاشا',
        subtitleEn: 'Rulings of Illa, Ghayr, Siwa, Khala, Ada & Hasha',
        matnQuoteAr:
          '«وَحُرُوفُ الِاسْتِثْنَاءِ ثَمَانِيَةٌ وَهِيَ: إِلَّا، وَغَيْرُ، وَسِوًى، وَسُوًى، وَسَوَاءٌ، وَخَلَا، وَعَدَا، وَحَاشَا. فَالْمُسْتَثْنَى بِإِلَّا يُنْصَبُ إِذَا كَانَ الْكَلَامُ تَامًّا مُوجَبًا... وَإِنْ كَانَ الْكَلَامُ مَنْفِيًّا تَامًّا جَازَ فِيهِ الْبَدَلُ وَالنَّصْبُ... وَإِنْ كَانَ نَاقِصًا كَانَ عَلَى حَسَبِ الْعَوَامِلِ.»',
        explanationAr:
          'المستثنى بغير وسوى وسواء مجرور بالإضافة دائماً (وتأخذ غير وسوى حكم الاسم بعد إلا). والمستثنى بخلا وعدا وحاشا يجوز نصبه (مفعول به) أو جره (باعتبارها حروف جر).',
        explanationEn:
          'After illa: positive+complete forces Nasb; negative+complete allows Badal or Nasb; incomplete follows ordinary syntax. After ghayr/siwa it is always genitive.',
        summaryPointsAr: [
          'تام موجب: قام القومُ إلا زيداً (وجوب النصب).',
          'تام منفي: ما قام القومُ إلا زيدٌ / زيداً (بدل أو نصب).',
          'ناقص منفي (مفرَّغ): ما قام إلا زيدٌ (بحسب العوامل).',
        ],
        summaryPointsEn: [
          'Complete positive → obligatory Nasb.',
          'Complete negative → Badal or Nasb.',
          'Incomplete (omitted group) → inflects by verb need.',
        ],
        examples: [
          {
            sentenceAr: 'قَامَ الْقَوْمُ إِلَّا زَيْدًا • وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ',
            irabBreakdownAr: 'زيداً: مستثنى منصوب وجوباً (تام موجب) • رسولٌ: خبر مرفوع (استثناء مفرَّغ ناقص).',
            irabBreakdownEn: 'Zaydan is obligatory Nasb; Rasulun is nominative predicate (incomplete clause).',
          },
        ],
      },
    ],
  },
  {
    id: 'ch22-la',
    order: 22,
    groupId: 'mansubat',
    titleAr: 'باب لا النافية للجنس',
    titleEn: 'Categorical Negation (La al-Nafiyah lil-Jins)',
    ajurrumiyyahChapterAr: 'الباب 22 — باب لا',
    ajurrumiyyahChapterEn: 'Ch. 22 — Categorical La',
    sections: [
      {
        id: 'la-conditions',
        subtitleAr: 'شروط إعمال (لا) وأحوال اسمها (المفرد والمضاف)',
        subtitleEn: 'Conditions & Single vs. Annexed Noun States',
        matnQuoteAr:
          '«اعْلَمْ أَنَّ (لَا) تَنْصِبُ النَّكِرَاتِ بِغَيْرِ تَنْوِينٍ إِذَا بَاشَرَتِ النَّكِرَةَ وَلَمْ تَتَكَرَّرْ (لَا) نَحْوُ: لَا رَجُلَ فِي الدَّارِ. فَإِنْ لَمْ تُبَاشِرْهَا وَجَبَ الرَّفْعُ وَوَجَبَ تَكْرَارُ (لَا)... فَإِنْ تَكَرَّرَتْ جَازَ إِعْمَالُهَا وَإِلْغَاؤُهَا.»',
        explanationAr:
          'تعمل (لا) عمل إنّ فتنصب الاسم وترفع الخبر بشروط: أن يكون اسمها وخبرها نكرتين، وألا يفصل بينها وبين اسمها فاصل، وألا تتكرر. فإذا كان اسمها مفرداً بُني على ما يُنصب به دون تنوين.',
        explanationEn:
          'Governs indefinite nouns without Tanwin when directly adjacent and unrepeated. If separated from its noun, negation becomes nominative and La must repeat.',
        summaryPointsAr: [
          'لا رجلَ في الدارِ: (رجلَ) مبني على الفتح في محل نصب.',
          'لا في الدارِ رجلٌ ولا امرأةٌ: يجب الرفع وتكرار لا.',
          'عند التكرار (لا حولَ ولا قوةَ): يجوز البناء أو الرفع في الاثنين.',
        ],
        summaryPointsEn: [
          'Adjacent unrepeated single noun → Fatha with no Tanwin.',
          'Separated from noun → nominative + repeated La.',
          'Repeated La allows several classical vowel combinations.',
        ],
        examples: [
          {
            sentenceAr: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
            irabBreakdownAr: 'لا: نافية للجنس • إلهَ: اسم لا مبني على الفتح في محل نصب، والخبر محذوف تقديره (حقّ) أو (معبود بحق).',
            irabBreakdownEn: 'Ilaha is built on Fatha in Nasb; predicate is implied ("in truth").',
          },
        ],
      },
    ],
  },
  {
    id: 'ch23-munada',
    order: 23,
    groupId: 'mansubat',
    titleAr: 'باب المنادى وأنواعه الخمسة',
    titleEn: 'The Vocative (Al-Munada) — Five Types',
    ajurrumiyyahChapterAr: 'الباب 23 — باب المنادى',
    ajurrumiyyahChapterEn: 'Ch. 23 — Al-Munada',
    sections: [
      {
        id: 'munada-five',
        subtitleAr: 'البناء على ما يُرفع به في نوعين، والنصب في ثلاثة',
        subtitleEn: 'Two Built-on-Raf’ Types vs. Three Accusative Types',
        matnQuoteAr:
          '«الْمُنَادَى خَمْسَةُ أَنْوَاعٍ: الْمُفْرَدُ الْعَلَمُ، وَالنَّكِرَةُ الْمَقْصُودَةُ، وَالنَّكِرَةُ غَيْرُ الْمَقْصُودَةِ، وَالْمُضَافُ، وَالشَّبِيهُ بِالْمُضَافِ. فَأَمَّا الْمُفْرَدُ الْعَلَمُ وَالنَّكِرَةُ الْمَقْصُودَةُ فَيُبْنَيَانِ عَلَى الضَّمِّ مِنْ غَيْرِ تَنْوِينٍ... وَالثَّلَاثَةُ الْبَاقِيَةُ مَنْصُوبَةٌ لَا غَيْرُ.»',
        explanationAr:
          'المبنيان هما العلم المفرد (يا زيدُ، يا محمدُ) والنكرة المقصودة (يا رجلُ)، أما النكرة غير المقصودة (يا رجلاً خذ بيدي) والمضاف (يا عبدَ الله) والشبيه بالمضاف (يا طالعاً جبلاً) فواجبة النصب.',
        explanationEn:
          'Proper singular names and intended indefinites are built on their nominative marker without Tanwin. Unintended indefinites, Idafah, and semi-Idafah take pure Nasb.',
        summaryPointsAr: [
          'مبنيان في محل نصب: المفرد العلم، والنكرة المقصودة (بغير تنوين).',
          'منصوبات وجوباً: النكرة غير المقصودة، المضاف، الشبيه بالمضاف.',
        ],
        summaryPointsEn: [
          'Built (no Tanwin): proper name & intended indefinite.',
          'Always accusative: unintended indefinite, annexed, quasi-annexed.',
        ],
        examples: [
          {
            sentenceAr: 'يَا نُوحُ اهْبِطْ بِسَلَامٍ • يَا عَبْدَ اللَّهِ اجْتَهِدْ',
            irabBreakdownAr: 'نوحُ: منادى علم مفرد مبني على الضم في محل نصب • عبدَ اللهِ: منادى مضاف منصوب بالفتحة والله مضاف إليه.',
            irabBreakdownEn: 'Nuhu (proper name, built on Damma); Abda Allah (annexed, Nasb).',
          },
        ],
      },
    ],
  },
  {
    id: 'ch24-maful-liajlih',
    order: 24,
    groupId: 'mansubat',
    titleAr: 'باب المفعول من أجله (المفعول لأجله)',
    titleEn: 'Object of Purpose / Reason',
    ajurrumiyyahChapterAr: 'الباب 24 — باب المفعول من أجله',
    ajurrumiyyahChapterEn: 'Ch. 24 — Al-Maf’ul li-Ajlih',
    sections: [
      {
        id: 'liajlih-def',
        subtitleAr: 'المصدر القلبي المبيّن لسبب وقوع الفعل',
        subtitleEn: 'Explaining Why an Action Occurred',
        matnQuoteAr:
          '«وَهُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يُذْكَرُ بَيَانًا لِسَبَبِ وُقُوعِ الْفِعْلِ، نَحْوُ قَوْلِكَ: قَامَ زَيْدٌ إِجْلَالًا لِعَمْرٍو، وَقَصَدْتُكَ ابْتِغَاءَ مَعْرُوفِكَ.»',
        explanationAr:
          'يصلح جواباً لسؤال (لماذا؟)، ويُشترط فيه أن يكون مصدراً قلبياً مشاركاً للفعل في الزمان والفاعل، وإلا جُرّ باللام (سافرتُ للعلمِ).',
        explanationEn:
          'Answers "Why?". Must be an internal/mental verbal noun sharing time and agent with the main verb.',
        summaryPointsAr: [
          'أمثلة قرآنية: ﴿خوفاً وطمعاً﴾، ﴿حذر الموت﴾، ﴿ابتغاء مرضاة الله﴾.',
          'إن لم تتوفر شروطه جُرّ بلام التعليل.',
        ],
        summaryPointsEn: [
          'Answers "for what reason?".',
          'If conditions fail, use preposition li- instead.',
        ],
        examples: [
          {
            sentenceAr: 'وَمِنَ النَّاسِ مَنْ يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ',
            irabBreakdownAr: 'ابتغاءَ: مفعول لأجله منصوب وعلامة نصبه الفتحة وهو مضاف.',
            irabBreakdownEn: 'Ibtigha’a is accusative object of purpose ("seeking").',
          },
        ],
      },
    ],
  },
  {
    id: 'ch25-maful-maah',
    order: 25,
    groupId: 'mansubat',
    titleAr: 'باب المفعول معه (واو المعية)',
    titleEn: 'Object of Accompaniment (Maf’ul Ma’ah)',
    ajurrumiyyahChapterAr: 'الباب 25 — باب المفعول معه',
    ajurrumiyyahChapterEn: 'Ch. 25 — Al-Maf’ul Ma’ah',
    sections: [
      {
        id: 'maah-def',
        subtitleAr: 'الاسم المنصوب بعد واو المعية المسبوقة بجملة',
        subtitleEn: 'Noun Following "wa" Meaning "Alongside"',
        matnQuoteAr:
          '«وَهُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يُذْكَرُ لِبَيَانِ مَنْ فُعِلَ مَعَهُ الْفِعْلُ، نَحْوُ قَوْلِكَ: جَاءَ الْأَمِيرُ وَالْجَيْشَ، وَاسْتَوَى الْمَاءُ وَالْخَشَبَةَ.»',
        explanationAr:
          'الواو هنا ليست للعطف (لأن الخشبة لا تشترك في الفعل ولا معنى للعطف في الاستواء)، بل هي بمعنى (مع) وتدل على المصاحبة في الزمان والمكان.',
        explanationEn:
          'Follows Waw al-Ma’iyyah ("together with") after a complete sentence, expressing accompaniment rather than shared agency.',
        summaryPointsAr: [
          'مثال يمتنع فيه العطف: سرتُ والنيلَ (لا يصح أن يسير النيل معك).',
          'مثال يجوز فيه الوجهان: جاء الأميرُ والجيشُ / الجيشَ.',
        ],
        summaryPointsEn: [
          'Mandatory Nasb when conjunction is semantically impossible.',
          'Optional Nasb or Atf when both agents can perform the action.',
        ],
        examples: [
          {
            sentenceAr: 'سِرْتُ وَالطَّرِيقَ • اسْتَوَى الْمَاءُ وَالْخَشَبَةَ',
            irabBreakdownAr: 'الطريقَ / الخشبةَ: مفعول معه منصوب وعلامة نصبه الفتحة بعد واو المعية.',
            irabBreakdownEn: 'Al-Tariqa and al-Khashabata are accusative objects of accompaniment.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch26-makhfudat',
    order: 26,
    groupId: 'makhfudat',
    titleAr: 'باب مخفوضات الأسماء (الحرف، الإضافة، التبعية)',
    titleEn: 'Genitive Nouns (Al-Makhfudat)',
    ajurrumiyyahChapterAr: 'الباب 26 — خاتمة متن الآجرومية: باب المخفوضات',
    ajurrumiyyahChapterEn: 'Ch. 26 — Al-Makhfudat (Final Chapter)',
    sections: [
      {
        id: 'makhfudat-three',
        subtitleAr: 'المخفوض بالحرف • المخفوض بالإضافة • التابع للمخفوض',
        subtitleEn: 'Preposition, Construct State (Idafah) & Follower',
        matnQuoteAr:
          '«الْمَخْفُوضَاتُ ثَلَاثَةُ أَنْوَاعٍ: مَخْفُوضٌ بِالْحَرْفِ، وَمَخْفُوضٌ بِالْإِضَافَةِ، وَتَابِعٌ لِلْمَخْفُوضِ... وَأَمَّا مَا يُخْفَضُ بِالْإِضَافَةِ فَنَحْوُ قَوْلِكَ: غُلَامُ زَيْدٍ، وَهُوَ عَلَى قِسْمَيْنِ: مَا يُقَدَّرُ بِاللَّامِ، وَمَا يُقَدَّرُ بِمِنْ.»',
        explanationAr:
          'تُقدَّر الإضافة باللام إذا دلّت على الملك أو الاختصاص (غلامُ زيدٍ = غلامٌ لزيدٍ)، وتُقدَّر بـ(مِنْ) إذا كان المضاف إليه جنساً ومادة للمضاف (ثوبُ خزٍّ، خاتمُ حديدٍ، بابُ ساجٍ). وبذلك يتم متن المقدمة الآجرومية كاملاً بأبوابه الستة والعشرين.',
        explanationEn:
          'Three sources of genitive case conclude Al-Ajurrumiyyah: prepositions (including oath letters), Idafah (meaning either li- possession or min- material), and followers of a genitive noun.',
        summaryPointsAr: [
          'المخفوض بالحرف: من، إلى، عن، على، في، رُبّ، الباء، الكاف، اللام، وحروف القسم (و، ب، ت)، وواو رُبّ، ومُذْ ومنذُ.',
          'المخفوض بالإضافة بمعنى اللام: كتابُ الطالبِ.',
          'المخفوض بالإضافة بمعنى مِنْ: خاتمُ ذهبٍ، ثوبُ حريرٍ.',
          'التابع للمخفوض: النعت، العطف، التوكيد، البدل.',
        ],
        summaryPointsEn: [
          'By preposition (min, ila, an, ala, fi, rubba, bi, ka, li, oaths, mudh, mundhu).',
          'Idafah implying belonging (li-).',
          'Idafah implying material (min-).',
          'Following a genitive noun (Tawabi’).',
        ],
        examples: [
          {
            sentenceAr: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
            irabBreakdownAr: 'بسمِ: جار ومجرور بالكسرة • اللهِ: لفظ الجلالة مضاف إليه مجرور (إضافة على معنى اللام) • الرحمنِ الرحيمِ: نعتان مجروران تابعان للمخفوض.',
            irabBreakdownEn: 'Illustrates all three genitive types in a single phrase: preposition (bi-smi), Idafah (Allahi), and follower adjectives (al-Rahmani al-Rahimi).',
          },
        ],
      },
    ],
  },
];

export const NAHW_QUIZ_QUESTIONS: NahwQuizQuestion[] = [
  {
    id: 'nq1',
    questionAr: 'ما هي شروط الكلام الأربعة في باب الكلام من متن الآجرومية؟',
    questionEn: 'What are the four conditions of Al-Kalam in Al-Ajurrumiyyah?',
    optionsAr: [
      'اللفظ والتركيب والإفادة والوضع',
      'الاسم والفعل والحرف والتنوين',
      'الرفع والنصب والخفض والجزم',
      'الفاعل والمبتدأ والخبر والتمييز',
    ],
    optionsEn: [
      'Lafz, Murakkab, Mufid, and Wad’',
      'Noun, Verb, Particle, and Tanwin',
      'Raf’, Nasb, Khafd, and Jazm',
      'Subject, Topic, Predicate, and Tamyiz',
    ],
    correctIndex: 0,
    explanationAr: 'قال ابن آجروم: «الكلام هو اللفظ المركب المفيد بالوضع».',
    explanationEn: 'Ibn Ajurrum opens with: Al-Kalam is al-lafz al-murakkab al-mufid bil-wad’.',
  },
  {
    id: 'nq2',
    questionAr: 'ما علامة جرّ الاسم الممنوع من الصرف (غير المضاف والمجرد من أل) مثل: مررتُ بأحمدَ؟',
    questionEn: 'What marks Khafd for a diptote noun like Ahmad?',
    optionsAr: ['الكسرة الظاهرة', 'الياء', 'الفتحة نيابة عن الكسرة', 'السكون'],
    optionsEn: ['Visible Kasra', 'Letter Ya', 'Fatha instead of Kasra', 'Sukun'],
    correctIndex: 2,
    explanationAr: 'يُخفض الاسم الذي لا ينصرف بالفتحة نيابة عن الكسرة بشرط تجرده من (أل) والإضافة.',
    explanationEn: 'A diptote takes Fatha in place of Kasra when unprefixed by Al- and unannexed.',
  },
  {
    id: 'nq3',
    questionAr: 'ما حكم الاسم بعد (إنّ وأخواتها)؟',
    questionEn: 'How do Inna and its sisters govern a nominal sentence?',
    optionsAr: [
      'ترفع المبتدأ وتنصب الخبر',
      'تنصب الاسم وترفع الخبر',
      'تنصب المبتدأ والخبر معاً',
      'تجزم المبتدأ وترفع الخبر',
    ],
    optionsEn: [
      'Raf’ subject, Nasb predicate',
      'Nasb subject, Raf’ predicate',
      'Nasb both',
      'Jazm subject',
    ],
    correctIndex: 1,
    explanationAr: 'إنّ وأخواتها تنصب الاسم وترفع الخبر عكس عمل كان وأخواتها.',
    explanationEn: 'Inna governs the noun in Nasb and predicate in Raf’.',
  },
  {
    id: 'nq4',
    questionAr: 'في قوله تعالى ﴿لَمْ يَلِدْ﴾ و﴿لَمْ يَكْتُبُوا﴾، ما علامة الجزم في الفعلين على الترتيب؟',
    questionEn: 'What are the Jazm markers on (يَلِدْ) and (يَكْتُبُوا) respectively?',
    optionsAr: [
      'السكون ثم حذف النون',
      'حذف حرف العلة ثم السكون',
      'الفتحة المقدرة ثم الياء',
      'الضمة ثم حذف النون',
    ],
    optionsEn: [
      'Sukun then dropping Nun',
      'Dropping weak letter then Sukun',
      'Implied Fatha then Ya',
      'Damma then dropping Nun',
    ],
    correctIndex: 0,
    explanationAr: '(يلدْ) صحيح الآخر يُجزم بالسكون، و(يكتبوا) من الأفعال الخمسة يُجزم بحذف النون.',
    explanationEn: 'Sound verb uses Sukun; Five Verbs drop the final Nun.',
  },
  {
    id: 'nq5',
    questionAr: 'ما نوع التابع في قوله تعالى ﴿صِرَاطَ الَّذِينَ﴾ بعد ﴿الصِّرَاطَ الْمُسْتَقِيمَ﴾؟',
    questionEn: 'What type of follower is the second (صِرَاطَ) in Surah Al-Fatihah?',
    optionsAr: ['بدل مطابق (الشيء من الشيء)', 'بدل غلط', 'توكيد معنوي', 'تمييز'],
    optionsEn: ['Identical Badal', 'Slip-of-tongue Badal', 'Emphasis', 'Tamyiz'],
    correctIndex: 0,
    explanationAr: 'صراط الذين أنعمت عليهم هو عين الصراط المستقيم، فهو بدل الشيء من الشيء.',
    explanationEn: 'It refers to the exact same path, making it Badal al-Shay’ min al-Shay’.',
  },
  {
    id: 'nq6',
    questionAr: 'في جملة (لَا رَجُلَ فِي الدَّارِ)، ما حالة كلمة (رَجُلَ)؟',
    questionEn: 'In (لَا رَجُلَ فِي الدَّارِ), how is (رَجُلَ) analyzed?',
    optionsAr: [
      'مبني على الفتح في محل نصب دون تنوين',
      'مرفوع بالضمة',
      'مجرور بالكسرة',
      'مفعول مطلق',
    ],
    optionsEn: [
      'Built on Fatha in Nasb without Tanwin',
      'Nominative with Damma',
      'Genitive with Kasra',
      'Cognate accusative',
    ],
    correctIndex: 0,
    explanationAr: 'لأن اسم (لا النافية للجنس) مفرد مباشر للنفي ولم تتكرر (لا).',
    explanationEn: 'A single adjacent indefinite noun after categorical La is built on Fatha without Tanwin.',
  },
  {
    id: 'nq7',
    questionAr: 'في جملة (جَاءَ الْأَمِيرُ وَالْجَيْشَ) بنصب الجيش، ما إعراب (الْجَيْشَ)؟',
    questionEn: 'When accusative in (جَاءَ الْأَمِيرُ وَالْجَيْشَ), what is (الْجَيْشَ)?',
    optionsAr: ['مفعول معه منصوب بالفتحة', 'مفعول لأجله', 'معطوف مرفوع', 'حال منصوبة'],
    optionsEn: ['Maf’ul Ma’ah (accompaniment)', 'Maf’ul li-Ajlih', 'Nominative conjunct', 'Hal'],
    correctIndex: 0,
    explanationAr: 'الواو هنا واو المعية بمعنى (مع)، وما بعدها منصوب على أنه مفعول معه.',
    explanationEn: 'Waw here means "alongside", governing Maf’ul Ma’ah in Nasb.',
  },
  {
    id: 'nq8',
    questionAr: 'في باب الإضافة: على أي معنى تُقدَّر الإضافة في قولنا (خَاتَمُ حَدِيدٍ)؟',
    questionEn: 'Which implied preposition explains the Idafah (خَاتَمُ حَدِيدٍ)?',
    optionsAr: ['بمعنى (مِنْ)', 'بمعنى (اللام)', 'بمعنى (إلى)', 'بمعنى (عن)'],
    optionsEn: ['Min (of material)', 'Li (belonging to)', 'Ila (to)', 'An (from/about)'],
    correctIndex: 0,
    explanationAr: 'لأن الحديد مادة وجنس للخاتم، والتقدير: خاتمٌ مِنْ حديدٍ.',
    explanationEn: 'Iron is the material of the ring, so it implies min ("made of").',
  },
];
