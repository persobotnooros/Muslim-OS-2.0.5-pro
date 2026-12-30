export interface TajweedRuleExample {
  phraseAr: string;
  surahRefAr: string;
  surahRefEn: string;
  explanationAr: string;
  explanationEn: string;
}

export interface TajweedPoint {
  id: string;
  titleAr: string;
  titleEn: string;
  lettersOrTiming?: string;
  summaryAr: string;
  summaryEn: string;
  suwaydNoteAr?: string;
  suwaydNoteEn?: string;
  examples: TajweedRuleExample[];
}

export interface TajweedChapter {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  bookRefAr: string;
  bookRefEn: string;
  overviewAr: string;
  overviewEn: string;
  points: TajweedPoint[];
}

export interface MakhrajEntry {
  id: string;
  areaId: 'jawf' | 'halq' | 'lisan' | 'shafatan' | 'khayshum';
  areaAr: string;
  areaEn: string;
  subMakhrajAr: string;
  subMakhrajEn: string;
  letters: string;
  anatomyAr: string;
  anatomyEn: string;
}

export interface TajweedQuizQuestion {
  id: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export const TAJWEED_MAKHARIJ_17: MakhrajEntry[] = [
  {
    id: 'm1',
    areaId: 'jawf',
    areaAr: 'الجوف (الفراغ الفموي والحلق)',
    areaEn: 'Al-Jawf (Oral & Pharyngeal Cavity)',
    subMakhrajAr: '1. الجوف (مخرج مقدّر)',
    subMakhrajEn: '1. Al-Jawf (Approximate Exit)',
    letters: 'ا و ي (المدية)',
    anatomyAr: 'خلاء الحلق والفم، وتخرج منه حروف المد الثلاثة: الألف الساكنة المفتوح ما قبلها، والواو الساكنة المضموم ما قبلها، والياء الساكنة المكسور ما قبلها، باهتزاز الأوتار الصوتية وانفتاح/استدارة/انخفاض مناسب.',
    anatomyEn: 'Open throat and oral cavity producing the three elongated letters (Alif, Waw, Ya) via vocal-fold vibration.',
  },
  {
    id: 'm2',
    areaId: 'halq',
    areaAr: 'الحلق',
    areaEn: 'Al-Halq (The Throat)',
    subMakhrajAr: '2. أقصى الحلق (منطقة الأوتار الصوتية)',
    subMakhrajEn: '2. Deepest Throat (Vocal Cords)',
    letters: 'ء هـ',
    anatomyAr: 'تنطبق الأوتار الصوتية عند الهمزة الساكنة وتنفك عند المتحركة، وتنفتح جزئياً باحتكاك خفيف عند الهاء.',
    anatomyEn: 'Produced at the glottis: full closure/release for Hamza, fricative breathy narrowing for Ha.',
  },
  {
    id: 'm3',
    areaId: 'halq',
    areaAr: 'الحلق',
    areaEn: 'Al-Halq (The Throat)',
    subMakhrajAr: '3. وسط الحلق (منطقة لسان المزمار)',
    subMakhrajEn: '3. Middle Throat (Epiglottis)',
    letters: 'ع ح',
    anatomyAr: 'رجوع لسان المزمار إلى الخلف نحو الجدار الخلفي للحلق مع الجهر والتوسط في العين والهمس والرخاوة في الحاء.',
    anatomyEn: 'Epiglottis retracts toward the posterior pharyngeal wall.',
  },
  {
    id: 'm4',
    areaId: 'halq',
    areaAr: 'الحلق',
    areaEn: 'Al-Halq (The Throat)',
    subMakhrajAr: '4. أدنى الحلق (جذر اللسان مع الحنك اللحمي)',
    subMakhrajEn: '4. Upper Throat (Uvular/Root of Tongue)',
    letters: 'غ خ',
    anatomyAr: 'تقارب جذر اللسان مع المنطقة اللحميّة من الحنك الأعلى (اللهاة) مع تفخيم مستعلٍ.',
    anatomyEn: 'Root of the tongue approaches the soft palate/uvula with elevation (Isti’la).',
  },
  {
    id: 'm5',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '5. أقصى اللسان مع الحنك اللحمي (فوق)',
    subMakhrajEn: '5. Deepest Tongue + Soft Palate',
    letters: 'ق',
    anatomyAr: 'يلتصق أقصى اللسان بالحنك اللحمي فيرتد بقوة عند القلقلة مع استعلاء وانفتاح.',
    anatomyEn: 'Back of tongue contacts the soft palate firmly (heavy Qaf).',
  },
  {
    id: 'm6',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '6. أقصى اللسان مع الحنك اللحمي والعظمي أسفل القاف',
    subMakhrajEn: '6. Deepest Tongue + Soft/Hard Palate Junction',
    letters: 'ك',
    anatomyAr: 'أمام مخرج القاف قليلاً نحو الفم، تنحبس فيه النفس ثم يخرج همس لطيف عند فك المخرج.',
    anatomyEn: 'Slightly forward of Qaf; stops airflow then releases soft aspiration (Hams).',
  },
  {
    id: 'm7',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '7. وسط اللسان مع ما يحاذيه من الحنك الأعلى',
    subMakhrajEn: '7. Middle Tongue + Hard Palate',
    letters: 'ج ش ي (غير المدية)',
    anatomyAr: 'الجيم بانحباس تام للصوت والنفس (شديدة ممدوحة بغير تعطيش مبالغ ولا تفشٍ)، والشين بانتشار الهواء (تفشٍ)، والياء اللينة بارتفاع وسط اللسان دون انغلاق.',
    anatomyEn: 'Middle of the tongue rises toward the hard palate: full closure for Jim, fricative spread for Shin, glide for Ya.',
  },
  {
    id: 'm8',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '8. إحدى حافتي اللسان أو كلتاهما مع الأضراس العليا',
    subMakhrajEn: '8. Side Edge(s) of Tongue + Upper Molars',
    letters: 'ض',
    anatomyAr: 'منطقة الضغط والاتكاء على الأضراس العليا اليمنى أو اليسرى (واليسرى أيسر)، مع استطالة اللسان إلى الأمام وتفخيم وإطباق — وضبطها د. أيمن سويد بتفريقها التام عن الظاء.',
    anatomyEn: 'Lateral tongue edge(s) press upper molars while tongue extends forward (Istitalah) with elevation.',
  },
  {
    id: 'm9',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '9. أدنى حافتي اللسان إلى منتهى طرفه مع لثة الأسنان العليا',
    subMakhrajEn: '9. Front Lateral Edge + Alveolar Ridge',
    letters: 'ل',
    anatomyAr: 'ينحبس الصوت في مقدمة الحنك فينحرف عن جانبي طرف اللسان (صفة الانحراف) مع إبقاء وسط اللسان مستفلاً إلا في لفظ الجلالة المفخم.',
    anatomyEn: 'Tip/front-edge contacts upper gum while sound flows around the sides.',
  },
  {
    id: 'm10',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '10. طرف اللسان مع ما يحاذيه من لثة الثنيتين العلييين',
    subMakhrajEn: '10. Tongue Tip + Upper Gum Ridge',
    letters: 'ن',
    anatomyAr: 'مخرج مركب من جزء لساني شديد وجزء خيشومي مكمل (الغنة) لا تنفك النون عنه أبداً.',
    anatomyEn: 'Dual articulated exit: tongue tip touches alveolar ridge while nasal resonance exits the Khayshum.',
  },
  {
    id: 'm11',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '11. طرف اللسان مع ظهره قليلاً إلى لثة الثنايا العليا',
    subMakhrajEn: '11. Tip & Dorsum + Upper Alveolar Ridge',
    letters: 'ر',
    anatomyAr: 'ينبه د. أيمن سويد إلى ترك فجوة دقيقة في وسط طرف اللسان ليمر جزء الصوت منعاً للتكرير القبيح (ارتعاداً زائداً) أو الحصرمة.',
    anatomyEn: 'Tongue tip leaves a tiny central gap to allow smooth vibration without harsh multiple trills.',
  },
  {
    id: 'm12',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '12. طرف اللسان مع أصول الثنايا العليا (النطعية)',
    subMakhrajEn: '12. Tongue Tip + Roots of Upper Incisors',
    letters: 'ط د ت',
    anatomyAr: 'يتقعر اللسان ويستعلي عند الطاء (مطبقة مفخمة)، وينخفض عند الدال والتاء، والهمس في التاء بعد فك الالتصاق لا قبلَها.',
    anatomyEn: 'Tongue tip meets the base of upper incisors: emphatic Ta, voiced Dal, aspirated Ta.',
  },
  {
    id: 'm13',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '13. منتهى طرف اللسان مع أسفل الصفحة الداخلية للثنايا السفلى',
    subMakhrajEn: '13. Tongue Tip near Lower Incisors (Sibilants)',
    letters: 'ص ز س',
    anatomyAr: 'يمر الصوت من فوق طرف اللسان في فرجة ضيقة بين الثنايا العليا والسفلى محدثاً صفة الصفير، وتُفخَّم الصاد دون ضم الشفتين.',
    anatomyEn: 'Sibilant airflow passes narrow dental gap; Sad is elevated without rounding lips.',
  },
  {
    id: 'm14',
    areaId: 'lisan',
    areaAr: 'اللسان (10 مخارج)',
    areaEn: 'Al-Lisan (The Tongue — 10 Exits)',
    subMakhrajAr: '14. طرف اللسان مع أطراف الثنايا العليا (اللثوية)',
    subMakhrajEn: '14. Tongue Tip + Edges of Upper Incisors',
    letters: 'ظ ذ ث',
    anatomyAr: 'إخراج طرف اللسان قليلاً بين أطراف الثنايا العليا والسفلى، مع استعلاء وإطباق الظاء وترقيق الذال والثاء.',
    anatomyEn: 'Interdental articulation between tongue tip and upper tooth edges.',
  },
  {
    id: 'm15',
    areaId: 'shafatan',
    areaAr: 'الشفتان',
    areaEn: 'Al-Shafatan (The Lips)',
    subMakhrajAr: '15. باطن الشفة السفلى مع أطراف الثنايا العليا',
    subMakhrajEn: '15. Inner Lower Lip + Upper Incisor Edges',
    letters: 'ف',
    anatomyAr: 'احتكاك خفيف لخروج النفس (همس ورخاوة واستفال) دون كزّ الشفة.',
    anatomyEn: 'Labiodental light friction between upper teeth and inner lower lip.',
  },
  {
    id: 'm16',
    areaId: 'shafatan',
    areaAr: 'الشفتان',
    areaEn: 'Al-Shafatan (The Lips)',
    subMakhrajAr: '16. الشفتان معاً (انطباقاً أو انفتاحاً)',
    subMakhrajEn: '16. Both Lips Together',
    letters: 'ب م و (غير المدية)',
    anatomyAr: 'الباء والميم بانطباق الشفتين (مع غنة خيشومية للميم)، والواو غير المدية باستدارة الشفتين وارتفاع أقصى اللسان قليلاً دون انغلاق.',
    anatomyEn: 'Full lip closure for Ba and Mim (with nasal sound); rounded open lips for consonant Waw.',
  },
  {
    id: 'm17',
    areaId: 'khayshum',
    areaAr: 'الخيشوم',
    areaEn: 'Al-Khayshum (Nasal Passage)',
    subMakhrajAr: '17. التجويف الأنفي الخلفي الموصل للبلعوم',
    subMakhrajEn: '17. Posterior Nasal Cavity',
    letters: 'الغنة (صفة ملازمة للنون والميم)',
    anatomyAr: 'تخرج منه الغنة المركبة في جسم النون والميم مطلقاً (مشددتين، مدغمتين، مخفاتين، مظهرتين، أو متحركتين) مع ضبط أزمنتها الأربعة.',
    anatomyEn: 'Nasopharyngeal resonance producing Ghunnah across its 4 measured duration ranks.',
  },
];

export const TAJWEED_CHAPTERS: TajweedChapter[] = [
  {
    id: 'intro-principles',
    order: 1,
    titleAr: 'مقدمات التجويد ومراتب التلاوة واللحن',
    titleEn: 'Foundations, Recitation Speeds & Lahn',
    bookRefAr: 'التجويد المصور — د. أيمن رشدي سويد (الباب الأول)',
    bookRefEn: 'Al-Tajwid Al-Musawwar — Dr. Ayman Suwayd (Ch. 1)',
    overviewAr:
      'يعرّف د. أيمن سويد التجويد بأنه إخراج كل حرف من مخرجه وإعطاؤه حقه ومستحقه، مع التفريق الواضح بين اللحن الجلي واللحن الخفي ومراتب التلاوة الثلاث.',
    overviewEn:
      'Foundational definition of Tajwid, obligatory vs. commendable rulings, the three speeds of recitation, and types of recitation errors (Lahn).',
    points: [
      {
        id: 'maratib',
        titleAr: 'مراتب التلاوة الثلاث (التحقيق، التدوير، الحدر)',
        titleEn: 'Three Tempos of Recitation',
        summaryAr:
          'التحقيق: القراءة بتؤدة واطمئنان للتعليم؛ التدوير: القراءة بحالة متوسطة بين السرعة والبطء؛ الحدر: الإسراع في القراءة مع المحافظة التامة على أزمنة الغنن والمدود والمخارج.',
        summaryEn:
          'Tahqiq (measured teaching pace), Tadwir (moderate balanced pace), and Hadr (brisk pace preserving full elongation and Ghunnah ratios).',
        suwaydNoteAr: 'يؤكد د. أيمن سويد أن الترتيل وصف يشمل المراتب الثلاث إذا التُزِمَت أحكام التجويد فيها.',
        suwaydNoteEn: 'Dr. Ayman emphasizes that Tartil applies to all three tempos as long as all rules remain intact.',
        examples: [
          {
            phraseAr: '﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾',
            surahRefAr: 'المزمل: ٤',
            surahRefEn: 'Al-Muzzammil: 4',
            explanationAr: 'أمرٌ إلهي بتجويد الحروف ومعرفة الوقوف دون عجلة تُخلّ بالمعنى أو الوزن.',
            explanationEn: 'Divine command to articulate letters clearly and respect pauses.',
          },
        ],
      },
      {
        id: 'lahn',
        titleAr: 'اللحن الجلي واللحن الخفي',
        titleEn: 'Obvious Error (Jali) vs. Subtle Error (Khafi)',
        summaryAr:
          'اللحن الجلي: خطأ يطرأ على الألفاظ فيُخل بعرف القراءة أو المعنى والإعراب (كتغيير حرف بحرف أو فتحة بضمة) وحكمه حرام بالإجماع. اللحن الخفي: خطأ يخل بكمال الصنعة التجويدية كترك الغنة أو تقصير المد الواجب أو تكرير الراء.',
        summaryEn:
          'Lahn Jali changes letters or vowels (strictly forbidden); Lahn Khafi neglects Tajwid refinements like Ghunnah timing or Madd duration.',
        examples: [
          {
            phraseAr: '﴿أَنْعَمْتَ عَلَيْهِمْ﴾',
            surahRefAr: 'الفاتحة: ٧',
            surahRefEn: 'Al-Fatihah: 7',
            explanationAr: 'ضمّ تاء (أنعمتُ) أو كسرها يفسد المعنى وهو لحن جلي؛ أما عدم إظهار النون بوضوح فلحن خفي.',
            explanationEn: 'Changing the vowel on Ta alters meaning (Jali); blurring the clear Nun is Khafi.',
          },
        ],
      },
      {
        id: 'istiadah-basmalah',
        titleAr: 'أوجه الاستعاذة والبسملة بين السور',
        titleEn: 'Rules of Isti’adhah & Basmalah',
        summaryAr:
          'عند أول السورة أربعة أوجه جائزة (قطع الجميع، وصل الجميع، قطع الأول ووصل الثاني بالثالث، وصل الأول بالثاني وقطع الثالث). أما بين السورتين فيجوز ثلاثة أوجه (قطع الجميع، وصل الجميع، قطع الأول ووصل الثاني بالثالث) ويمتنع وصل السورة بالبسملة ثم الوقف عليها.',
        summaryEn:
          'Four permissible joining patterns at Surah openings; three between Surahs—connecting end of a Surah to Basmalah then stopping is disallowed.',
        examples: [
          {
            phraseAr: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
            surahRefAr: 'بدء التلاوة',
            surahRefEn: 'Opening Recitation',
            explanationAr: 'يُمنع فقط: قراءة آخر السورة موصولاً بالبسملة ثم الوقف، كي لا يُتوهم أنها آية من السورة السابقة.',
            explanationEn: 'Stopping after attaching Basmalah to the previous Surah end is avoided to prevent confusion.',
          },
        ],
      },
    ],
  },
  {
    id: 'sifaat',
    order: 2,
    titleAr: 'صفات الحروف وأزمنة الحروف المتحركة والساكنة',
    titleEn: 'Characteristics of Letters (Sifaat) & Sound Timing',
    bookRefAr: 'التجويد المصور — د. أيمن رشدي سويد (باب الصفات)',
    bookRefEn: 'Al-Tajwid Al-Musawwar — Dr. Ayman Suwayd (Sifaat)',
    overviewAr:
      'أبرز ما تميز به منهج د. أيمن سويد قياس أزمنة الحروف الساكنة (الشديدة، البينية، الرخوة) ومقارنتها البصرية بأوتار الصوت وحركة الفك والشفتين.',
    overviewEn:
      'Systematic classification of Sifaat with and without opposites, plus Dr. Ayman Suwayd’s renowned acoustic timing rule for Sakin letters.',
    points: [
      {
        id: 'sifaat-opposites',
        titleAr: 'الصفات المتضادة (الجهر/الهمس • الشدة/التوسط/الرخاوة • الاستعلاء/الاستفال)',
        titleEn: 'Opposing Characteristics',
        lettersOrTiming: 'الهمس: فحثه شخص سكت • الشدة: أجد قط بكت • التوسط: لن عمر • الاستعلاء: خص ضغط قظ',
        summaryAr:
          'الشدة: انحباس جريان الصوت؛ التوسط (البينية): جريان الصوت جزئياً؛ الرخاوة: جريان تام للصوت، ولذلك زمن الحرف الساكن الرخو أطول من البيني، والبيني أطول من الشديد.',
        summaryEn:
          'Sakin duration order: Rakhawah (longest flow) > Tawassut (moderate) > Shiddah (brief stop).',
        suwaydNoteAr: 'الحروف المتحركة متساوية في أزمنتها ضمن المرتبة الواحدة، أما التفاوت ففي الحروف الساكنة فقط.',
        suwaydNoteEn: 'Vocalized letters share equal timing; duration differences appear exclusively in Sakin consonants.',
        examples: [
          {
            phraseAr: '﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ﴾',
            surahRefAr: 'الفاتحة: ٥',
            surahRefEn: 'Al-Fatihah: 5',
            explanationAr: 'العين الساكنة في (نعبد) زمنها متوسط (بيني)، والسين الساكنة في (نستعين) زمنها أطول (رخوة).',
            explanationEn: 'Sakin Ayn is moderate (Bainiyyah) while Sakin Sin is noticeably longer (Rakhawah).',
          },
        ],
      },
      {
        id: 'sifaat-no-opposites',
        titleAr: 'الصفات التي لا ضد لها (القلقلة، الصفير، اللين، التفشي، الاستطالة)',
        titleEn: 'Unique (Non-Opposing) Characteristics',
        lettersOrTiming: 'القلقلة: قطب جد • الصفير: ص ز س • التفشي: ش • الاستطالة: ض',
        summaryAr:
          'تحدث القلقلة بتصادم طرفي عضو النطق ثم تباعدهما دون فتح شفتين أو شائبة حركة من الحركات الثلاث؛ ولها مرتبتان عند د. أيمن سويد: كبرى (عند الوقف على المشدد والمخفف نحو: الفلق، وتبّ) وصغرى (في وسط الكلمة أو الوصل نحو: خلقنا).',
        summaryEn:
          'Qalqalah occurs by colliding and separating articulators cleanly without adding any Fatha/Damma/Kasra tint.',
        examples: [
          {
            phraseAr: '﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ﴾ ۝ ﴿وَتَبَّ﴾',
            surahRefAr: 'الفلق: ١ • المسد: ١',
            surahRefEn: 'Al-Falaq: 1 • Al-Masad: 1',
            explanationAr: 'قلقلة كبرى عند الوقف على القاف والباء، وتظهر القلقلة أوضح وأقوى في الموقوف عليه.',
            explanationEn: 'Major Qalqalah when stopping on Qaf and Ba.',
          },
        ],
      },
    ],
  },
  {
    id: 'nun-mim-rules',
    order: 3,
    titleAr: 'أحكام النون والميم الساكنتين ومراتب الغنن الأربع',
    titleEn: 'Nun Sakinah, Tanwin, Mim Sakinah & Ghunnah Ranks',
    bookRefAr: 'التجويد المصور — د. أيمن رشدي سويد (أحكام النون والميم)',
    bookRefEn: 'Al-Tajwid Al-Musawwar — Dr. Ayman Suwayd (Nun & Mim)',
    overviewAr:
      'تفصيل الأحكام الأربعة للنون الساكنة والتنوين وأحكام الميم الساكنة الثلاثة، مع مقياس د. أيمن سويد الدقيق لمراتب الغنة الأربع بدلاً من قياس الحركات العشوائي.',
    overviewEn:
      'Complete breakdown of Izhar, Idgham, Iqlab, and Ikhfa alongside Dr. Suwayd’s four-tier scale of Ghunnah length.',
    points: [
      {
        id: 'nun-four',
        titleAr: 'الإظهار والإدغام والإقلاب والإخفاء للنون الساكنة',
        titleEn: 'Four Rules of Nun Sakinah & Tanwin',
        lettersOrTiming: 'إظهار: ء هـ ع ح غ خ • إدغام: يرملون • إقلاب: ب • إخفاء: الباقي (15 حرفاً)',
        summaryAr:
          'عند الإقلاب عند الباء تنطبق الشفتان تلامساً خفيفاً دون كزٍّ ولا فرجة متعمّدة مبالغ فيها (وهو المختار المصحح عند د. أيمن سويد)، وعند الإخفاء يُهيَّأ اللسان عند مخرج الحرف المخفى عنده مع غنة مفخمة إن كان الحرف مستعلياً (ص ض ط ظ ق) ومرققة فيما عداه.',
        summaryEn:
          'In Iqlab, lips meet lightly without forceful pressing; in Ikhfa, Ghunnah becomes heavy before emphatic letters (ص ض ط ظ ق).',
        examples: [
          {
            phraseAr: '﴿مِنْ بَعْدِ﴾ • ﴿مِنْ شَرِّ﴾ • ﴿مَنْ يَعْمَلْ﴾ • ﴿عَلِيمٌ حَكِيمٌ﴾',
            surahRefAr: 'أمثلة متفرقة',
            surahRefEn: 'Quranic Examples',
            explanationAr: 'إقلاب (من بعد)، إخفاء مرقق (من شر)، إدغام بغنة (من يعمل)، إظهار حلقي (عليم حكيم).',
            explanationEn: 'Iqlab, light Ikhfa, Idgham with Ghunnah, and clear Izhar.',
          },
        ],
      },
      {
        id: 'ghunnah-4-ranks',
        titleAr: 'أزمنة الغنن الأربعة في منهج د. أيمن سويد',
        titleEn: 'Four Duration Ranks of Ghunnah',
        summaryAr:
          '1) أكمل ما تكون: النون والميم المشددتان والمدغمتان بغنة. 2) كاملة: المخفاتان والإقلاب. 3) ناقصة: النون والميم الساكنتان المظهرتان (بقدر تحقق الحرف فقط دون مطّ). 4) أنقص ما تكون: النون والميم المتحركتان.',
        summaryEn:
          '1) Most complete (Mushaddadah/Idgham), 2) Complete (Ikhfa/Iqlab), 3) Incomplete (Izhar Sakin), 4) Least (Voweled).',
        examples: [
          {
            phraseAr: '﴿عَمَّ يَتَسَاءَلُونَ﴾ • ﴿كُنْتُمْ﴾ • ﴿أَنْعَمْتَ﴾ • ﴿مَالِكِ﴾',
            surahRefAr: 'أمثلة المراتب الأربع',
            surahRefEn: 'Four Ranks Sample',
            explanationAr: 'تدرج واضح من أطول زمن غنة في (عمّ) ثم (كنتم) ثم سكون قصير جداً في (أنعمت) ثم أقلها في الميم المتحركة.',
            explanationEn: 'Clear progression across the four Ghunnah durations.',
          },
        ],
      },
    ],
  },
  {
    id: 'madd-tafkheem',
    order: 4,
    titleAr: 'أحكام المدود والتفخيم والترقيق وأحكام الراء',
    titleEn: 'Elongation (Madd), Heavy/Light Letters & Ra Rules',
    bookRefAr: 'التجويد المصور — د. أيمن رشدي سويد (المدود والتفخيم)',
    bookRefEn: 'Al-Tajwid Al-Musawwar — Dr. Ayman Suwayd (Madd & Tafkheem)',
    overviewAr:
      'أقسام المد الأصلي والفرعي ومقاديرها بالألفات/الحركات متناسقة مع سرعة القراءة، وقواعد التفخيم والترقيق وحالات الراء تفخيماً وترقيقاً وجواز الوجهين.',
    overviewEn:
      'Primary and secondary Madd lengths calibrated to recitation speed, plus Tafkheem ranks and all states of letter Ra.',
    points: [
      {
        id: 'madd-rules',
        titleAr: 'المد الطبيعي والفرعي وأزمنتها الدقيقة',
        titleEn: 'Natural & Secondary Madd Rules',
        lettersOrTiming: 'الطبيعي: حركتان • المتصل/المنفصل: 4–5 حركات • العارض: 2/4/6 • اللازم: 6 حركات',
        summaryAr:
          'المد اللازم يمد 6 حركات لزوماً مطلقاً (كلمياً مثقلاً مثل الضالين أو مخففاً مثل آلآن، وحرفياً مثل الم، ق، ص في فواتح السور). ولا يجوز في العارض للسكون المساواة بزيادة غير منتظمة بل التزام وجه واحد في الجلسة الواحدة.',
        summaryEn:
          'Madd Lazim is strictly 6 counts; Arid lil-Sukun allows 2, 4, or 6 counts but must stay consistent within a session.',
        examples: [
          {
            phraseAr: '﴿وَلَا الضَّالِّينَ﴾ • ﴿الم﴾ • ﴿جَاءَ﴾',
            surahRefAr: 'الفاتحة: ٧ • البقرة: ١',
            surahRefEn: 'Al-Fatihah: 7 • Al-Baqarah: 1',
            explanationAr: 'مد لازم كلمي مثقل 6 حركات في الضالين، وحرفي 6 في الميم واللام، وواجب متصل 4-5 حركات في جاء.',
            explanationEn: '6-count Madd Lazim in Al-Dallin & Alif-Lam-Mim; 4-5 counts in Ja’a.',
          },
        ],
      },
      {
        id: 'tafkheem-ranks-ra',
        titleAr: 'مراتب التفخيم الخمس وأحكام الراء',
        titleEn: 'Five Ranks of Tafkheem & Letter Ra Rules',
        summaryAr:
          'مراتب التفخيم لحروف (خص ضغط قظ) عند ابن الجزري ود. أيمن سويد: 1) المفتوح بعده ألف 2) المفتوح ليس بعده ألف 3) المضموم 4) الساكن 5) المكسور. وتُفخَّم الراء إذا فُتحت أو ضُمّت أو سُكنت بعد فتح أو ضم أو كسر عارض أو بعدها حرف استعلاء غير مكسور في كلمتها (قرطاس، مرصاد).',
        summaryEn:
          'Five Tafkheem levels from Fatha+Alif down to Kasra; Ra is heavy with Fatha/Damma and light with Kasra.',
        examples: [
          {
            phraseAr: '﴿قَالَ﴾ • ﴿فِرْقٍ﴾ • ﴿مِرْصَادًا﴾ • ﴿فِرْعَوْنَ﴾',
            surahRefAr: 'أمثلة التفخيم والراء',
            surahRefEn: 'Tafkheem & Ra Samples',
            explanationAr: 'ترقق راء (فرعون) لسكونها بعد كسر أصلي، وتفخم (مرصاداً) لأن بعدها صاداً مستعلية، ويجوز الوجهان في (فِرق).',
            explanationEn: 'Light Ra in Fir’awn, heavy Ra in Mirsada, and both allowed in Firq.',
          },
        ],
      },
    ],
  },
  {
    id: 'waqf-ibtida',
    order: 5,
    titleAr: 'الوقف والابتداء وهمزة الوصل والقطع والروم والإشمام',
    titleEn: 'Stopping (Waqf), Starting, Hamzatul Wasl, Rawm & Ishmam',
    bookRefAr: 'التجويد المصور — د. أيمن رشدي سويد (الوقف والابتداء)',
    bookRefEn: 'Al-Tajwid Al-Musawwar — Dr. Ayman Suwayd (Waqf & Hamzah)',
    overviewAr:
      'ضبط مواضع الوقف التي تَحفظ المعنى القرآني، ومعرفة علامات المصحف، وكيفية البدء بهمزة الوصل في الأفعال والأسماء، وأحكام الروم والإشمام عند الوقف.',
    overviewEn:
      'Preserving Quranic meaning through Tamm/Kafi/Hasan stops, Mushaf stop symbols, starting Hamzatul Wasl, and Rawm/Ishmam.',
    points: [
      {
        id: 'waqf-types',
        titleAr: 'أقسام الوقف الاختياري الأربعة وعلامات المصحف',
        titleEn: 'Four Types of Voluntary Stops & Mushaf Signs',
        lettersOrTiming: 'علامات المصحف: مـ (لازم) • قلـى (الوقف أولى) • ج (جائز) • صلـى (الوصل أولى) • لا (ممنوع)',
        summaryAr:
          'الوقف التام: تم لفظه ومعناه ولم يتعلق بما بعده؛ الكافي: تم لفظه وتعلق بالمعنى لا بالإعراب؛ الحسن: تم معناه وتعلق لفظاً ومعنى كالوقف على رؤوس الآي؛ القبيح: ما أوهم معنى فاسداً كالوقف على (لا تقربوا الصلاة).',
        summaryEn:
          'Tamm (complete in grammar and meaning), Kafi (connected by meaning), Hasan (good syntax stop), Qabih (corrupts meaning—avoid).',
        examples: [
          {
            phraseAr: '﴿ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ﴾',
            surahRefAr: 'البقرة: ٢',
            surahRefEn: 'Al-Baqarah: 2',
            explanationAr: 'وقف التعانق (النقط الثلاث): إذا وقفت على (لا ريب) وصلت (فيه) بهدى، وإن وقفت على (فيه) وصلت ما قبله.',
            explanationEn: 'Embracing pause sign: pause on one of the two marked spots, not both.',
          },
        ],
      },
      {
        id: 'hamzat-wasl-rawm',
        titleAr: 'حركة البدء بهمزة الوصل والروم والإشمام',
        titleEn: 'Hamzatul Wasl Starting Vowels, Rawm & Ishmam',
        summaryAr:
          'في الفعل تبدأ همزة الوصل بالضم إذا كان ثالث الفعل مضموماً ضماً لازماً (ادْعُ، انْظُرْ)، وبالكسر إذا كان ثالثه مفتوحاً أو مكسوراً أو مضموماً ضماً عارضاً (اقْرَأْ، اهْدِنَا، امْشُوا). والروم: خفض الصوت بالحركة (ضمة أو كسرة) بحيث يسمعه القريب دون البعيد؛ والإشمام: ضم الشفتين بعيد تسكين الحرف المضموم دون صوت.',
        summaryEn:
          'Start verbs with Damma if 3rd root letter has permanent Damma; otherwise Kasra. Rawm voices 1/3 vowel; Ishmam visually rounds lips silently.',
        examples: [
          {
            phraseAr: '﴿اهْدِنَا الصِّرَاطَ﴾ • ﴿ادْعُ إِلَىٰ سَبِيلِ﴾ • ﴿مَالِكِ يَوْمِ الدِّينِ﴾',
            surahRefAr: 'الفاتحة و النحل',
            surahRefEn: 'Al-Fatihah & An-Nahl',
            explanationAr: 'يُبدأ بـ (اِهدنا) مكسورة لأن ثالثه مكسور، و(اُدع) مضمومة لأن ثالثه مضموم أصالة.',
            explanationEn: 'Ihdina starts with Kasra; Ud’u starts with Damma.',
          },
        ],
      },
    ],
  },
];

export const TAJWEED_QUIZ_QUESTIONS: TajweedQuizQuestion[] = [
  {
    id: 'tq1',
    questionAr: 'ما المخرج المحقق لحرف الضاد (ض) كما وضّحه د. أيمن رشدي سويد؟',
    questionEn: 'What is the exact articulation point of letter Dad (ض)?',
    optionsAr: [
      'أقصى اللسان مع الحنك اللحمي',
      'إحدى حافتي اللسان أو كلتاهما مع الأضراس العليا',
      'طرف اللسان مع أطراف الثنايا العليا',
      'وسط اللسان مع الحنك الأعلى',
    ],
    optionsEn: [
      'Deepest tongue with soft palate',
      'Side edge(s) of tongue against upper molars',
      'Tongue tip with upper incisors',
      'Middle tongue with hard palate',
    ],
    correctIndex: 1,
    explanationAr: 'تخرج الضاد من حافة اللسان اليمنى أو اليسرى (أو كلتيهما معاً) مع ما يحاذيها من الأضراس العليا مع الاستطالة.',
    explanationEn: 'Dad exits from the lateral edge(s) of the tongue pressing against the upper molars.',
  },
  {
    id: 'tq2',
    questionAr: 'ما هي المرتبة الأعلى للغنة (أكمل ما تكون) حسب تقسيم د. أيمن سويد؟',
    questionEn: 'Which category holds the longest (Akmal) Ghunnah duration?',
    optionsAr: [
      'النون والميم الساكنتان المظهرتان',
      'الإخفاء الحقيقي والإقلاب',
      'النون والميم المشددتان والمدغمتان بغنة',
      'النون والميم المتحركتان',
    ],
    optionsEn: [
      'Clear Sakin Nun and Mim (Izhar)',
      'Ikhfa and Iqlab',
      'Mushaddadah Nun/Mim and Idgham with Ghunnah',
      'Voweled Nun and Mim',
    ],
    correctIndex: 2,
    explanationAr: 'أكمل ما تكون الغنة في النون والميم المشددتين نحو (إنّ، عمّ) وفي الإدغام الناقص والكامل بغنة.',
    explanationEn: 'Doubled (Mushaddadah) Nun/Mim and Idgham with Ghunnah occupy rank 1.',
  },
  {
    id: 'tq3',
    questionAr: 'أي الحروف الآتية تنتمي لصفة التوسط (البينية) بين الشدة والرخاوة؟',
    questionEn: 'Which set of letters carries the intermediate (Tawassut) sound flow?',
    optionsAr: ['قطب جد', 'لِن عُمَر', 'خص ضغط قظ', 'فحثه شخص سكت'],
    optionsEn: ['ق ط ب ج د', 'ل ن ع م ر', 'خ ص ض غ ط ق ظ', 'ف ح ث هـ ش خ ص س ك ت'],
    correctIndex: 1,
    explanationAr: 'حروف البينية (التوسط) خمسة مجموعة في عبارة (لِنْ عُمَر): اللام، النون، العين، الميم، الراء.',
    explanationEn: 'The five Tawassut letters are Lam, Nun, Ayn, Mim, and Ra (لِن عُمَر).',
  },
  {
    id: 'tq4',
    questionAr: 'كيف يُبدأ بهمزة الوصل في الفعل (امْشُوا) وما السبب؟',
    questionEn: 'How do you pronounce the starting Hamzatul Wasl in (امْشُوا)?',
    optionsAr: [
      'بالضم لأن ثالثه مضموم',
      'بالكسر لأن الضم على الشين عارض وليس أصلياً (أصلها امْشِيُوا)',
      'بالفتح دائماً',
      'تُسقط همزة الوصل عند البدء',
    ],
    optionsEn: [
      'With Damma because the 3rd letter has a Damma',
      'With Kasra because the Damma on Shin is temporary/accidental',
      'Always with Fatha',
      'Hamzatul Wasl is dropped at the start',
    ],
    correctIndex: 1,
    explanationAr: 'الأصل (امْشِيُوا) فثالثه مكسور في الأصل، وضُمّت الشين لمناسبة الواو، لذا يُبدأ بها مكسورة: اِمْشُوا.',
    explanationEn: 'Its original 3rd vowel is Kasra (Imshiyu), so it starts with Kasra: Imshu.',
  },
];
