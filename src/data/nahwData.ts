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

export const NAHW_AJURRUMIYYAH_CHAPTERS: NahwChapter[] = [
  {
    id: 'kalam-parts',
    order: 1,
    titleAr: 'باب الكلام وأقسامه وعلامات الاسم والفعل والحرف',
    titleEn: 'Speech (Al-Kalam) & Signs of Nouns, Verbs, Particles',
    ajurrumiyyahChapterAr: 'المتن الأول: باب الكلام — متن الآجرومية لابن آجروم',
    ajurrumiyyahChapterEn: 'Ch. 1: Al-Kalam — Matn Al-Ajurrumiyyah',
    sections: [
      {
        id: 'kalam-def',
        subtitleAr: 'شروط الكلام عند النحاة وأقسامه الثلاثة',
        subtitleEn: 'Four Conditions of Al-Kalam & Three Word Classes',
        matnQuoteAr:
          '«الْكَلَامُ: هُوَ اللَّفْظُ الْمُرَكَّبُ، الْمُفِيدُ بِالْوَضْعِ. وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى.»',
        explanationAr:
          'لا يُعدُّ الكلام كلاماً في اصطلاح النحويين إلا باجتماع أربعة قيود: أن يكون لفظاً (صوتاً مشتملاً على حروف)، مركباً (من كلمتين فأكثر)، مفيداً (يحسن السكوت عليه)، وبالوضع العربي (قصداً وباللسان العربي).',
        explanationEn:
          'Speech in Arabic grammar requires four conditions: spoken sound (Lafz), compound of two+ words (Murakkab), complete meaning (Mufid), and conventional Arabic usage (Wad’).',
        summaryPointsAr: [
          'الاسم: كلمة دلت على معنى في نفسها ولم تقترن بزمان (رجل، كتاب، علم).',
          'الفعل: كلمة دلت على معنى في نفسها واقترنت بأحد الأزمنة الثلاثة (ماضٍ، مضارع، أمر).',
          'الحرف: كلمة دلت على معنى في غيرها، مثل حروف الجر والعطف والاستفهام.',
        ],
        summaryPointsEn: [
          'Ism (Noun): Carries independent meaning without tense.',
          'Fi’l (Verb): Carries meaning paired with past, present, or command tense.',
          'Harf (Particle): Meaning only completes alongside a noun or verb.',
        ],
        examples: [
          {
            sentenceAr: 'قَامَ زَيْدٌ فِي الْمَسْجِدِ',
            irabBreakdownAr: 'قامَ: فعل ماضٍ مبني على الفتح • زيدٌ: فاعل مرفوع بالضمة (اسم) • في: حرف جر • المسجدِ: اسم مجرور بفي وعلامة جره الكسرة.',
            irabBreakdownEn: 'Qama (past verb), Zaydun (subject noun, nominative), fi (preposition), al-masjidi (genitive noun).',
          },
        ],
      },
      {
        id: 'word-signs',
        subtitleAr: 'علامات الاسم والفعل والحرف',
        subtitleEn: 'Distinguishing Signs of Each Part of Speech',
        matnQuoteAr:
          '«فَالِاسْمُ يُعْرَفُ: بِالْخَفْضِ، وَالتَّنْوِينِ، وَدُخُولِ الْأَلِفِ وَاللَّامِ، وَحُرُوفِ الْخَفْضِ... وَالْفِعْلُ يُعْرَفُ بِـ: قَدْ، وَالسِّينِ، وَسَوْفَ، وَتَاءِ التَّأْنِيثِ السَّاكِنَةِ. وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الِاسْمِ وَلَا دَلِيلُ الْفِعْلِ.»',
        explanationAr:
          'من أبرز علامات الاسم قبول الخفض (الجر) أو التنوين أو (ال) أو حروف الخفض (من، إلى، عن، على، في، رُبّ، الباء، الكاف، اللام، وحروف القسم الواو والباء والتاء). ومن علامات الفعل قبول (قد) للماضي والمضارع، و(السين وسوف) للمضارع، و(تاء التأنيث الساكنة) للماضي.',
        explanationEn:
          'Nouns accept genitive case, Tanwin, Al-, and prepositions. Verbs accept Qad, Sa-, Sawfa, and feminine silent Ta. Particles reject both noun and verb signs.',
        summaryPointsAr: [
          'حروف الخفض عند ابن آجروم: من، إلى، عن، على، في، رُبّ، الباء، الكاف، اللام، وحروف القسم (الواو والباء والتاء).',
          'الفرق بين (قد) مع الماضي (للتحقيق) ومع المضارع (للتقليل أو التكثير).',
          'الحرف علامته عدمية: لا يقبل علامات الاسم ولا علامات الفعل.',
        ],
        summaryPointsEn: [
          'Prepositions include min, ila, an, ala, fi, rubba, bi, ka, li, and oath particles.',
          'Qad indicates certainty with past verbs and probability with present verbs.',
          'Particles are recognized by the absence of noun and verb markers.',
        ],
        examples: [
          {
            sentenceAr: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ',
            irabBreakdownAr: 'قد: حرف تحقيق دخل على فعلٍ ماضٍ (أفلح) • المؤمنون: اسمٌ دخلت عليه (ال) وهو فاعل مرفوع بالواو.',
            irabBreakdownEn: 'Qad verifies the past verb Aflaha; Al-Mu’minun is a noun marked by Al-.',
          },
        ],
      },
    ],
  },
  {
    id: 'irab-signs',
    order: 2,
    titleAr: 'باب الإعراب ومعرفة علاماته الأصلية والفرعية',
    titleEn: 'Inflection (I’rab) & Primary/Secondary Case Markers',
    ajurrumiyyahChapterAr: 'المتن الثاني: باب الإعراب وعلاماته — متن الآجرومية',
    ajurrumiyyahChapterEn: 'Ch. 2: I’rab & Case Signs — Al-Ajurrumiyyah',
    sections: [
      {
        id: 'irab-types',
        subtitleAr: 'تعريف الإعراب وأقسامه الأربعة',
        subtitleEn: 'Definition of I’rab & Its Four Grammatical States',
        matnQuoteAr:
          '«الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظًا أَوْ تَقْدِيرًا. وَأَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ، وَنَصْبٌ، وَخَفْضٌ، وَجَزْمٌ.»',
        explanationAr:
          'يشترك الاسم والفعل المضارع في الرفع والنصب، ويختص الاسم بالخفض (الجر) ولا جزم فيه، ويختص الفعل بالجزم ولا خفض فيه. والتغيير إما لفظي ظاهر (جاء زيدٌ) أو مقدر للتعذر أو الثقل (جاء الفتى / القاضي).',
        explanationEn:
          'Nouns and present verbs share Raf’ and Nasb. Only nouns take Khafd (genitive), and only verbs take Jazm (jussive).',
        summaryPointsAr: [
          'للرفع 4 علامات: الضمة (أصلية)، والواو (جمع المذكر السالم والأسماء الخمسة)، والألف (المثنى)، والنون (الأفعال الخمسة).',
          'للنصب 5 علامات: الفتحة (أصلية)، والألف (الأسماء الخمسة)، والكسرة (جمع المؤنث السالم)، والياء (المثنى وجمع المذكر)، وحذف النون.',
          'للخفض 3 علامات: الكسرة (أصلية)، والياء، والفتحة (للاسم الذي لا ينصرف).',
          'للجزم علامتان: السكون (للفعل الصحيح الآخر)، والحذف (لحرف العلة أو النون).',
        ],
        summaryPointsEn: [
          'Raf’ (4 signs): Damma, Waw, Alif, and preserving Nun.',
          'Nasb (5 signs): Fatha, Alif, Kasra (fem. sound plural), Ya, and dropping Nun.',
          'Khafd (3 signs): Kasra, Ya, and Fatha (for diptotes / Mamnu’ min al-Sarf).',
          'Jazm (2 signs): Sukun, and dropping final weak letter or Nun.',
        ],
        examples: [
          {
            sentenceAr: 'جَاءَ أَبُوكَ وَالطَّالِبَانِ وَالْمُسْلِمُونَ يَقْرَؤُونَ',
            irabBreakdownAr: 'أبوك: مرفوع بالواو (الأسماء الخمسة) • الطالبان: مرفوع بالألف (مثنى) • المسلمون: مرفوع بالواو (جمع مذكر سالم) • يقرؤون: مرفوع بثبوت النون (أفعال خمسة).',
            irabBreakdownEn: 'Demonstrates all four nominative markers in one sentence: Waw (five nouns & sound masc. plural), Alif (dual), and Thubut al-Nun (five verbs).',
          },
          {
            sentenceAr: 'سَلَّمْتُ عَلَى إِبْرَاهِيمَ',
            irabBreakdownAr: 'إبراهيمَ: اسم مجرور بعلى وعلامة جره الفتحة نيابة عن الكسرة؛ لأنه اسم ممنوع من الصرف (علم أعجمي).',
            irabBreakdownEn: 'Ibrahima takes Fatha instead of Kasra because it is a diptote (non-Arabic proper noun).',
          },
        ],
      },
    ],
  },
  {
    id: 'verbs-and-particles',
    order: 3,
    titleAr: 'باب الأفعال ونواصب المضارع وجوازمه',
    titleEn: 'Verbs, Subjunctive (Nawasib) & Jussive (Jawazim)',
    ajurrumiyyahChapterAr: 'المتن الثالث: باب الأفعال — متن الآجرومية',
    ajurrumiyyahChapterEn: 'Ch. 3: Verbs & Governing Particles',
    sections: [
      {
        id: 'verb-states',
        subtitleAr: 'أحكام الماضي والأمر والمضارع ونواصبه وجوازمه',
        subtitleEn: 'Rulings of Past, Imperative, and Present Verbs',
        matnQuoteAr:
          '«الْأَفْعَالُ ثَلَاثَةٌ: مَاضٍ، وَمُضَارِعٌ، وَأَمْرٌ... فَالْمَاضِي مَفْتُوحُ الْآخِرِ أَبَدًا، وَالْأَمْرُ مَجْزُومٌ أَبَدًا، وَالْمُضَارِعُ مَا كَانَ فِي أَوَّلِهِ إِحْدَى الزَّوَائِدِ الْأَرْبَعِ يَجْمَعُهَا قَوْلُكَ (أَنَيْتُ).»',
        explanationAr:
          'المضارع مرفوع أبداً حتى يدخل عليه ناصب أو جازم. النواصب عند ابن آجروم عشرة أبرزها (أن، لن، إذن، كي، لام كي، لام الجحود، حتى، الجواب بالفاء والواو وأو). والجوازم ثمانية عشر منها ما يجزم فعلاً واحداً (لم، لمّا، ألم، ألمّا، لام الأمر والدعاء، لا في النهي والدعاء) وما يجزم فعلين (إن، ما، من، مهما، متى، أيان، أين، أنى، حيثما...).',
        explanationEn:
          'The present verb (starting with ا ن ي ت) stays nominative unless preceded by a Nasib particle (an, lan, kay...) or Jazim particle (lam, la nahiyah, conditional in/man/mata...).',
        summaryPointsAr: [
          'المعرب من الأفعال هو المضارع فقط إذا خلا من نون التوكيد ونون النسوة.',
          'أشهر نواصب المضارع: أنْ، لنْ، إذنْ، كَيْ.',
          'أشهر جوازم الفعل الواحد: لم، لمّا، لام الأمر، لا الناهية.',
        ],
        summaryPointsEn: [
          'Only the present verb takes inflection unless joined to emphatic/feminine Nun.',
          'Core Nawasib: an, lan, idhan, kay.',
          'Single-verb Jawazim: lam, lamma, command Lam, prohibitive La.',
        ],
        examples: [
          {
            sentenceAr: 'لَنْ تَنَالُوا الْبِرَّ حَتَّىٰ تُنْفِقُوا مِمَّا تُحِبُّونَ',
            irabBreakdownAr: 'لن: حرف نفي ونصب • تنالوا: مضارع منصوب بلن وعلامة نصبه حذف النون • تُنفقوا: منصوب بأن مضمرة بعد حتى وعلامة نصبه حذف النون • تحبون: مرفوع بثبوت النون.',
            irabBreakdownEn: 'Tanalu & tunfiqu are in Nasb by dropping the Nun; tuhibbun remains Raf’ with Nun kept.',
          },
          {
            sentenceAr: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
            irabBreakdownAr: 'لم: حرف نفي وجزم وقلب • يلدْ / يولدْ: فعلان مضارعان مجزومان بلم وعلامة جزمهما السكون.',
            irabBreakdownEn: 'Yalid and Yulad are Jussive (Jazm) with Sukun after Lam.',
          },
        ],
      },
    ],
  },
  {
    id: 'marfuat',
    order: 4,
    titleAr: 'باب مرفوعات الأسماء ونواسخ المبتدأ والخبر',
    titleEn: 'Nominative Nouns & Inna / Kana / Zanna Modifiers',
    ajurrumiyyahChapterAr: 'المتن الرابع: باب مرفوعات الأسماء — متن الآجرومية',
    ajurrumiyyahChapterEn: 'Ch. 4: Nominative Nouns (Al-Marfu’at)',
    sections: [
      {
        id: 'marfuat-core',
        subtitleAr: 'الفاعل، نائب الفاعل، المبتدأ والخبر، والنواسخ',
        subtitleEn: 'Subject, Deputy Subject, Topic/Predicate & Abrogators',
        matnQuoteAr:
          '«الْمَرْفُوعَاتُ سَبْعَةٌ: الْفَاعِلُ، وَالْمَفْعُولُ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ، وَالْمُبْتَدَأُ وَخَبَرُهُ، وَاسْمُ كَانَ وَأَخَوَاتِهَا، وَخَبَرُ إِنَّ وَأَخَوَاتِهَا، وَالتَّابِعُ لِلْمَرْفُوعِ.»',
        explanationAr:
          'الفاعل هو الاسم المرفوع المذكور قبله فعله. وإذا حُذف الفاعل وبُني الفعل للمجهول (بضم أوله وكسر ما قبل آخره في الماضي، وفتحه في المضارع) ناب المفعول به منابه. أما المبتدأ والخبر فتدخل عليهما النواسخ: كان وأخواتها (ترفع الاسم وتنصب الخبر)، وإنّ وأخواتها (تنصب الاسم وترفع الخبر)، وظنّ وأخواتها (تنصبهما مفعولين).',
        explanationEn:
          'Kana & sisters keep the subject Raf’ and turn predicate to Nasb; Inna & sisters turn subject to Nasb and keep predicate Raf’; Zanna turns both into two objects in Nasb.',
        summaryPointsAr: [
          'أخوات كان: كان، أمسى، أصبح، أضحى، ظل، بات، صار، ليس، ما زال، ما انفك، ما فتئ، ما برح، ما دام.',
          'أخوات إنّ: إنّ، أنّ (للتوكيد)، لكنّ (للاستدراك)، كأنّ (للتشبيه)، ليت (للتمني)، لعلّ (للترجي والتوقع).',
          'التوابع الأربعة تتبع متبوعها في الإعراب: النعت، العطف، التوكيد، البدل.',
        ],
        summaryPointsEn: [
          'Kana sisters: kana, amsa, asbaha, adha, zalla, bata, sara, laysa, etc.',
          'Inna sisters: inna, anna, lakinna, ka’anna, layta, la’alla.',
          'Four Followers (Tawabi’): Adjective (Na’t), Conjunction (Atf), Emphasis (Tawkid), Apposition (Badal).',
        ],
        examples: [
          {
            sentenceAr: 'كَانَ اللهُ غَفُورًا رَحِيمًا • إِنَّ اللهَ مَعَ الصَّابِرِينَ',
            irabBreakdownAr: 'لفظ الجلالة (اللهُ): اسم كان مرفوع بالضمة، غفوراً: خبر كان منصوب بالفتحة. وفي الثانية (اللهَ): اسم إنّ منصوب بالفتحة، وشبه الجملة متعلق بمحذوف خبر إنّ.',
            irabBreakdownEn: 'Allahu is Raf’ as subject of Kana and Ghafuran is Nasb; in the second, Allaha is Nasb after Inna.',
          },
        ],
      },
    ],
  },
  {
    id: 'mansubat-makhfudat',
    order: 5,
    titleAr: 'باب منصوبات الأسماء ومخفوضاتها',
    titleEn: 'Accusative (Mansubat) & Genitive Nouns (Makhfudat)',
    ajurrumiyyahChapterAr: 'المتن الخامس: باب المنصوبات والمخفوضات — متن الآجرومية',
    ajurrumiyyahChapterEn: 'Ch. 5: Mansubat & Makhfudat Nouns',
    sections: [
      {
        id: 'mansubat-list',
        subtitleAr: 'المفاعيل والحال والتمييز والاستثناء والمنادى',
        subtitleEn: 'Objects, Circumstantial Hal, Tamyiz, Exception & Vocative',
        matnQuoteAr:
          '«الْمَنْصُوبَاتُ خَمْسَةَ عَشَرَ: الْمَفْعُولُ بِهِ، وَالْمَصْدَرُ، وَظَرْفُ الزَّمَانِ، وَظَرْفُ الْمَكَانِ، وَالْحَالُ، وَالتَّمْيِيزُ، وَالْمُسْتَثْنَى، وَاسْمُ لَا، وَالْمُنَادَى، وَالْمَفْعُولُ مِنْ أَجْلِهِ، وَالْمَفْعُولُ مَعَهُ...»',
        explanationAr:
          'الحال اسم نكرة منصوب يفسر ما انبهم من الهيئات (جاء زيدٌ راكباً). والتمييز اسم منصوب يفسر ما انبهم من الذوات أو النسب (طاب محمدٌ نفساً). والاستثناء بـ(إلا) يُنصب إذا كان الكلام تاماً موجباً. أما المخفوضات فثلاثة: مخفوض بالحرف، ومخفوض بالإضافة (غلامُ زيدٍ)، وتابع للمخفوض.',
        explanationEn:
          'Accusative roles explain object of action (Maf’ul bihi), manner (Hal), specification (Tamyiz), reason (Maf’ul li-ajlih), and time/place (Zarf). Genitives occur by preposition, Idafah (possessive construct), or following a genitive.',
        summaryPointsAr: [
          'المفعول المطلق (المصدر): يذكر لتأكيد الفعل أو بيان نوعه أو عدده (قرأتُ الدرس قراءةً).',
          'الفرق بين الحال والتمييز: الحال تكون مشتقة غالباً وتبيّن الهيئة؛ والتمييز جامد غالباً ويزيل إبهام الذات أو النسبة.',
          'الإضافة على معنيين عند ابن آجروم: بمعنى اللام (غلامُ زيدٍ) أو بمعنى مِن (ثوبُ خزٍّ).',
        ],
        summaryPointsEn: [
          'Cognate accusative (Maf’ul Mutlaq) emphasizes, specifies type, or counts an action.',
          'Hal describes temporary state/manner; Tamyiz clarifies ambiguous quantity or relation.',
          'Idafah implies belonging (li-) or material composition (min-).',
        ],
        examples: [
          {
            sentenceAr: 'حَضَرَ الطُّلَّابُ جَمِيعًا إِلَّا طَالِبًا رَغْبَةً فِي الْعِلْمِ',
            irabBreakdownAr: 'جميعاً: حال منصوبة بالفتحة • طالباً: مستثنى بإلا منصوب (كلام تام موجب) • رغبةً: مفعول لأجله منصوب بالفتحة • العلمِ: اسم مجرور بفي.',
            irabBreakdownEn: 'Jami’an (Hal), Taliban (Mustathna in positive complete sentence), Raghbatan (Maf’ul li-ajlih), Al-Ilmi (genitive).',
          },
        ],
      },
    ],
  },
];

export const NAHW_QUIZ_QUESTIONS: NahwQuizQuestion[] = [
  {
    id: 'nq1',
    questionAr: 'ما هي شروط الكلام في باب الكلام من متن الآجرومية؟',
    questionEn: 'What are the four conditions of Al-Kalam in Al-Ajurrumiyyah?',
    optionsAr: [
      'اللفظ والتركيب والإفادة والوضع',
      'الاسم والفعل والحرف والتنوين',
      'الرفع والنصب والخفض والجزم',
      'الفاعل والمبتدأ والخبر والتمييز',
    ],
    optionsEn: [
      'Lafz, Murakkab, Mufid, and Arabic Wad’',
      'Noun, Verb, Particle, and Tanwin',
      'Raf’, Nasb, Khafd, and Jazm',
      'Subject, Topic, Predicate, and Tamyiz',
    ],
    correctIndex: 0,
    explanationAr: 'قال ابن آجروم: «الكلام هو اللفظ المركب المفيد بالوضع».',
    explanationEn: 'Ibn Ajurrum opens his text with: Al-Kalam is al-lafz al-murakkab al-mufid bil-wad’.',
  },
  {
    id: 'nq2',
    questionAr: 'ما علامة جرّ الاسم الممنوع من الصرف (إذا لم يُضَف ولم تدخله أل) مثل: مررتُ بأحمدَ؟',
    questionEn: 'What marks the genitive case (Khafd) for a diptote noun like Ahmad?',
    optionsAr: [
      'الكسرة الظاهرة',
      'الياء',
      'الفتحة نيابة عن الكسرة',
      'السكون',
    ],
    optionsEn: [
      'Visible Kasra',
      'Letter Ya',
      'Fatha on behalf of Kasra',
      'Sukun',
    ],
    correctIndex: 2,
    explanationAr: 'الاسم الذي لا ينصرف يُخفض بالفتحة نيابة عن الكسرة نحو: ﴿وَأَوْحَيْنَا إِلَىٰ إِبْرَاهِيمَ﴾.',
    explanationEn: 'A diptote takes Fatha in place of Kasra when unprefixed by Al- and non-annexed.',
  },
  {
    id: 'nq3',
    questionAr: 'ما عمل (إنّ وأخواتها) في الجملة الاسمية؟',
    questionEn: 'How do Inna and its sisters govern a nominal sentence?',
    optionsAr: [
      'ترفع المبتدأ وتنصب الخبر',
      'تنصب المبتدأ ويسمى اسمها، وترفع الخبر ويسمى خبرها',
      'تنصب المبتدأ والخبر معاً',
      'تجزم المبتدأ وترفع الخبر',
    ],
    optionsEn: [
      'Keep topic Raf’ and put predicate in Nasb',
      'Put topic in Nasb as its noun, and keep predicate in Raf’',
      'Put both in Nasb',
      'Put topic in Jazm',
    ],
    correctIndex: 1,
    explanationAr: 'إنّ وأخواتها تنصب الاسم وترفع الخبر عكس عمل كان وأخواتها.',
    explanationEn: 'Inna governs the noun in Nasb and the predicate in Raf’ (the reverse of Kana).',
  },
  {
    id: 'nq4',
    questionAr: 'في جملة (لَمْ يَكْتُبُوا)، ما علامة جزم الفعل المضارع (يكتبوا)؟',
    questionEn: 'In (لَمْ يَكْتُبُوا), what is the Jazm marker on the verb?',
    optionsAr: ['السكون', 'حذف حرف العلة', 'حذف النون لأنّه من الأفعال الخمسة', 'الفتحة المقدرة'],
    optionsEn: [
      'Sukun',
      'Dropping weak final letter',
      'Dropping Nun (Five Verbs)',
      'Implied Fatha',
    ],
    correctIndex: 2,
    explanationAr: 'الأفعال الخمسة (يفعلان، تفعلان، يفعلون، تفعلون، تفعلين) تُرفع بثبوت النون وتُنصب وتُجزم بحذفها.',
    explanationEn: 'The Five Verbs take Jazm by dropping their final Nun.',
  },
];
