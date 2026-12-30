export type FiqhSchoolId = 'hanafi' | 'maliki' | 'shafii' | 'hanbali' | 'jafari';

export type FiqhCategory = 'taharah' | 'salah' | 'zakah_siyam' | 'hajj_muamalat';

export interface FiqhSchoolRuling {
  schoolId: FiqhSchoolId;
  rulingAr: string;
  rulingEn: string;
  sourceBookAr: string;
  sourceBookEn: string;
}

export interface FiqhTopic {
  id: string;
  category: FiqhCategory;
  titleAr: string;
  titleEn: string;
  questionSummaryAr: string;
  questionSummaryEn: string;
  evidenceAr: string;
  evidenceEn: string;
  rulings: Record<FiqhSchoolId, FiqhSchoolRuling>;
}

export interface FiqhSchoolMeta {
  id: FiqhSchoolId;
  nameAr: string;
  nameEn: string;
  founderAr: string;
  founderEn: string;
  keyBooksAr: string;
  keyBooksEn: string;
  methodologyAr: string;
  methodologyEn: string;
}

export const FIQH_SCHOOLS: FiqhSchoolMeta[] = [
  {
    id: 'hanafi',
    nameAr: 'المذهب الحنفي',
    nameEn: 'Hanafi Madhhab',
    founderAr: 'الإمام أبو حنيفة النعمان بن ثابت (ت ١٥٠ هـ)',
    founderEn: 'Imam Abu Hanifa al-Nu’man (d. 150 AH)',
    keyBooksAr: 'المبسوط للسرخسي • بدائع الصنائع للكاساني • الهداية للمرغيناني • رد المحتار (حاشية ابن عابدين)',
    keyBooksEn: 'Al-Mabsut, Bada’i al-Sana’i, Al-Hidayah, Radd al-Muhtar (Ibn Abidin)',
    methodologyAr: 'يعتمد على الكتاب والسنة وإجماع الصحابة والقياس الدقيق والاستحسان والعرف.',
    methodologyEn: 'Grounded in Quran, Sunnah, Sahabah consensus, systematic Qiyas, Istihsan, and Urf.',
  },
  {
    id: 'maliki',
    nameAr: 'المذهب المالكي',
    nameEn: 'Maliki Madhhab',
    founderAr: 'الإمام مالك بن أنس الأصبحي إمام دار الهجرة (ت ١٧٩ هـ)',
    founderEn: 'Imam Malik ibn Anas (d. 179 AH)',
    keyBooksAr: 'الموطأ والمدونة الكبرى • رسالة ابن أبي زيد القيرواني • مختصر خليل • الشرح الكبير للدردير',
    keyBooksEn: 'Al-Muwatta, Al-Mudawwanah, Risalah Ibn Abi Zayd, Mukhtasar Khalil',
    methodologyAr: 'يتميز بالاحتجاج بعمل أهل المدينة المنورة والمصالح المرسلة وسد الذرائع والقياس.',
    methodologyEn: 'Distinct for relying on the lived practice of Medina (Amal Ahl al-Madinah), Masalih Mursalah, and Sadd al-Dhara’i.',
  },
  {
    id: 'shafii',
    nameAr: 'المذهب الشافعي',
    nameEn: 'Shafi’i Madhhab',
    founderAr: 'الإمام محمد بن إدريس الشافعي (ت ٢٠٤ هـ)',
    founderEn: 'Imam Muhammad ibn Idris al-Shafi’i (d. 204 AH)',
    keyBooksAr: 'الأم والرسالة للشافعي • المجموع للنووي • منهاج الطالبين • مغني المحتاج للخطيب الشربيني',
    keyBooksEn: 'Al-Umm, Al-Risalah, Al-Majmu’ (Nawawi), Minhaj al-Talibin, Mughni al-Muhtaj',
    methodologyAr: 'أوّل من دوّن أصول الفقه؛ يقدم ظاهر النص والحديث المتصل الصحيح ويرفض الاستحسان غير المنضبط.',
    methodologyEn: 'Codified Usul al-Fiqh; prioritizes explicit textual transmission and unbroken authentic Hadith.',
  },
  {
    id: 'hanbali',
    nameAr: 'المذهب الحنبلي',
    nameEn: 'Hanbali Madhhab',
    founderAr: 'الإمام أحمد بن محمد بن حنبل (ت ٢٤١ هـ)',
    founderEn: 'Imam Ahmad ibn Hanbal (d. 241 AH)',
    keyBooksAr: 'المغني لابن قدامة • زاد المستقنع للحجاوي • الروض المربع للبهوتي • كشاف القناع',
    keyBooksEn: 'Al-Mughni (Ibn Qudamah), Zad al-Mustaqni’, Al-Rawd al-Murbi’, Kashshaf al-Qina’',
    methodologyAr: 'يقف بقوة مع النصوص المرفوعة وأقوال الصحابة ولا يلجأ للقياس إلا عند الضرورة مع سعة في باب الشروط والعقود.',
    methodologyEn: 'Closely adheres to primary Quran/Sunnah texts and Sahabah rulings; broad validity in contracts.',
  },
  {
    id: 'jafari',
    nameAr: 'المذهب الجعفري الاثنا عشري',
    nameEn: 'Twelver Ja’fari Madhhab',
    founderAr: 'الإمام جعفر بن محمد الصادق (ت ١٤٨ هـ)',
    founderEn: 'Imam Ja’far al-Sadiq (d. 148 AH)',
    keyBooksAr: 'شرائع الإسلام للمحقق الحلي • جواهر الكلام للنجفي • العروة الوثقى • منهاج الصالحين',
    keyBooksEn: 'Shara’i al-Islam, Jawahir al-Kalam, Al-Urwah al-Wuthqa, Minhaj al-Salihin',
    methodologyAr: 'يعتمد على الكتاب والسنة النبوية المروية عن طريق أئمة أهل البيت والعقل والإجماع الكاشف.',
    methodologyEn: 'Relies on Quran, Sunnah transmitted via Ahl al-Bayt, reasoned intellect (Aql), and Ijma’.',
  },
];

export const FIQH_CATEGORIES: Array<{ id: FiqhCategory | 'all'; labelAr: string; labelEn: string }> = [
  { id: 'all', labelAr: 'جميع أبواب الفقه', labelEn: 'All Fiqh Chapters' },
  { id: 'taharah', labelAr: 'كتاب الطهارة', labelEn: 'Purification (Taharah)' },
  { id: 'salah', labelAr: 'كتاب الصلاة', labelEn: 'Prayer (Salah)' },
  { id: 'zakah_siyam', labelAr: 'الزكاة والصيام', labelEn: 'Zakat & Fasting' },
  { id: 'hajj_muamalat', labelAr: 'الحج والمعاملات والأسرة', labelEn: 'Hajj, Contracts & Family' },
];

export const FIQH_TOPICS: FiqhTopic[] = [
  {
    id: 'wudu-faraid',
    category: 'taharah',
    titleAr: 'فرائض الوضوء والترتيب والدلك',
    titleEn: 'Obligatory Acts of Wudu, Order & Rubbing',
    questionSummaryAr: 'ما هي فرائض الوضوء الواجبة، وهل يشترط الترتيب والدلك والنية؟',
    questionSummaryEn: 'What are the essential pillars of Wudu, and are Niyyah, order, and rubbing required?',
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ﴾ [المائدة: ٦].',
    evidenceEn: 'Quran 5:6 commanding washing face and arms, wiping head, and washing/wiping feet.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'الفروض أربعة (غسل الوجه، اليدين إلى المرفقين، مسح ربع الرأس، غسل الرجلين إلى الكعبين). النية والترتيب والموالاة سنن مؤكدة وليست فرائض.',
        rulingEn: '4 Fara’id (face, arms, quarter of head, feet). Niyyah, sequence, and continuity are emphasized Sunnahs.',
        sourceBookAr: 'الهداية وبدائع الصنائع',
        sourceBookEn: 'Al-Hidayah & Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'الفروض سبعة: النية، غسل الوجه، اليدين، مسح جميع الرأس، غسل الرجلين، الفور (الموالاة)، والدَّلْك (إمرار اليد على العضو). والترتيب سنة.',
        rulingEn: '7 pillars: Niyyah, face, arms, full head wipe, feet, immediate continuity (Fawr), and physical rubbing (Dalk).',
        sourceBookAr: 'مختصر خليل والشرح الكبير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الفروض ستة: النية عند أول غسل الوجه، غسل الوجه، اليدين، مسح ما يطلق عليه اسم مسح من الرأس، غسل الرجلين، والترتيب ركن لا يصح الوضوء بدونه.',
        rulingEn: '6 pillars: Niyyah at face wash, face, arms, any part of head, feet, and strict order (Tartib).',
        sourceBookAr: 'منهاج الطالبين والمجموع',
        sourceBookEn: 'Minhaj al-Talibin & Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'الفروض ستة تشمل استيعاب جميع الرأس مع الأذنين، والترتيب والموالاة واجبان، والتسمية واجبة مع الذكر وتُسقط بالسهو.',
        rulingEn: '6 pillars including wiping entire head with ears, strict sequence, continuity, and Basmalah when remembered.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'الوضوء غسلتان ومسحتان: غسل الوجه واليدين من المرفقين إلى الأصابع نُزولاً، ثم مسح مقدم الرأس وظاهر القدمين إلى الكعبين (قبة القدم) ببلل ماء الوضوء مع النية والترتيب والموالاة.',
        rulingEn: 'Two washes (face, arms top-down) and two wipes (front of head and tops of feet) with wet Wudu residue, Niyyah, order, and continuity.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'wudu-nullifiers',
    category: 'taharah',
    titleAr: 'نواقض الوضوء (لمس المرأة، خروج الدم، النوم)',
    titleEn: 'Nullifiers of Wudu (Touch, Bleeding, Sleep)',
    questionSummaryAr: 'هل ينتقض الوضوء بلمس المرأة الأجنبية أو بسيلان الدم من غير السبيلين؟',
    questionSummaryEn: 'Do non-genital bleeding or touching the opposite sex nullify Wudu?',
    evidenceAr: 'قوله تعالى: ﴿أَوْ لَامَسْتُمُ النِّسَاءَ﴾ وحديث: «الوضوء من كل دم سائل» والاختلاف في تأويل اللمس وحجية المرسل.',
    evidenceEn: 'Derived from Quran 4:43 ("lamastum al-nisa") and Hadith traditions on bleeding and sleep.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'ينتقض الوضوء بسيلان الدم والقيح المتجاوز لموضع الجرح والقيء ملء الفم والقهقهة في الصلاة، ولا ينتقض بمجرد لمس المرأة إلا إن وُجد ملامسة فاحشة بشهوة.',
        rulingEn: 'Flowing blood/pus beyond wound site and full-mouth vomit break Wudu; ordinary touching of skin does not.',
        sourceBookAr: 'حاشية ابن عابدين',
        sourceBookEn: 'Hashiyat Ibn Abidin',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'لا ينتقض بسيلان الدم من غير السبيلين. أما لمس المرأة فينقض الوضوء إن قصد اللذة أو وجدها عادةً دون حائل كثيف.',
        rulingEn: 'Non-genital blood does not break Wudu; touching opposite sex breaks Wudu only if accompanied by intent or feeling of pleasure.',
        sourceBookAr: 'رسالة ابن أبي زيد',
        sourceBookEn: 'Al-Risalah (Qayrawani)',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'ينتقض الوضوء بمجرد التقاء بشرتي الرجل والمرأة الأجنبيين من غير حائل ولو بغير شهوة، ولا ينتقض بخروج الدم من الأنف أو الجرح.',
        rulingEn: 'Direct skin contact with non-Mahram breaks Wudu even without desire; wound/nose bleeding does not.',
        sourceBookAr: 'الأم والمجموع للنووي',
        sourceBookEn: 'Al-Umm & Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'ينتقض بخروج الدم والقيح الفاحش الكثير (في المشهور)، ولمس المرأة ينقض إذا كان بشهوة؛ ومن النواقض الخاصة عندهم أكل لحم الإبل.',
        rulingEn: 'Excessive blood/pus, touching with desire, and eating camel meat nullify Wudu.',
        sourceBookAr: 'الروض المربع والمغني',
        sourceBookEn: 'Al-Rawd al-Murbi’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'ينتقض بالبول والغائط والريح والنوم الغالب على السمع والبصر وكل ما يزيل العقل والاستحاضة؛ ولا ينتقض بلمس المرأة ولا بخروج الدم من الجرح.',
        rulingEn: 'Broken by bodily discharges and deep sleep/unconsciousness; neither skin contact nor wound blood breaks Wudu.',
        sourceBookAr: 'العروة الوثقى',
        sourceBookEn: 'Al-Urwah al-Wuthqa',
      },
    },
  },
  {
    id: 'salah-basmalah-hands',
    category: 'salah',
    titleAr: 'قراءة البسملة وهيئة وضع اليدين في الصلاة',
    titleEn: 'Reciting Basmalah & Hand Placement in Prayer',
    questionSummaryAr: 'هل البسملة آية من الفاتحة وهل يُجهر بها، وما هيئة وضع اليدين في القيام؟',
    questionSummaryEn: 'Is Basmalah recited aloud in prayer, and how are hands positioned during standing (Qiyam)?',
    evidenceAr: 'أحاديث أبي هريرة وأنس ووائل بن حجر في صفة صلاة النبي ﷺ واقتداء أهل المدينة في القراءة والإرسال.',
    evidenceEn: 'Prophetic reports from Abu Hurayrah, Anas, Wa’il ibn Hujr, and practice of Medina.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'البسملة آية أُنزلت للفصل بين السور وتُقرأ سراً قبل الفاتحة في كل ركعة. ويضع الرجل يده اليمنى على اليسرى تحت السرة، والمرأة على صدرها.',
        rulingEn: 'Basmalah is recited silently before Al-Fatihah; men place hands below the navel, women over the chest.',
        sourceBookAr: 'الهداية وفتح القدير',
        sourceBookEn: 'Al-Hidayah & Fath al-Qadir',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'المشهور في المذهب ترك قراءة البسملة في الفرض سراً وجهراً (خروجاً من الخلاف يجوز سرها)، والمشهور في القيام إرسال اليدين على الجانبين في الفرض وجواز القبض في النفل.',
        rulingEn: 'In the well-known Maliki view, Basmalah is omitted in obligatory prayer and hands hang naturally at the sides (Sadl).',
        sourceBookAr: 'المدونة والشرح الصغير',
        sourceBookEn: 'Al-Mudawwanah & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'البسملة آية من كل سورة ومن الفاتحة خاصةً، تبطل الصلاة بتركها، ويُجهر بها في الصلوات الجهرية. وتُوضع اليدان تحت الصدر وفوق السرة مائلاً قليلاً لليسار.',
        rulingEn: 'Basmalah is an essential verse of Al-Fatihah and is recited aloud in audible prayers; hands placed below chest, above navel.',
        sourceBookAr: 'المنهاج ومغني المحتاج',
        sourceBookEn: 'Al-Minhaj & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'البسملة آية من الفاتحة وتجب قراءتها لكن يُسرّ بها في الجهرية والسرية؛ وتوضع اليدان تحت السرة (أو على الصدر روايةً).',
        rulingEn: 'Basmalah is obligatory as part of Al-Fatihah but always recited silently; hands placed below navel (or on chest).',
        sourceBookAr: 'كشاف القناع وزاد المستقنع',
        sourceBookEn: 'Kashshaf al-Qina’',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'البسملة جزء من كل سورة غير براءة، ويجب الجهر بها في الأوليين من الجهرية ويستحب الجهر بها حتى في السرية. ويُرسل المصلي يديه (إرسال) ويُحرَم التكتف (التكفير) عمداً.',
        rulingEn: 'Basmalah is part of every Surah (except Tawbah) and recited aloud; hands must hang naturally (Sadl), and folding arms is disallowed.',
        sourceBookAr: 'جواهر الكلام',
        sourceBookEn: 'Jawahir al-Kalam',
      },
    },
  },
  {
    id: 'salah-asr-qunut-witr',
    category: 'salah',
    titleAr: 'وقت العصر وصلاة الوتر والقنوت',
    titleEn: 'Asr Time, Witr Prayer & Qunut',
    questionSummaryAr: 'متى يدخل وقت العصر، وما حكم الوتر، ومتى يُقنَت؟',
    questionSummaryEn: 'When does Asr start, is Witr obligatory or Sunnah, and when is Qunut performed?',
    evidenceAr: 'حديث إمامة جبريل للنبي ﷺ وأحاديث قنوت الفجر والوتر.',
    evidenceEn: 'Hadith of Jibril leading prayer and Prophetic reports on Witr and Qunut.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'يدخل وقت العصر إذا صار ظل كل شيء مثليه (عند الإمام) أو مثله (عند الصاحبين). والوتر واجب ثلاث ركعات بتشهدين وسلام واحد والقنوت قبل الركوع في الثالثة.',
        rulingEn: 'Asr begins at 2x shadow length (Abu Hanifa) or 1x (Sahibayn). Witr is Wajib (3 rak’ahs, 1 salam) with Qunut before Ruku.',
        sourceBookAr: 'بدائع الصنائع',
        sourceBookEn: 'Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'وقت العصر عند بلوغ الظل مثله. الوتر سنة مؤكدة ركعة واحدة مفصولة بعد الشفع. والقنوت مستحب في الفجر سراً قبل الركوع دائماً دون سائر الصلوات.',
        rulingEn: 'Asr at 1x shadow; Witr is 1 Sunnah Mu’akkadah rak’ah after Shafa’; silent Qunut in Fajr before Ruku.',
        sourceBookAr: 'مختصر خليل',
        sourceBookEn: 'Mukhtasar Khalil',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'وقت العصر عند مثل الظل. الوتر سنة مؤكدة أقله ركعة وأدنى الكمال ثلاث مفصولة. القنوت سنة مؤكدة في اعتدال الركعة الثانية من صلاة الصبح بعد الركوع.',
        rulingEn: 'Asr at 1x shadow; Witr is Sunnah Mu’akkadah (1–11 rak’ahs); Qunut is Sunnah Mu’akkadah in Fajr after rising from Ruku.',
        sourceBookAr: 'المجموع للنووي',
        sourceBookEn: 'Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'وقت العصر عند مثل الظل. الوتر سنة مؤكدة أقله ركعة ولا يداوم على القنوت في الفجر بل يُشرع القنوت في الوتر بعد الركوع، وفي النوازل في الفرائض.',
        rulingEn: 'Asr at 1x shadow; Witr is Sunnah Mu’akkadah; Qunut is performed in Witr after Ruku (and Fajr during calamities).',
        sourceBookAr: 'المغني والروض المربع',
        sourceBookEn: 'Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'يبدأ وقت العصر بمقدار أداء صلاة الظهر بعد الزوال ويمتد للغروب. صلاة الوتر ركعة واحدة من نافلة الليل (مستحبة)، والقنوت مستحب في الركعة الثانية من كل صلاة فريضة ونافلة قبل الركوع.',
        rulingEn: 'Asr time follows Dhuhr time length after midday; Witr is a recommended 1-rak’ah night prayer; Qunut is Mustahabb before Ruku in the 2nd rak’ah of every prayer.',
        sourceBookAr: 'منهاج الصالحين',
        sourceBookEn: 'Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'zakah-jewelry-fasting',
    category: 'zakah_siyam',
    titleAr: 'زكاة الحلي المباح والنية في صيام رمضان',
    titleEn: 'Zakat on Worn Gold Jewelry & Ramadan Fasting Intention',
    questionSummaryAr: 'هل تجب الزكاة في ذهب المرأة المعدّ للزينة؟ وهل تكفي نية واحدة لشهر رمضان؟',
    questionSummaryEn: 'Is Zakat due on personally worn gold jewelry, and must fasting intention be renewed nightly?',
    evidenceAr: 'أحاديث: «لا صيام لمن لم يبيّت الصيام من الليل»، وقوله تعالى: ﴿وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ﴾.',
    evidenceEn: 'Hadith on nightly fasting intention and Quranic verses on gold/silver.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'تجب الزكاة في حُلي الذهب والفضة المباح إذا بلغ النصاب وحال عليه الحول مطلقاً. وتصح نية صيام رمضان من الليل إلى ما قبل الضحوة الكبرى لكل يوم بنية.',
        rulingEn: 'Zakat is due on gold/silver jewelry even if worn; Ramadan fasting intention may be made from night until before midday.',
        sourceBookAr: 'رد المحتار والهداية',
        sourceBookEn: 'Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'لا زكاة في حلي المرأة المباح المعد للاستعمال والزينة. وتكفي نية واحدة في أول ليلة من رمضان لصيام الشهر كله ما لم ينقطع السفر أو المرض.',
        rulingEn: 'No Zakat on permissible worn jewelry; one continuous intention at the start of Ramadan covers the entire month unless broken.',
        sourceBookAr: 'الشرح الكبير للدردير',
        sourceBookEn: 'Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الأصح في المذهب أنّه لا زكاة في الحلي المباح غير المسرف فيه. ويجب تبييت النية ليلاً لكل يوم من أيام رمضان على حدة.',
        rulingEn: 'No Zakat on moderate worn jewelry; intention must be renewed every single night before Fajr.',
        sourceBookAr: 'منهاج الطالبين',
        sourceBookEn: 'Minhaj al-Talibin',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'المذهب المعتمد عدم وجوب الزكاة في الحلي المعدّ للاستعمال (وفي رواية الوجوب)، ويجب تبييت النية لكل ليلة في صوم الفرض.',
        rulingEn: 'Standard Hanbali rule exempts regularly worn jewelry (another view obligates it); nightly intention required per day.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'لا تجب الزكاة في الذهب والفضة غير المسكوكين (أي غير النقدين)، ويدخل الفائض السنوي في الخمس. وتكفي النية الإجمالية للشهر كله أو تجديدها كل ليلة، والإمساك يمتد للمغرب الشرعي (ذهاب الحمرة المشرقية).',
        rulingEn: 'Zakat applies only to coined gold/silver (surplus assets fall under Khums); monthly or nightly intention is valid; Iftar at true dusk (disappearance of eastern redness).',
        sourceBookAr: 'العروة الوثقى وشرائع الإسلام',
        sourceBookEn: 'Al-Urwah al-Wuthqa',
      },
    },
  },
  {
    id: 'nikah-wali-talaq',
    category: 'hajj_muamalat',
    titleAr: 'الولي في عقد النكاح وإيقاع الطلاق الثلاث بلفظ واحد',
    titleEn: 'Guardian (Wali) in Marriage & Triple Divorce Pronunciation',
    questionSummaryAr: 'هل يصح النكاح بدون ولي؟ وكم طلقة تقع بالطلاق الثلاث بلفظ واحد؟',
    questionSummaryEn: 'Is a guardian mandatory for valid marriage, and how does a single-pronouncement triple divorce count?',
    evidenceAr: 'حديث: «لا نكاح إلا بولي»، وقوله تعالى: ﴿فَإِنْ طَلَّقَهَا فَلَا تَحِلُّ لَهُ مِنْ بَعْدُ حَتَّىٰ تَنْكِحَ زَوْجًا غَيْرَهُ﴾.',
    evidenceEn: 'Hadith "La nikaha illa bi-wali" and Quranic divorce verses.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'المرأة البالغة العاقلة تزوّج نفسها في الكُفْء (والولي مستحب، وإن زوّجت بغير كفء فللولي حق الاعتراض). والطلاق الثلاث بلفظ واحد يقع ثلاثاً.',
        rulingEn: 'An adult sane woman may contract her own marriage to a suitable match (guardian has objection right if unequal); triple utterance counts as three.',
        sourceBookAr: 'الهداية والاختيار',
        sourceBookEn: 'Al-Hidayah',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'لا يصح النكاح إلا بولي ويفسخ بغير ولي. ويقع الطلاق الثلاث بلفظ واحد ثلاث طلقات عند الجمهور والمشهور من المذهب.',
        rulingEn: 'Guardian (Wali) is an essential pillar without which marriage is void; triple utterance counts as three.',
        sourceBookAr: 'الشرح الصغير ومختصر خليل',
        sourceBookEn: 'Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الولي ركن في النكاح مع الشاهدين العدول، لا ينعقد بعبارة المرأة وحدها. والطلاق الثلاث بلفظ واحد يقع ثلاثاً.',
        rulingEn: 'Wali and two upright witnesses are pillars; woman cannot conclude contract alone; triple utterance counts as three.',
        sourceBookAr: 'مغني المحتاج والأم',
        sourceBookEn: 'Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'لا يصح النكاح إلا بولي وشاهدين، والطلاق الثلاث بلفظ واحد يقع ثلاثاً في المذهب (واختار شيخ الإسلام ابن تيمية وقوعه طلقة واحدة).',
        rulingEn: 'Requires Wali and two witnesses; triple utterance counts as three in standard Hanbali texts (one according to Ibn Taymiyyah).',
        sourceBookAr: 'المغني والإنصاف',
        sourceBookEn: 'Al-Mughni & Al-Insaf',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'تستقل الرشيدة البالغة في الثيّب بالعقد دون ولي، وفي البكر يُشترط إذن الأب أو الجد على الأشهر احتياطاً. والطلاق الثلاث في مجلس واحد بلفظ واحد باطل أو يقع طلقة واحدة فقط بشروط الطلاق من طُهر وحضور عدلين.',
        rulingEn: 'Adult previously-married woman contracts independently (father/grandfather consent for virgin on prevailing view); divorce requires two upright witnesses during purity and triple pronouncement never executes three at once.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam',
      },
    },
  },
];

export function filterFiqhTopics(
  topics: FiqhTopic[],
  category: FiqhCategory | 'all',
  query: string
): FiqhTopic[] {
  const q = query.trim().toLowerCase();
  return topics.filter((t) => {
    if (category !== 'all' && t.category !== category) return false;
    if (!q) return true;
    const haystack = [
      t.titleAr,
      t.titleEn,
      t.questionSummaryAr,
      t.questionSummaryEn,
      t.evidenceAr,
      ...Object.values(t.rulings).map((r) => `${r.rulingAr} ${r.rulingEn} ${r.sourceBookAr}`),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
