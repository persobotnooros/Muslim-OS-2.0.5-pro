export type FiqhSchoolId = 'hanafi' | 'maliki' | 'shafii' | 'hanbali' | 'jafari';

export type FiqhCategory =
  | 'taharah'
  | 'salah'
  | 'zakah_siyam'
  | 'hajj'
  | 'muamalat_family';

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
  { id: 'hajj', labelAr: 'الحج والعمرة', labelEn: 'Hajj & Umrah' },
  { id: 'muamalat_family', labelAr: 'المعاملات والأسرة', labelEn: 'Contracts & Family' },
];

export const FIQH_TOPICS: FiqhTopic[] = [
  // ===================== 1. KITAB AL-TAHARAH (4 TOPICS) =====================
  {
    id: 'water-types-purity',
    category: 'taharah',
    titleAr: 'أقسام المياه وحكم الماء المستعمل والقليل إذا خالطته نجاسة',
    titleEn: 'Types of Water, Used Water & Minimal Water Contacting Impurity',
    questionSummaryAr: 'ما هي أقسام المياه الصالحة للطهارة؟ وهل ينجس الماء القليل بمجرد وقوع النجاسة فيه وإن لم يتغير؟',
    questionSummaryEn: 'Which waters purify, and does a small quantity become impure immediately upon contact with impurity?',
    evidenceAr: 'قوله تعالى: ﴿وَأَنْزَلْنَا مِنَ السَّمَاءِ مَاءً طَهُورًا﴾ [الفرقان: ٤٨]، وحديث بئر بضاعة: «الماء طهور لا ينجسه شيء»، وحديث القلتين.',
    evidenceEn: 'Quran 25:48 ("pure purifying water"), Hadith of Bi’r Buda’ah, and the Qullatayn report.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'المياه ثلاثة: طهور، طاهر غير مطهر (كالماء المستعمل في رفع حدث أو قربة في الأصح)، ونجس. والماء القليل (ما دون عشرة في عشرة أذرع) ينجس بمجرد وقوع النجاسة فيه وإن لم يتغير أحد أوصافه. أما الماء الجاري والكثير فلا ينجس إلا بالتغير.',
        rulingEn: 'Three types: purifying, pure non-purifying (used water), and impure. Small still water (under ~10×10 cubits) becomes impure upon any contact with filth even without visible change.',
        sourceBookAr: 'بدائع الصنائع والهداية',
        sourceBookEn: 'Bada’i al-Sana’i & Al-Hidayah',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'المعتمد أن الماء قسمان: طهور ونجس؛ ولا ينجس الماء (قليلاً كان أو كثيراً) إلا إذا تغير لونه أو طعمه أو ريحه بنجاسة. والماء المستعمل في طهارة الحدث طهور يُكره استعماله مع وجود غيره في المشهور.',
        rulingEn: 'Two main classes: purifying and impure. Even small water stays pure unless its color, taste, or odor changes. Used Wudu water remains purifying (disliked if fresh water exists).',
        sourceBookAr: 'مختصر خليل والشرح الكبير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'المياه أربعة (طهور مطلق، طهور مكروه كالمشمس، طاهر غير مطهر كالمستعمل في الفرض والمضاف، ونجس). والمعتبر في الكثرة بلوغ القلتين؛ فما دون القلتين ينجس بملاقاة النجاسة وإن لم يتغير، وما بلغهما لا ينجس إلا بالتغير.',
        rulingEn: 'Four classes including pure non-purifying (used in obligatory Wudu). The threshold is two Qullahs (~200 L): less becomes impure on contact; two Qullahs or more only if altered.',
        sourceBookAr: 'منهاج الطالبين والمجموع للنووي',
        sourceBookEn: 'Minhaj al-Talibin & Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'المياه ثلاثة: طهور، طاهر غير مطهر (كالمستعمل في رفع الحدث والمتغير بطاهر)، ونجس. والماء اليسير ما دون القلتين ينجس بمجرد ملاقاة النجاسة وإن لم يتغير، والكثير (قلتان فأكثر) لا ينجس إلا بتغير أحد أوصافه.',
        rulingEn: 'Three classes: purifying, pure non-purifying, and impure. Follows the two-Qullah rule: below it becomes impure upon contact; above it only if altered.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'الماء إما مطلق (جاري، كُرّ، قليل، مطر، بئر) أو مضاف (لا يرفع الحدث ولا الخبث). الماء الكُرّ (نحو ٣٨٤ لتراً أو ٣٦ شبراً مكعباً في المشهور) والجاري والمطر لا ينجس إلا بالتغير؛ أما القليل فينجس بمجرد ملاقاة النجاسة على المشهور.',
        rulingEn: 'Absolute vs. added water. Kurr water (~384 L), running water, and rain remain pure unless altered; small still water (less than Kurr) becomes impure on contact in the prevailing view.',
        sourceBookAr: 'شرائع الإسلام والعروة الوثقى',
        sourceBookEn: 'Shara’i al-Islam & Al-Urwah al-Wuthqa',
      },
    },
  },
  {
    id: 'wudu-faraid',
    category: 'taharah',
    titleAr: 'فرائض الوضوء والنية والترتيب والموالاة والدلك',
    titleEn: 'Obligatory Acts of Wudu, Niyyah, Order, Continuity & Rubbing',
    questionSummaryAr: 'ما هي فرائض الوضوء الواجبة، وهل يشترط الترتيب والدلك والنية واستيعاب مسح الرأس؟',
    questionSummaryEn: 'What are the essential pillars of Wudu, and are Niyyah, order, rubbing, and full head wiping required?',
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ﴾ [المائدة: ٦].',
    evidenceEn: 'Quran 5:6 commanding washing face and arms, wiping head, and washing/wiping feet.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'الفروض أربعة (غسل الوجه، اليدين إلى المرفقين، مسح ربع الرأس، غسل الرجلين إلى الكعبين). النية والترتيب والموالاة والتسمية والدلك سنن مؤكدة وليست فرائض؛ فلو اغتسل في نهر بنية التبرد ارتفع حدثه الأصغر.',
        rulingEn: '4 Fara’id (face, arms, quarter of head, feet). Niyyah, sequence, continuity, Basmalah, and rubbing are emphasized Sunnahs, not obligatory pillars.',
        sourceBookAr: 'الهداية وبدائع الصنائع',
        sourceBookEn: 'Al-Hidayah & Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'الفروض سبعة: النية، غسل الوجه، اليدين، مسح جميع الرأس، غسل الرجلين، الفور (الموالاة مع الذكر والقدرة)، والدَّلْك (إمرار اليد على العضو). والترتيب والمضمضة والاستنشاق ومسح الأذنين سنن.',
        rulingEn: '7 pillars: Niyyah, face, arms, full head wipe, feet, immediate continuity (Fawr), and physical rubbing (Dalk). Order is a Sunnah.',
        sourceBookAr: 'مختصر خليل والشرح الكبير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الفروض ستة: النية عند أول غسل الوجه، غسل الوجه، اليدين مع المرفقين، مسح ما يطلق عليه اسم مسح من الرأس (ولو بعض شعرة في حد الرأس)، غسل الرجلين مع الكعبين، والترتيب ركن لا يصح الوضوء بدونه.',
        rulingEn: '6 pillars: Niyyah at face wash, face, arms including elbows, wiping any part of the head, feet including ankles, and strict sequence (Tartib).',
        sourceBookAr: 'منهاج الطالبين والمجموع للنووي',
        sourceBookEn: 'Minhaj al-Talibin & Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'الفروض ستة: غسل الوجه (ومنه المضمضة والاستنشاق)، اليدين، مسح جميع الرأس مع الأذنين، غسل الرجلين، الترتيب، والموالاة؛ والنية شرط والتسمية واجبة مع الذكر وتُسقط بالسهو.',
        rulingEn: '6 pillars: face (including mouth/nose rinse), arms, entire head with ears, feet, strict order, continuity; Niyyah is a condition and Basmalah is obligatory when remembered.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'الوضوء غسلتان ومسحتان: غسل الوجه طولاً وعرضاً، وغسل اليدين من المرفقين إلى أطراف الأصابع نُزولاً، ثم مسح مقدم الرأس وظاهر القدمين إلى الكعبين (قبة القدم) ببلل ماء الوضوء لا بماء جديد، مع النية والترتيب والموالاة والمباشرة.',
        rulingEn: 'Two washes (face, arms top-down) and two wipes (front of head and tops of feet to the arch/instep) using remaining Wudu wetness, plus Niyyah, order, and continuity.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'wudu-nullifiers',
    category: 'taharah',
    titleAr: 'نواقض الوضوء (لمس المرأة، خروج الدم، النوم، لحم الإبل)',
    titleEn: 'Nullifiers of Wudu (Touch, Bleeding, Sleep, Camel Meat)',
    questionSummaryAr: 'هل ينتقض الوضوء بلمس المرأة الأجنبية أو بسيلان الدم من غير السبيلين أو بأكل لحم الإبل؟',
    questionSummaryEn: 'Do non-genital bleeding, touching the opposite sex, sleep, or eating camel meat break Wudu?',
    evidenceAr: 'قوله تعالى: ﴿أَوْ لَامَسْتُمُ النِّسَاءَ﴾ [النساء: ٤٣]، وأحاديث النوم، والوضوء من لحم الإبل (صحيح مسلم)، والاختلاف في تأويل اللمس وحجية المرسل في الدم.',
    evidenceEn: 'Quran 4:43 ("lamastum al-nisa") and authentic Hadith reports on sleep, camel meat (Muslim), and bleeding.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'ينتقض الوضوء بكل خارج نجس من غير السبيلين إذا سال وتجاوز موضع الجرح (كالدم والقيح)، وبالقيء ملء الفم، وبالتغلب على العقل أو النوم مضطجعاً أو متكئاً، وبالقهقهة في الصلاة ذات الركوع والسجود. ولا ينتقض بمجرد لمس المرأة أو بأكل لحم الإبل.',
        rulingEn: 'Flowing blood/pus beyond wound site, full-mouth vomit, lying/leaning sleep, and loud laughter in prayer break Wudu. Ordinary skin touch and camel meat do not.',
        sourceBookAr: 'حاشية ابن عابدين والهداية',
        sourceBookEn: 'Hashiyat Ibn Abidin & Al-Hidayah',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'لا ينتقض بسيلان الدم من غير السبيلين ولا بالقيء ولا بلحم الإبل. أما لمس المرأة فينقض إن قصد اللذة أو وجدها عادةً دون حائل كثيف؛ والنوم الثقيل قصيراً أو طويلاً ينقض.',
        rulingEn: 'Neither wound blood, vomit, nor camel meat breaks Wudu. Touching opposite sex breaks it only with intended/felt pleasure; deep sleep always breaks it.',
        sourceBookAr: 'رسالة ابن أبي زيد والشرح الكبير',
        sourceBookEn: 'Al-Risalah & Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'ينتقض بمجرد التقاء بشرتي الرجل والمرأة الأجنبيين من غير حائل ولو بغير شهوة، ولا ينتقض بخروج الدم من الأنف أو الجرح ولا بلحم الإبل. والنوم ينقض إلا نوم الجالس الممكّن مقعدته من الأرض.',
        rulingEn: 'Direct skin contact with non-Mahram breaks Wudu even without desire. Wound bleeding and camel meat do not. Seated sleep firmly planted does not break it.',
        sourceBookAr: 'الأم والمجموع للنووي',
        sourceBookEn: 'Al-Umm & Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'ينتقض بخروج الدم والقيح الفاحش الكثير في المعتمد، وبلمس المرأة بشهوة دون حائل، وبمس الفرج باليد بلا حائل، وبأكل لحم الإبل (لا مرقه ولا لبنه في المذهب)، والنوم إلا اليسير من جالس أو قائم.',
        rulingEn: 'Heavy bleeding, touch with desire, direct hand contact with private parts, eating camel meat (not milk/broth), and deep sleep break Wudu.',
        sourceBookAr: 'الروض المربع والمغني',
        sourceBookEn: 'Al-Rawd al-Murbi’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'ينتقض بالبول والغائط والريح والنوم الغالب على السمع والبصر معاً وكل ما يزيل العقل (كالإغماء والسكر) والاستحاضة. ولا ينتقض بلمس المرأة ولا بخروج الدم من الجرح ولا بالقيء ولا بلحم الإبل.',
        rulingEn: 'Broken by bodily discharges, sleep overcoming both hearing and sight, loss of consciousness, and Istihadah; NOT by skin touch, wound blood, vomit, or camel meat.',
        sourceBookAr: 'العروة الوثقى ومنهاج الصالحين',
        sourceBookEn: 'Al-Urwah al-Wuthqa & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'ghusl-tayammum-khuff',
    category: 'taharah',
    titleAr: 'الغسل والتيمم والمسح على الخفين والجبيرة',
    titleEn: 'Ghusl, Tayammum & Wiping Over Leather Socks (Khuff) / Splint',
    questionSummaryAr: 'هل المضمضة والاستنشاق فرضان في الغسل؟ وهل يمسح على الخفين؟ وما صفة التيمم؟',
    questionSummaryEn: 'Are mouth/nose rinsing obligatory in Ghusl, how is Tayammum performed, and is wiping over Khuff valid?',
    evidenceAr: 'قوله تعالى: ﴿وَإِنْ كُنْتُمْ جُنُبًا فَاطَّهَّرُوا﴾ و﴿فَتَيَمَّمُوا صَعِيدًا طَيِّبًا﴾ [المائدة: ٦]، وأحاديث المسح على الخفين (متواترة عند الجمهور).',
    evidenceEn: 'Quran 5:6 on Ghusl and Tayammum, plus widely transmitted Hadith on wiping over Khuff.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'فروض الغسل ثلاثة: المضمضة، والاستنشاق، وغسل سائر البدن. والتيمم ضربتان (للوجه ولليدين إلى المرفقين). ويجوز المسح على الخفين يوماً وليلة للمقيم وثلاثة أيام للمسافر، ويمسح على الجبيرة.',
        rulingEn: '3 Ghusl pillars (mouth, nose, whole body). Tayammum uses 2 strikes (face & arms to elbows). Wiping Khuff valid (1 day resident / 3 days traveler) and over splints.',
        sourceBookAr: 'الهداية ومراقي الفلاح',
        sourceBookEn: 'Al-Hidayah & Maraqi al-Falah',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'فروض الغسل خمسة: النية، غسل جميع الجسد، الدلك، الفور، وتخليل الشعر. والتيمم ضربتان في الأفضل (الأولى للوجه والثانية لليدين إلى الكوعين فرضاً وإلى المرفقين سنة). ويجوز المسح على الخفين بلا توقيت محدد ما لم يخلعهما أو يجنب.',
        rulingEn: '5 Ghusl pillars incl. rubbing and continuity. Tayammum mandatory to wrists (elbows Sunnah). Wiping Khuff has no fixed day limit until removed or major impurity occurs.',
        sourceBookAr: 'مختصر خليل والمدونة',
        sourceBookEn: 'Mukhtasar Khalil & Al-Mudawwanah',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'فروض الغسل اثنان: النية وتعميم البدن والشعر بالماء (المضمضة والاستنشاق سنة). والتيمم ضربتان بالتراب الطهور (للوجه ولليدين إلى المرفقين) لكل فرض لا لأكثر. والمسح على الخفين جائز (يوم للمقيم وثلاثة للمسافر) بشرط لبسهما على طهارة.',
        rulingEn: '2 Ghusl pillars: Niyyah and wetting whole body (mouth/nose Sunnah). Tayammum uses pure soil (2 strikes, to elbows), valid for one obligatory prayer per Tayammum. Khuff wipe: 1/3 days.',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'في الغسل يجب تعميم البدن مع المضمضة والاستنشاق والنية. والتيمم ضربة واحدة للوجه والكفين إلى الرسغين. ويجوز المسح على الخفين والجورب الصفيق (يوم وليلة للمقيم وثلاثة أيام للمسافر) ويمسح على الجبيرة إذا لُبست على طهارة في المذهب.',
        rulingEn: 'Ghusl requires mouth/nose rinse and whole body. Tayammum is 1 strike (face and hands to wrists). Khuff and thick socks wipe valid (1/3 days).',
        sourceBookAr: 'زاد المستقنع وكشاف القناع',
        sourceBookEn: 'Zad al-Mustaqni’ & Kashshaf al-Qina’',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'الغسل ترتيبي (الرأس والرقبة، ثم الجانب الأيمن فالأيسر) أو ارتماسي مع النية (ولا يجب المضمضة والاستنشاق). والتيمم ضربة واحدة للجبهة وظاهر الكفين إلى الزندين. ولا يُجزئ المسح على الخفين في الوضوء بل يجب المسح على البشرة إلا عند التقية أو الجبيرة والضرورة.',
        rulingEn: 'Ghusl is sequential (head/neck, right side, left side) or immersion. Tayammum is 1 strike to forehead and backs of hands. Wiping over Khuff is invalid in Wudu except under necessity/Taqiyyah or medical splint.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },

  // ===================== 2. KITAB AL-SALAH (5 TOPICS) =====================
  {
    id: 'salah-conditions-pillars',
    category: 'salah',
    titleAr: 'شروط الصلاة وأركانها وواجباتها والفرق بينهما',
    titleEn: 'Conditions, Pillars (Arkan) & Obligations (Wajibat) of Prayer',
    questionSummaryAr: 'ما هي الأركان التي تبطل الصلاة بتركها، وهل تفرق المذاهب بين الركن والواجب؟',
    questionSummaryEn: 'Which elements are essential pillars (Arkan), and how do schools distinguish pillars from Wajibat?',
    evidenceAr: 'حديث المسيء صلاته (متفق عليه)، وقوله ﷺ: «صلوا كما رأيتموني أصلي» (البخاري)، وقوله تعالى: ﴿وَأَقِيمُوا الصَّلَاةَ﴾.',
    evidenceEn: 'Hadith of the man who prayed poorly (Bukhari/Muslim) and "Pray as you have seen me pray".',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'يُفرّقون بين الفرض (ما ثبت بدليل قطعي فتبطل الصلاة بتركه مطلقاً) والواجب (ما ثبت بدليل ظني فيُجبر بسجود السهو إذا تُرك سهواً ويأثم بتعمّده). فالفروض ستة تحريمة، قيام، قراءة، ركوع، سجود، قعدة أخيرة قدر التشهد.',
        rulingEn: 'Distinguishes Fard (nullifies prayer even by forgetfulness) from Wajib (repaired by Sujud al-Sahw). 6 internal Fara’id: Takbir, standing, recitation, Ruku, Sujud, final sitting.',
        sourceBookAr: 'الهداية ونور الإيضاح',
        sourceBookEn: 'Al-Hidayah & Nur al-Idah',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'أركان الصلاة (الفرائض) أربعة عشر ركناً منها: النية، تكبيرة الإحرام، القيام لها، الفاتحة، الركوع والرفع منه، السجود والجلوس بين السجدتين، الطمأنينة، الاعتدال، الجلوس للسلام، السلام، والترتيب. والسنن المؤكدة كالتشهد الأول لا تبطل الصلاة بسهوها بل تسجد للسهو.',
        rulingEn: '14 pillars including Niyyah, Takbir, standing, Fatihah, Ruku, Sujud, serenity (Tuma’ninah), Salam, and order. First Tashahhud is an emphasized Sunnah.',
        sourceBookAr: 'مختصر خليل والشرح الصغير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'أركان الصلاة ثلاثة عشر ركناً (أو سبعة عشر باعتبار الطمأنينة في كل موضع): النية، تكبيرة الإحرام، القيام، الفاتحة بالبسملة، الركوع، الاعتدال، السجود، الجلوس بين السجدتين، التشهد الأخير، الجلوس له، الصلاة على النبي ﷺ فيه، التسليمة الأولى، والترتيب.',
        rulingEn: '13 core pillars (17 counting each Tuma’ninah), explicitly including Fatihah with Basmalah, final Tashahhud, Salawat on the Prophet, and first Salam.',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'يُفرّقون بين الأركان (١٤ ركناً لا تسقط عمداً ولا سهواً) والواجبات (٨ واجبات تسقط سهواً وتُجبر بسجود السهو: جميع التكبيرات غير الإحرام، سمع الله لمن حمده، ربنا ولك الحمد، سبحان ربي العظيم، سبحان ربي الأعلى، رب اغفر لي، التشهد الأول، والجلوس له).',
        rulingEn: '14 pillars (never excused) and 8 Wajibat (repaired by Sujud al-Sahw if forgotten: non-opening Takbirs, tasbihs in Ruku/Sujud, Rabighfirli, first Tashahhud & its sitting).',
        sourceBookAr: 'زاد المستقنع والروض المربع',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Rawd al-Murbi’',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'الواجبات أحد عشر: خمسة منها أركان تبطل الصلاة بزيادتها أو نقصانها ولو سهواً (النية، تكبيرة الإحرام، القيام حال التكبير والمتصل بالركوع، الركوع، السجدتان معاً في الركعة الواحدة). والبقية غير أركان (كالقراءة والذكر والتشهد والتسليم والترتيب والموالاة) فلا تبطل بتركها سهواً.',
        rulingEn: '11 obligations, 5 of which are Arkan (invalidating prayer even by error if omitted or added): Niyyah, Takbir, standing at Takbir/pre-Ruku, Ruku, and both Sujuds together.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'salah-five-times',
    category: 'salah',
    titleAr: 'أوقات الصلوات الخمس (الفجر، العصر، المغرب، العشاء)',
    titleEn: 'Times of the Five Daily Prayers (Fajr, Asr, Maghrib, Isha)',
    questionSummaryAr: 'متى يدخل وقت العصر (المثل أم المثلين)، ومتى يدخل وقت المغرب والعشاء؟',
    questionSummaryEn: 'When does Asr start (1x vs. 2x shadow), and how are Maghrib and Isha determined?',
    evidenceAr: 'حديث إمامة جبريل للنبي ﷺ عند البيت (الترمذي وأبو داود)، وحديث عبد الله بن عمرو في صحيح مسلم.',
    evidenceEn: 'Hadith of Jibril leading prayer at the Ka’bah (Tirmidhi/Abu Dawud) and Muslim.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'الفجر من طلوع الفجر الصادق حتى الشروق. الظهر من الزوال حتى يصير ظل كل شيء مثليه سوى فيء الزوال (عند الإمام) أو مثله (عند الصاحبين وهو المفتى به عند البعض). المغرب من غروب الشمس حتى غياب الشفق الأحمر أو الأبيض (عند الإمام).',
        rulingEn: 'Asr begins at 2× shadow length (Abu Hanifa) or 1× (Sahibayn). Isha begins at disappearance of white dusk (Abu Hanifa) or red dusk (Sahibayn).',
        sourceBookAr: 'الهداية ورد المحتار',
        sourceBookEn: 'Al-Hidayah & Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'يدخل العصر إذا صار ظل كل شيء مثله بعد فيء الزوال. المغرب وقتها واحد مختار مضيّق مقدار ما تُصلى بعد الغروب في المشهور ويمتد ضرورياً لغياب الشفق الأحمر، والعشاء من مغيب الشفق الأحمر إلى ثلث الليل اختياراً.',
        rulingEn: 'Asr at 1× shadow; Maghrib preferred time is immediately after sunset (extending by necessity to red dusk); Isha starts at red dusk disappearance.',
        sourceBookAr: 'مختصر خليل والشرح الكبير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'يدخل العصر بزيادة ظل الشيء على مثله أدنى زيادة. ووقت المغرب في الجديد يمتد من غروب الشمس حتى مغيب الشفق الأحمر، ثم يدخل وقت العشاء ويمتد اختياراً إلى ثلث الليل (وجوازاً إلى الفجر الصادق).',
        rulingEn: 'Asr begins just past 1× shadow. Maghrib extends until disappearance of red twilight; Isha follows until dawn (preferred first third of night).',
        sourceBookAr: 'المنهاج والمجموع للنووي',
        sourceBookEn: 'Al-Minhaj & Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'العصر من مصير ظل الشيء مثله إلى اصفرار الشمس اختياراً وإلى الغروب ضرورةً. المغرب من الغروب حتى مغيب الشفق الأحمر. والعشاء منه إلى ثلث الليل اختياراً ويمتد للضرورة إلى الفجر الثاني.',
        rulingEn: 'Asr from 1× shadow until sunset (preferred until yellowing). Maghrib until red dusk ends; Isha preferred to first third of night.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'الظهر والعصر مشتركتان بين الزوال والغروب (مع اختصاص أول الوقت بالظهر وآخره بالعصر قدر أدائها). والمغرب والعشاء مشتركتان من المغرب الشرعي (زوال الحمرة المشرقية لا مجرد استتار القرص) إلى منتصف الليل الشرعي اختياراً.',
        rulingEn: 'Dhuhr/Asr share midday-to-sunset; Maghrib/Isha share true dusk (disappearance of eastern redness) to Islamic midnight.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'salah-basmalah-hands',
    category: 'salah',
    titleAr: 'قراءة البسملة والفاتحة والتأمين وهيئة وضع اليدين',
    titleEn: 'Basmalah, Al-Fatihah, Amin & Hand Placement in Prayer',
    questionSummaryAr: 'هل البسملة آية من الفاتحة وهل يُجهر بها؟ وهل يجب على المأموم قراءة الفاتحة؟ وما حكم القبض أو الإرسال؟',
    questionSummaryEn: 'Is Basmalah recited aloud, must followers recite Al-Fatihah, and are hands folded or lowered?',
    evidenceAr: 'أحاديث أبي هريرة وأنس ووائل بن حجر وعبادة بن الصامت في صفة صلاة النبي ﷺ.',
    evidenceEn: 'Reports of Abu Hurayrah, Anas, Wa’il ibn Hujr, and Ubadah ibn al-Samit.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'البسملة آية للفصل بين السور تُقرأ سراً. ولا يقرأ المأموم الفاتحة خلف الإمام بل ينصت مطلقاً في السرية والجهرية. ويُسرّ بالتأمين. ويضع الرجل اليمنى على اليسرى تحت السرة، والمرأة على صدرها.',
        rulingEn: 'Basmalah silent; follower does not recite Fatihah behind Imam; silent Amin; men fold hands below navel, women on chest.',
        sourceBookAr: 'الهداية وفتح القدير',
        sourceBookEn: 'Al-Hidayah & Fath al-Qadir',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'المشهور ترك البسملة في الفرض سراً وجهراً (ويجوز الإتيان بها سراً خروجاً من الخلاف). يقرأ المأموم الفاتحة في السرية لا في الجهرية. والمشهور إرسال اليدين في الفرض وجواز القبض في النفل، والإسرار بآمين.',
        rulingEn: 'Omit Basmalah in obligatory prayer (well-known view); follower recites in silent prayers only; hands lowered at sides (Sadl) in Fard.',
        sourceBookAr: 'المدونة والشرح الصغير',
        sourceBookEn: 'Al-Mudawwanah & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'البسملة آية من الفاتحة تبطل الصلاة بتركها ويُجهر بها في الجهرية. ويجب على المأموم قراءة الفاتحة حتى في الجهرية. ويُجهر بآمين في الجهرية، وتوضع اليدان تحت الصدر وفوق السرة مائلتين قليلاً لليسار.',
        rulingEn: 'Basmalah is an obligatory verse of Fatihah recited aloud; follower must recite Fatihah even in loud prayers; loud Amin; hands above navel below chest.',
        sourceBookAr: 'المنهاج ومغني المحتاج',
        sourceBookEn: 'Al-Minhaj & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'البسملة آية من الفاتحة (أو من أوائل السور) يُسرّ بها دائماً. يُستحب للمأموم قراءة الفاتحة في السرية وفي سكتات الإمام، لا حال جهره. ويُجهر بآمين. وتوضع اليدان تحت السرة في المعتمد (وفي رواية فوق الصدر).',
        rulingEn: 'Basmalah always silent; follower recites Fatihah in silent prayers and Imam pauses; loud Amin; hands below navel (standard text).',
        sourceBookAr: 'كشاف القناع وزاد المستقنع',
        sourceBookEn: 'Kashshaf al-Qina’ & Zad al-Mustaqni’',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'البسملة جزء من كل سورة عدا التوبة ويجب الجهر بها في الجهرية ويستحب في السرية. تسقط القراءة عن المأموم في الركعتين الأوليين فقط. ويحرم قول «آمين» عمداً في الصلاة. ويجب إرسال اليدين ويحرم التكتف (التكفير) عمداً.',
        rulingEn: 'Basmalah mandatory and aloud; follower omits recitation in first 2 rak’ahs; saying "Amin" invalidates prayer; hands hang at sides (Sadl).',
        sourceBookAr: 'جواهر الكلام ومنهاج الصالحين',
        sourceBookEn: 'Jawahir al-Kalam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'salah-jamaah-jumuah-travel',
    category: 'salah',
    titleAr: 'الجماعة والجمعة وقصر الصلاة والجمع في السفر',
    titleEn: 'Congregation, Jumu’ah & Shortening/Combining Prayers in Travel',
    questionSummaryAr: 'ما حكم صلاة الجماعة؟ ما أقل عدد تنعقد به الجمعة؟ ومتى يُقصر ويُجمع بين الصلوات؟',
    questionSummaryEn: 'What is the ruling on congregation, minimum quorum for Jumu’ah, and travel shortening/combining?',
    evidenceAr: 'قوله تعالى: ﴿فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ﴾ و﴿فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَقْصُرُوا مِنَ الصَّلَاةِ﴾، وأحاديث صلاة الجماعة والجمع بعرفة والمزدلفة والسفر.',
    evidenceEn: 'Quran 62:9 (Jumu’ah), 4:101 (Qasr in travel), and Hadith on congregation and combining.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'الجماعة سنة مؤكدة للرجال (تُشبه الواجب). وتنعقد الجمعة بثلاثة غير الإمام في المصر. ويجب القصر في السفر (نحو ٨٠–٨٩ كم أو مسيرة ثلاثة أيام)، ولا يجوز الجمع التقديم أو التأخير إلا في عرفة والمزدلفة للنسك.',
        rulingEn: 'Congregation is near-Wajib Sunnah; Jumu’ah needs 3 besides Imam; Qasr is Wajib (~80–89 km); combining NOT permitted except Arafah & Muzdalifah.',
        sourceBookAr: 'الهداية وبدائع الصنائع',
        sourceBookEn: 'Al-Hidayah & Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'الجماعة سنة مؤكدة. وتنعقد الجمعة باثني عشر رجلاً من المستوطنين سوى الإمام. والقصر سنة مؤكدة في السفر المباح (أربعة برد ≈ ٨٠ كم). ويجوز الجمع للجاد في السفر والمطر الشديد والمرض.',
        rulingEn: 'Congregation is Sunnah Mu’akkadah; Jumu’ah needs 12 residents besides Imam; Qasr is Sunnah Mu’akkadah (~80 km); combining allowed for active travel, heavy rain, illness.',
        sourceBookAr: 'مختصر خليل والشرح الصغير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الجماعة فرض كفاية. وتنعقد الجمعة بأربعين رجلاً مستوطنين مكلفين. والقصر رخصة جائزة (والإتمام جائز) في السفر الطويل (نحو ٨١–٨٩ كم). ويجوز جمع التقديم والتأخير في السفر الطويل، وجمع التقديم فقط في المطر للمصلي في جماعة.',
        rulingEn: 'Congregation is Fard Kifayah; Jumu’ah needs 40 settled men; Qasr is permitted (~81–89 km); both early/late combining allowed in travel (early only in rain).',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'الجماعة واجبة للرجال في المسجد في المشهور. وتنعقد الجمعة بأربعين رجلاً في المعتمد. والقصر سنة في سفر القصر (≈ ٨٠–٨٥ كم). ويجوز الجمع في السفر والمطر والوحل والمرض والحاجة المبيحة.',
        rulingEn: 'Congregation is obligatory (Wajib) for men; Jumu’ah needs 40; Qasr is Sunnah (~80–85 km); combining allowed for travel, rain, mud, illness, and genuine hardship.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'الجماعة مستحبة مؤكدة. والجمعة تجب تخييراً في عصر الغيبة عند توافر خمسة رجال بالإمام (أو سبعة احتياطاً) بدون تعدد في أقل من فرسخ. ويجب القصر في السفر الشرعي (ثمانية فراسخ ≈ ٤٤ كم ذهاباً أو ملفقاً)، ويجوز الجمع بين الظهرين وبين العشاءين مطلقاً في السفر والحضر.',
        rulingEn: 'Congregation strongly recommended; Jumu’ah optional-obligation (5–7 men min.); Qasr is obligatory at ~44 km; combining Dhuhr/Asr and Maghrib/Isha allowed always.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'salah-asr-qunut-witr',
    category: 'salah',
    titleAr: 'صلاة الوتر والقنوت وموضع سجود السهو',
    titleEn: 'Witr Prayer, Qunut & Timing of Prostration of Forgetfulness',
    questionSummaryAr: 'هل الوتر واجب أم سنة؟ ومتى يُقنَت في الفجر والوتر؟ وهل سجود السهو قبل السلام أم بعده؟',
    questionSummaryEn: 'Is Witr Wajib or Sunnah, when is Qunut recited, and is Sujud al-Sahw before or after Salam?',
    evidenceAr: 'أحاديث: «الوتر حق»، وقنوت النبي ﷺ في الصبح والوتر، وأحاديث سهو النبي ﷺ في الصلاة.',
    evidenceEn: 'Hadith reports on Witr, Fajr/Witr Qunut, and Prophetic precedents on Sujud al-Sahw.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'الوتر واجب ثلاث ركعات بتشهدين وسلام واحد، والقنوت واجب في الركعة الثالثة قبل الركوع. وسجود السهو واجب عند ترك واجب أو تقديمه، ومحله بعد تسليمة واحدة عن اليمين ثم يتشهد ويسلّم.',
        rulingEn: 'Witr is Wajib (3 rak’ahs, 1 salam) with Qunut before Ruku. Sujud al-Sahw is done after one Salam to the right, followed by Tashahhud and final Salam.',
        sourceBookAr: 'بدائع الصنائع والهداية',
        sourceBookEn: 'Bada’i al-Sana’i & Al-Hidayah',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'الوتر سنة مؤكدة ركعة واحدة مفصولة بعد الشفع. والقنوت مستحب سراً في الركعة الثانية من الفجر قبل الركوع دائماً. وسجود السهو للنقص قبل السلام، وللزيادة المحضة بعد السلام.',
        rulingEn: 'Witr is 1 Sunnah rak’ah after Shafa’. Silent Qunut in Fajr before Ruku. Sujud al-Sahw: before Salam for omission, after Salam for addition.',
        sourceBookAr: 'مختصر خليل والشرح الصغير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الوتر سنة مؤكدة أقله ركعة وأكثره إحدى عشرة. والقنوت سنة مؤكدة في اعتدال الركعة الثانية من الفجر بعد الركوع (وفي النصف الأخير من رمضان للوتر). وسجود السهو محله دائماً قبل السلام.',
        rulingEn: 'Witr is Sunnah Mu’akkadah (1–11 rak’ahs). Qunut is Sunnah Mu’akkadah in Fajr after Ruku (and last half of Ramadan in Witr). Sujud al-Sahw is always before Salam.',
        sourceBookAr: 'المجموع للنووي ومنهاج الطالبين',
        sourceBookEn: 'Al-Majmu’ & Minhaj al-Talibin',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'الوتر سنة مؤكدة أقله ركعة. ويُشرع القنوت في الوتر بعد الركوع، ولا يُداوم عليه في الفجر إلا عند النوازل. وسجود السهو قبل السلام مطلقاً إلا إذا سلم عن نقص ركعة أو أكثر فبعد السلام أو للشك الذي يبني فيه على غالب الظن.',
        rulingEn: 'Witr is Sunnah Mu’akkadah; Qunut in Witr after Ruku (Fajr only during calamities). Sujud al-Sahw generally before Salam (after Salam in specific cases).',
        sourceBookAr: 'المغني والروض المربع',
        sourceBookEn: 'Al-Mughni & Al-Rawd al-Murbi’',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'الوتر ركعة واحدة من نافلة الليل (مستحبة). والقنوت مستحب في الركعة الثانية من كل فريضة ونافلة قبل الركوع. وسجدتا السهو تجبان لأسباب محددة (كالكلام سهواً أو نسيان سجدة أو تشهد) وتُؤدَّيان بعد السلام.',
        rulingEn: 'Witr is a recommended 1-rak’ah night prayer. Qunut is recommended before Ruku in the 2nd rak’ah of every prayer. Sujud al-Sahw is performed after Salam for specific lapses.',
        sourceBookAr: 'منهاج الصالحين وشرائع الإسلام',
        sourceBookEn: 'Minhaj al-Salihin & Shara’i al-Islam',
      },
    },
  },

  // ===================== 3. ZAKAH & SIYAM (4 TOPICS) =====================
  {
    id: 'zakah-jewelry-fasting',
    category: 'zakah_siyam',
    titleAr: 'زكاة الحلي المباح والنية في صيام رمضان',
    titleEn: 'Zakat on Worn Gold Jewelry & Ramadan Fasting Intention',
    questionSummaryAr: 'هل تجب الزكاة في ذهب المرأة المعدّ للزينة؟ وهل تكفي نية واحدة لشهر رمضان؟',
    questionSummaryEn: 'Is Zakat due on personally worn gold jewelry, and must fasting intention be renewed nightly?',
    evidenceAr: 'قوله تعالى: ﴿وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ﴾، وحديث: «لا صيام لمن لم يبيّت الصيام من الليل».',
    evidenceEn: 'Quran 9:34 on gold/silver and Hadith on nightly fasting intention.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'تجب الزكاة في حُلي الذهب والفضة المباح إذا بلغ النصاب وحال عليه الحول مطلقاً. وتصح نية صيام رمضان من الليل إلى ما قبل الضحوة الكبرى لكل يوم بنية.',
        rulingEn: 'Zakat is due on gold/silver jewelry even if worn; Ramadan fasting intention may be made from night until before midday.',
        sourceBookAr: 'رد المحتار والهداية',
        sourceBookEn: 'Radd al-Muhtar & Al-Hidayah',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'لا زكاة في حلي المرأة المباح المعد للاستعمال والزينة. وتكفي نية واحدة في أول ليلة من رمضان لصيام الشهر كله ما لم ينقطع بسفر أو مرض.',
        rulingEn: 'No Zakat on permissible worn jewelry; one continuous intention at the start of Ramadan covers the entire month unless broken.',
        sourceBookAr: 'الشرح الكبير للدردير',
        sourceBookEn: 'Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الأصح أنّه لا زكاة في الحلي المباح غير المسرف فيه. ويجب تبييت النية ليلاً لكل يوم من أيام رمضان على حدة.',
        rulingEn: 'No Zakat on moderate worn jewelry; intention must be renewed every single night before Fajr.',
        sourceBookAr: 'منهاج الطالبين',
        sourceBookEn: 'Minhaj al-Talibin',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'المعتمد عدم وجوب الزكاة في الحلي المعدّ للاستعمال المباح (وفي رواية الوجوب)، ويجب تبييت النية لكل ليلة في صوم الفرض.',
        rulingEn: 'Standard Hanbali view exempts regularly worn jewelry (another report obligates it); nightly intention required per day.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'لا تجب الزكاة في الذهب والفضة غير المسكوكين (غير النقدين)، ويدخل الفائض السنوي في الخمس (٢٠٪). وتكفي النية الإجمالية للشهر كله أو تجديدها كل ليلة، والإمساك يمتد للمغرب الشرعي.',
        rulingEn: 'Zakat applies only to coined gold/silver (surplus falls under 20% Khums); monthly or nightly intention is valid; Iftar at true dusk.',
        sourceBookAr: 'العروة الوثقى وشرائع الإسلام',
        sourceBookEn: 'Al-Urwah al-Wuthqa & Shara’i al-Islam',
      },
    },
  },
  {
    id: 'zakah-nisab-fitr-recipients',
    category: 'zakah_siyam',
    titleAr: 'نصاب الزكاة وزكاة الفطر ومصارفها الثمانية',
    titleEn: 'Nisab, Zakat al-Fitr & The Eight Recipients of Zakat',
    questionSummaryAr: 'ما الأموال الزكوية؟ وهل يجوز إخراج القيمة في زكاة الفطر؟ وهل يُشترط تعميم الأصناف الثمانية؟',
    questionSummaryEn: 'What wealth is zakatable, can Zakat al-Fitr be paid in cash, and must all 8 categories receive shares?',
    evidenceAr: 'قوله تعالى: ﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ...﴾ [التوبة: ٦٠]، وحديث ابن عمر في صدقة الفطر صاعاً من تمر أو شعير.',
    evidenceEn: 'Quran 9:60 specifying the 8 categories and Ibn Umar’s Hadith on one Sa’ for Zakat al-Fitr.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'نصاب الذهب ٢٠ مثقالاً (≈٨٥ جم) والفضة ٢٠٠ درهم (≈٥٩٥ جم)، وتُزكّى الزروع مطلقاً (قليلاً أو كثيراً). ويجوز إخراج القيمة نقداً في زكاة الفطر والزكاة مطلقاً وهو أفضل عند الحاجة. ولا يشترط استيعاب الأصناف الثمانية.',
        rulingEn: 'Cash equivalent is permitted and often preferred for Zakat al-Fitr and wealth Zakat; crops are zakatable regardless of amount; not required to cover all 8 categories.',
        sourceBookAr: 'بدائع الصنائع ورد المحتار',
        sourceBookEn: 'Bada’i al-Sana’i & Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'نصاب الزروع ٥ أوسق، وعروض التجارة تُقوّم للمدير سنوياً. والأصل في زكاة الفطر إخراج صاع من غالب قوت البلد ولا تجزئ القيمة في المشهور. ولا يجب تعميم الأصناف الثمانية.',
        rulingEn: '5 Wasaq threshold for crops; Zakat al-Fitr must be given as staple food (cash invalid in the well-known view); no requirement to include all 8 recipients.',
        sourceBookAr: 'مختصر خليل والشرح الصغير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'نصاب الذهب ٢٠ مثقالاً والزروع ٥ أوسق. وتجب زكاة الفطر صاعاً من غالب قوت البلد ولا تجزئ القيمة نقداً في المعتمد. ويجب توزيع الزكاة على جميع الأصناف الثمانية الموجودين في البلد في الجديد.',
        rulingEn: 'Zakat al-Fitr must be paid as food (cash not valid); standard Shafi’i view distributes Zakat across all present categories among the 8.',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'تجب الزكاة في النقدين والسائمة والزروع (٥ أوسق) وعروض التجارة. وفي المعتمد تُخرج زكاة الفطر صاعاً من طعام ولا تجزئ القيمة (واختار ابن تيمية الجواز للحاجة). ويجزئ دفع الزكاة لصنف واحد أو شخص واحد.',
        rulingEn: 'Food is required for Zakat al-Fitr in standard texts (cash permitted for need by Ibn Taymiyyah); giving Zakat to a single recipient category is valid.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'تجب الزكاة في تسعة أعيان فقط (الذهب والفضة المسكوكان، الأنعام الثلاثة، الغلات الأربع: الحنطة والشعير والتمر والزبيب). ويجوز دفع القيمة نقداً في زكاة الفطر (صاع نحو ٣ كجم). ولا يشترط استيعاب الأصناف الثمانية، وما سواها من الأرباح الفائضة فيه الخمس.',
        rulingEn: 'Zakat covers 9 specific items (coined gold/silver, 3 livestock, 4 crops), while surplus earnings incur Khums. Cash value is valid for Zakat al-Fitr (~3 kg staple).',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'siyam-moon-breakers',
    category: 'zakah_siyam',
    titleAr: 'ثبوت هلال رمضان ومفطرات الصوم المعاصرة والتقليدية',
    titleEn: 'Moon Sighting & Nullifiers of the Fast',
    questionSummaryAr: 'بمَ يثبت دخول رمضان؟ وهل تفطّر الإبر غير المغذية، الحجامة، القيء عمداً، أو تعمّد البقاء على الجنابة؟',
    questionSummaryEn: 'How is Ramadan confirmed, and do injections, cupping, intentional vomiting, or remaining Junub break the fast?',
    evidenceAr: 'حديث: «صوموا لرؤيته وأفطروا لرؤيته» (متفق عليه)، وأحاديث القيء والحجامة وفجر الجنابة.',
    evidenceEn: 'Hadith "Fast upon seeing it" (Bukhari/Muslim) and traditions on cupping, vomiting, and dawn Janabah.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'يثبت هلال رمضان مع الصحو بالجمع الغفير ومع الغيم بعدل واحد في الأصح، ولا عبرة باختلاف المطالع في ظاهر الرواية. القيء ملء الفم عمداً يفطّر. ولا تفطر الحجامة ولا دخول الفجر على جنابة، والإبر غير المغذية لا تفطر عند المتأخرين.',
        rulingEn: 'Global sighting accepted in primary view; 1 upright witness accepted in cloudy skies. Deliberate full-mouth vomit breaks fast; cupping and dawn Janabah do not.',
        sourceBookAr: 'رد المحتار والهداية',
        sourceBookEn: 'Radd al-Muhtar & Al-Hidayah',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'يثبت بشاهدين عدلين أو جماعة مستفيضة ويُعتدّ بالرؤية العامة في المشهور. يفطّر القيء عمداً إن أخرجه (لا إن غلبه)، ولا تفطّر الحجامة ولا الإصباح على جنابة.',
        rulingEn: 'Requires 2 upright witnesses or widespread sighting; deliberate vomit breaks fast; cupping and waking Junub do not break fast.',
        sourceBookAr: 'مختصر خليل والشرح الصغير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'يثبت رمضان بعدل واحد، ولكل بلد رؤيته في المعتمد (اعتبار اختلاف المطالع). يفطّر القيء عمداً، ولا تفطّر الحجامة ولا الإصباح جنباً. وتفطّر العين الواصلة إلى جوف مفتوح كالحلق والدماغ لا الوريد العضلي غير المغذي في قول معاصرين.',
        rulingEn: '1 upright witness suffices; regional horizon differences apply (Ikhtilaf al-Matali’). Cupping and waking Junub do not break fast.',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'يثبت رمضان بخبر عدل واحد، ولا يُعتد باختلاف المطالع في المذهب. يفطّر القيء عمداً والحجامة في المعتمد (إذا ظهر دم)، ولا يفطّر الإصباح على جنابة، ولا البخاخ للربو أو الإبر غير المغذية عند جمهور المعاصرين من الحنابلة.',
        rulingEn: '1 upright witness suffices; global sighting applies. Deliberate vomiting AND cupping break the fast in standard Hanbali texts; waking Junub does not.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'يثبت الهلال بالرؤية الشخصية أو شاهدين عدلين أو الشياع أو إكمال العدة. ومن المفطرات الخاصة في المذهب: البقاء على الجنابة والحيض والنفاس عمداً حتى طلوع الفجر، والارتماس بالماء كله (أحوط وجوباً أو كراهة شديدة)، والغبار الغليظ، وتعمّد الكذب على الله ورسوله والأئمة.',
        rulingEn: 'Requires personal sighting, 2 upright witnesses, or completion of 30 days. Unique breakers include deliberately remaining Junub past Fajr, full head immersion, thick dust, and fabricated attribution to Allah/Prophet.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'siyam-qada-kaffarah',
    category: 'zakah_siyam',
    titleAr: 'قضاء رمضان والكفارة العظمى وأعذار الفطر وصوم التطوع',
    titleEn: 'Making Up Fasts (Qada), Kaffarah & Voluntary Fasting',
    questionSummaryAr: 'بمَ تجب الكفارة العظمى؟ وهل هي على الترتيب أم التخيير؟ وما حكم الفطر بالسفر والمرض؟',
    questionSummaryEn: 'What triggers major Kaffarah, is it sequential or optional, and how do travel/illness exemptions work?',
    evidenceAr: 'قوله تعالى: ﴿فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ﴾، وحديث المجامع في نهار رمضان (متفق عليه).',
    evidenceEn: 'Quran 2:184–185 and Hadith of the man who broke his fast by intercourse (Bukhari/Muslim).',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'تجب الكفارة العظمى (عتق رقبة، فصيام شهرين متتابعين، فإطعام ٦٠ مسكيناً — على الترتيب) بتعمّد الأكل أو الشرب أو الجماع من غير عذر في رمضان. ويجوز قضاء رمضان متفرقاً بلا فدية تأخير.',
        rulingEn: 'Kaffarah (sequential: free slave, 60 consecutive days, or feed 60 poor) applies to intentional eating, drinking, OR intercourse in Ramadan. No delay penalty for Qada.',
        sourceBookAr: 'الهداية وبدائع الصنائع',
        sourceBookEn: 'Al-Hidayah & Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'تجب الكفارة بتعمّد الفطر بأكل أو شرب أو جماع، وهي على التخيير (والمندوب الإطعام). ومن أخّر القضاء بلا عذر حتى دخل رمضان آخر لزمته الفدية (مُدّ لكل يوم).',
        rulingEn: 'Kaffarah applies to intentional eating, drinking, or intercourse, and is OPTIONAL between the 3 choices (feeding preferred). Delaying Qada past next Ramadan adds a Fidyah.',
        sourceBookAr: 'مختصر خليل والشرح الكبير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'تجب الكفارة العظمى (على الترتيب) على الرجل الواطئ عمداً في نهار رمضان فقط، لا بالأكل والشرب ولا على المرأة في المعتمد. ومن أخّر القضاء لرمضان آخر بلا عذر وجب القضاء وفدية مُدّ عن كل يوم تتكرر بتكرر السنين.',
        rulingEn: 'Sequential Kaffarah applies ONLY to intentional daytime intercourse (on the man only). Delaying Qada past next Ramadan adds a daily Mud Fidyah compounding annually.',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'تجب الكفارة العظمى على الترتيب بالجماع في نهار رمضان فقط (على الرجل والمرأة إن طاوعت في المذهب)، لا بالأكل والشرب. ويلزم في تأخير القضاء لرمضان آخر بلا عذر إطعام مسكين لكل يوم لا يتكرر بتكرر السنين.',
        rulingEn: 'Sequential Kaffarah only for intentional intercourse (both spouses if willing). Unexcused delay of Qada adds a one-time feeding penalty per missed day.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'تجب الكفارة بتعمّد أي مفطر في رمضان، وهي على التخيير (عتق، صيام شهرين متتابعين، إطعام ٦٠ مسكيناً)، وفي الإفطار بالحرام تجب كفارة الجمع على الأحوط. ومن أخّر القضاء بلا عذر حتى رمضان آخر وجبت فدية مُدّ (نحو ٧٥٠ جم) لكل يوم.',
        rulingEn: 'Kaffarah is optional (choose 1 of 3) for any intentional fast-breaker; combined Kaffarah applies for unlawful acts. Delaying Qada adds a Mud (~750g) Fidyah per day.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },

  // ===================== 4. HAJJ & UMRAH (2 TOPICS) =====================
  {
    id: 'hajj-umrah-pillars',
    category: 'hajj',
    titleAr: 'حكم الحج والعمرة وأركان الحج وأفضل الأنساك الثلاثة',
    titleEn: 'Ruling on Hajj/Umrah, Pillars of Hajj & Best Nusuk Type',
    questionSummaryAr: 'هل العمرة واجبة أم سنة؟ وما هي أركان الحج التي لا ينجبر تركها بدم؟ وأي الأنساك أفضل: التمتع أم القران أم الإفراد؟',
    questionSummaryEn: 'Is Umrah obligatory, what are the irreplaceable pillars of Hajj, and which Nusuk is best?',
    evidenceAr: 'قوله تعالى: ﴿وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا﴾ [آل عمران: ٩٧]، وحديث: «الحج عرفة».',
    evidenceEn: 'Quran 3:97 and Hadith "Hajj is Arafah".',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'الحج فرض على التراخي عند بعضهم وعلى الفور في المفتى به؛ والعمرة سنة مؤكدة مرة في العمر. وركنا الحج اثنان فقط: الوقوف بعرفة، ومعظم طواف الزيارة (الإفاضة) مع شرط الإحرام. وأفضل الأنساك القران ثم التمتع ثم الإفراد.',
        rulingEn: 'Umrah is Sunnah Mu’akkadah. 2 Hajj pillars: Arafah and most of Tawaf al-Ifadah (Ihram is a condition). Best Nusuk order: Qiran, Tamattu’, then Ifrad.',
        sourceBookAr: 'الهداية وبدائع الصنائع',
        sourceBookEn: 'Al-Hidayah & Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'الحج واجب على التراخي في المشهور، والعمرة سنة مؤكدة مرة في العمر. وأركان الحج أربعة: الإحرام، الوقوف بعرفة، طواف الإفاضة، والسعي بين الصفا والمروة. وأفضل الأنساك الإفراد ثم التمتع ثم القران.',
        rulingEn: 'Umrah is Sunnah Mu’akkadah. 4 pillars: Ihram, Arafah, Tawaf al-Ifadah, Sa’y. Best Nusuk: Ifrad, Tamattu’, then Qiran.',
        sourceBookAr: 'مختصر خليل والشرح الصغير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الحج والعمرة واجبان مرة في العمر على التراخي. وأركان الحج ستة: الإحرام، الوقوف بعرفة، طواف الإفاضة، السعي، الحلق أو التقصير، والترتيب في معظمها. وأفضل الأنساك الإفراد (ثم التمتع في قول).',
        rulingEn: 'Both Hajj & Umrah are obligatory once (deferred). 6 pillars: Ihram, Arafah, Tawaf al-Ifadah, Sa’y, shaving/trimming, and order. Ifrad preferred.',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'الحج والعمرة واجبان مرة في العمر على الفور. وأركان الحج أربعة: الإحرام، الوقوف بعرفة، طواف الزيارة، والسعي. وأفضل الأنساك التمتع (إن لم يسق الهدي) ثم الإفراد ثم القران.',
        rulingEn: 'Both Hajj & Umrah are obligatory immediately when able. 4 pillars: Ihram, Arafah, Tawaf al-Ifadah, Sa’y. Tamattu’ is best (if not driving sacrificial animal).',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'حج الإسلام واجب على الفور مرة في العمر، وكذلك العمرة المفردة عند الاستطاعة (إن لم يحج). وحج التمتع هو المتعيّن على النائي (من يبعد أهله عن مكة ١٦ فرسخاً ≈ ٨٨ كم فأكثر)؛ وللتمتع أركان منها: النية بعمرة وحج، الوقوف بعرفة والمشعر، وطواف الحج وصلاته والسعي.',
        rulingEn: 'Hajj al-Tamattu’ is obligatory for non-residents (~88 km+ from Mecca), immediately upon capability. Core pillars include Niyyah, Arafah, Muzdalifah stay, Tawaf + prayer, and Sa’y.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'hajj-miqat-ihram-fidyah',
    category: 'hajj',
    titleAr: 'المواقيت ومحظورات الإحرام ورمي الجمرات والفدية',
    titleEn: 'Miqat Stations, Ihram Restrictions, Rami & Fidyah',
    questionSummaryAr: 'ما حكم من جاوز الميقات دون إحرام؟ وما أبرز محظورات الإحرام؟ ومتى يُرمى يوم النحر وأيام التشريق؟',
    questionSummaryEn: 'What if one passes Miqat without Ihram, what is forbidden in Ihram, and when is Jamarat stoning done?',
    evidenceAr: 'حديث ابن عباس في توقيت المواقيت (متفق عليه)، وقوله تعالى: ﴿فَفِدْيَةٌ مِنْ صِيَامٍ أَوْ صَدَقَةٍ أَوْ نُسُكٍ﴾ [البقرة: ١٩٦].',
    evidenceEn: 'Hadith of Ibn Abbas defining the Miqats and Quran 2:196 on Fidyah.',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'تجاوز الميقات دون إحرام يوجب دماً ما لم يرجع ويحرم منه. ومن محظورات الإحرام: المخيط للرجال، تغطية الرأس والوجه للمحرم، الطيب، حلق الشعر، تقليم الأظافر، الجماع، والصيد. ويجوز تقديم الرمي أيام التشريق بعد الزوال فقط (وبعضهم أجاز قبل الزوال يوم النفر).',
        rulingEn: 'Passing Miqat requires return or blood sacrifice. Stoning during Tashriq days is only after midday (Zawal).',
        sourceBookAr: 'بدائع الصنائع ورد المحتار',
        sourceBookEn: 'Bada’i al-Sana’i & Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'تجاوز الميقات بلا إحرام يوجب الهدي ولو رجع إن لم يحرم قبل التلبس بالنسك؛ وفي الرواية المشهورة يسقط الدم بالرجوع قبل الإحرام. وفدية الأذى على التخيير (صيام ٣ أيام، إطعام ٦ مساكين، أو شاة). والرمي أيام التشريق بعد الزوال.',
        rulingEn: 'Fidyah for harm is optional (3 days fast, feed 6 poor, or sheep). Stoning during Tashriq days begins strictly after Zawal.',
        sourceBookAr: 'مختصر خليل والشرح الصغير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'تجب العودة للميقات إن لم يُحرم، فإن أحرم من دونه فعليه دم. ومن محظوراته الخاصة: عقد النكاح لا ينعقد للمحرم، وكذلك التظليل بملاصق للرأس. ويمتد وقت رمي جمرة العقبة من منتصف ليلة النحر، وفي أيام التشريق يبدأ بعد الزوال في المعتمد.',
        rulingEn: 'Marriage contracts concluded in Ihram are invalid. Stoning Aqabah permitted from midnight of Eid night; Tashriq stoning starts after Zawal.',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'من جاوز الميقات غير محرم لزمه الرجوع، فإن أحرم دونه لزمه دم. يحرم عقد النكاح والخطبة، والطيب، والمخيط، وتغطية الرأس للرجل. ويجزئ رمي جمرة العقبة بعد منتصف ليلة النحر، ورمي أيام التشريق بعد الزوال (ويُخرّج على قول جواز التأخير والجمع لآخر اليوم الثالث عشر).',
        rulingEn: 'Marriage contract and proposal forbidden in Ihram. Aqabah stoning from Eid midnight; Tashriq after Zawal (can combine remaining before end of 13th).',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'لا يجوز تجاوز الميقات دون إحرام أو نذر إحرام قبله. وللإحرام ٢٥ محظوراً تقريباً منها: الصيد، الجماع، الطيب، المخيط للرجل، النظر في المرآة للتزيّن، التظليل للرجل أثناء المسير نهاراً في السفر اختياراً (على المشهور)، وإسالة الدم، والجدال بقول لا والله وبلى والله. والرمي يوم النحر وأيام التشريق من طلوع الشمس إلى الغروب.',
        rulingEn: 'Forbids ~25 acts including overhead shade for men while traveling by day, mirrors for adornment, blood-drawing, and swearing oaths (Jadl). Stoning allowed sunrise-to-sunset.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },

  // ===================== 5. MUAMALAT & FAMILY (3 TOPICS) =====================
  {
    id: 'muamalat-sale-riba-khiyar',
    category: 'muamalat_family',
    titleAr: 'أركان البيع وعلّة الربا وخيار المجلس',
    titleEn: 'Pillars of Sale, Cause of Riba & Option of Session (Khiyar al-Majlis)',
    questionSummaryAr: 'هل ينعقد البيع بالمعاطاة؟ وما علة الربا في الأصناف الربوية؟ وهل يثبت خيار المجلس بعد الإيجاب والقبول؟',
    questionSummaryEn: 'Is sale by mutual handover valid, what is the Illah of Riba, and does session withdrawal option apply?',
    evidenceAr: 'قوله تعالى: ﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾، وحديث: «البيعان بالخيار ما لم يتفرقا» (متفق عليه)، وحديث الأصناف الستة (مسلم).',
    evidenceEn: 'Quran 2:275, Hadith on Khiyar al-Majlis (Bukhari/Muslim), and the six Riba commodities (Muslim).',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'ينعقد البيع بالإيجاب والقبول وبالمعاطاة في المحقرات أو مطلقاً عند جماعة. وعلة الربا: القدر (الكيل أو الوزن) مع اتحاد الجنس. ولا يثبت خيار المجلس؛ فإذا تم الإيجاب والقبول لزم العقد فوراً وإن لم يتفرقا.',
        rulingEn: 'Sale by handover valid; Illah of Riba is weight/volume + shared kind. NO Khiyar al-Majlis—contract binds immediately upon acceptance.',
        sourceBookAr: 'الهداية وبدائع الصنائع',
        sourceBookEn: 'Al-Hidayah & Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'ينعقد البيع بكل ما يدل على الرضا عرفاً (القول أو المعاطاة). وعلة الربا في النقدين الثمنية، وفي الطعام الاقتيات والادخار. ولا يثبت خيار المجلس؛ بل يلزم البيع بنفس الإيجاب والقبول.',
        rulingEn: 'Handover sales valid; Illah of Riba is currency nature (gold/silver) and staple/storable food. NO Khiyar al-Majlis.',
        sourceBookAr: 'المدونة ومختصر خليل',
        sourceBookEn: 'Al-Mudawwanah & Mukhtasar Khalil',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الأصح اشتراط الصيغة اللفظية (الإيجاب والقبول) وعدم انعقاده بالمعاطاة (واختار النووي انعقاده بكل ما عده الناس بيعاً). وعلة الربا الثمنية في النقدين والطعمية في غيرهما. ويثبت خيار المجلس حتى يتفرقا بأبدانهما.',
        rulingEn: 'Standard view requires verbal offer/acceptance (Nawawi accepted customary handover). Illah: currency & edibility. Khiyar al-Majlis applies until physical parting.',
        sourceBookAr: 'منهاج الطالبين ومغني المحتاج',
        sourceBookEn: 'Minhaj al-Talibin & Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'ينعقد البيع بالقول وبالمعاطاة في كل ما جرى به العرف. وعلة الربا في النقدين الوزن أو الثمنية، وفي غيرهما الكيل أو الوزن مع الطعم. ويثبت خيار المجلس ما لم يتفرقا بأبدانهما أو يتخايرا.',
        rulingEn: 'Customary handover sales valid; Illah is measure/weight (+ edibility/value). Khiyar al-Majlis applies until physical separation.',
        sourceBookAr: 'زاد المستقنع والمغني',
        sourceBookEn: 'Zad al-Mustaqni’ & Al-Mughni',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'ينعقد البيع بالإيجاب والقبول اللفظي (والمعاطاة تفيد الملك اللازم في المشهور عند المتأخرين). وعلة الربا المعاوضي كون المبيعين مكيلين أو موزونين ومن جنس واحد (ولا يشمل المعدودات). ويثبت خيار المجلس لكل منهما ما لم يتفرقا.',
        rulingEn: 'Verbal or handover sale transfers ownership. Riba Illah is identical species sold by weight/volume (excludes counted items). Khiyar al-Majlis applies until parting.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'nikah-wali-witnesses-mahr',
    category: 'muamalat_family',
    titleAr: 'أركان عقد النكاح والولي والشهود والصداق',
    titleEn: 'Pillars of Marriage, Guardian (Wali), Witnesses & Mahr',
    questionSummaryAr: 'هل يصح النكاح بدون ولي؟ وهل الإشهاد شرط في صحة العقد؟ وما أقل الصداق؟',
    questionSummaryEn: 'Is a guardian mandatory, are witnesses required at the contract, and is there a minimum Mahr?',
    evidenceAr: 'حديث: «لا نكاح إلا بولي»، وقوله تعالى: ﴿وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً﴾ [النساء: ٤].',
    evidenceEn: 'Hadith "La nikaha illa bi-wali" and Quran 4:4 on bridal gift (Mahr).',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'المرأة البالغة العاقلة تزوّج نفسها في الكُفْء (والولي مستحب، وإن زوّجت بغير كفء فللولي حق الاعتراض). ويشترط شاهدان مسلمان عند العقد (رجلان أو رجل وامرأتان). وأقل المهر عشرة دراهم.',
        rulingEn: 'Adult woman may contract marriage to a suitable match; 2 witnesses (2 men or 1 man + 2 women) mandatory; minimum Mahr is 10 dirhams.',
        sourceBookAr: 'الهداية وبدائع الصنائع',
        sourceBookEn: 'Al-Hidayah & Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'لا يصح النكاح إلا بولي ويُفسخ بدونه. والإشهاد شرط في الدخول (الإعلان) لا في أصل العقد إن أُشهد قبل البناء. وأقل الصداق ربع دينار ذهباً أو ثلاثة دراهم فضة.',
        rulingEn: 'Wali is mandatory; witnesses required before consummation (announcement) rather than strictly at signing; min. Mahr is ¼ gold dinar or 3 silver dirhams.',
        sourceBookAr: 'مختصر خليل والشرح الصغير',
        sourceBookEn: 'Mukhtasar Khalil & Al-Sharh al-Saghir',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الولي ركن مع شاهدين رجلين عدلين بالغين عند العقد؛ لا ينعقد بعبارة المرأة وحدها. ولا حد لأقل الصداق أو أكثره (يصح بكل متموّل).',
        rulingEn: 'Wali and 2 upright male witnesses mandatory at the contract; woman cannot contract alone; no strict minimum value for Mahr.',
        sourceBookAr: 'مغني المحتاج والأم',
        sourceBookEn: 'Mughni al-Muhtaj & Al-Umm',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'لا يصح النكاح إلا بولي وشاهدين رجلين عدلين عند العقد. ولا حد لأقل الصداق؛ ويجوز كل ما صح ثمناً أو أجرة ولو قليلاً.',
        rulingEn: 'Wali and 2 upright male witnesses mandatory at signing; no fixed minimum Mahr as long as it has lawful value.',
        sourceBookAr: 'المغني وزاد المستقنع',
        sourceBookEn: 'Al-Mughni & Zad al-Mustaqni’',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'تستقل البالغة الرشيدة الثيّب بالعقد دون ولي، وفي البكر يُشترط إذن الأب أو الجد على الأشهر احتياطاً. ولا يُشترط الإشهاد في صحة عقد النكاح بل يستحب الإعلان، ولا حدّ لأقل الصداق (ما تمول شرعاً).',
        rulingEn: 'Previously married adult woman contracts independently (virgin requires father/grandfather permission on prevailing view). Witnesses are NOT required for Nikah validity (unlike divorce). No fixed min. Mahr.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
      },
    },
  },
  {
    id: 'talaq-three-iddah',
    category: 'muamalat_family',
    titleAr: 'أحكام الطلاق السني والبدعي والطلاق الثلاث بلفظ واحد والعدة',
    titleEn: 'Sunni/Bid’i Divorce, Triple Divorce in One Phrase & Iddah',
    questionSummaryAr: 'كم طلقة تقع بالطلاق الثلاث بلفظ واحد؟ وما شروط صحة الطلاق؟ وما معنى القرء في عدة المطلقة؟',
    questionSummaryEn: 'How does single-phrase triple divorce count, what validates Talaq, and what does "Quru’" mean for Iddah?',
    evidenceAr: 'قوله تعالى: ﴿وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ﴾ [البقرة: ٢٢٨] و﴿الطَّلَاقُ مَرَّتَانِ﴾ و﴿وَأَشْهِدُوا ذَوَيْ عَدْلٍ مِنْكُمْ﴾ [الطلاق: ٢].',
    evidenceEn: 'Quran 2:228–229 ("three Quru’"), 65:1–2 (two upright witnesses).',
    rulings: {
      hanafi: {
        schoolId: 'hanafi',
        rulingAr: 'يقع الطلاق البدعي (في الحيض أو الثلاث بلفظ واحد) مع الإثم، وتقع الثلاث ثلاثاً. ولا يُشترط الإشهاد. والقرء في العدة ثلاث حيضات.',
        rulingEn: 'Divorce during menses or triple utterance takes effect (3 counts) though sinful; witnesses not required; Quru’ = 3 menstrual cycles.',
        sourceBookAr: 'الهداية والاختيار',
        sourceBookEn: 'Al-Hidayah & Al-Ikhtiyar',
      },
      maliki: {
        schoolId: 'maliki',
        rulingAr: 'الطلاق في الحيض يقع ويُجبر الزوج على الرجعة؛ والطلاق الثلاث بلفظ واحد يقع ثلاثاً في المشهور. ولا يشترط الإشهاد. والقرء في العدة ثلاثة أطهار.',
        rulingEn: 'Menstrual divorce counts (husband ordered to revoke); triple utterance counts as 3; no witnesses required; Quru’ = 3 periods of purity.',
        sourceBookAr: 'الشرح الصغير ومختصر خليل',
        sourceBookEn: 'Al-Sharh al-Saghir & Mukhtasar Khalil',
      },
      shafii: {
        schoolId: 'shafii',
        rulingAr: 'الطلاق البدعي والطلاق الثلاث بلفظ واحد يقعان، وتحسب الثلاث ثلاثاً. ولا يُشترط الإشهاد. والقرء ثلاثة أطهار.',
        rulingEn: 'Bid’i divorce and triple utterance both take effect (3 counts); witnesses not required; Quru’ = 3 purity periods.',
        sourceBookAr: 'مغني المحتاج ومنهاج الطالبين',
        sourceBookEn: 'Mughni al-Muhtaj & Minhaj al-Talibin',
      },
      hanbali: {
        schoolId: 'hanbali',
        rulingAr: 'المعتمد وقوع الطلاق البدعي والثلاث بلفظ واحد ثلاثاً (واختار شيخ الإسلام ابن تيمية أن الثلاث بلفظ واحد تقع واحدة، والطلاق في الحيض لا يقع). ولا يُشترط الإشهاد. والقرء ثلاث حيضات.',
        rulingEn: 'Standard view counts triple utterance as 3 (Ibn Taymiyyah: counts as 1); no witnesses required; Quru’ = 3 menstrual cycles.',
        sourceBookAr: 'المغني والإنصاف',
        sourceBookEn: 'Al-Mughni & Al-Insaf',
      },
      jafari: {
        schoolId: 'jafari',
        rulingAr: 'للطلاق شروط صحة صارمة: وقوعه في طهر لم يجامعها فيه، بصيغة صريحة معينة، وبحضور شاهدين رجلين عدلين سامعين، ولا يقع طلاق الغضبان غير القاصد. والطلاق الثلاث بلفظ واحد باطل (أو يقع طلقة واحدة فقط بشروطه). والقرء ثلاثة أطهار.',
        rulingEn: 'Strict validity rules: purity without intercourse, explicit formula, AND two upright male witnesses present simultaneously. Triple utterance in one phrase never counts as 3. Quru’ = 3 purity periods.',
        sourceBookAr: 'شرائع الإسلام ومنهاج الصالحين',
        sourceBookEn: 'Shara’i al-Islam & Minhaj al-Salihin',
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
      t.evidenceEn,
      ...Object.values(t.rulings).map(
        (r) => `${r.rulingAr} ${r.rulingEn} ${r.sourceBookAr} ${r.sourceBookEn}`
      ),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
