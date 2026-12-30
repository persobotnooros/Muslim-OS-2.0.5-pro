/**
 * Al-Maktaba Al-Shamela classical Hadith library books and authenticated narrations.
 */
export interface ShamelaBook {
  id: string;
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  deathYearHijri: number;
  categoryAr: string;
  categoryEn: string;
  descriptionAr: string;
  descriptionEn: string;
  totalHadithsApprox: number;
}

export interface ShamelaHadith {
  id: string;
  bookId: string;
  bookNameAr: string;
  bookNameEn: string;
  chapterAr: string;
  chapterEn: string;
  hadithNumber: number;
  narratorAr: string;
  narratorEn: string;
  arabicText: string;
  translationEn: string;
  explanationAr: string;
  explanationEn: string;
  grade: 'Sahih' | 'Hasan' | 'Muttafaq Alayh' | 'Thabit';
  gradeAr: string;
  topics: string[];
  topicsAr: string[];
}

export const SHAMELA_BOOKS: ShamelaBook[] = [
  {
    id: 'bukhari',
    titleAr: 'صحيح البخاري (الجامع المسند الصحيح)',
    titleEn: 'Sahih al-Bukhari',
    authorAr: 'الإمام محمد بن إسماعيل البخاري',
    authorEn: 'Imam Muhammad ibn Ismail al-Bukhari',
    deathYearHijri: 256,
    categoryAr: 'الصحاح والسنن',
    categoryEn: 'Authentic Hadith Collections',
    descriptionAr: 'أصح كتاب بعد كتاب الله عز وجل، التزم فيه الإمام البخاري أعلى درجات الصحة والتثبت.',
    descriptionEn: 'The most authentic book after the Quran, compiled with the most rigorous criteria of authentication.',
    totalHadithsApprox: 7563,
  },
  {
    id: 'muslim',
    titleAr: 'صحيح مسلم (المسند الصحيح المختصر)',
    titleEn: 'Sahih Muslim',
    authorAr: 'الإمام مسلم بن الحجاج النيسابوري',
    authorEn: 'Imam Muslim ibn al-Hajjaj',
    deathYearHijri: 261,
    categoryAr: 'الصحاح والسنن',
    categoryEn: 'Authentic Hadith Collections',
    descriptionAr: 'ثاني الصحيحين، امتاز بحسن الترتيب وسياق أسانيد الحديث الواحد في موضع واحد.',
    descriptionEn: 'Second only to Sahih al-Bukhari, famed for systematic arrangement and gathering all routes together.',
    totalHadithsApprox: 7500,
  },
  {
    id: 'tirmidhi',
    titleAr: 'جامع الترمذي (سنن الترمذي)',
    titleEn: 'Jami\' at-Tirmidhi',
    authorAr: 'الإمام أبو عيسى محمد بن عيسى الترمذي',
    authorEn: 'Imam Abu Isa Muhammad at-Tirmidhi',
    deathYearHijri: 279,
    categoryAr: 'السنن الأربعة',
    categoryEn: 'The Four Sunan',
    descriptionAr: 'من أجمع كتب الحديث، يعتني ببيان درجة الحديث (صحيح، حسن، غريب) ومذاهب الفقهاء.',
    descriptionEn: 'Renowned for analyzing hadith gradings (Sahih, Hasan, Gharib) and juristic opinions across madhhabs.',
    totalHadithsApprox: 3956,
  },
  {
    id: 'abudawud',
    titleAr: 'سنن أبي داود',
    titleEn: 'Sunan Abi Dawud',
    authorAr: 'الإمام أبو داود سليمان بن الأشعث السجستاني',
    authorEn: 'Imam Abu Dawud Sulayman as-Sijistani',
    deathYearHijri: 275,
    categoryAr: 'السنن الأربعة',
    categoryEn: 'The Four Sunan',
    descriptionAr: 'عمدة كتب أحكام الشريعة، اعتنى فيه بأحاديث الأحكام الفقهية وتفريعها.',
    descriptionEn: 'The primary reference for legal ahkam (rulings) ahadith used by the greatest jurists.',
    totalHadithsApprox: 5274,
  },
  {
    id: 'nasai',
    titleAr: 'سنن النسائي (المجتبى)',
    titleEn: 'Sunan an-Nasa\'i (Al-Mujtaba)',
    authorAr: 'الإمام أحمد بن شعيب النسائي',
    authorEn: 'Imam Ahmad ibn Shu\'ayb an-Nasa\'i',
    deathYearHijri: 303,
    categoryAr: 'السنن الأربعة',
    categoryEn: 'The Four Sunan',
    descriptionAr: 'أقل السنن الأربعة حديثاً ضعيفاً بعد الصحيحين، دقيق في تعليل الأسانيد واختلاف ألفاظها.',
    descriptionEn: 'The fewest weak narrations among the Sunan, extremely meticulous in narrator chains and subtle defects.',
    totalHadithsApprox: 5758,
  },
  {
    id: 'ibnmajah',
    titleAr: 'سنن ابن ماجه',
    titleEn: 'Sunan Ibn Majah',
    authorAr: 'الإمام محمد بن يزيد بن ماجه القزويني',
    authorEn: 'Imam Muhammad ibn Majah al-Qazwini',
    deathYearHijri: 273,
    categoryAr: 'السنن الأربعة',
    categoryEn: 'The Four Sunan',
    descriptionAr: 'سادس الكتب الستة المعتمدة، اشتمل على زوائد حسنة وأبواب فقهية فريدة.',
    descriptionEn: 'The sixth book of the canonical Kutub al-Sittah, known for unique chapters and narrative additions.',
    totalHadithsApprox: 4341,
  },
  {
    id: 'muwatta',
    titleAr: 'موطأ الإمام مالك',
    titleEn: 'Al-Muwatta of Imam Malik',
    authorAr: 'الإمام مالك بن أنس (إمام دار الهجرة)',
    authorEn: 'Imam Malik ibn Anas',
    deathYearHijri: 179,
    categoryAr: 'المصنفات الأولى',
    categoryEn: 'Early Hadith & Fiqh',
    descriptionAr: 'أول كتاب صُنّف في الحديث والفقه ومهّد الطريق للمدونات، قال الشافعي: ما بعد كتاب الله أصح منه.',
    descriptionEn: 'The earliest compiled code of Hadith and Medina fiqh; praised extensively by Imam al-Shafi\'i.',
    totalHadithsApprox: 1850,
  },
  {
    id: 'riyad',
    titleAr: 'رياض الصالحين من كلام سيد المرسلين',
    titleEn: 'Riyadh as-Salihin',
    authorAr: 'الإمام يحيى بن شرف النووي',
    authorEn: 'Imam Yahya ibn Sharaf an-Nawawi',
    deathYearHijri: 676,
    categoryAr: 'الرقائق والأخلاق',
    categoryEn: 'Character & Spiritual Rectitude',
    descriptionAr: 'أشهر كتاب تهذيب للنفس والأخلاق في العالم الإسلامي، جمع فيه أصح الأحاديث في الزهد والعبادة والبر.',
    descriptionEn: 'The most widely read treasury of ethics, spiritual conduct, and practical daily Islamic etiquette.',
    totalHadithsApprox: 1896,
  },
  {
    id: 'nawawi40',
    titleAr: 'الأربعون النووية',
    titleEn: 'An-Nawawi\'s Forty Hadith',
    authorAr: 'الإمام يحيى بن شرف النووي',
    authorEn: 'Imam Yahya ibn Sharaf an-Nawawi',
    deathYearHijri: 676,
    categoryAr: 'جوامع الكلم',
    categoryEn: 'Foundational Principles of Islam',
    descriptionAr: 'قواعد الإسلام الكلية وجوامع كلمه صلى الله عليه وسلم التي يدور عليها مدار الدين وأصوله.',
    descriptionEn: 'The core maxims and universal fundamentals upon which the entirety of Islam rotates.',
    totalHadithsApprox: 42,
  },
];

export const SHAMELA_HADITHS: ShamelaHadith[] = [
  {
    id: 'sh-001',
    bookId: 'bukhari',
    bookNameAr: 'صحيح البخاري',
    bookNameEn: 'Sahih al-Bukhari',
    chapterAr: 'كتاب بدء الوحي',
    chapterEn: 'Book of the Beginning of Revelation',
    hadithNumber: 1,
    narratorAr: 'عن أمير المؤمنين عمر بن الخطاب رضي الله عنه',
    narratorEn: 'Narrated by Amir al-Mu\'minin \'Umar ibn al-Khattab (RA)',
    arabicText: 'سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا، أَوْ إِلَى امْرَأَةٍ يَنْكِحُهَا، فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ».',
    translationEn: 'I heard the Messenger of Allah (ﷺ) say: "Actions are but by intentions, and every man shall have only what he intended. Thus he whose migration was for the world he might gain, or for a woman he might marry, his migration was for what he migrated to."',
    explanationAr: 'هذا الحديث أصل عظيم من أصول الإسلام وقاعدة تدور عليها جميع تصرفات العبد القلبية والبدنية. قال الشافعي وأحمد: هذا الحديث ثلث العلم. وفيه بيان أن النية الصالحة تميز العبادة عن العادة وتجعل المباح طاعة وقربة.',
    explanationEn: 'A foundational maxim regarded as one-third of all Islamic knowledge. Sincere intention elevates habitual routines into rewarded acts of devotion and distinguishes mere physical actions from genuine worship.',
    grade: 'Muttafaq Alayh',
    gradeAr: 'متفق عليه (البخاري ومسلم)',
    topics: ['Intentions', 'Faith', 'Purity', 'Sincerity'],
    topicsAr: ['النية', 'الإيمان', 'الإخلاص', 'العبادات'],
  },
  {
    id: 'sh-002',
    bookId: 'muslim',
    bookNameAr: 'صحيح مسلم',
    bookNameEn: 'Sahih Muslim',
    chapterAr: 'كتاب الإيمان',
    chapterEn: 'Book of Faith',
    hadithNumber: 8,
    narratorAr: 'عن عمر بن الخطاب رضي الله عنه (حديث جبريل المشهور)',
    narratorEn: 'Narrated by \'Umar ibn al-Khattab (RA) (Hadith of Jibril)',
    arabicText: 'قَالَ: فَأَخْبِرْنِي عَنِ الإِسْلاَمِ؟ قَالَ رَسُولُ اللَّهِ ﷺ: «الإِسْلاَمُ أَنْ تَشْهَدَ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَتُقِيمَ الصَّلاَةَ، وَتُؤْتِيَ الزَّكَاةَ، وَتَصُومَ رَمَضَانَ، وَتَحُجَّ الْبَيْتَ إِنِ اسْتَطَعْتَ إِلَيْهِ سَبِيلاً». قَالَ: صَدَقْتَ... قَالَ: فَأَخْبِرْنِي عَنِ الإِيمَانِ؟ قَالَ: «أَنْ تُؤْمِنَ بِاللَّهِ، وَمَلاَئِكَتِهِ، وَكُتُبِهِ، وَرُسُلِهِ، وَالْيَوْمِ الآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ». قَالَ: فَأَخْبِرْنِي عَنِ الإِحْسَانِ؟ قَالَ: «أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ».',
    translationEn: 'He said: "Inform me about Islam." The Messenger of Allah (ﷺ) said: "Islam is that you bear witness that there is no deity worthy of worship except Allah and that Muhammad is His Messenger, establish prayer, pay Zakat, fast Ramadan, and make pilgrimage to the House if you can find a way." He said: "You spoke the truth... Tell me about Iman." He replied: "That you believe in Allah, His angels, His books, His messengers, the Last Day, and divine destiny, both its good and bad." He asked: "Tell me about Ihsan." He said: "To worship Allah as if you see Him, for even if you do not see Him, He sees you."',
    explanationAr: 'يُعرف بأم السنّة لما اشتمل عليه من تفصيل مراتب الدين الثلاث: الإسلام بأركانه الظاهرة، والإيمان بأركانه الباطنة، والإحسان وهو استشعار المراقبة الإلهية الدائمة.',
    explanationEn: 'Known as the Mother of the Sunnah because it maps the three progressive ascending dimensions of religion: external Islam, internal Iman, and transcendent spiritual presence (Ihsan).',
    grade: 'Sahih',
    gradeAr: 'صحيح مسلم',
    topics: ['Iman', 'Islam', 'Ihsan', 'Pillars', 'Destiny'],
    topicsAr: ['الإيمان', 'الإسلام', 'الإحسان', 'أركان الدين', 'القضاء والقدر'],
  },
  {
    id: 'sh-003',
    bookId: 'bukhari',
    bookNameAr: 'صحيح البخاري',
    bookNameEn: 'Sahih al-Bukhari',
    chapterAr: 'كتاب الصوم',
    chapterEn: 'Book of Fasting',
    hadithNumber: 1904,
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    arabicText: 'قَالَ رَسُولُ اللَّهِ ﷺ: «قَالَ اللَّهُ عَزَّ وَجَلَّ: كُلُّ عَمَلِ ابْنِ آدَمَ لَهُ إِلَّا الصِّيَامَ، فَإِنَّهُ لِي وَأَنَا أَجْزِي بِهِ، وَالصِّيَامُ جُنَّةٌ، وَإِذَا كَانَ يَوْمُ صَوْمِ أَحَدِكُمْ فَلَا يَرْفُثْ وَلَا يَصْخَبْ، فَإِنْ سَابَّهُ أَحَدٌ أَوْ قَاتَلَهُ فَلْيَقُلْ: إِنِّي امْرُؤٌ صَائِمٌ. وَالَّذِي نَفْسُ مُحَمَّدٍ بِيَدِهِ، لَخُلُوفُ فَمِ الصَّائِمِ أَطْيَبُ عِنْدَ اللَّهِ مِنْ رِيحِ الْمِسْكِ. لِلصَّائِمِ فَرْحَتَانِ يَفْرَحُهُمَا: إِذَا أَفْطَرَ فَرِحَ، وَإِذَا لَقِيَ رَبَّهُ فَرِحَ بِصَوْمِهِ».',
    translationEn: 'The Messenger of Allah (ﷺ) said: "Allah said: Every deed of the son of Adam is for himself except fasting, for it is for Me and I shall reward it. Fasting is a shield. When one of you fasts, let him avoid coarse speech and loud shouting; and if anyone insults him or fights him, let him say: I am a person who is fasting. By Him in Whose Hand is the soul of Muhammad, the breath of the fasting person is sweeter to Allah than the fragrance of musk. The fasting person enjoys two joys: one when breaking the fast, and one when meeting his Lord."',
    explanationAr: 'حديث قدسي جليل يبين خصوصية الصيام وتجرده من الرياء، لأن الصوم سر بين العبد وخالقه لا يطلع عليه إلا الله. وفيه الحث على ضبط النفس والتزام الصبر ومكارم الأخلاق أثناء الصيام.',
    explanationEn: 'A profound Hadith Qudsi elucidating that fasting is entirely devoid of ostentation because nobody except Allah can witness a person\'s inner fast. It instills moral restraint and self-mastery.',
    grade: 'Muttafaq Alayh',
    gradeAr: 'متفق عليه (البخاري ومسلم)',
    topics: ['Fasting', 'Ramadan', 'Hadith Qudsi', 'Patience', 'Good Manners'],
    topicsAr: ['الصيام', 'رمضان', 'حديث قدسي', 'الصبر', 'الأخلاق'],
  },
  {
    id: 'sh-004',
    bookId: 'tirmidhi',
    bookNameAr: 'جامع الترمذي',
    bookNameEn: 'Jami\' at-Tirmidhi',
    chapterAr: 'كتاب الصوم - صيام التطوع',
    chapterEn: 'Book of Fasting - Voluntary Fasting',
    hadithNumber: 747,
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    arabicText: 'أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ: «تُعْرَضُ الأَعْمَالُ يَوْمَ الاِثْنَيْنِ وَالْخَمِيسِ، فَأُحِبُّ أَنْ يُعْرَضَ عَمَلِي وَأَنَا صَائِمٌ».',
    translationEn: 'The Messenger of Allah (ﷺ) said: "Deeds are presented on Mondays and Thursdays, so I love for my deeds to be presented while I am fasting."',
    explanationAr: 'في هذا الحديث بيان الحكمة النبوية من استحباب صيام يومي الإثنين والخميس، وهو أن صحائف أعمال بني آدم تُعرض على الله تعالى عرضاً أسبوعياً، فاستحب النبي ﷺ أن يكون في حال عبادة وتذلل وإخبات.',
    explanationEn: 'Explains the reason behind fasting Mondays and Thursdays: deeds are presented weekly before Allah, and the Prophet preferred this presentation to coincide with an act of devotion.',
    grade: 'Hasan',
    gradeAr: 'حسن (صحيح لغيره عند الترمذي)',
    topics: ['Voluntary Fasting', 'Monday & Thursday', 'Sunnah', 'Good Deeds'],
    topicsAr: ['صيام التطوع', 'صيام الإثنين والخميس', 'السنة', 'الأعمال الصالحة'],
  },
  {
    id: 'sh-005',
    bookId: 'abudawud',
    bookNameAr: 'سنن أبي داود',
    bookNameEn: 'Sunan Abi Dawud',
    chapterAr: 'كتاب الصوم - صيام الأيام البيض',
    chapterEn: 'Book of Fasting - Fasting the White Days',
    hadithNumber: 2449,
    narratorAr: 'عن أبي ذر الغفاري رضي الله عنه',
    narratorEn: 'Narrated by Abu Dharr al-Ghifari (RA)',
    arabicText: 'قَالَ رَسُولُ اللَّهِ ﷺ: «يَا أَبَا ذَرٍّ، إِذَا صُمْتَ مِنَ الشَّهْرِ ثَلاَثَةَ أَيَّامٍ، فَصُمْ ثَلاَثَ عَشْرَةَ، وَأَرْبَعَ عَشْرَةَ، وَخَمْسَ عَشْرَةَ».',
    translationEn: 'The Messenger of Allah (ﷺ) said: "O Abu Dharr! If you fast three days of the month, then fast the thirteenth, fourteenth, and fifteenth."',
    explanationAr: 'سُميت الأيام البيض لبياض لياليها بضوء القمر المكتمل. وصيامها يعدل صيام الدهر لأن الحسنة بعشر أمثالها، فصيام ثلاثة أيام من كل شهر يعادل ثلاثين يوماً.',
    explanationEn: 'Known as the White Days because their nights are illuminated by the full moon. Fasting these 3 days each lunar month rewards like fasting the entire year due to tenfold magnification of good deeds.',
    grade: 'Sahih',
    gradeAr: 'صحيح (صححه الألباني والنووي)',
    topics: ['White Days', 'Voluntary Fasting', 'Sunnah', 'Virtues'],
    topicsAr: ['الأيام البيض', 'صيام التطوع', 'السنة النبوية', 'الفضائل'],
  },
  {
    id: 'sh-006',
    bookId: 'bukhari',
    bookNameAr: 'صحيح البخاري',
    bookNameEn: 'Sahih al-Bukhari',
    chapterAr: 'كتاب الصلاة - مواقيت الصلاة',
    chapterEn: 'Book of Prayers - Prayer Times & Virtues',
    hadithNumber: 527,
    narratorAr: 'عن عبد الله بن مسعود رضي الله عنه',
    narratorEn: 'Narrated by \'Abdullah ibn Mas\'ud (RA)',
    arabicText: 'سَأَلْتُ رَسُولَ اللَّهِ ﷺ: أَيُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: «الصَّلاَةُ عَلَى وَقْتِهَا». قَالَ: ثُمَّ أَيٌّ؟ قَالَ: «ثُمَّ بِرُّ الْوَالِدَيْنِ». قَالَ: ثُمَّ أَيٌّ؟ قَالَ: «الْجِهَادُ فِي سَبِيلِ اللَّهِ».',
    translationEn: 'I asked the Messenger of Allah (ﷺ): "Which deed is dearest to Allah?" He replied: "To perform prayer at its earliest proper time." I asked: "Then what?" He said: "Then kindness and duty to parents." I asked: "Then what?" He replied: "Striving in the cause of Allah."',
    explanationAr: 'يقدم هذا الحديث أولوية أداء الصلاة المفروضة في وقتها المحدد شرعاً دون تأخير، لما لها من صلة وثيقة بتنظيم حياة المسلم وتقوية صلته بربه.',
    explanationEn: 'Emphasizes offering the prescribed obligatory prayers right on their scheduled times, followed by filial piety and dutiful care for parents.',
    grade: 'Muttafaq Alayh',
    gradeAr: 'متفق عليه (البخاري ومسلم)',
    topics: ['Prayer', 'Parents', 'Virtues', 'Discipline'],
    topicsAr: ['الصلاة', 'بر الوالدين', 'أحب الأعمال', 'الانضباط'],
  },
  {
    id: 'sh-007',
    bookId: 'muslim',
    bookNameAr: 'صحيح مسلم',
    bookNameEn: 'Sahih Muslim',
    chapterAr: 'كتاب الذكر والدعاء والتوبة',
    chapterEn: 'Book of Remembrance, Supplication & Repentance',
    hadithNumber: 2699,
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    arabicText: 'قَالَ رَسُولُ اللَّهِ ﷺ: «مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ، يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالآخِرَةِ، وَمَنْ سَتَرَ مُسْلِمًا، سَتَرَهُ اللَّهُ فِي الدُّنْيَا وَالآخِرَةِ، وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ، وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ».',
    translationEn: 'The Messenger of Allah (ﷺ) said: "Whoever relieves a believer of a distress from the distresses of this world, Allah will relieve him of a distress from the distresses of the Day of Resurrection. Whoever eases the hardship of a debtor, Allah will ease his hardship in this world and the Hereafter. Whoever covers the faults of a Muslim, Allah will cover his faults in this world and the Hereafter. Allah remains in aid of His servant as long as the servant remains in aid of his brother. And whoever travels a path seeking knowledge, Allah will make easy for him a path to Paradise."',
    explanationAr: 'جامع عظيم لقواعد التكافل الاجتماعي في الإسلام والتعاون على البر والتقوى وسعة فضل طلب العلم.',
    explanationEn: 'A magnificent charter of social solidarity, mutual assistance, compassionate concealment of private faults, and the high spiritual merit of seeking beneficial knowledge.',
    grade: 'Sahih',
    gradeAr: 'صحيح مسلم',
    topics: ['Brotherhood', 'Knowledge', 'Relief', 'Compassion'],
    topicsAr: ['الأخوة', 'طلب العلم', 'تفريج الكرب', 'الستر والتيسير'],
  },
  {
    id: 'sh-008',
    bookId: 'riyad',
    bookNameAr: 'رياض الصالحين',
    bookNameEn: 'Riyadh as-Salihin',
    chapterAr: 'باب في المجاهدة وحسن الخلق',
    chapterEn: 'Chapter on Striving & Good Character',
    hadithNumber: 104,
    narratorAr: 'عن عبد الله بن عمرو بن العاص رضي الله عنهما',
    narratorEn: 'Narrated by \'Abdullah ibn \'Amr ibn al-\'As (RA)',
    arabicText: 'قَالَ رَسُولُ اللَّهِ ﷺ: «إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلاَقًا».',
    translationEn: 'The Messenger of Allah (ﷺ) said: "Verily, the best among you are those who have the best character."',
    explanationAr: 'معيار التفاضل الحقيقي في ميزان الإسلام هو حسن الخلق واللطف وبذل الندى وكف الأذى.',
    explanationEn: 'Character is the definitive metric of greatness in Islam; nobleness is measured by generosity, humility, and moral excellence.',
    grade: 'Muttafaq Alayh',
    gradeAr: 'متفق عليه (البخاري ومسلم)',
    topics: ['Character', 'Ethics', 'Virtues', 'Excellence'],
    topicsAr: ['الأخلاق', 'الآداب', 'الفضائل', 'المعاملة الحسنة'],
  },
  {
    id: 'sh-009',
    bookId: 'muwatta',
    bookNameAr: 'موطأ الإمام مالك',
    bookNameEn: 'Al-Muwatta of Imam Malik',
    chapterAr: 'كتاب الجامع - باب حسن الخلق',
    chapterEn: 'Book of General Manners - Good Character',
    hadithNumber: 1614,
    narratorAr: 'عن مالك أنه بلغه أن رسول الله ﷺ قال',
    narratorEn: 'Narrated by Malik from the Messenger of Allah (ﷺ)',
    arabicText: '«بُعِثْتُ لِأُتَمِّمَ حُسْنَ الأَخْلاَقِ».',
    translationEn: '"I was sent only to perfect noble character."',
    explanationAr: 'أوجز النبي ﷺ غاية بعثته ورسالته في إتمام مكارم الأخلاق وتهذيب النفوس وتكميل محاسن الفطر.',
    explanationEn: 'The Prophet crystallized his entire prophetic mission into one overarching purpose: perfecting moral excellence.',
    grade: 'Sahih',
    gradeAr: 'صحيح (موصول بشواهد صحيحة عند أحمد والبيهقي)',
    topics: ['Prophetic Mission', 'Character', 'Moral Perfection'],
    topicsAr: ['الرسالة المحمدية', 'مكارم الأخلاق', 'التزكية'],
  },
  {
    id: 'sh-010',
    bookId: 'nawawi40',
    bookNameAr: 'الأربعون النووية',
    bookNameEn: 'An-Nawawi\'s Forty Hadith',
    chapterAr: 'الحديث الثالث عشر',
    chapterEn: 'Hadith Thirteen',
    hadithNumber: 13,
    narratorAr: 'عن أنس بن مالك رضي الله عنه خادم رسول الله ﷺ',
    narratorEn: 'Narrated by Anas ibn Malik (RA)',
    arabicText: 'عَنِ النَّبِيِّ ﷺ قَالَ: «لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ».',
    translationEn: 'The Prophet (ﷺ) said: "None of you truly believes until he loves for his brother what he loves for himself."',
    explanationAr: 'نفي كمال الإيمان عمن حسد إخوانه أو لم يتمن لهم الخير والسلامة والنعيم كما يتمناه لنفسه.',
    explanationEn: 'Faith remains incomplete as long as self-centeredness dominates; true belief necessitates wishing goodness and prosperity for others.',
    grade: 'Muttafaq Alayh',
    gradeAr: 'متفق عليه (البخاري ومسلم)',
    topics: ['Love for Others', 'Faith', 'Altruism'],
    topicsAr: ['المحبة', 'الإيمان', 'الإيثار', 'سلامة الصدر'],
  },
  {
    id: 'sh-011',
    bookId: 'nasai',
    bookNameAr: 'سنن النسائي',
    bookNameEn: 'Sunan an-Nasa\'i',
    chapterAr: 'كتاب الصيام - فضل صيام عرفة',
    chapterEn: 'Book of Fasting - Virtue of the Day of Arafah',
    hadithNumber: 2408,
    narratorAr: 'عن أبي قتادة الأنصاري رضي الله عنه',
    narratorEn: 'Narrated by Abu Qatadah al-Ansari (RA)',
    arabicText: 'سُئِلَ رَسُولُ اللَّهِ ﷺ عَنْ صَوْمِ يَوْمِ عَرَفَةَ؟ فَقَالَ: «يُكَفِّرُ السَّنَةَ الْمَاضِيَةَ وَالْبَاقِيَةَ».',
    translationEn: 'The Messenger of Allah (ﷺ) was asked about fasting on the Day of Arafah. He said: "It expiates the sins of the past year and the coming year."',
    explanationAr: 'بشرى عظيمة لصيام يوم التاسع من ذي الحجة لغير الحاج، حيث يكفر الله به صغائر الذنوب لسنتين كاملتين بفضل يوم واحد.',
    explanationEn: 'Fasting on the 9th of Dhul Hijjah expiates the minor sins of two entire years—the past year and the upcoming year.',
    grade: 'Sahih',
    gradeAr: 'صحيح (صحيح مسلم والنسائي)',
    topics: ['Day of Arafah', 'Voluntary Fasting', 'Forgiveness', 'Dhul Hijjah'],
    topicsAr: ['يوم عرفة', 'صيام التطوع', 'مغفرة الذنوب', 'عشر ذي الحجة'],
  },
  {
    id: 'sh-012',
    bookId: 'ibnmajah',
    bookNameAr: 'سنن ابن ماجه',
    bookNameEn: 'Sunan Ibn Majah',
    chapterAr: 'المقدمة - باب فضل العلماء والحث على طلب العلم',
    chapterEn: 'Introduction - Excellence of Scholars & Seeking Knowledge',
    hadithNumber: 224,
    narratorAr: 'عن أنس بن مالك رضي الله عنه',
    narratorEn: 'Narrated by Anas ibn Malik (RA)',
    arabicText: 'قَالَ رَسُولُ اللَّهِ ﷺ: «طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ».',
    translationEn: 'The Messenger of Allah (ﷺ) said: "Seeking knowledge is an obligation upon every Muslim."',
    explanationAr: 'يشمل هذا الحديث فرض العين من العلم كمعرفة أصول التوحيد، وأركان الصلاة، وما يحتاجه المسلم لإقامة دينه وتجنب الحرام.',
    explanationEn: 'Obliges every Muslim to acquire essential religious knowledge required for correct creed, worship, and moral discernment.',
    grade: 'Sahih',
    gradeAr: 'صحيح بمجموع طرقه (صححه الألباني والذهبي)',
    topics: ['Knowledge', 'Obligation', 'Education', 'Enlightenment'],
    topicsAr: ['طلب العلم', 'الفرائض', 'التنوير', 'الفقه'],
  },
];

/**
 * Strips Arabic tashkeel (diacritics) and unifies characters for robust search
 */
export function normalizeArabicText(text: string): string {
  if (!text) return '';
  return text
    // Remove Arabic diacritics / harakat / tatweel
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    // Normalize Alef variants
    .replace(/[أإآٱ]/g, 'ا')
    // Normalize Taa Marbuta
    .replace(/ة/g, 'ه')
    // Normalize Alif Maqsura
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .trim();
}

/**
 * Filter and search helper for Shamela Hadiths
 */
export function searchShamelaHadiths(
  query: string,
  bookIdFilter?: string,
  topicFilter?: string,
  gradeFilter?: string
): ShamelaHadith[] {
  const q = query.trim().toLowerCase();
  const normQ = normalizeArabicText(query);

  return SHAMELA_HADITHS.filter((item) => {
    // Book filter
    if (bookIdFilter && bookIdFilter !== 'all' && item.bookId !== bookIdFilter) {
      return false;
    }

    // Grade filter
    if (gradeFilter && gradeFilter !== 'all') {
      if (gradeFilter === 'muttafaq' && item.grade !== 'Muttafaq Alayh') return false;
      if (gradeFilter === 'sahih' && item.grade !== 'Sahih' && item.grade !== 'Muttafaq Alayh') return false;
      if (gradeFilter === 'hasan' && item.grade !== 'Hasan') return false;
    }

    // Topic filter
    if (topicFilter && topicFilter !== 'all') {
      const matchesTopic =
        item.topics.some((t) => t.toLowerCase() === topicFilter.toLowerCase()) ||
        item.topicsAr.some((t) => t === topicFilter);
      if (!matchesTopic) return false;
    }

    // Query search
    if (!q) return true;

    const normArabic = normalizeArabicText(item.arabicText);
    const normExplanation = normalizeArabicText(item.explanationAr);
    const normNarrator = normalizeArabicText(item.narratorAr);
    const normBook = normalizeArabicText(item.bookNameAr);
    const normChapter = normalizeArabicText(item.chapterAr);

    return (
      normArabic.includes(normQ) ||
      normExplanation.includes(normQ) ||
      normNarrator.includes(normQ) ||
      normBook.includes(normQ) ||
      normChapter.includes(normQ) ||
      item.translationEn.toLowerCase().includes(q) ||
      item.narratorEn.toLowerCase().includes(q) ||
      String(item.hadithNumber) === q
    );
  });
}

/**
 * Get distinct topic tags from the Hadith catalog
 */
export function getAllShamelaTopics(): { en: string; ar: string }[] {
  const map = new Map<string, string>();
  for (const h of SHAMELA_HADITHS) {
    for (let i = 0; i < h.topics.length; i++) {
      const en = h.topics[i];
      const ar = h.topicsAr[i] || en;
      if (!map.has(en)) {
        map.set(en, ar);
      }
    }
  }
  return Array.from(map.entries()).map(([en, ar]) => ({ en, ar }));
}
