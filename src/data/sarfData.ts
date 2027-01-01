export type SarfGroupId =
  | 'foundations'
  | 'verbs'
  | 'derivatives'
  | 'nouns'
  | 'phonology';

export interface SarfGroupMeta {
  id: SarfGroupId;
  order: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export interface SarfMorphExample {
  wordAr: string;
  rootAr: string;
  patternAr: string;
  analysisAr: string;
  analysisEn: string;
  sourceAr: string;
}

export interface SarfChapterSection {
  headingAr: string;
  headingEn: string;
  definitionAr: string;
  definitionEn: string;
  keyRulesAr: string[];
  keyRulesEn: string[];
  examples: SarfMorphExample[];
  quranNoteAr?: string;
  quranNoteEn?: string;
  sourceBookAr: string;
  sourceBookEn: string;
}

export interface SarfChapter {
  id: string;
  order: number;
  groupId: SarfGroupId;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  primaryBooksAr: string[];
  primaryBooksEn: string[];
  sections: SarfChapterSection[];
}

export interface SarfTafsirQuote {
  mufassirAr: string;
  mufassirEn: string;
  bookAr: string;
  bookEn: string;
  explanationAr: string;
  explanationEn: string;
}

export interface SarfQuranVerse {
  id: string;
  groupId: SarfGroupId;
  surahRefAr: string;
  surahRefEn: string;
  verseAr: string;
  targetWordAr: string;
  rootAr: string;
  patternAr: string;
  morphologicalFormAr: string;
  morphologicalAnalysisAr: string;
  morphologicalAnalysisEn: string;
  tafsirs: SarfTafsirQuote[];
}

export interface SarfHadithItem {
  id: string;
  groupId: SarfGroupId;
  collectionAr: string;
  collectionEn: string;
  hadithNumber: string;
  gradeAr: string;
  gradeEn: string;
  hadithTextAr: string;
  targetPhraseAr: string;
  morphologicalInsightAr: string;
  morphologicalInsightEn: string;
  commentarySourceAr: string;
  commentaryAr: string;
  commentaryEn: string;
}

export interface SarfPatternRow {
  categoryAr: string;
  categoryEn: string;
  babNameAr: string;
  pastAr: string;
  presentAr: string;
  masdarAr: string;
  exampleAr: string;
  significationAr: string;
  significationEn: string;
  quranExampleAr: string;
}

export interface SarfClassicalBook {
  id: string;
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  deathHijri: string;
  levelAr: string;
  levelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  keyTopicsAr: string[];
}

export interface SarfQuizQuestion {
  id: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
  sourceAr: string;
}

export const SARF_GROUPS: SarfGroupMeta[] = [
  {
    id: 'foundations',
    order: 1,
    titleAr: 'المبادئ والميزان الصرفي',
    titleEn: 'Foundations & Morphological Scale',
    descAr: 'تعريف علم الصرف وموضوعه وثمرته والميزان الصرفي والقلب المكاني وتقسيم الكلمة إلى مجرد ومزيد.',
    descEn: 'Definition, scope, the F-’-L morphological scale, metathesis, and bare vs. augmented roots.',
  },
  {
    id: 'verbs',
    order: 2,
    titleAr: 'أبواب الأفعال وتصريفها',
    titleEn: 'Verb Classes & Conjugation',
    descAr: 'أبواب الثلاثي المجرد الستة، والرباعي المجرد، وأوزان المزيدات ومعاني الزيادة، والصحيح والمعتل، والجامد والمتصرف.',
    descEn: 'The six triliteral verb forms, quadriliterals, augmented meanings, sound vs. weak roots, and transitivity.',
  },
  {
    id: 'derivatives',
    order: 3,
    titleAr: 'المصادر والمشتقات',
    titleEn: 'Verbal Nouns & Derivatives',
    descAr: 'المصادر القياسية والسماعية والميمية والصناعية، والمرة والهيئة، واسم الفاعل والمفعول والمبالغة والصفة المشبهة والتفضيل والزمان والمكان والآلة.',
    descEn: 'Masdars, active/passive participles, intensive forms, assimilated adjectives, elatives, time/place, and tool nouns.',
  },
  {
    id: 'nouns',
    order: 4,
    titleAr: 'بنية الأسماء والجمع والتصغير والنسب',
    titleEn: 'Nominal Forms, Plurals & Diminutive',
    descAr: 'المقصور والمنقوص والممدود، والتأنيث والتذكير، والتثنية والجمع السالم وجمع التكسير، والتصغير والنسب.',
    descEn: 'Shortened, defective, and extended nouns, gender, dual, sound and broken plurals, diminutive, and nisba.',
  },
  {
    id: 'phonology',
    order: 5,
    titleAr: 'الإعلال والإبدال والإدغام',
    titleEn: 'Morphophonology: I’lal, Ibdal & Idgham',
    descAr: 'الإعلال بالقلب والنقل والحذف، وقواعد الإبدال الصرفي في التاء والهمزة، وأحكام الإدغام والوقف والهمزات.',
    descEn: 'Vocalic change (transformation, transfer, deletion), consonant substitution, and gemination rules.',
  },
];

export const SARF_VERBAL_PATTERNS_TABLE: SarfPatternRow[] = [
  {
    categoryAr: 'الثلاثي المجرد',
    categoryEn: 'Triliteral Bare',
    babNameAr: 'الباب الأول: فتح ضمّ (نَصَرَ - يَنْصُرُ)',
    pastAr: 'فَعَلَ',
    presentAr: 'يَفْعُلُ',
    masdarAr: 'فَعْل / فُعُول',
    exampleAr: 'نَصَرَ - يَنْصُرُ - نَصْراً',
    significationAr: 'يأتي متعدياً ولازماً، وهو أكثر الأبواب وروداً في الصحيح المضعّف والأجوف الواوي.',
    significationEn: 'Transitive or intransitive; frequent in doubled and hollow waw roots.',
    quranExampleAr: '﴿إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ﴾ [آل عمران: ١٦٠]',
  },
  {
    categoryAr: 'الثلاثي المجرد',
    categoryEn: 'Triliteral Bare',
    babNameAr: 'الباب الثاني: فتح كسر (ضَرَبَ - يَضْرِبُ)',
    pastAr: 'فَعَلَ',
    presentAr: 'يَفْعِلُ',
    masdarAr: 'فَعْل / فُعُول',
    exampleAr: 'ضَرَبَ - يَضْرِبُ - ضَرْباً',
    significationAr: 'يأتي متعدياً ولازماً، ويكثر في المثال الواوي والأجوف اليائي والناقص اليائي.',
    significationEn: 'Common in initial-waw assimilated and medial/final-ya roots.',
    quranExampleAr: '﴿وَيَضْرِبُ اللَّهُ الْأَمْثَالَ لِلنَّاسِ﴾ [النور: ٣٥]',
  },
  {
    categoryAr: 'الثلاثي المجرد',
    categoryEn: 'Triliteral Bare',
    babNameAr: 'الباب الثالث: فتحتان (فَتَحَ - يَفْتَحُ)',
    pastAr: 'فَعَلَ',
    presentAr: 'يَفْعَلُ',
    masdarAr: 'فَعْل / فَتْح',
    exampleAr: 'فَتَحَ - يَفْتَحُ - فَتْحاً',
    significationAr: 'يُشترط فيه أن تكون عينه أو لامه من حروف الحلق الستة (ء، هـ، ع، ح، غ، خ) غالباً.',
    significationEn: 'Typically requires the second or third radical to be a guttural letter.',
    quranExampleAr: '﴿مَّا يَفْتَحِ اللَّهُ لِلنَّاسِ مِن رَّحْمَةٍ﴾ [فاطر: ٢]',
  },
  {
    categoryAr: 'الثلاثي المجرد',
    categoryEn: 'Triliteral Bare',
    babNameAr: 'الباب الرابع: كسر فتح (فَرِحَ - يَفْرَحُ)',
    pastAr: 'فَعِلَ',
    presentAr: 'يَفْعَلُ',
    masdarAr: 'فَعَل / فَرَح',
    exampleAr: 'عَلِمَ - يَعْلَمُ - عِلْماً',
    significationAr: 'يدل غالباً على الفرح والحزن والأعراض والامتلاء والخلو والألوان والعيوب.',
    significationEn: 'Often denotes emotions, transient states, colors, or defects.',
    quranExampleAr: '﴿وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ﴾ [البقرة: ٢١٦]',
  },
  {
    categoryAr: 'الثلاثي المجرد',
    categoryEn: 'Triliteral Bare',
    babNameAr: 'الباب الخامس: ضمّ ضمّ (كَرُمَ - يَكْرُمُ)',
    pastAr: 'فَعُلَ',
    presentAr: 'يَفْعُلُ',
    masdarAr: 'فَعَالة / فُعُولة',
    exampleAr: 'كَرُمَ - يَكْرُمُ - كَرَماً',
    significationAr: 'لازم دائماً لا يتعدى، ويدل على الغرائز والطبائع الثابتة في الذات.',
    significationEn: 'Always intransitive; denotes inherent, permanent qualities.',
    quranExampleAr: '﴿إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾ [الحجرات: ١٣]',
  },
  {
    categoryAr: 'الثلاثي المجرد',
    categoryEn: 'Triliteral Bare',
    babNameAr: 'الباب السادس: كسرتان (حَسِبَ - يَحْسِبُ)',
    pastAr: 'فَعِلَ',
    presentAr: 'يَفْعِلُ',
    masdarAr: 'فِعْل / حُسْبَان',
    exampleAr: 'وَرِثَ - يَرِثُ - وِرْثاً',
    significationAr: 'أقل أبواب الثلاثي وروداً، وأكثره في المثال الواوي نحو ورِث ووَثِق ووَلي.',
    significationEn: 'Least frequent form; mostly initial-waw roots.',
    quranExampleAr: '﴿الَّذِينَ يَرِثُونَ الْفِرْدَوْسَ﴾ [المؤمنون: ١١]',
  },
  {
    categoryAr: 'مزيد بحرف',
    categoryEn: 'Augmented +1',
    babNameAr: 'أَفْعَلَ (إِفْعَال)',
    pastAr: 'أَفْعَلَ',
    presentAr: 'يُفْعِلُ',
    masdarAr: 'إِفْعَال',
    exampleAr: 'أَكْرَمَ - يُكْرِمُ - إِكْرَاماً',
    significationAr: 'التعدية (أنزل)، الدخول في الزمان/المكان (أصبح)، السلب والإزالة (أشكى)، الصيرورة.',
    significationEn: 'Causativity/transitivity, entering time/place, removal, or becoming.',
    quranExampleAr: '﴿اللَّهُ الَّذِي أَنزَلَ الْكِتَابَ بِالْحَقِّ﴾ [الشورى: ١٧]',
  },
  {
    categoryAr: 'مزيد بحرف',
    categoryEn: 'Augmented +1',
    babNameAr: 'فَعَّلَ (تَفْعِيل)',
    pastAr: 'فَعَّلَ',
    presentAr: 'يُفَعِّلُ',
    masdarAr: 'تَفْعِيل',
    exampleAr: 'نَزَّلَ - يُنَزِّلُ - تَنْزِيلاً',
    significationAr: 'التكثير والمبالغة والتدريج (نزّل، غلّقت)، التعدية (فرّحته)، النسبة (كفّره/فسّقه)، اختصار الحكاية (سبّح، كبّر).',
    significationEn: 'Intensity, plurality, gradual repetition, causation, or attribution.',
    quranExampleAr: '﴿نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ﴾ [آل عمران: ٣]',
  },
  {
    categoryAr: 'مزيد بحرف',
    categoryEn: 'Augmented +1',
    babNameAr: 'فَاعَلَ (مُفَاعَلَة / فِعَال)',
    pastAr: 'فَاعَلَ',
    presentAr: 'يُفَاعِلُ',
    masdarAr: 'مُفَاعَلَة / فِعَال',
    exampleAr: 'جَاهَدَ - يُجَاهِدُ - مُجَاهَدَةً / جِهَاداً',
    significationAr: 'المشاركة بين اثنين (قاتل، سابق)، المتابعة (والى)، وقد يأتي بمعنى المجرّد (سافر).',
    significationEn: 'Reciprocity between two parties, continuity, or intensive action.',
    quranExampleAr: '﴿وَجَاهِدُوا فِي اللَّهِ حَقَّ جِهَادِهِ﴾ [الحج: ٧٨]',
  },
  {
    categoryAr: 'مزيد بحرفين',
    categoryEn: 'Augmented +2',
    babNameAr: 'انْفَعَلَ (انْفِعَال)',
    pastAr: 'انْفَعَلَ',
    presentAr: 'يَنْفَعِلُ',
    masdarAr: 'انْفِعَال',
    exampleAr: 'انْكَسَرَ - يَنْكَسِرُ - انْكِسَاراً',
    significationAr: 'مطاوعة الثلاثي (فَعَلَ) غالباً في الأفعال الحسية الظاهرة؛ ولا يأتي إلا لازماً.',
    significationEn: 'Reflexive compliance (mutawa’ah) of physical actions; always intransitive.',
    quranExampleAr: '﴿إِذَا السَّمَاءُ انفَطَرَتْ﴾ [الانفطار: ١]',
  },
  {
    categoryAr: 'مزيد بحرفين',
    categoryEn: 'Augmented +2',
    babNameAr: 'افْتَعَلَ (افْتِعَال)',
    pastAr: 'افْتَعَلَ',
    presentAr: 'يَفْتَعِلُ',
    masdarAr: 'افْتِعَال',
    exampleAr: 'اجْتَمَعَ - يَجْتَمِعُ - اجْتِمَاعاً',
    significationAr: 'المطاوعة، الاتخاذ (اختبز)، الاجتهاد والمبالغة في الطلب (اكتسب)، التشارك (اختلف).',
    significationEn: 'Reflexivity, adoption, deliberate effort (iktasaba), or reciprocity.',
    quranExampleAr: '﴿لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ﴾ [البقرة: ٢٨٦]',
  },
  {
    categoryAr: 'مزيد بحرفين',
    categoryEn: 'Augmented +2',
    babNameAr: 'تَفَعَّلَ (تَفَعُّل)',
    pastAr: 'تَفَعَّلَ',
    presentAr: 'يَتَفَعَّلُ',
    masdarAr: 'تَفَعُّل',
    exampleAr: 'تَعَلَّمَ - يَتَعَلَّمُ - تَعَلُّماً',
    significationAr: 'مطاوعة (فعّل)، التكلّف والتدرّج (تصبّر، تحلّم)، التجنب (تأثّم)، الاتخاذ (توسّد).',
    significationEn: 'Compliance with Form II, gradual exertion/effort, or avoidance.',
    quranExampleAr: '﴿وَلَا تَصَعَّرْ خَدَّكَ لِلنَّاسِ﴾ / ﴿تَنَزَّلُ الْمَلَائِكَةُ﴾ [القدر: ٤]',
  },
  {
    categoryAr: 'مزيد بحرفين',
    categoryEn: 'Augmented +2',
    babNameAr: 'تَفَاعَلَ (تَفَاعُل)',
    pastAr: 'تَفَاعَلَ',
    presentAr: 'يَتَفَاعَلُ',
    masdarAr: 'تَفَاعُل',
    exampleAr: 'تَعَاوَنَ - يَتَعَاوَنُ - تَعَاوُناً',
    significationAr: 'التشارك بين اثنين فأكثر (تعاونوا)، التظاهر (تغافل)، التدرج (تزايد).',
    significationEn: 'Mutual participation among multiple agents, feigning, or gradual progression.',
    quranExampleAr: '﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ﴾ [المائدة: ٢]',
  },
  {
    categoryAr: 'مزيد بثلاثة أحرف',
    categoryEn: 'Augmented +3',
    babNameAr: 'اسْتَفْعَلَ (اسْتِفْعَال)',
    pastAr: 'اسْتَفْعَلَ',
    presentAr: 'يَسْتَفْعِلُ',
    masdarAr: 'اسْتِفْعَال',
    exampleAr: 'اسْتَغْفَرَ - يَسْتَغْفِرُ - اسْتِغْفَاراً',
    significationAr: 'الطلب (استغفر: طلب المغفرة)، التحوّل والصيرورة (استحجر الطين)، الاعتقاد والوجدان (استعظم)، المطاوعة (استقام).',
    significationEn: 'Seeking/requesting (istighfar), transformation, deeming/finding, or compliance.',
    quranExampleAr: '﴿فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا﴾ [نوح: ١٠]',
  },
  {
    categoryAr: 'الرباعي المجرد',
    categoryEn: 'Quadriliteral Bare',
    babNameAr: 'فَعْلَلَ (فَعْلَلَة / فِعْلَال)',
    pastAr: 'فَعْلَلَ',
    presentAr: 'يُفَعْلِلُ',
    masdarAr: 'فَعْلَلَة / فِعْلَال',
    exampleAr: 'دَحْرَجَ - يُدَحْرِجُ - دَحْرَجَةً',
    significationAr: 'باب واحد فقط للرباعي المجرد، ويكون في المضاعف (زلزل، وسوس) وغيره (دحرج، بعثَر).',
    significationEn: 'Single bare quadriliteral form, including reduplicated roots (zalzala, waswasa).',
    quranExampleAr: '﴿إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا﴾ [الزلزلة: ١]',
  },
  {
    categoryAr: 'الرباعي المزيد',
    categoryEn: 'Quadriliteral Augmented',
    babNameAr: 'افْعَلَلَّ (افْعِلَّال)',
    pastAr: 'افْعَلَلَّ',
    presentAr: 'يَفْعَلِلُّ',
    masdarAr: 'افْعِلَّال',
    exampleAr: 'اطْمَأَنَّ - يَطْمَئِنُّ - اطْمِئْنَاناً',
    significationAr: 'يدل على شدة المبالغة والاستقرار والتمكن؛ نحو اقشعرّ واطمأنّ واشمأزّ.',
    significationEn: 'Expresses intense, deep-seated stability or sensation (itma’anna, iqsha’arra).',
    quranExampleAr: '﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾ [الرعد: ٢٨]',
  },
];

export const SARF_CHAPTERS: SarfChapter[] = [
  {
    id: 'mizan-sarfi',
    order: 1,
    groupId: 'foundations',
    titleAr: 'تعريف علم الصرف والميزان الصرفي والقلب المكاني',
    titleEn: 'Definition of Sarf, Morphological Scale & Metathesis',
    summaryAr: 'مدخل تأسيسي من أمهات كتب التصريف: حدّ الصرف (لغةً واصطلاحاً)، ما يدخله التصريف وما لا يدخله، قواعد وزن الثلاثي والرباعي والخماسي، والزيادة وتكرار الأصل والقلب المكاني.',
    summaryEn: 'Foundational guide to morphology: scope, words excluded from conjugation, weighing triliterals/quadriliterals/quinquiliterals, affixes, and metathesis.',
    primaryBooksAr: ['الممتع في التصريف لابن عصفور', 'شرح الشافية للرضي', 'شذا العرف للحملاوي'],
    primaryBooksEn: ['Al-Mumti’ (Ibn Usfur)', 'Sharh al-Shafiya (Al-Radi)', 'Shadha al-Arf (Al-Hamlawi)'],
    sections: [
      {
        headingAr: 'حدّ علم الصرف وميدانه وما لا يدخله',
        headingEn: 'Scope of Morphology & What It Excludes',
        definitionAr: 'التصريف في اللغة: التغيير والتحويل؛ قال الله تعالى: ﴿وَتَصْرِيفِ الرِّيَاحِ﴾. وفي الاصطلاح (عند ابن الحاجب في الشافية): «علم بأصول يُعرف بها أحوال أبنية الكلم التي ليست بإعراب». وميدانه: الأسماء المتمكنة (المعربة) والأفعال المتصرفة فقط.',
        definitionEn: 'Linguistically, tasrif means turning and transformation. Technically (Ibn al-Hajib), it studies word-internal structures apart from case endings.',
        keyRulesAr: [
          'لا يدخل التصريف الحروفَ (مثل: مِن، على، هل) لأنها جامدة مجهولة الأصل في الغالب.',
          'لا يدخل الأسماء المبنية (كالضمائر وأسماء الإشارة والموصولات والاستفهام) لشبهها بالحرف.',
          'لا يدخل الأفعال الجامدة (مثل: عسى، ليس، نِعم، بئس، حبّذا).',
          'ثمرة علم الصرف: صون اللسان عن الخطأ في بنية الكلمة، وفهم أسرار الاشتقاق والدلالة القرآنية، وتمكين القارئ من الكشف في المعاجم.',
        ],
        keyRulesEn: [
          'Particles (min, ala, hal) are excluded from morphology.',
          'Indeclinable nouns (pronouns, demonstratives) are excluded due to similarity to particles.',
          'Frozen verbs (laysa, asa, ni’ma, bi’sa) are excluded.',
          'Core benefit: protecting speech from structural errors and unlocking Quranic semantic precision.',
        ],
        examples: [
          {
            wordAr: 'اسْتَكْبَرَ',
            rootAr: 'ك ب ر',
            patternAr: 'اسْتَفْعَلَ',
            analysisAr: 'الكاف فاء الكلمة، الباء عينها، الراء لامها، والهمزة والسين والتاء زائدة بلفظها.',
            analysisEn: 'Root k-b-r maps to f-’-l; hamza, sin, and ta are added literally.',
            sourceAr: 'شذا العرف للحملاوي، باب الميزان الصرفي',
          },
          {
            wordAr: 'جَعْفَر',
            rootAr: 'ج ع ف ر',
            patternAr: 'فَعْلَل',
            analysisAr: 'رباعي مجرد، فُزِنت الأصول الأربعة بزيادة لام ثانية في الميزان.',
            analysisEn: 'Four-radical noun weighed by adding a second lam.',
            sourceAr: 'شرح الشافية للرضي، ج١',
          },
        ],
        quranNoteAr: 'قال تعالى: ﴿وَتَصْرِيفِ الرِّيَاحِ وَالسَّحَابِ الْمُسَخَّرِ﴾ [البقرة: ١٦٤] فدلّ التصريف على تقليب الشيء من حال إلى حال.',
        sourceBookAr: 'الشافية لابن الحاجب وشرح الرضي الإستراباذي',
        sourceBookEn: 'Al-Shafiya & Sharh al-Radi',
      },
      {
        headingAr: 'قواعد الوزن الصرفي والقلب المكاني وحروف الزيادة',
        headingEn: 'Rules of Weighing, Metathesis & Augmentation Letters',
        definitionAr: 'اختار علماء البصرة (المازني وسيبويه) مادة (ف ع ل) ميزاناً لأنها أعم الأفعال معنىً وأكثرها شمولاً. وتُجمع حروف الزيادة العشرة في كلمة (سَأَلْتُمُونِيهَا) أو (هَنَاءٌ وَتَسْلِيمٌ).',
        definitionEn: 'Basran grammarians chose f-’-l as the universal scale. The 10 augmentation letters are summarized in sa’altumuniha.',
        keyRulesAr: [
          'ما كان على ثلاثة أصول يُوزن بـ(فَعَلَ)، والرباعي بـ(فَعْلَلَ)، والخماسي بـ(فَعَلَّل) مثل سَفَرْجَل.',
          'إن كانت الزيادة بتكرار حرف أصلي كُرّر مقابله في الميزان: عَلَّمَ (فَعَّلَ)، جَلْبَبَ (فَعْلَلَ).',
          'إن كانت الزيادة بغير التضعيف قُوبلت بلفظها: كَاتِب (فَاعِل)، مُسْتَخْرِج (مُسْتَفْعِل).',
          'إن حُذف حرف أصلي من الموزون حُذف مقابله في الميزان: قُلْ (فُلْ)، عِدْ (عِلْ)، قِ (عِ)، ادْعُ (افْعُ).',
          'إن وقع قلب مكاني قُلِب الميزان مثله: أَيِسَ من يَئِسَ وزنها (عَفِلَ)، حَادِي من وَاحِد وزنها (عَالِف)، أَشْيَاءُ عند الخليل وسيبويه (لَفْعَاء) على قول.',
        ],
        keyRulesEn: [
          'Triliteral=fa’ala, quadriliteral=fa’lala, quinquiliteral=fa’allal.',
          'Geminated root letters repeat the scale letter (allama -> fa’ala).',
          'Deleted root letters are deleted from the scale (qul -> ful, id -> il).',
          'Metathesis reverses the corresponding scale letters (ayisa -> afila).',
        ],
        examples: [
          {
            wordAr: 'قِ (أمر من وَقَى)',
            rootAr: 'و ق ي',
            patternAr: 'عِ',
            analysisAr: 'حُذفت الفاء (الواو) لوقوعها مثالاً، وحُذفت اللام (الألف/الياء) للبناء، فبقي عين الكلمة وحدها.',
            analysisEn: 'Both first (waw) and final (ya) radicals are dropped, leaving only the middle radical (’ayn).',
            sourceAr: 'الممتع الكبير في التصريف لابن عصفور',
          },
          {
            wordAr: 'بَاعَ',
            rootAr: 'ب ي ع',
            patternAr: 'فَعَلَ',
            analysisAr: 'تُوزن على الأصل قبل الإعلال بالقلب؛ فأصلها (بَيَعَ) على وزن (فَعَلَ).',
            analysisEn: 'Weighed according to its underlying form baya’a before vocalic shift.',
            sourceAr: 'شذا العرف للحملاوي',
          },
        ],
        sourceBookAr: 'الكتاب لسيبويه، والمنصف لابن جني، وشذا العرف',
        sourceBookEn: 'Al-Kitab (Sibawayh) & Al-Munsif (Ibn Jinni)',
      },
    ],
  },
  {
    id: 'mujarad-mazid',
    order: 2,
    groupId: 'verbs',
    titleAr: 'أبواب الثلاثي المجرد والمزيد ومعاني الزيادة',
    titleEn: 'Triliteral Bare & Augmented Verbs and Semantic Additions',
    summaryAr: 'حصر دقيق لأبواب الفعل الخمسة والثلاثين (المذكورة في متن بناء الأفعال ولامية الأفعال)، مع قاعدة «زيادة المبنى تدل على زيادة المعنى» وشواهد قرآنية.',
    summaryEn: 'Comprehensive survey of the 35 verb chapters cited in Bina al-Af’al and Lamiyyat al-Af’al, exploring how form augmentation transforms meaning.',
    primaryBooksAr: ['لامية الأفعال لابن مالك', 'بناء الأفعال', 'معاني الأبنية في العربية لفاضل السامرائي (مستمد من أمهات الكتب)'],
    primaryBooksEn: ['Lamiyyat al-Af’al (Ibn Malik)', 'Bina al-Af’al', 'Classical Sarf Treatises'],
    sections: [
      {
        headingAr: 'قاعدة أبواب الثلاثي المجرد الستة (بيت النظم الجامع)',
        headingEn: 'Mnemonic Key to the Six Triliteral Chapters',
        definitionAr: 'جُمعت أبواب الثلاثي المجرد الستة باعتبار حركة عين الماضي والمضارع في البيت التعليمي الشهير: «فَتْحُ ضَمٍّ، فَتْحُ كَسْرٍ، فَتْحَتَانْ — كَسْرُ فَتْحٍ، ضَمُّ ضَمٍّ، كَسْرَتَانْ».',
        definitionEn: 'The six triliteral verb conjugations are determined strictly by the vowel of the middle radical in past and present tense.',
        keyRulesAr: [
          'فَعَلَ - يَفْعُلُ: نَصَرَ - يَنْصُرُ، كَتَبَ - يَكْتُبُ.',
          'فَعَلَ - يَفْعِلُ: ضَرَبَ - يَضْرِبُ، جَلَسَ - يَجْلِسُ.',
          'فَعَلَ - يَفْعَلُ: فَتَحَ - يَفْتَحُ، ذَهَبَ - يَذْهَبُ (غالباً لحرف حلقي، ويُستثنى أَبَى - يَأْبَى).',
          'فَعِلَ - يَفْعَلُ: عَلِمَ - يَعْلَمُ، فَرِحَ - يَفْرَحُ.',
          'فَعُلَ - يَفْعُلُ: كَرُمَ - يَكْرُمُ، حَسُنَ - يَحْسُنُ (لازمٌ دوماً ويدل على السجايا).',
          'فَعِلَ - يَفْعِلُ: حَسِبَ - يَحْسِبُ، وَرِثَ - يَرِثُ (مقصور على أفعال سماعية محدودة).',
        ],
        keyRulesEn: [
          'a-u (nasara/yansuru), a-i (daraba/yadribu), a-a (fataha/yaftahu).',
          'i-a (alima/ya’lamu), u-u (karuma/yakrumu - always intransitive), i-i (hasiba/yahsibu).',
        ],
        examples: [
          {
            wordAr: 'أَبَى - يَأْبَى',
            rootAr: 'أ ب ي',
            patternAr: 'فَعَلَ - يَفْعَلُ',
            analysisAr: 'شاذٌ في الباب الثالث لأنه لم تشتمل عينه ولا لامه على حرف حلق (سوى الهمزة عند من عدّ الهمزة فيه، أو هي فاء لا عين ولا لام).',
            analysisEn: 'Rare exception in Form a-a without a guttural middle or final radical.',
            sourceAr: 'شرح لامية الأفعال لبحرق الحضرمي',
          },
        ],
        sourceBookAr: 'لامية الأفعال لابن مالك ومتن بناء الأفعال',
        sourceBookEn: 'Lamiyyat al-Af’al (Ibn Malik) & Bina al-Af’al',
      },
      {
        headingAr: 'المزيد وأسراره الدلالية في القرآن الكريم',
        headingEn: 'Augmented Verb Patterns & Quranic Nuance',
        definitionAr: 'قرر أئمة الصرف والبلاغة قاعدة ذهبية: «كل زيادة في المبنى تؤدي إلى زيادة في المعنى»، وإنما يُلجأ إلى المزيد لإفادة معنى دقيق لا يؤديه المجرّد.',
        definitionEn: 'Classical scholars established that every structural addition adds a deliberate shade of meaning.',
        keyRulesAr: [
          'الفرق بين (نَزَّلَ) و(أَنْزَلَ): أَنْزَلَ يفيد الإنزال مطلقاً أو جملة واحدة (كالقرآن إلى السماء الدنيا)، بينما نَزَّلَ يفيد التكثير والتدرج والتنجيم.',
          'الفرق بين (كَسَبَ) و(اكْتَسَبَ): اكْتَسَبَ على وزن افتعل يفيد العمل بزيادة تعمّل ومحاولة وتكسب، فجيء بها للسيئات لإشعار أن الشر يحتاج مجاهدة لنفسه.',
          'الفرق بين (اسْتَاعَ) و(اسْتَطَاعَ) في سورة الكهف: حذف التاء في ﴿فَمَا اسْطَاعُوا أَن يَظْهَرُوهُ﴾ لأن الصعود أهون، وإثباتها في ﴿وَمَا اسْتَطَاعُوا لَهُ نَقْبًا﴾ لأن النقب أشق وأشد.',
        ],
        keyRulesEn: [
          'Anzala (Form IV) vs Nazzala (Form II): holistic descent vs gradual repeated revelation.',
          'Kasaba vs Iktasaba: natural attainment vs deliberate effortful acquisition.',
          'Ista’a vs Istata’a in Surat al-Kahf: phonetic/morphological weight mirroring physical difficulty.',
        ],
        examples: [
          {
            wordAr: 'غَلَّقَتْ',
            rootAr: 'غ ل ق',
            patternAr: 'فَعَّلَتْ',
            analysisAr: 'التشديد في اللام يدل على التكثير؛ أي أغلقت أبواباً متعددة بإحكام شديد (سورة يوسف: ٢٣).',
            analysisEn: 'Gemination indicates closing multiple doors firmly.',
            sourceAr: 'الكشاف والبحر المحيط والتفسير الكبير',
          },
        ],
        quranNoteAr: 'قال تعالى: ﴿وَلَمَّا بَلَغَ أَشُدَّهُ﴾ و﴿وَغَلَّقَتِ الْأَبْوَابَ﴾ [يوسف: ٢٣]؛ لم يقل (أغلقت) لأن المقام مقام تكثير وتشديد.',
        sourceBookAr: 'شرح الشافية، والبحر المحيط لأبي حيان الأندلسي',
        sourceBookEn: 'Sharh al-Shafiya & Al-Bahr al-Muhit',
      },
    ],
  },
  {
    id: 'sahih-mutall',
    order: 3,
    groupId: 'verbs',
    titleAr: 'الفعل الصحيح والفعل المعتل وتقاسيمهما السبعة',
    titleEn: 'Sound & Weak Verbs (All Seven Classical Divisions)',
    summaryAr: 'التقسيم الصرفي الدقيق للفعل باعتبار سلامة أصوله أو وجود حروف العلة (الواو، الألف، الياء) فيها وأحكام إسناد كل نوع إلى الضمائر.',
    summaryEn: 'Exact classification of sound (salim, mahmuz, muda’af) and weak (mithal, ajwaf, naqis, lafif) roots and pronoun attachment.',
    primaryBooksAr: ['تصريف العزّي للزنجاني', 'شذا العرف للحملاوي', 'نزهة الطرف للميداني'],
    primaryBooksEn: ['Tasrif al-Izzi (Al-Zanjani)', 'Shadha al-Arf', 'Nuzhat al-Tarf (Al-Maydani)'],
    sections: [
      {
        headingAr: 'أقسام الصحيح وأقسام المعتل',
        headingEn: 'Categories of Sound and Weak Roots',
        definitionAr: 'الصحيح ما خلت أصوله من حروف العلة (و، ا، ي)، والمعتل ما كان في أصوله حرف علة أو أكثر.',
        definitionEn: 'Sound verbs have no weak radical in their root; weak verbs contain one or more of (w, a, y).',
        keyRulesAr: [
          'أقسام الصحيح ثلاثة: السالم (سَلِم من الهمزة والتضعيف: كَتَبَ)، المهموز (أَحَد أصوله همزة: أَمَرَ، سَأَلَ، قَرَأَ)، المضعّف (الثلاثي كَمَدَّ وشَدَّ، والرباعي كزَلْزَلَ).',
          'أقسام المعتل أربعة: المثال (فاءه علة: وَعَدَ، يَسَرَ)، الأجوف (عينه علة: قَالَ، بَاعَ)، الناقص (لامه علة: دَعَا، رَمَى، رَضِيَ)، اللفيف (فيه حرفا علة: مفروق كـ وَقَى، ومقرون كـ طَوَى).',
          'الاعتبار في الحكم على الفعل بأصوله الماضية المجردة؛ فالفعل (يُوعِدُ) مثال، والفعل (أَكْرَمَ) صحيح سالم لأن الهمزة زائدة وليست أصلية.',
        ],
        keyRulesEn: [
          'Sound (3): Salim, Mahmuz (hamzated), Muda’af (doubled).',
          'Weak (4): Mithal (1st), Ajwaf (2nd), Naqis (3rd), Lafif (two weak: mafrūq/maqrūn).',
          'Classification depends strictly on the bare root letters, not added prefixes.',
        ],
        examples: [
          {
            wordAr: 'يَعِدُ / عِدْ',
            rootAr: 'و ع د',
            patternAr: 'يَعِلُ / عِلْ',
            analysisAr: 'مثال واوي؛ حُذفت واوه في المضارع لوقوعها بين عدوتيها: الياء المفتوحة والكسرة التي بعدها.',
            analysisEn: 'Initial waw is dropped between the open prefix ya and following kasra.',
            sourceAr: 'شرح الشافية للرضي، باب الإعلال بالحذف',
          },
          {
            wordAr: 'تُقَضَّى / قُضِيَ',
            rootAr: 'ق ض ي',
            patternAr: 'فُعِلَ',
            analysisAr: 'ناقص يائي؛ تبقى الياء مفتوحة في الماضي المجهول لخفة الفتحة عليها.',
            analysisEn: 'Final ya remains vocalized in passive past for phonetic ease.',
            sourceAr: 'الممتع لابن عصفور',
          },
        ],
        sourceBookAr: 'تصريف العزّي وشرح التفتازاني عليه',
        sourceBookEn: 'Tasrif al-Izzi & Al-Taftazani Commentary',
      },
      {
        headingAr: 'توكيد الفعل بالنونين والمبني للمعلوم والمجهول',
        headingEn: 'Energetic Nun & Active/Passive Voice Patterns',
        definitionAr: 'يتصل الفعلان المضارع والأمر بنون التوكيد الثقيلة أو الخفيفة دون الماضي، وتختلف أحكام التوكيد وجوباً وجوازاً وامتناعاً.',
        definitionEn: 'Present and imperative verbs accept energetic nuns; past verbs do not. Passive voice alters internal vowels systematically.',
        keyRulesAr: [
          'الماضي يُبنى للمجهول بضم أوله وكسر ما قبل آخره (كُتِبَ)، وبضم كل متحرك قبل آخره إذا بُدئ بتاء مطاوعة (تُعُلِّمَ) أو همزة وصل (اسْتُخْرِجَ).',
          'المضارع يُبنى للمجهول بضم أوله وفتح ما قبل آخره (يُكْتَبُ، يُسْتَخْرَجُ).',
          'الأجوف في الماضي المجهول يجوز فيه الكسر الخالص (قِيلَ، بِيعَ) والإشمام (قراءة الكسائي وهشام) والضمّ الخالص لغةً.',
          'التوكيد بالنون الخفيفة يرد في القرآن في موضعين شهيرين: ﴿لَنَسْفَعًا بِالنَّاصِيَةِ﴾ [العلق: ١٥] و﴿وَلَيَكُونًا مِّنَ الصَّاغِرِينَ﴾ [يوسف: ٣٢] وكُتبا بالتنوين رسماً.',
        ],
        keyRulesEn: [
          'Past passive: damma on first/preceding vowels, kasra on penultimate (kutiba, ustukhrija).',
          'Present passive: damma on first, fatha on penultimate (yuktabu).',
          'Light energetic nun appears twice in the Quran written in tanwin orthography (96:15, 12:32).',
        ],
        examples: [
          {
            wordAr: 'لَنَسْفَعًا',
            rootAr: 'س ف ع',
            patternAr: 'نَفْعَلَنْ',
            analysisAr: 'مضارع متصل بنون التوكيد الخفيفة، كُتبت بصورة ألف تنوين للوقف عليها بالألف.',
            analysisEn: 'Verb with light energetic nun represented orthographically with fathatan alif.',
            sourceAr: 'الكتاب لسيبويه وتفسير القرطبي والطبري',
          },
        ],
        sourceBookAr: 'أوضح المسالك لابن هشام، وشذا العرف',
        sourceBookEn: 'Awdah al-Masalik (Ibn Hisham) & Shadha al-Arf',
      },
    ],
  },
  {
    id: 'masadir',
    order: 4,
    groupId: 'derivatives',
    titleAr: 'المصادر (الثلاثية والرباعية، الميمي، الصناعي، المرة، الهيئة)',
    titleEn: 'Verbal Nouns (Regular, Irregular, Mimi, Artificial, Instance & Manner)',
    summaryAr: 'من أدق أبواب الصرف: الخلاف البصري الكوفي في أصل الاشتقاق (المصدر أم الفعل)، والمصادر القياسية وغير القياسية، ومشتقات المعاني.',
    summaryEn: 'Covers the Basran vs Kufan debate on the origin of derivation, standard/lexical masdars, and semantic derivatives.',
    primaryBooksAr: ['الإنصاف في مسائل الخلاف لابن الأنباري', 'شرح ابن عقيل', 'شذا العرف'],
    primaryBooksEn: ['Al-Insaf (Ibn al-Anbari)', 'Sharh Ibn Aqil', 'Shadha al-Arf'],
    sections: [
      {
        headingAr: 'المصدر القياسي والسماعي والخلاف البصري الكوفي',
        headingEn: 'Regular vs. Lexical Masdars & Derivation Debate',
        definitionAr: 'المصدر هو الاسم الدال على الحدث المجرّد من الزمان. وذهب البصريون إلى أن المصدر أصلٌ والفعل مشتق منه؛ وذهب الكوفيون إلى أن الفعل أصل والمصدر فرع عنه (المسألة ٢٨ في الإنصاف لابن الأنباري).',
        definitionEn: 'The masdar names the pure event without tense. Basrans hold it is the origin of verbs; Kufans argue verbs originate masdars.',
        keyRulesAr: [
          'أكثر مصادر الثلاثي سماعية، لكن لها ضوابط غالبية: الحِرفة على (فِعَالَة) مثل زِرَاعَة وتِجَارَة؛ الامتناع على (فِعَال) مثل إِبَاء وجِمَاح؛ الصوت على (فُعَال / فَعِيل) مثل بُكَاء وصَهِيل؛ الداء على (فُعَال) مثل سُعَال وزُكَام؛ اللون على (فُعْلَة) مثل حُمْرَة؛ الحركة والاضطراب على (فَعَلَان) مثل غَلَيَان وخَفَقَان.',
          'مصادر غير الثلاثي قياسية كلها: أَفْعَلَ -> إِفْعَال، فَعَّلَ -> تَفْعِيل، فَاعَلَ -> فِعَال/مُفَاعَلَة، انْفَعَلَ -> انْفِعَال، اسْتَفْعَلَ -> اسْتِفْعَال.',
          'المصدر الميمي: يبدأ بميم زائدة لغير المفاعلة (مَفْعَل / مَفْعِل) نحو مَقْتَل ومَوْعِد ومَخْرَج.',
          'المصدر الصناعي: بزيادة ياء مشددة وتاء مربوطة (حُرِّيَّة، وَطَنِيَّة، إِنْسَانِيَّة) بشرط ألا يقع نعتاً.',
          'اسم المرة: على (فَعْلَة) من الثلاثي (جَلْسَة، سَجْدَة). واسم الهيئة: على (فِعْلَة) بالكسر (جِلْسَة، مِشْيَة، قِتْلَة).',
        ],
        keyRulesEn: [
          'Semantic templates for Form I: fi’ala (craft), fi’al (refusal), fu’al/fa’il (sound), fu’al (illness), fa’alan (motion).',
          'Forms II–X have 100% regular predictable masdars.',
          'Ism al-Marrah (single instance): fa’lah. Ism al-Hay’ah (manner): fi’lah.',
        ],
        examples: [
          {
            wordAr: 'قِتْلَة / قَتْلَة',
            rootAr: 'ق ت ل',
            patternAr: 'فِعْلَة / فَعْلَة',
            analysisAr: 'بكسر القاف اسم هيئة (حسن الهيئة في الذبح)، وبفتحها اسم مرة واحدة.',
            analysisEn: 'Kasra denotes manner (fi’lah); fatha denotes a single instance (fa’lah).',
            sourceAr: 'حديث شداد بن أوس في صحيح مسلم (رقم ١٩٥٥)',
          },
        ],
        sourceBookAr: 'الإنصاف لابن الأنباري، وشرح الشافية للرضي',
        sourceBookEn: 'Al-Insaf & Sharh al-Shafiya',
      },
    ],
  },
  {
    id: 'mushtaqqat',
    order: 5,
    groupId: 'derivatives',
    titleAr: 'المشتقات السبعة: اسم الفاعل والمفعول والمبالغة والصفة المشبهة والتفضيل',
    titleEn: 'The Seven Derived Nouns & Participles',
    summaryAr: 'صياغة ودلالات المشتقات في كلام العرب والقرآن الكريم: الفروق الدقيقة بين اسم الفاعل والصفة المشبهة وصيغ المبالغة الخمس القياسية.',
    summaryEn: 'Formation and subtle Quranic distinctions between active participles, intensive forms, assimilated adjectives, and elatives.',
    primaryBooksAr: ['المقتضب للمبرد', 'أوضح المسالك لابن هشام', 'شذا العرف'],
    primaryBooksEn: ['Al-Muqtadab (Al-Mubarrad)', 'Awdah al-Masalik', 'Shadha al-Arf'],
    sections: [
      {
        headingAr: 'اسم الفاعل وصيغ المبالغة والصفة المشبهة',
        headingEn: 'Active Participle, Intensive Patterns & Assimilated Adjectives',
        definitionAr: 'يدل اسم الفاعل على الحدث ومن قام به على وجه التجدد والحدوث، بينما تدل الصفة المشبهة على الثبوت والدوام (كـ رَحِيم وعَظِيم وكَرِيم)، وتدل صيغ المبالغة على الكثرة.',
        definitionEn: 'Active participles express transient agency; assimilated adjectives denote enduring traits; intensive forms denote frequency.',
        keyRulesAr: [
          'اسم الفاعل من الثلاثي على (فَاعِل) ومن غير الثلاثي على وزن مضارعه مع إبدال حرف المضارعة ميماً مضمومة وكسر ما قبل الآخر (مُؤْمِن، مُحْسِن، مُسْتَغْفِر).',
          'صيغ المبالغة القياسية خمسة: فَعَّال (غَفَّار)، مِفْعَال (مِنْعَام)، فَعُول (غَفُور، شَكُور)، فَعِيل (سَمِيع، عَلِيم)، فَعِل (حَذِر، فَرِح).',
          'اسم المفعول من الثلاثي على (مَفْعُول)، ومن غير الثلاثي بضم أوله وفتح ما قبل آخره (مُكَرَّم، مُصْطَفَى).',
          'اسم التفضيل على وزن (أَفْعَل) ومؤنثه (فُعْلَى)، ويشترك في شروط التعجب السبعة (ثلاثي، مثبت، متصرف، مبني للمعلوم، تام، قابل للتفاوت، ليس الوصف منه على أفعل فعلاء).',
          'اسما الزمان والمكان: على (مَفْعَل) أو (مَفْعِل) من الثلاثي، وعلى وزن اسم المفعول من غير الثلاثي (مُصَلَّى، مُهَاجَر).',
          'اسم الآلة: أوزانه القياسية القديمة ثلاثة (مِفْعَال، مِفْعَل، مِفْعَلَة) مثل مِفْتَاح ومِبْرَد ومِطْرَقَة.',
        ],
        keyRulesEn: [
          'Active participle: fa’il (Form I) or mu-...-i- (Forms II–X).',
          'Five standard intensive patterns: fa’’al, mif’al, fa’ul, fa’il, fa’il.',
          'Passive participle: maf’ul (Form I) or mu-...-a- (Forms II–X).',
          'Tool nouns: mif’al (long), mif’al (short), mif’alah.',
        ],
        examples: [
          {
            wordAr: 'الرَّحْمَٰنُ الرَّحِيمُ',
            rootAr: 'ر ح م',
            patternAr: 'فَعْلَان / فَعِيل',
            analysisAr: 'فَعْلَان (الرحمن) يدل على السعة والامتلاء والشمول، وفَعِيل (الرحيم) صفة مشبهة تدل على الثبوت واللزوم.',
            analysisEn: 'Fa’lan conveys vast encompassing fullness; fa’il denotes constant, enduring mercy.',
            sourceAr: 'تفسير ابن كثير والقرطبي والتحرير والتنوير (الفاتحة: ٣)',
          },
          {
            wordAr: 'سَلَّام / مِصْبَاح',
            rootAr: 'ص ب ح',
            patternAr: 'مِفْعَال',
            analysisAr: 'اسم آلة على وزن (مِفْعَال) ورد في قوله تعالى: ﴿الْمِصْبَاحُ فِي زُجَاجَةٍ﴾ [النور: ٣٥].',
            analysisEn: 'Standard instrument noun pattern mif’al attested in Quran 24:35.',
            sourceAr: 'شذا العرف للحملاوي، باب اسم الآلة',
          },
        ],
        sourceBookAr: 'المقتضب للمبرد، وشرح الشافية، والتحرير والتنوير',
        sourceBookEn: 'Al-Muqtadab, Sharh al-Shafiya & Al-Tahrir wal-Tanwir',
      },
    ],
  },
  {
    id: 'tasghir-nasab-jumoo',
    order: 6,
    groupId: 'nouns',
    titleAr: 'المقصور والمنقوص والممدود، الجمع والتصغير والنسب',
    titleEn: 'Nominal Endings, Broken Plurals, Diminutive & Nisba',
    summaryAr: 'أحكام الأسماء المختومة بألف أو ياء أو همزة، وضوابط جموع القلة والكثرة وصيغ منتهى الجموع، وأبنية التصغير (فُعَيْل، فُعَيْعِل، فُعَيْعِيل) والنسب.',
    summaryEn: 'Rules of shortened/defective/extended nouns, plurals of paucity vs abundance, diminutive patterns, and nisba adjectives.',
    primaryBooksAr: ['الكتاب لسيبويه', 'أوضح المسالك لابن هشام', 'جامع الدروس العربية للغلاييني'],
    primaryBooksEn: ['Al-Kitab (Sibawayh)', 'Awdah al-Masalik', 'Classical Morphology References'],
    sections: [
      {
        headingAr: 'المقصور والمنقوص والممدود وجموع التكسير',
        headingEn: 'Shortened/Defective/Extended Nouns & Broken Plurals',
        definitionAr: 'جمع التكسير ما دلّ على أكثر من اثنين مع تغيير صورة مفرده، وينقسم إلى جمع قلة (للعدد من ٣ إلى ١٠) وجمع كثرة (من ٣ إلى ما لا نهاية).',
        definitionEn: 'Broken plurals reshape the singular stem and split into plurals of paucity (3–10) and abundance (3–infinity).',
        keyRulesAr: [
          'أوزان جموع القلة أربعة لا غير: أَفْعُل (أَنْفُس)، أَفْعَال (أَقْلَام)، أَفْعِلَة (أَطْعِمَة)، فِعْلَة (فِتْيَة).',
          'من أوزان صيغ منتهى الجموع الممنوعة من الصرف: مَفَاعِل (مَسَاجِد)، مَفَاعِيل (مَصَابِيح)، فَوَاعِل (شَوَاعِر)، فَعَائِل (رَسَائِل).',
          'المقصور: ينتهي بألف لازمة (مُصْطَفَى، فَتَى). المنقوص: ينتهي بياء لازمة مكسور ما قبلها (قَاضِي، دَاعِي). الممدود: ينتهي بهمزة قبلها ألف زائدة (سَمَاء، صَحْرَاء، إِنْشَاء).',
          'أوزان التصغير ثلاثة فقط: فُعَيْل للثلاثي (رُجَيْل، عُبَيْد، بُنَيّ)، فُعَيْعِل للرباعي (دُرَيْهِم، جُعَيْفِر)، فُعَيْعِيل للخماسي الذي رابعه حرف لين (عُصَيْفِير، مُفَيْتِيح).',
          'النسب: إلحاق ياء مشددة مكسور ما قبلها بآخر الاسم مع كسر الحرف الأخير (مَكِّيّ، قَيْرَوَانِيّ، تُونُسِيّ)؛ وتُحذف تاء التأنيث عند النسب.',
        ],
        keyRulesEn: [
          'Four plurals of paucity: af’ul, af’al, af’ilah, fi’lah.',
          'Ultimate plural patterns (diptotes): mafa’il, mafa’il, fawa’il, fa’a’il.',
          'Three diminutive forms: fu’ayl, fu’ay’il, fu’ay’il (long i).',
          'Nisba adds doubled ya and drops feminine ta marbuta.',
        ],
        examples: [
          {
            wordAr: 'يَا بُنَيَّ',
            rootAr: 'ب ن و',
            patternAr: 'فُعَيْل',
            analysisAr: 'تصغير (ابْن)؛ رُدّت لامه المحذوفة (الواو) ثم اجتمعت ياء التصغير والواو وسبقت إحداهما بالسكون فقُلبت الواو ياءً وأُدغمت.',
            analysisEn: 'Diminutive of ibn: the dropped final waw is restored, assimilates with the diminutive ya, producing bunayy.',
            sourceAr: 'القرطبي والبحر المحيط (لقمان: ١٣)',
          },
          {
            wordAr: 'أَشْهُرٌ مَّعْلُومَاتٌ / أَيَّامًا مَّعْدُودَاتٍ',
            rootAr: 'ش ه ر',
            patternAr: 'أَفْعُل / أَفْعَال',
            analysisAr: 'جاء (أشهر) على جمع القلة (أَفْعُل) لأن أشهر الحج ثلاثة (شوال وذو القعدة وعشر ذي الحجة).',
            analysisEn: 'Plural of paucity ash’hur fits the three months of Hajj.',
            sourceAr: 'تفسير الطبري والتحرير والتنوير (البقرة: ١٩٧)',
          },
        ],
        sourceBookAr: 'الكتاب لسيبويه، وشرح ابن عقيل على الألفية',
        sourceBookEn: 'Al-Kitab (Sibawayh) & Sharh Ibn Aqil',
      },
    ],
  },
  {
    id: 'ilal-ibdal-idgham',
    order: 7,
    groupId: 'phonology',
    titleAr: 'الإعلال والإبدال والإدغام وأصول التخفيف العربي',
    titleEn: 'Vocalic Change (I’lal), Substitution (Ibdal) & Gemination (Idgham)',
    summaryAr: 'ذروة علم التصريف التي تتكشف فيها عبقرية اللسان العربي في تخفيف الحروف المتقاربة والمتماثلة والمتحركة، وبيان أصول الكلمات القرآنية.',
    summaryEn: 'The apex of Arabic morphology revealing phonetic ease rules in transforming vowels, substituting consonants, and merging identical letters.',
    primaryBooksAr: ['المنصف لابن جني', 'الممتع في التصريف لابن عصفور', 'شرح الشافية للرضي'],
    primaryBooksEn: ['Al-Munsif (Ibn Jinni)', 'Al-Mumti’ (Ibn Usfur)', 'Sharh al-Shafiya (Al-Radi)'],
    sections: [
      {
        headingAr: 'أنواع الإعلال الثلاثة: القلب والنقل والحذف',
        headingEn: 'The Three Types of I’lal',
        definitionAr: 'الإعلال تغييرٌ يطرأ على حروف العلة الثلاثة (الواو والألف والياء) والهمزة عند التقائها بالسواكن أو الحركات الثقيلة طلباً للخفة في النطق.',
        definitionEn: 'I’lal modifies weak letters (w, a, y) and hamza to eliminate phonetic heaviness.',
        keyRulesAr: [
          'الإعلال بالقلب: «إذا تحركت الواو أو الياء وانفتح ما قبلهما قُلبتا ألفاً»؛ مثل قَوَلَ -> قَالَ، بَيَعَ -> بَاعَ، دَعَوَ -> دَعَا، رَمَيَ -> رَمَى.',
          'قلب الواو ياءً إذا وقعت بعد كسرة وتطرفت أو سكنت: مِوْزَان -> مِيزَان، رَضِوَ -> رَضِيَ، الدَّاعِو -> الدَّاعِي.',
          'الإعلال بالنقل (التسكين): نقل حركة حرف العلة المعتلّ إلى الساكن الصحيح قبله: يَقْوُلُ -> يَقُولُ، يَبْيِعُ -> يَبِيعُ.',
          'الإعلال بالحذف: لالتقاء الساكنين (قُلْ أصلها قُوْلْ، بِعْ أصلها بِيْعْ)، أو في المثال الواوي المكسور العين مضارعاً (يَعِدُ أصلها يَوْعِدُ).',
        ],
        keyRulesEn: [
          'Transformation: moving w/y after fatha -> alif (qawala -> qala).',
          'Transfer: moving vowel from weak letter to preceding vowelless consonant (yaqwulu -> yaqulu).',
          'Deletion: removing weak letter to break two consecutive sukun letters (quwl -> qul).',
        ],
        examples: [
          {
            wordAr: 'مِيزَان / مِيقَات',
            rootAr: 'و ز ن / و ق ت',
            patternAr: 'مِفْعَال',
            analysisAr: 'الأصل (مِوْزَان) و(مِوْقَات)، فقُلبت الواو الساكنة ياءً لسكونها وانكسار ما قبلها.',
            analysisEn: 'Waw after kasra shifts to ya for phonetic harmony (miwzan -> mizan).',
            sourceAr: 'الممتع لابن عصفور، باب الإعلال بالقلب',
          },
          {
            wordAr: 'اصْطَفَى / اصْطَبَرَ',
            rootAr: 'ص ف و / ص ب ر',
            patternAr: 'افْتَعَلَ',
            analysisAr: 'إبدال صرفي: وقعت تاء (افتعل) بعد أحد حروف الإطباق (ص، ض، ط، ظ) فأُبدلت طاءً (اصْتَفَى -> اصْطَفَى).',
            analysisEn: 'Taa of Form VIII turns into emphatic taa after emphatic consonants (is-tafa -> istafa).',
            sourceAr: 'المنصف لابن جني وشذا العرف',
          },
        ],
        sourceBookAr: 'المنصف لابن جني، والممتع لابن عصفور',
        sourceBookEn: 'Al-Munsif & Al-Mumti’',
      },
      {
        headingAr: 'قواعد الإبدال في تاء (افْتَعَلَ) والإدغام الصرفي',
        headingEn: 'Form VIII Consonant Substitution & Idgham',
        definitionAr: 'الإبدال وضع حرف مكان حرف آخر في غير حروف العلة غالباً (كإبدال تاء افتعل طاءً أو دالاً)، والإدغام إدخال حرف ساكن في مثله متحرك ليصيرا حرفاً مشدداً.',
        definitionEn: 'Ibdal swaps non-weak consonants (especially Form VIII ta); Idgham merges two identical adjacent consonants.',
        keyRulesAr: [
          'إذا كانت فاء (افْتَعَلَ) صاداً أو ضاداً أو طاءً أو ظاءً أُبدلت التاء طاءً: اصْطَفَى، اضْطَرَّ، اطَّلَعَ (بإدغام الطاءين)، اظَّلَمَ.',
          'إذا كانت فاء (افْتَعَلَ) دالاً أو ذالاً أو زاياً أُبدلت التاء دالاً: ادَّكَرَ (أصلها اذْتَكَرَ)، ازْدَادَ (أصلها ازْتَادَ)، ادَّعَى (أصلها ادْتَعَى).',
          'الإدغام واجب إذا اجتمع مثلان متحركان في كلمة واحدة كـ(مَدَدَ -> مَدَّ) و(رَدَدَ -> رَدَّ)، إلا إذا اتصل بضمير رفع متحرك فيُفكّ (مَدَدْتُ، رَدَدْنَا).',
          'في قوله تعالى: ﴿وَمَن يُشَاقِقِ اللَّهَ﴾ [الأنفال: ١٣] و﴿وَمَن يُشَاقِّ اللَّهَ﴾ [الحشر: ٤]: الأول بالفكّ (لغة الحجاز) والثاني بالإدغام (لغة تميم) وكلاهما قراءة متواترة فصيحة.',
        ],
        keyRulesEn: [
          'After s/d/t/z (emphatics): Form VIII ta -> emphatic ta (istafa, idtarra).',
          'After d/dh/z: Form VIII ta -> dal (izdada, iddakhara).',
          'Idgham is mandatory on doubled stems except with vocalized subject pronouns (madadtu).',
        ],
        examples: [
          {
            wordAr: 'فَهَلْ مِن مُّدَّكِرٍ',
            rootAr: 'ذ ك ر',
            patternAr: 'مُفْتَعِل',
            analysisAr: 'الأصل (مُذْتَكِر)، قُلبت التاء دالاً ثم قُلبت الذال دالاً وأُدغمت الدالان فصارت (مُدَّكِر).',
            analysisEn: 'Multi-step assimilation: mudhtakir -> mudhdakir -> muddakir.',
            sourceAr: 'تفسير الطبري والبحر المحيط (القمر: ١٥)',
          },
        ],
        sourceBookAr: 'شرح الشافية للرضي، وإتحاف فضلاء البشر',
        sourceBookEn: 'Sharh al-Shafiya (Al-Radi)',
      },
    ],
  },
];

export const SARF_VERSES: SarfQuranVerse[] = [
  {
    id: 'v-qadar-rahma',
    groupId: 'derivatives',
    surahRefAr: 'سورة الفاتحة: ٣',
    surahRefEn: 'Al-Fatihah 1:3',
    verseAr: '﴿الرَّحْمَٰنِ الرَّحِيمِ﴾',
    targetWordAr: 'الرَّحْمَٰنِ / الرَّحِيمِ',
    rootAr: 'ر ح م',
    patternAr: 'فَعْلَان / فَعِيل',
    morphologicalFormAr: 'صفتان مشبّهتان للمبالغة والثبوت',
    morphologicalAnalysisAr: 'كلاهما مشتق من الرحمة على وجه المبالغة، لكن (فَعْلَان) للامتلاء والسعة والحال الغالبة المختصة بالله، و(فَعِيل) للثبوت واللزوم والدوام.',
    morphologicalAnalysisEn: 'Both derive from r-h-m: fa’lan emphasizes vast encompassing fullness exclusive to Allah, while fa’il expresses constant, abiding mercy.',
    tafsirs: [
      {
        mufassirAr: 'الإمام الطبري (ت ٣١٠ هـ)',
        mufassirEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان في تأويل القرآن',
        bookEn: 'Jami’ al-Bayan',
        explanationAr: 'بيّن أن «الرحمن» ذو الرحمة لجميع الخلائق في الدنيا والآخرة (عموم رحمته)، و«الرحيم» بالمؤمنين خاصة، وقيل كلاهما بمعنى ذي الرحمة على التكرار والتوكيد كما في كلام العرب.',
        explanationEn: 'Al-Rahman conveys universal mercy for all creation; Al-Rahim conveys special mercy bestowed upon the believers.',
      },
      {
        mufassirAr: 'الحافظ ابن كثير (ت ٧٧٤ هـ)',
        mufassirEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        bookEn: 'Tafsir Ibn Kathir',
        explanationAr: 'نقل قول القرطبي وغيره بأن (الرحمن) أبلغ من (الرحيم)؛ لأن بناء (فعلان) في العربية يدل على الامتلاء والكثرة والسعة بخلاف (فعيل).',
        explanationEn: 'Notes that fa’lan carries greater intensity and expanse than fa’il in Arabic morphology.',
      },
    ],
  },
  {
    id: 'v-baqarah-kasabat',
    groupId: 'verbs',
    surahRefAr: 'سورة البقرة: ٢٨٦',
    surahRefEn: 'Al-Baqarah 2:286',
    verseAr: '﴿لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ﴾',
    targetWordAr: 'كَسَبَتْ / اكْتَسَبَتْ',
    rootAr: 'ك س ب',
    patternAr: 'فَعَلَ / افْتَعَلَ',
    morphologicalFormAr: 'ثلاثي مجرد مقابل مزيد بحرفين (افْتَعَلَ)',
    morphologicalAnalysisAr: 'في الخير جاء بالفعل المجرد (كَسَبَتْ)، وفي الشر جاء بالمزيد (اكْتَسَبَتْ) بزيادة الهمزة والتاء للدلالة على التكلّف والمحاولة والاعتمال.',
    morphologicalAnalysisEn: 'Simple kasaba is used for good deeds; augmented iktasaba (Form VIII) denotes active exertion and effort associated with acquiring sin.',
    tafsirs: [
      {
        mufassirAr: 'الإمام القرطبي (ت ٦٧١ هـ)',
        mufassirEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        bookEn: 'Al-Jami’ li-Ahkam al-Quran',
        explanationAr: 'أشار إلى أن «الاكتساب» فيه معاناة وتعمل، وذكر وجوهاً للفرق بين كسب واكتسب؛ منها أن الحسنات تُكتب بأقل سعي ومن فضل الله، بينما السيئات لا تُكتب إلا بتعمد ومباشرة وعمل.',
        explanationEn: 'Explains that iktisab carries effort and deliberate action, highlighting Allah’s grace in recording good deeds easily versus requiring deliberate enactment for sins.',
      },
      {
        mufassirAr: 'الزمخشري (ت ٥٣٨ هـ) — لطيفة لغوية',
        mufassirEn: 'Al-Zamakhshari (Linguistic Note)',
        bookAr: 'الكشاف (في النكت الصرفية والبيانية)',
        bookEn: 'Al-Kashshaf (Linguistic)',
        explanationAr: 'في «اكْتَسَبَتْ» زيادة بناء تدل على مزيد عمل واستجلاب للنفس بما تشتمله من شهوة وعناء، بخلاف «كَسَبَتْ» الذي يدل على حصول الخير بيسر وسهولة.',
        explanationEn: 'The extra letters in iktasaba reflect the added deliberation and toil in pursuing wrongdoing.',
      },
    ],
  },
  {
    id: 'v-kahf-istaa',
    groupId: 'phonology',
    surahRefAr: 'سورة الكهف: ٩٧',
    surahRefEn: 'Al-Kahf 18:97',
    verseAr: '﴿فَمَا اسْطَاعُوا أَن يَظْهَرُوهُ وَمَا اسْتَطَاعُوا لَهُ نَقْبًا﴾',
    targetWordAr: 'اسْطَاعُوا / اسْتَطَاعُوا',
    rootAr: 'ط و ع',
    patternAr: 'اسْتَفْعَلُوا (بحذف التاء / بإثباتها)',
    morphologicalFormAr: 'حذف التاء تخفيفاً وإثباتها تشديداً للمعنى',
    morphologicalAnalysisAr: 'أصل الكلمتين (اسْتَطَاعُوا)، فحُذفت التاء في الأولى لتقارب مخرجها مع الطاء ولأن تسلّق السدّ أهون من نقبه، وأُثبتت التاء في الثانية لملاءمة ثقل اللفظ لشدة العمل (النقب).',
    morphologicalAnalysisEn: 'Ta is elided in ista’u (easier scaling of the barrier) and retained in istata’u (far harder act of piercing through the iron barrier).',
    tafsirs: [
      {
        mufassirAr: 'أبو حيان الأندلسي (ت ٧٤٥ هـ)',
        mufassirEn: 'Abu Hayyan al-Andalusi',
        bookAr: 'البحر المحيط',
        bookEn: 'Al-Bahr al-Muhit',
        explanationAr: 'نقل قول الصرفيين أن الحذف من (استطاع) جاء للتخفيف مع الصعود، وبقاء التاء الكاملة جاء مع النقب لأنه أشق وأصعب فطابق البناء المعنى.',
        explanationEn: 'Notes the classic morphological correspondence between phonetic lightness/heaviness and action difficulty.',
      },
      {
        mufassirAr: 'الإمام الطاهر بن عاشور (ت ١٣٩٣ هـ)',
        mufassirEn: 'Ibn Ashur (Tunisia)',
        bookAr: 'التحرير والتنوير',
        bookEn: 'Al-Tahrir wal-Tanwir',
        explanationAr: 'ذكر أن التخفيف بحذف التاء في «اسطاعوا» ناسب نفي الظهور (الارتقاء) وهو الأسهل، والإتمام في «استطاعوا» ناسب نفي النقب وهو الأشد صعوبة.',
        explanationEn: 'Elaborates how Tunisian scholar Ibn Ashur highlighted the precise aesthetic balance of form and meaning.',
      },
    ],
  },
  {
    id: 'v-yusuf-ghallaqat',
    groupId: 'verbs',
    surahRefAr: 'سورة يوسف: ٢٣',
    surahRefEn: 'Yusuf 12:23',
    verseAr: '﴿وَرَاوَدَتْهُ الَّتِي هُوَ فِي بَيْتِهَا عَن نَّفْسِهِ وَغَلَّقَتِ الْأَبْوَابَ﴾',
    targetWordAr: 'غَلَّقَتِ',
    rootAr: 'غ ل ق',
    patternAr: 'فَعَّلَتْ',
    morphologicalFormAr: 'فعل ماضٍ مزيد بالتضعيف للتكثير والمبالغة',
    morphologicalAnalysisAr: 'لم يقل (أغلقت) بالهمزة، بل جاء بـ(غلّقت) بتشديد اللام على وزن (فعّلت) لإفادة تكثير الأبواب وإحكام إغلاقها جميعاً.',
    morphologicalAnalysisEn: 'Geminated Form II (ghallaqat) rather than Form IV (aghlaqat) stresses locking numerous doors securely.',
    tafsirs: [
      {
        mufassirAr: 'الحافظ ابن كثير (ت ٧٧٤ هـ)',
        mufassirEn: 'Ibn Kathir',
        bookAr: 'تفسير القرآن العظيم',
        bookEn: 'Tafsir Ibn Kathir',
        explanationAr: 'ذكر عن السلف كالسدي وابن عباس أن القصر كان له سبعة أبواب فغلّقتها جميعاً، فناسب لفظ التشديد والتكثير (غلّقت) هذا المعنى.',
        explanationEn: 'Reports early tafsirs stating seven doors were securely fastened, fitting the intensified verb form.',
      },
      {
        mufassirAr: 'الشيخ عبد الرحمن السعدي (ت ١٣٧٦ هـ)',
        mufassirEn: 'Al-Sa’di',
        bookAr: 'تيسير الكريم الرحمن',
        bookEn: 'Tafsir al-Sa’di',
        explanationAr: 'أكد أن التضعيف في «غلّقت» يدل على المبالغة في الإغلاق وتعدد الأبواب لتحصيل الأمن من الاطلاع.',
        explanationEn: 'Confirms the gemination accentuates thorough sealing of multiple doors.',
      },
    ],
  },
  {
    id: 'v-qamar-muddakir',
    groupId: 'phonology',
    surahRefAr: 'سورة القمر: ١٥',
    surahRefEn: 'Al-Qamar 54:15',
    verseAr: '﴿وَلَقَد تَّرَكْنَاهَا آيَةً فَهَلْ مِن مُّدَّكِرٍ﴾',
    targetWordAr: 'مُّدَّكِرٍ',
    rootAr: 'ذ ك ر',
    patternAr: 'مُفْتَعِل',
    morphologicalFormAr: 'اسم فاعل من (اذْتَكَرَ) مع إبدال وإدغام',
    morphologicalAnalysisAr: 'أصله (مُذْتَكِر)؛ فقُلبت تاء الافتعال دالاً لتوافق الذال المجهورة، ثم أُبدلت الذال دالاً وأُدغمت الدالان فصارت (مُدَّكِر).',
    morphologicalAnalysisEn: 'Originated as mudhtakir; undergoes progressive assimilation turning both ta and dhal into doubled dal.',
    tafsirs: [
      {
        mufassirAr: 'الإمام الطبري (ت ٣١٠ هـ)',
        mufassirEn: 'Imam al-Tabari',
        bookAr: 'جامع البيان في تأويل القرآن',
        bookEn: 'Jami’ al-Bayan',
        explanationAr: 'فسر «مدّكر» بأنه المعتبر المتعظ، وأشار إلى أنه في الأصل «مذتكر» فأدغم لتسهيل اللفظ على ألسنة العرب.',
        explanationEn: 'Defines muddakir as one who reflects and takes heed, noting its phonological simplification.',
      },
      {
        mufassirAr: 'الإمام القرطبي (ت ٦٧١ هـ)',
        mufassirEn: 'Imam al-Qurtubi',
        bookAr: 'الجامع لأحكام القرآن',
        bookEn: 'Al-Jami’ li-Ahkam al-Quran',
        explanationAr: 'أورد تخريج الصرفيين لها (مذتكر -> مذدكر -> مدّكر) ومثّل بقولهم: ادّان في اذتان، وبيّن صحة قراءتها بالوجه المشهور.',
        explanationEn: 'Presents the full step-by-step morphological substitution chain cited by grammarians.',
      },
    ],
  },
  {
    id: 'v-nuh-istaghfiru',
    groupId: 'verbs',
    surahRefAr: 'سورة نوح: ١٠',
    surahRefEn: 'Nuh 71:10',
    verseAr: '﴿فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا﴾',
    targetWordAr: 'اسْتَغْفِرُوا / غَفَّارًا',
    rootAr: 'غ ف ر',
    patternAr: 'اسْتَفْعِلُوا / فَعَّال',
    morphologicalFormAr: 'فعل أمر مزيد بثلاثة أحرف للطلب وصيغة مبالغة',
    morphologicalAnalysisAr: 'جمع الله بين «استغفروا» الدال على طلب المغفرة (السين والتاء للطلب) وبين «غَفَّاراً» بصيغة المبالغة (فعّال) الدالة على كثرة المغفرة وتكرارها مهما تكرر الذنب مع التوبة.',
    morphologicalAnalysisEn: 'Pairs Form X (requesting forgiveness) with the intensive adjective ghaffar (ever-forgiving repeatedly).',
    tafsirs: [
      {
        mufassirAr: 'الشيخ محمد الأمين الشنقيطي (ت ١٣٩٣ هـ)',
        mufassirEn: 'Al-Shanqiti',
        bookAr: 'أضواء البيان',
        bookEn: 'Adwa al-Bayan',
        explanationAr: 'أوضح أن صيغة «فعّال» (غفّار) فيها من المبالغة ما يطمئن التائبين، ومطابقتها مع صيغة الطلب (استغفروا) توجب استجرار المغفرة وإسباغ الأرزاق.',
        explanationEn: 'Notes how the intensive form ghaffar reassures penitent believers asking for forgiveness.',
      },
    ],
  },
];

export const SARF_HADITHS: SarfHadithItem[] = [
  {
    id: 'h-ihsan-qitla',
    groupId: 'derivatives',
    collectionAr: 'صحيح مسلم',
    collectionEn: 'Sahih Muslim',
    hadithNumber: '1955',
    gradeAr: 'صحيح',
    gradeEn: 'Sahih',
    hadithTextAr: '«إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ، فَإِذَا قَتَلْتُمْ فَأَحْسِنُوا الْقِتْلَةَ، وَإِذَا ذَبَحْتُمْ فَأَحْسِنُوا الذِّبْحَةَ، وَلْيُحِدَّ أَحَدُكُمْ شَفْرَتَهُ، وَلْيُرِحْ ذَبِيحَتَهُ»',
    targetPhraseAr: 'الْقِتْلَةَ / الذِّبْحَةَ',
    morphologicalInsightAr: 'كسر القاف في (القِتْلَة) وكسر الذال في (الذِّبْحَة) على وزن (فِعْلَة) وهما اسما هيئة، أي أحسنوا هيئة القتل وهيئة الذبح، بخلاف الفتح (فَعْلَة) الذي يفيد المرة الواحدة.',
    morphologicalInsightEn: 'The kasra vowels mark ism al-hay’ah (manner/form), commanding excellence in the method of slaughter rather than mere repetition.',
    commentarySourceAr: 'شرح صحيح مسلم للإمام النووي',
    commentaryAr: 'نبه النووي في شرحه على ضبطهما بالكسر على وزن (فِعْلة) لإفادة الهيئة والحالة الحسنة في الرفق والسرعة وعدم التعذيب.',
    commentaryEn: 'Imam al-Nawawi highlights the kasra vowel pattern denoting refined, merciful manner.',
  },
  {
    id: 'h-istaghfir-atub',
    groupId: 'verbs',
    collectionAr: 'صحيح البخاري',
    collectionEn: 'Sahih al-Bukhari',
    hadithNumber: '6307',
    gradeAr: 'صحيح',
    gradeEn: 'Sahih',
    hadithTextAr: '«وَاللَّهِ إِنِّي لَأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً»',
    targetPhraseAr: 'لَأَسْتَغْفِرُ / وَأَتُوبُ',
    morphologicalInsightAr: 'جاء (أستغفر) من مزيد الثلاثي بثلاثة أحرف (استفعل) لإفادة الطلب، وجاء (أتوب) من الأجوف الواوي (تَابَ - يَتُوبُ، أصله يَتْوُبُ) بعد إعلال بالنقل فصار (يَتُوبُ).',
    morphologicalInsightEn: 'Combines Form X (requesting forgiveness) with hollow waw verb tatub transformed from tatwub by vowel transfer.',
    commentarySourceAr: 'فتح الباري لابن حجر العسقلاني',
    commentaryAr: 'بيّن ابن حجر أن الاستغفار طلب المغفرة باللسان والقلب، والتوبة الرجوع إلى الله مع الندم والإقلاع، وتكرار الفعل المضارع يدل على الاستمرار والتجدد.',
    commentaryEn: 'Ibn Hajar explains the ongoing renewal implied by pairing present-tense forms of seeking forgiveness and returning to Allah.',
  },
  {
    id: 'h-ya-bunayya-tasghir',
    groupId: 'nouns',
    collectionAr: 'صحيح البخاري / مسلم (وحديث الغلام)',
    collectionEn: 'Sahih Muslim',
    hadithNumber: '2022',
    gradeAr: 'صحيح',
    gradeEn: 'Sahih',
    hadithTextAr: '«يَا غُلَامُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ» (وفي رواية ابن عباس: «يَا غُلَيِّمُ»)',
    targetPhraseAr: 'غُلَيِّم / غُلَام',
    morphologicalInsightAr: 'التصغير في العربية (فُعَيْل / فُعَيْعِل) كما في (يَا غُلَيِّمُ) و(يَا عُوَيْمِر) و(يَا بُنَيَّ) يفيد التلطف والشفقة والمحبة، وهو من أساليب التربية النبوية الراقية.',
    morphologicalInsightEn: 'Diminutive phrasing in Prophetic speech (e.g., bunayya, ghulayyim) conveys affection, gentleness, and pedagogical warmth.',
    commentarySourceAr: 'النهاية في غريب الحديث والأثر لابن الأثير',
    commentaryAr: 'أورد ابن الأثير شواهد التصغير النبوي للتحبب والتقريب مثل تصغير (عائشة) بـ«يَا عَائِشُ» ترخيماً، و«يَا أُنَيْسُ» لأنس بن مالك.',
    commentaryEn: 'Ibn al-Athir compiles prophetic diminutives and apocopations used for warmth and endearment.',
  },
  {
    id: 'h-khayr-min-bina',
    groupId: 'derivatives',
    collectionAr: 'صحيح البخاري',
    collectionEn: 'Sahih al-Bukhari',
    hadithNumber: '6412',
    gradeAr: 'صحيح',
    gradeEn: 'Sahih',
    hadithTextAr: '«نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ»',
    targetPhraseAr: 'مَغْبُونٌ / الصِّحَّةُ / الْفَرَاغُ',
    morphologicalInsightAr: '«مَغْبُونٌ» اسم مفعول من الثلاثي الصحيح (غَبَنَ - يَغْبِنُ)، ووزنه (مَفْعُول)، ومجيئه اسم مفعول يبرز حال من يُضيّع وقته وصحته فيُغلب ويُخدع في صفقة عمره.',
    morphologicalInsightEn: 'Maghbun is a passive participle (maf’ul) of ghabana, portraying one cheated out of precious life assets.',
    commentarySourceAr: 'فتح الباري لابن حجر العسقلاني',
    commentaryAr: 'الغبن في الأصل البيع بدون الثمن أو الشراء بأغلى، وشبّه النبي ﷺ من لا يستثمر الصحة والفراغ في الطاعة بالتاجر المغبون في صفقته.',
    commentaryEn: 'Ibn Hajar notes the metaphor compares wasting health and free time to a trader losing heavily in a bargain.',
  },
];

export const SARF_CLASSICAL_BOOKS: SarfClassicalBook[] = [
  {
    id: 'kitab-sibawayh',
    titleAr: 'الكتاب',
    titleEn: 'Al-Kitab',
    authorAr: 'إمام النحاة سيبويه (عمرو بن عثمان)',
    authorEn: 'Sibawayh',
    deathHijri: '١٨٠ هـ',
    levelAr: 'أمّ الأصول والمرجع الأول',
    levelEn: 'Primary Foundational Source',
    descriptionAr: 'أول موسوعة جامعة للنحو والصرف والأصوات العربية؛ أفرد أبواباً كاملة للتصريف والإبدال والإعلال والإدغام وأوزان الأسماء والأفعال.',
    descriptionEn: 'First comprehensive encyclopedia of Arabic grammar, morphology, and phonetics.',
    keyTopicsAr: ['أوزان الأسماء والأفعال', 'الإدغام ومخارج الحروف', 'التصغير والتكسير والنسب', 'الإبدال والإعلال'],
  },
  {
    id: 'munsif-ibn-jinni',
    titleAr: 'المنصف شرح كتاب التصريف للمازني',
    titleEn: 'Al-Munsif (Commentary on Al-Mazini)',
    authorAr: 'أبو الفتح عثمان بن جني',
    authorEn: 'Ibn Jinni',
    deathHijri: '٣٩٢ هـ',
    levelAr: 'متقدم — تعليل وحجاج صرفي',
    levelEn: 'Advanced Analysis',
    descriptionAr: 'شرح نفيس على أول كتاب مستقل أُلّف في علم الصرف (تصريف المازني)، يغوص في أسرار التعليل الصوتي واللغوي للكلمة العربية.',
    descriptionEn: 'Classic deep commentary on Al-Mazini’s foundational standalone morphology treatise.',
    keyTopicsAr: ['الميزان الصرفي', 'علل الإعلال والقلب', 'الزيادة والملحقات', 'ما يُقاس وما لا يُقاس'],
  },
  {
    id: 'shafiya-ibn-hajib',
    titleAr: 'الشافية في علم التصريف (وشرح الرضي عليها)',
    titleEn: 'Al-Shafiya & Sharh al-Radi',
    authorAr: 'ابن الحاجب / شارحها الرضي الإستراباذي',
    authorEn: 'Ibn al-Hajib / Al-Radi al-Astarabadhi',
    deathHijri: '٦٤٦ هـ / ٦٨٦ هـ',
    levelAr: 'مرجع تحقيقي جامع',
    levelEn: 'Encyclopedic Standard',
    descriptionAr: 'من أدق ما أُلف في الصرف على الإطلاق؛ متن الشافية وشرح الرضي عليه مرجع العلماء والباحثين إلى يوم الناس هذا في الإعلال والإبدال والإدغام.',
    descriptionEn: 'Considered the most thorough classical commentary on Arabic morphophonology.',
    keyTopicsAr: ['حد التصريف', 'أبواب الأفعال والمصادر', 'الهمز والتقاء الساكنين', 'الإدغام والتخفيف'],
  },
  {
    id: 'mumti-ibn-usfur',
    titleAr: 'الممتع الكبير في التصريف',
    titleEn: 'Al-Mumti’ fi al-Tasrif',
    authorAr: 'علي بن مؤمن المعروف بابن عصفور الإشبيلي',
    authorEn: 'Ibn Usfur al-Ishbili',
    deathHijri: '٦٦٩ هـ',
    levelAr: 'متقدم — تبويب أندلسي بديع',
    levelEn: 'Advanced Systematic',
    descriptionAr: 'كتاب منهجي نادر المثال في حسن التبويب وسهولة العبارة في التمييز بين الزائد والأصلي وبحث القلب والإعلال والإبدال والإدغام.',
    descriptionEn: 'Celebrated Andalusian work admired for clarity in separating root and affix letters.',
    keyTopicsAr: ['تمييز الأصلي من الزائد', 'أمثلة الأسماء والأفعال', 'أبواب الإعلال والإبدال', 'الضرورة الشعرية'],
  },
  {
    id: 'lamiyyat-ibn-malik',
    titleAr: 'لامية الأفعال',
    titleEn: 'Lamiyyat al-Af’al',
    authorAr: 'جمال الدين محمد بن عبد الله ابن مالك الأندلسي',
    authorEn: 'Ibn Malik',
    deathHijri: '٦٧٢ هـ',
    levelAr: 'متن منظوم للحفظ (١١٤ بيتاً)',
    levelEn: 'Memorizable Verse Matn',
    descriptionAr: 'منظومة مباركة على وزن البسيط بقافية اللام جمعت أبنية الأفعال الثلاثية والرباعية ومصادرها وأسماء الفاعلين والمفعولين وأسماء الزمان والمكان والآلة.',
    descriptionEn: 'Renowned 114-verse poem encoding all verb paradigms, masdars, and participles.',
    keyTopicsAr: ['أبواب الثلاثي المجرد', 'المزيد والمصادر', 'اسم الفاعل والمفعول', 'اسما الزمان والمكان والآلة'],
  },
  {
    id: 'tasrif-izzi',
    titleAr: 'تصريف العزّي (مبادئ التصريف)',
    titleEn: 'Tasrif al-Izzi',
    authorAr: 'عز الدين إبراهيم بن عبد الوهاب الزنجاني',
    authorEn: 'Al-Zanjani',
    deathHijri: '٦٥٥ هـ',
    levelAr: 'مبتدئ ومتوسط',
    levelEn: 'Foundational Primer',
    descriptionAr: 'المتن الدراسي الأشهر في المعاهد والزوايا والمدارس العلمية الإسلامية، يشرح أبواب الأفعال الخمسة والثلاثين والمهموز والمعتل واللفيف بوضوح تام.',
    descriptionEn: 'Widely taught primer covering the 35 verb forms and weak/doubled paradigms.',
    keyTopicsAr: ['أمثلة التصريف المختلفة', 'المضاعف والمهموز', 'المثال والأجوف والناقص', 'اسما الزمان والمكان والآلة'],
  },
  {
    id: 'shadha-al-arf',
    titleAr: 'شذا العرف في فن الصرف',
    titleEn: 'Shadha al-Arf fi Fann al-Sarf',
    authorAr: 'الشيخ أحمد الحملاوي',
    authorEn: 'Ahmad al-Hamlawi',
    deathHijri: '١٣٥١ هـ',
    levelAr: 'منهجي معاصر مستند للأمهات',
    levelEn: 'Clear Modern Classic',
    descriptionAr: 'خلاصة محررة ميسرة من أمهات كتب التصريف (الشافية والممتع والألفية) أُدرجت في مناهج الأزهر وجامع الزيتونة المعمور والجامعات الإسلامية.',
    descriptionEn: 'Crystal-clear Azhari and Zaytuna curriculum digest distilled from classical authorities.',
    keyTopicsAr: ['الميزان الصرفي', 'أحكام الأفعال والأسماء', 'الإعلال والإبدال والوقف', 'استعمال المعاجم'],
  },
];

export const SARF_QUIZ_QUESTIONS: SarfQuizQuestion[] = [
  {
    id: 'sq-1',
    questionAr: 'ما الوزن الصرفي لفعل الأمر (قِ) المأخوذ من الفعل (وَقَى)؟',
    questionEn: 'What is the morphological scale of the imperative verb (qi) from (waqa)?',
    optionsAr: ['عِ', 'فِ', 'لِ', 'افْعِ'],
    optionsEn: ['‘i', 'fi', 'li', 'if‘i'],
    correctIndex: 0,
    explanationAr: 'أصل (وَقَى) على وزن (فَعَلَ)؛ حُذفت الفاء (الواو) لوقوعها مثالاً، وحُذفت اللام (الألف) لبناء الأمر، فبقيت عين الكلمة وحدها مكسورة: (عِ).',
    explanationEn: 'Both first (waw) and final (alif) radicals are deleted, leaving only the middle radical (‘ayn) with kasra.',
    sourceAr: 'الممتع لابن عصفور، وشذا العرف للحملاوي',
  },
  {
    id: 'sq-2',
    questionAr: 'أيُّ الكلمات الآتية لا يدخلها علم الصرف أصلاً؟',
    questionEn: 'Which of the following is excluded from the science of Sarf?',
    optionsAr: ['اسم الفاعل المعرب', 'الفعل الجامد مثل (لَيْسَ)', 'المصدر الرباعي', 'الاسم المصغّر'],
    optionsEn: ['Declinable active participle', 'Frozen verb (laysa)', 'Quadriliteral masdar', 'Diminutive noun'],
    correctIndex: 1,
    explanationAr: 'علم الصرف لا يدخل الحروف، ولا الأسماء المبنية، ولا الأفعال الجامدة مثل (ليس، عسى، نِعم، بئس).',
    explanationEn: 'Morphology excludes particles, indeclinable nouns, and frozen verbs such as laysa.',
    sourceAr: 'الشافية لابن الحاجب، وشرح الرضي',
  },
  {
    id: 'sq-3',
    questionAr: 'ما وزن الفعل (فَتَحَ - يَفْتَحُ) وأيّ شرط يغلب على الباب الثالث؟',
    questionEn: 'What condition typically characterizes the 3rd triliteral verb form (fa’ala - yaf’alu)?',
    optionsAr: [
      'أن تكون فاؤه واواً',
      'أن يكون مضعّفاً',
      'أن تكون عينه أو لامه حرفَ حلقٍ',
      'أن يدل على الألوان دائماً',
    ],
    optionsEn: [
      'Starts with waw',
      'Doubled root',
      'Middle or final radical is a guttural letter',
      'Always signifies colors',
    ],
    correctIndex: 2,
    explanationAr: 'غالب أفعال الباب الثالث (فَعَلَ - يَفْتَحُ) أن تكون عينها أو لامها أحد حروف الحلق الستة (ء، هـ، ع، ح، غ، خ).',
    explanationEn: 'Most a-a verbs carry one of the six guttural letters as their second or third radical.',
    sourceAr: 'لامية الأفعال لابن مالك',
  },
  {
    id: 'sq-4',
    questionAr: 'في قوله تعالى: ﴿فَهَلْ مِن مُّدَّكِرٍ﴾ ما أصل كلمة (مُدَّكِر)؟',
    questionEn: 'What is the underlying form of the Quranic word (muddakir)?',
    optionsAr: ['مُدْكَر', 'مُذْتَكِر', 'مُتَذَكِّر', 'مَذْكُور'],
    optionsEn: ['mudkar', 'mudhtakir', 'mutadhakkir', 'madhkur'],
    correctIndex: 1,
    explanationAr: 'أصلها (مُذْتَكِر) على وزن (مُفْتَعِل) من (ذ ك ر)؛ أُبدلت التاء دالاً، ثم أُبدلت الذال دالاً وأُدغمت في الدال.',
    explanationEn: 'From root dh-k-r on pattern mufta’il (mudhtakir), assimilated progressively into muddakir.',
    sourceAr: 'الكتاب لسيبويه وتفسير القرطبي والطبري',
  },
  {
    id: 'sq-5',
    questionAr: 'ما الفرق الصرفي بين (القِتْلَة) بكسر القاف و(القَتْلَة) بفتحها في حديث شداد بن أوس؟',
    questionEn: 'What is the difference between qitlah (kasra) and qatlah (fatha)?',
    optionsAr: [
      'الأولى اسم هيئة والثانية اسم مرة',
      'الأولى اسم مرة والثانية اسم هيئة',
      'الأولى مصدر ميمي والثانية اسم آلة',
      'كلاهما بمعنى واحد',
    ],
    optionsEn: [
      'First is manner (hay’ah), second is single instance (marrah)',
      'First is single instance, second is manner',
      'First is mimi masdar, second is tool noun',
      'Both mean the same thing',
    ],
    correctIndex: 0,
    explanationAr: 'على وزن (فِعْلَة) بكسر الفاء يكون اسم هيئة، وعلى وزن (فَعْلَة) بفتح الفاء يكون اسم مرة واحدة.',
    explanationEn: 'Fi’lah marks manner (hay’ah); fa’lah marks a single occurrence (marrah).',
    sourceAr: 'شرح النووي على صحيح مسلم (رقم ١٩٥٥)',
  },
  {
    id: 'sq-6',
    questionAr: 'أيُّ صيغ الجموع الآتية تُعدّ من جموع القِلَّة الأربعة؟',
    questionEn: 'Which pattern belongs to the four plurals of paucity (3–10)?',
    optionsAr: ['مَفَاعِيل', 'أَفْعُل', 'فَعَالِيل', 'مَسَاجِد'],
    optionsEn: ['mafa’il (long)', 'af’ul', 'fa’alil', 'masajid'],
    correctIndex: 1,
    explanationAr: 'جموع القلة أربعة فقط: أَفْعُل، أَفْعَال، أَفْعِلَة، فِعْلَة. أما مفاعيل ومفاعل فمن صيغ منتهى الجموع للكثرة.',
    explanationEn: 'The four plurals of paucity are af’ul, af’al, af’ilah, and fi’lah.',
    sourceAr: 'أوضح المسالك لابن هشام، وشرح ابن عقيل',
  },
];

export function filterSarfChapters(
  chapters: SarfChapter[],
  groupId: SarfGroupId | 'all',
  query: string
): SarfChapter[] {
  const q = query.trim().toLowerCase();
  return chapters.filter((ch) => {
    if (groupId !== 'all' && ch.groupId !== groupId) return false;
    if (!q) return true;
    const hay = [
      ch.titleAr,
      ch.titleEn,
      ch.summaryAr,
      ch.summaryEn,
      ...ch.primaryBooksAr,
      ...ch.sections.flatMap((s) => [
        s.headingAr,
        s.headingEn,
        s.definitionAr,
        s.definitionEn,
        ...s.keyRulesAr,
        ...s.examples.map((e) => `${e.wordAr} ${e.patternAr} ${e.rootAr} ${e.analysisAr}`),
      ]),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}
