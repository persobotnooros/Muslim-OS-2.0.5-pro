export type SectCategoryId =
  | 'ahl_al_sunnah'
  | 'mutazilah'
  | 'khawarij'
  | 'early_theological'
  | 'shia_history'
  | 'sufism'
  | 'fiqh_madhhabs';

export type SectStatus = 'active' | 'extinct';

export interface SectCategoryMeta {
  id: SectCategoryId;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export interface IslamicSectEntry {
  id: string;
  categoryId: SectCategoryId;
  status: SectStatus;
  nameAr: string;
  nameEn: string;
  eraAr: string;
  eraEn: string;
  originAr: string;
  originEn: string;
  coreIdeasAr: string[];
  coreIdeasEn: string[];
  characteristicsAr: string[];
  characteristicsEn: string[];
  prominentFiguresAr: string[];
  prominentFiguresEn: string[];
  keyBooksAr: string[];
  keyBooksEn: string[];
  sourcesAr: string[];
  sourcesEn: string[];
  subGroupsAr?: string[];
}

export interface SectsReferenceBook {
  id: string;
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  deathHijri: string;
  noteAr: string;
  noteEn: string;
}

export const SECT_CATEGORIES: SectCategoryMeta[] = [
  {
    id: 'ahl_al_sunnah',
    titleAr: 'مدارس أهل السنة والجماعة',
    titleEn: 'Ahl al-Sunnah Schools',
    descAr: 'المدارس العقدية الكبرى ضمن إطار أهل السنة والجماعة: أهل الحديث والأثر، والأشاعرة، والماتريدية.',
    descEn: 'Major classical theological schools of Ahl al-Sunnah: Athari/Ahl al-Hadith, Ash’ari, and Maturidi.',
  },
  {
    id: 'mutazilah',
    titleAr: 'المعتزلة وفروعها الكلامية',
    titleEn: 'Mu’tazila & Sub-Schools',
    descAr: 'المدرسة العقلية الكلامية في البصرة وبغداد، وأصولها الخمسة، وأبرز فرقها المنقرضة كالواصلية والنظامية والجاحظية.',
    descEn: 'Classical rationalist kalam school of Basra and Baghdad, its five principles, and historical extinct branches.',
  },
  {
    id: 'khawarij',
    titleAr: 'الخوارج والإباضية',
    titleEn: 'Khawarij & Ibadiyya',
    descAr: 'الفرق المنقرضة التي خرجت في الفتنة الكبرى (الأزارقة، النجدات، الصفرية)، والمدرسة الإباضية الباقية.',
    descEn: 'Extinct early Kharijite factions (Azariqa, Najdat, Sufriyya) and the surviving Ibadi school.',
  },
  {
    id: 'early_theological',
    titleAr: 'الفرق الكلامية المبكرة والمنقرضة',
    titleEn: 'Early & Extinct Theological Sects',
    descAr: 'المرجئة، والجهمية، والقدرية الأولى، والكرامية، والقرامطة الباطنية، مع بيان أسباب اندثار أكثرها.',
    descEn: 'Murji’a, Jahmiyya, early Qadariyya, Karramiyya, and Qarmatians as documented in classical heresiography.',
  },
  {
    id: 'shia_history',
    titleAr: 'فرق تاريخية من التشيّع',
    titleEn: 'Historical Shi’i Movements',
    descAr: 'توثيق علمي للزيدية والإسماعيلية والفرق الغالية المبكرة المنقرضة كالسبئية والخطابية من كتب المقالات.',
    descEn: 'Objective historical documentation of Zaydiyya, Isma’iliyya, and extinct early ghulat movements.',
  },
  {
    id: 'sufism',
    titleAr: 'التصوف والطرق الصوفية الكبرى',
    titleEn: 'Sufism & Major Sufi Orders',
    descAr: 'التصوف السني المؤسّس على التزكية والسلوك، وأشهر الطرق الصوفية العالمية والمغاربية (القادرية، الشاذلية، النقشبندية، الرفاعية، التجانية).',
    descEn: 'Sunni spiritual purification (tazkiyah) and major global and Maghrebi Sufi orders.',
  },
  {
    id: 'fiqh_madhhabs',
    titleAr: 'المذاهب الفقهية الباقية والمندثرة',
    titleEn: 'Surviving & Extinct Fiqh Madhhabs',
    descAr: 'المذاهب الفقهية الأربعة المتبوعة، والظاهرية، والمذاهب المندثرة التاريخية كالأوزاعي والليثي والثوري والجريري.',
    descEn: 'The four major Sunni schools, Zahiriyya, and extinct historical schools (Awza’i, Laythi, Thawri, Jariri).',
  },
];

export const SECTS_REFERENCE_BOOKS: SectsReferenceBook[] = [
  {
    id: 'maqalat-ashari',
    titleAr: 'مقالات الإسلاميين واختلاف المصلين',
    titleEn: 'Maqalat al-Islamiyyin',
    authorAr: 'الإمام أبو الحسن علي بن إسماعيل الأشعري',
    authorEn: 'Abu al-Hasan al-Ash’ari',
    deathHijri: '٣٢٤ هـ',
    noteAr: 'يُعد من أقدم وأنصف ما صُنّف في عرض مقالات الفرق الإسلامية بدقة علمية وحياد وصفي قبل الرد.',
    noteEn: 'One of the earliest and most objective classical surveys of Islamic theological positions.',
  },
  {
    id: 'farq-baghdadi',
    titleAr: 'الفَرق بين الفِرَق',
    titleEn: 'Al-Farq bayn al-Firaq',
    authorAr: 'الإمام أبو منصور عبد القاهر بن طاهر البغدادي',
    authorEn: 'Abd al-Qahir al-Baghdadi',
    deathHijri: '٤٢٩ هـ',
    noteAr: 'مصنّف مشهور رتّب فيه المؤلف الفرق الكلامية وفروعها وتتبّع الخوارج والمعتزلة والباطنية.',
    noteEn: 'Influential classical heresiography categorizing theological schools and sub-factions.',
  },
  {
    id: 'fisal-ibn-hazm',
    titleAr: 'الفِصَل في الملل والأهواء والنحل',
    titleEn: 'Al-Fisal fi al-Milal wal-Ahwa wal-Nihal',
    authorAr: 'الإمام أبو محمد علي بن أحمد بن حزم الأندلسي',
    authorEn: 'Ibn Hazm al-Andalusi',
    deathHijri: '٤٥٦ هـ',
    noteAr: 'مرجع نقدي وجدلي أندلسي رفيع تناول الفرق الإسلامية والملل والفلسفات بأسلوب برهاني.',
    noteEn: 'Major Andalusian comparative treatise analyzing sects and philosophical arguments.',
  },
  {
    id: 'milal-shahrastani',
    titleAr: 'الملل والنحل',
    titleEn: 'Al-Milal wal-Nihal',
    authorAr: 'أبو الفتح محمد بن عبد الكريم الشهرستاني',
    authorEn: 'Al-Shahrastani',
    deathHijri: '٥٤٨ هـ',
    noteAr: 'من أوسع المصادر وأحسنها ترتيباً في تصنيف الفرق الإسلامية وأصول الخلاف العقدي.',
    noteEn: 'Renowned systematically organized encyclopedia of religions and Islamic sects.',
  },
  {
    id: 'tarikh-madhahib-abu-zahra',
    titleAr: 'تاريخ المذاهب الإسلامية',
    titleEn: 'Tarikh al-Madhahib al-Islamiyya',
    authorAr: 'الشيخ الإمام محمد أبو زهرة',
    authorEn: 'Muhammad Abu Zahra',
    deathHijri: '١٣٩٤ هـ',
    noteAr: 'دراسة أكاديمية معاصرة موثقة تجمع بين المذاهب السياسية والعقدية والفقهية الباقية والمندثرة.',
    noteEn: 'Modern scholarly synthesis of political, theological, and legal schools.',
  },
];

export const ISLAMIC_SECTS: IslamicSectEntry[] = [
  // ===================== 1. AHL AL-SUNNAH =====================
  {
    id: 'athari-ahl-hadith',
    categoryId: 'ahl_al_sunnah',
    status: 'active',
    nameAr: 'مدرسة أهل الحديث والأثر (الأثرية)',
    nameEn: 'Ahl al-Hadith / Athari School',
    eraAr: 'من عصر السلف الصالح (القرن ١–٢ هـ) إلى اليوم',
    eraEn: 'Early Salaf era (1st–2nd c. AH) – Present',
    originAr: 'امتداد لنهج الصحابة والتابعين وأئمة الحديث كأحمد بن حنبل ومالك والشافعي والبخاري؛ تعاظمت مدرسة الأثر في مواجهة محنة خلق القرآن.',
    originEn: 'Rooted in early hadith masters and companions; crystallized strongly during the Mihna under Imam Ahmad ibn Hanbal.',
    coreIdeasAr: [
      'إثبات ما أثبته الله لنفسه أو أثبته له رسوله ﷺ من الأسماء والصفات من غير تحريف ولا تعطيل ولا تكييف ولا تمثيل.',
      'الإيمان قول وعمل واعتقاد، يزيد بالطاعة وينقص بالمعصية.',
      'القرآن كلام الله غير مخلوق.',
      'الوقوف مع ظاهر النصوص الشرعية الصحيحة وتقديم النقل الصحيح على المقاييس الكلامية المجردة.',
    ],
    coreIdeasEn: [
      'Affirming divine names and attributes from Quran and Sunnah without distortion, denial, modality, or likeness.',
      'Faith comprises belief, speech, and action; it increases with obedience and decreases with sin.',
      'The Quran is the uncreated speech of Allah.',
    ],
    characteristicsAr: [
      'شدة التمسك بالأسانيد والسنن المروية.',
      'تقديم مذهب السلف الصالح في الاعتقاد والابتعاد عن مصطلحات الفلسفة.',
      'حفظ وحدة الجماعة وعدم تكفير أهل القبلة بمجرد المعصية.',
    ],
    characteristicsEn: [
      'Strong devotion to isnad and transmitted prophetic reports.',
      'Prioritizing early consensus while rejecting speculative philosophical jargon.',
    ],
    prominentFiguresAr: ['الإمام أحمد بن حنبل (ت ٢٤١ هـ)', 'الإمام البخاري (ت ٢٥٦ هـ)', 'الإمام الدارمي (ت ٢٨٠ هـ)', 'ابن تيمية (ت ٧٢٨ هـ)', 'ابن القيم (ت ٧٥١ هـ)'],
    prominentFiguresEn: ['Ahmad ibn Hanbal', 'Al-Bukhari', 'Al-Darimi', 'Ibn Taymiyyah', 'Ibn Qayyim'],
    keyBooksAr: ['أصول السنة للإمام أحمد', 'الشريعة للآجري', 'شرح أصول اعتقاد أهل السنة للالكائي', 'العقيدة الواسطية لابن تيمية'],
    keyBooksEn: ['Usul al-Sunnah (Ahmad)', 'Al-Shari’a (Al-Ajurri)', 'Sharh Usul I’tiqad (Al-Lalaka’i)', 'Al-Aqidah al-Wasitiyyah'],
    sourcesAr: ['مقالات الإسلاميين للأشعري', 'سير أعلام النبلاء للذهبي', 'تاريخ المذاهب الإسلامية لمحمد أبي زهرة'],
    sourcesEn: ['Maqalat al-Islamiyyin', 'Siyar A’lam al-Nubala', 'Tarikh al-Madhahib al-Islamiyya'],
  },
  {
    id: 'ashari-school',
    categoryId: 'ahl_al_sunnah',
    status: 'active',
    nameAr: 'المدرسة الأشعرية',
    nameEn: 'Ash’ari School',
    eraAr: 'القرن ٤ هـ (٣٠٠ هـ تقريباً) إلى اليوم',
    eraEn: '4th c. AH – Present',
    originAr: 'نسبةً إلى الإمام أبي الحسن الأشعري (ت ٣٢٤ هـ) الذي ترك الاعتزال في الأربعين من عمره ونصر عقيدة أهل السنة بالحجج العقلية والنقلية؛ ثم انتشر المذهب في المغرب وتونس (القيروان والزيتونة) والأزهر والشام.',
    originEn: 'Founded by Imam Abu al-Hasan al-Ash’ari (d. 324 AH) after leaving the Mu’tazila, defending Sunni doctrine using rational proofs.',
    coreIdeasAr: [
      'إثبات صفات المعاني السبع (الحياة، العلم، الإرادة، القدرة، السمع، البصر، الكلام) وتنزيه الله عن الجسمية والجهة.',
      'التوفيق بين خلق الله لأفعال العباد وبين «الكسب» الذي به يصح التكليف.',
      'الحسن والقبح شرعيان لا عقليان في باب استحقاق الثواب والعقاب.',
      'رؤية المؤمنين لله تعالى في الآخرة حقٌّ بلا إحاطة ولا كيفية.',
    ],
    coreIdeasEn: [
      'Affirming the seven essential attributes while transcending corporeality.',
      'Doctrine of kasb (acquisition) harmonizing divine creation of acts with human accountability.',
      'Beatific vision of Allah in the Hereafter affirmed without spatial modality.',
    ],
    characteristicsAr: [
      'التوازن بين النقل الصحيح والاستدلال العقلي المنضبط لمواجهة الفلاسفة والمعتزلة.',
      'غلب عليها الارتباط بالمذهب المالكي (في المغرب وتونس والأندلس) والشافعي (في المشرق).',
      'احتضانها لأعلام جامع الزيتونة المعمور كالإمام المازري وابن عرفة والسنوسي.',
    ],
    characteristicsEn: [
      'Balanced synthesis of revelation and kalam reasoning.',
      'Historically dominant across Maliki North Africa (Zaytuna, Kairouan) and Shafi’i Levant/Egypt.',
    ],
    prominentFiguresAr: ['أبو الحسن الأشعري (ت ٣٢٤ هـ)', 'أبو بكر الباقلاني (ت ٤٠٣ هـ)', 'إمام الحرمين الجويني (ت ٤٧٨ هـ)', 'أبو حامد الغزالي (ت ٥٠٥ هـ)', 'فخر الدين الرازي (ت ٦٠٦ هـ)', 'الإمام السنوسي التلمساني (ت ٨٩٥ هـ)'],
    prominentFiguresEn: ['Al-Ash’ari', 'Al-Baqillani', 'Al-Juwayni', 'Al-Ghazali', 'Fakhr al-Din al-Razi', 'Al-Sanusi'],
    keyBooksAr: ['الإبانة عن أصول الديانة واللمع للأشعري', 'التمهيد للباقلاني', 'الاقتصاد في الاعتقاد للغزالي', 'العقيدة السنوسية الكبرى'],
    keyBooksEn: ['Al-Ibanah & Al-Luma’', 'Al-Tamhid (Baqillani)', 'Al-Iqtisad (Ghazali)', 'Al-Sanusiyyah'],
    sourcesAr: ['الملل والنحل للشهرستاني', 'تبيين كذب المفتري لابن عساكر', 'تاريخ المذاهب الإسلامية لمحمد أبي زهرة'],
    sourcesEn: ['Al-Milal wal-Nihal', 'Tabyin Kadhib al-Muftari', 'Tarikh al-Madhahib'],
  },
  {
    id: 'maturidi-school',
    categoryId: 'ahl_al_sunnah',
    status: 'active',
    nameAr: 'المدرسة الماتريدية',
    nameEn: 'Maturidi School',
    eraAr: 'القرن ٤ هـ إلى اليوم',
    eraEn: '4th c. AH – Present',
    originAr: 'نسبةً إلى الإمام أبي منصور محمد بن محمد الماتريدي السمرقندي (ت ٣٣٣ هـ) الذي بنى أصوله على فقه وعقيدة الإمام أبي حنيفة في ما وراء النهر.',
    originEn: 'Founded by Abu Mansur al-Maturidi of Samarkand (d. 333 AH), building on Hanafi theological foundations.',
    coreIdeasAr: [
      'إثبات صفة «التكوين» صفةً أزليةً لله قائمة بذاته (خلافاً للأشاعرة في عدّها اعتبارية).',
      'الحسن والقبح يمكن إدراكهما بالعقل في الجملة، لكن التكليف والجزاء متوقفان على ورود الشرع.',
      'الإيمان هو التصديق بالقلب والإقرار باللسان لا يتجزأ في أصله (على مذهب أبي حنيفة).',
    ],
    coreIdeasEn: [
      'Affirms takwin (bringing into existence) as an eternal divine attribute.',
      'Reason can discern general good/evil, though legal obligation requires revelation.',
    ],
    characteristicsAr: [
      'ارتبطت تاريخياً بالمذهب الحنفي في آسيا الوسطى وتركيا وشبه القارة الهندية والبلقان.',
      'اتفاقها مع الأشعرية في الأصول الكبرى وخلافها معها في مسائل كلامية فرعية يسيرة.',
    ],
    characteristicsEn: [
      'Historically paired with the Hanafi madhhab across Central Asia, Turkey, and South Asia.',
    ],
    prominentFiguresAr: ['أبو منصور الماتريدي (ت ٣٣٣ هـ)', 'أبو المعين النسفي (ت ٥٠٨ هـ)', 'نجم الدين عمر النسفي (ت ٥٣٧ هـ)', 'سعد الدين التفتازاني (ت ٧٩٢ هـ)'],
    prominentFiguresEn: ['Al-Maturidi', 'Abu al-Mu’in al-Nasafi', 'Umar al-Nasafi', 'Al-Taftazani'],
    keyBooksAr: ['كتاب التوحيد للماتريدي', 'تبصرة الأدلة لأبي المعين النسفي', 'العقائد النسفية وشرح التفتازاني عليها'],
    keyBooksEn: ['Kitab al-Tawhid', 'Tabsirat al-Adillah', 'Al-Aqa’id al-Nasafiyyah'],
    sourcesAr: ['الملل والنحل للشهرستاني', 'تاريخ المذاهب الإسلامية لمحمد أبي زهرة', 'الفرق الإسلامية (موسوعات العقيدة)'],
    sourcesEn: ['Al-Milal wal-Nihal', 'Tarikh al-Madhahib'],
  },

  // ===================== 2. MU'TAZILA =====================
  {
    id: 'mutazilah-main',
    categoryId: 'mutazilah',
    status: 'extinct',
    nameAr: 'المعتزلة (المدرسة العقلية البصرية والبغدادية)',
    nameEn: 'Mu’tazila (Basran & Baghdadi Schools)',
    eraAr: 'القرن ٢ هـ — اندثرت كفرقة مستقلة في القرن ٧ هـ (وبقيت آثارها عند بعض المتأخرين)',
    eraEn: '2nd–7th c. AH (extinct as an independent community)',
    originAr: 'نشأت في البصرة باعتزال واصل بن عطاء (ت ١٣١ هـ) مجلس الحسن البصري في مسألة حكم مرتكب الكبيرة، وانضم إليه عمرو بن عبيد، وتفرّعت لاحقاً إلى أكثر من عشرين فرقة كلامية.',
    originEn: 'Emerged in Basra when Wasil ibn Ata (d. 131 AH) left Hasan al-Basri’s circle over the status of the grave sinner.',
    coreIdeasAr: [
      'الأصول الخمسة الجامعة للمعتزلة: (١) التوحيد (ونفي الصفات الزائدة على الذات والقول بخلق القرآن)، (٢) العدل (وأن العباد يخلقون أفعالهم استقلالا)، (٣) الوعد والوعيد (وجوب إنفاذ الوعيد)، (٤) المنزلة بين المنزلتين (مرتكب الكبيرة فاسق ليس بمؤمن ولا كافر)، (٥) الأمر بالمعروف والنهي عن المنكر.',
      'تقديم العقل عند التعارض المزعوم وتأويل النصوص المخالفة لأصولهم.',
      'نفي رؤية المؤمنين لله تعالى في الآخرة بدعوى أن الرؤية تستلزم الجهة.',
    ],
    coreIdeasEn: [
      'Five principles: Tawhid (divine unity & created Quran), Adl (divine justice & human free will), Promise & Threat, Intermediate Position, Commanding Good.',
      'Denial of beatific vision and privileging speculative reason in interpreting texts.',
    ],
    characteristicsAr: [
      'قوة الجدل الكلامي والمناظرة في الرد على الملاحدة والثنوية والمانوية في العصر العباسي.',
      'ازدهارها السياسي إبان خلافة المأمون والمعتصم والواثق (زمن محنة خلق القرآن).',
      'انقسامها إلى فرق متعددة متنازعة أدى مع تصدّي الأشعرية وأهل الحديث إلى اندثارها.',
    ],
    characteristicsEn: [
      'Formidable dialecticians defending Islam against dualists and skeptics in the Abbasid era.',
      'State patronage under Ma’mun, Mu’tasim, and Wathiq before eventual historical decline.',
    ],
    prominentFiguresAr: ['واصل بن عطاء (ت ١٣١ هـ)', 'عمرو بن عبيد (ت ١٤٤ هـ)', 'أبو الهذيل العلاف (ت ٢٣٥ هـ)', 'إبراهيم النظام (ت ٢٣١ هـ)', 'الجاحظ (ت ٢٥٥ هـ)', 'القاضي عبد الجبار (ت ٤١٥ هـ)', 'الزمخشري (ت ٥٣٨ هـ)'],
    prominentFiguresEn: ['Wasil ibn Ata', 'Amr ibn Ubayd', 'Abu al-Hudhayl', 'Al-Nazzam', 'Al-Jahiz', 'Qadi Abd al-Jabbar', 'Al-Zamakhshari'],
    keyBooksAr: ['المغني في أبواب التوحيد والعدل للقاضي عبد الجبار', 'شرح الأصول الخمسة للمنكديم', 'الانتصار لابن الخياط', 'تفسير الكشاف للزمخشري (في اللطائف البلاغية)'],
    keyBooksEn: ['Al-Mughni (Qadi Abd al-Jabbar)', 'Sharh al-Usul al-Khamsa', 'Al-Intisar (Ibn al-Khayyat)', 'Al-Kashshaf (Zamakhshari)'],
    sourcesAr: ['مقالات الإسلاميين للأشعري', 'الفرق بين الفرق للبغدادي', 'الملل والنحل للشهرستاني'],
    sourcesEn: ['Maqalat al-Islamiyyin', 'Al-Farq bayn al-Firaq', 'Al-Milal wal-Nihal'],
    subGroupsAr: ['الواصلية', 'العمرية', 'الهذيلية', 'النظامية', 'الجاحظية', 'الجبائية', 'البهشمية', 'الكعبية'],
  },
  {
    id: 'mutazilah-nazzamiyya',
    categoryId: 'mutazilah',
    status: 'extinct',
    nameAr: 'النظامية والجاحظية والهذيلية (فروع المعتزلة المنقرضة)',
    nameEn: 'Nazzamiyya, Jahiziyya & Hudhayliyya',
    eraAr: 'القرن ٣ هـ — مندثرة تماماً',
    eraEn: '3rd c. AH – Extinct',
    originAr: 'فروع فكرية وكلامية انبثقت من مدرسة البصرة المعتزلية حول آراء أبي الهذيل العلاف، وإبراهيم النظام، وأبي عثمان الجاحظ.',
    originEn: 'Sub-schools branching from Basran Mu’tazila around major individual thinkers.',
    coreIdeasAr: [
      'الهذيلية: القول بفناء حركات أهل الجنة والنار وسكونهم في النهاية، وبأن الله عالِمٌ بعلم هو ذاته.',
      'النظامية: نظرية «الطفرة» في الحركة ونفي الجزء الذي لا يتجزأ، والقول بالصَّرْفة في إعجاز القرآن.',
      'الجاحظية: نظرية «الطبائع» في الأفعال وأن المعارف ضرورية طبعاً، مع إبقاء إرادة الاختيار الظاهري.',
    ],
    coreIdeasEn: [
      'Hudhayliyya: eventual cessation of movement in Paradise/Hell.',
      'Nazzamiyya: leap theory (tafrah) and sarfah view on Quranic inimitability.',
      'Jahiziyya: natural dispositions theory (taba’i) in human cognition.',
    ],
    characteristicsAr: [
      'انشغالها الدقيق بالفيزياء الكلامية والمنطق واللسانيات.',
      'تفرّد كل زعيم بآراء خالف فيها جمهور المعتزلة أنفسهم فاندثرت بموت أصحابها.',
    ],
    characteristicsEn: [
      'Deep focus on speculative physics and linguistics; vanished after their founders passed.',
    ],
    prominentFiguresAr: ['أبو الهذيل العلاف (ت ٢٣٥ هـ)', 'إبراهيم بن سيار النظام (ت ٢٣١ هـ)', 'عمرو بن بحر الجاحظ (ت ٢٥٥ هـ)'],
    prominentFiguresEn: ['Abu al-Hudhayl', 'Ibrahim al-Nazzam', 'Al-Jahiz'],
    keyBooksAr: ['الحيوان والبيان والتبيين للجاحظ', 'آراؤهم منقولة في مقالات الإسلاميين والفرق بين الفرق'],
    keyBooksEn: ['Al-Hayawan & Al-Bayan wal-Tabyin (Al-Jahiz)', 'Reports preserved in Ash’ari & Baghdadi'],
    sourcesAr: ['الفرق بين الفرق لعبد القاهر البغدادي', 'الملل والنحل للشهرستاني', 'الفصل لابن حزم'],
    sourcesEn: ['Al-Farq bayn al-Firaq', 'Al-Milal wal-Nihal', 'Al-Fisal (Ibn Hazm)'],
  },

  // ===================== 3. KHAWARIJ & IBADI =====================
  {
    id: 'khawarij-azariqa',
    categoryId: 'khawarij',
    status: 'extinct',
    nameAr: 'الأزارقة (من غلاة الخوارج المنقرضة)',
    nameEn: 'Azariqa (Extinct Kharijite Branch)',
    eraAr: 'القرن ١ هـ (٦٤ هـ) — اندثرت بعد مقتل قادة ثوراتها',
    eraEn: '1st c. AH – Extinct',
    originAr: 'أتباع نافع بن الأزرق الحنفي (ت ٦٥ هـ) الذين خرجوا في البصرة والأهواز وكرمان في خلافة عبد الله بن الزبير وبني أمية.',
    originEn: 'Followers of Nafi’ ibn al-Azraq (d. 65 AH), the most militant early Kharijite faction.',
    coreIdeasAr: [
      'تكفير مرتكب الكبيرة وتخليده في النار.',
      'تكفير القَعَدة عن الخروج معهم حتى لو شاركوهم الرأي.',
      'إسقاط حد الرجم عن الزاني المحصن بدعوى عدم ذكره في ظاهر القرآن.',
    ],
    coreIdeasEn: [
      'Takfir of grave sinners and of non-combatant sympathizers.',
      'Rejection of stoning penalty based on extreme literalism.',
    ],
    characteristicsAr: [
      'أشد فرق الخوارج تطرفاً وعنفاً في القتال وتكفير المخالفين.',
      'تُعد من أبرز الفرق التي هُزمت عسكرياً على يد المهلب بن أبي صفرة وتلاشت تماماً.',
    ],
    characteristicsEn: [
      'Most militant early faction; defeated militarily and completely vanished.',
    ],
    prominentFiguresAr: ['نافع بن الأزرق (ت ٦٥ هـ)', 'قطري بن الفجاءة (ت ٧٩ هـ)'],
    prominentFiguresEn: ['Nafi’ ibn al-Azraq', 'Qatari ibn al-Fuja’ah'],
    keyBooksAr: ['لا مؤلفات باقية مستقلة لها؛ حُفظت أشعار قطري بن الفجاءة ومقالاتهم في كتب التاريخ والمقالات'],
    keyBooksEn: ['No extant doctrinal books; poetic fragments and reports preserved in classical histories'],
    sourcesAr: ['مقالات الإسلاميين للأشعري', 'الفرق بين الفرق للبغدادي', 'الكامل للمبرد'],
    sourcesEn: ['Maqalat al-Islamiyyin', 'Al-Farq bayn al-Firaq', 'Al-Kamil (Al-Mubarrad)'],
  },
  {
    id: 'khawarij-najdat-sufriyya',
    categoryId: 'khawarij',
    status: 'extinct',
    nameAr: 'النجدات والصفرية (من فرق الخوارج المندثرة)',
    nameEn: 'Najdat & Sufriyya (Extinct)',
    eraAr: 'القرنان ١–٤ هـ — مندثرة',
    eraEn: '1st–4th c. AH – Extinct',
    originAr: 'النجدات أتباع نجدة بن عامر الحنفي في اليمامة؛ والصفرية أتباع زياد بن الأصفر الذين كان لهم وجود في المغرب الأوسط (تلمسان وسجلماسة) قبل أن يندثروا.',
    originEn: 'Najdat centered in Yamama; Sufriyya had early dynasties in the Maghreb before disappearing.',
    coreIdeasAr: [
      'خفّفت النجدات من غلو الأزارقة فأعذرت بالجهل في فروع الدين، ولم تكفّر القعدة.',
      'تفاوتت الصفرية في إطلاق اسم الكفر على مرتكب الكبيرة (فسمّته «كفر نعمة» أو فرّقت بين ذنوب ذات حدّ وبدون حدّ).',
      'أجازت النجدات الاستغناء عن الإمام إذا تراضى الناس على الحق.',
    ],
    coreIdeasEn: [
      'Moderated Azariqa extremes by excusing ignorance in subsidiary matters.',
      'Distinguished grades of disobedience compared to Azariqa.',
    ],
    characteristicsAr: [
      'كانت الصفرية حاضرة تاريخياً في شمال إفريقيا (بنو مدرار في سجلماسة) ثم ذابت في المذهب المالكي.',
    ],
    characteristicsEn: [
      'Sufriyya held regional power in early Maghreb history before fading away.',
    ],
    prominentFiguresAr: ['نجدة بن عامر الحنفي (ت ٦٩ هـ)', 'زياد بن الأصفر', 'أبو قرة اليفرني'],
    prominentFiguresEn: ['Najda ibn Amir', 'Ziyad ibn al-Asfar'],
    keyBooksAr: ['أخبارهم ومقالاتهم محفوظة في كتب التاريخ والمقالات دون مصنفات مستقلة باقية'],
    keyBooksEn: ['Preserved only via secondary historical and heresiographical sources'],
    sourcesAr: ['الملل والنحل للشهرستاني', 'تاريخ ابن خلدون', 'الفرق بين الفرق للبغدادي'],
    sourcesEn: ['Al-Milal wal-Nihal', 'Tarikh Ibn Khaldun', 'Al-Farq bayn al-Firaq'],
  },
  {
    id: 'ibadiyya-school',
    categoryId: 'khawarij',
    status: 'active',
    nameAr: 'الإباضية (أهل الدعوة والاستقامة)',
    nameEn: 'Ibadiyya School',
    eraAr: 'القرن ١ هـ إلى اليوم',
    eraEn: '1st c. AH – Present',
    originAr: 'نسبةً إلى عبد الله بن إباض التميمي، والتأسيس الفقهي الفعلي على يد الإمام جابر بن زيد الأزدي (ت ٩٣ هـ) في البصرة؛ وتتركز اليوم في سلطنة عُمان وجزيرة جربة بتونس ووادي ميزاب بالجزائر وجبل نفوسة بليبيا.',
    originEn: 'Named after Abdullah ibn Ibad and juristically codified by Jabir ibn Zayd (d. 93 AH). Found today in Oman, Djerba (Tunisia), M’zab (Algeria), and Nafusa (Libya).',
    coreIdeasAr: [
      'مرتكب الكبيرة ليس كافراً كفر شرك، بل «كافر كفر نعمة» (منافق/عاصٍ في الدنيا ولا يُستباح دمه أو ماله).',
      'التوافق مع المعتزلة في نفي رؤية الله بالأبصار، وفي القول بخلق القرآن في غالب كتبهم المتأخرة.',
      'الإمامة ليست محصورة في قريش بل تكون بالشورى والبيعة للأصلح.',
    ],
    coreIdeasEn: [
      'Grave sinners commit kufr ni’mah (ingratitude), not polytheism; they remain legally protected Muslims.',
      'Leadership is open to the most righteous qualified candidate via consultation (shura).',
    ],
    characteristicsAr: [
      'أقرب الفرق المنحدرة من الخوارج الأولين اعتدالاً، مع رفض الإباضية أنفسهم وصفهم بالخوارج.',
      'تاريخ علمي وحضاري عريق في جزيرة جربة التونسية وسلطنة عُمان (الدولة الرستمية سابقاً).',
    ],
    characteristicsEn: [
      'Distinct for moderation and rich heritage in Djerba (Tunisia) and Oman.',
    ],
    prominentFiguresAr: ['جابر بن زيد الأزدي (ت ٩٣ هـ)', 'أبو عبيدة مسلم بن أبي كريمة', 'الربيع بن حبيب', 'نور الدين السالمي (ت ١٣٣٢ هـ)'],
    prominentFiguresEn: ['Jabir ibn Zayd', 'Abu Ubayda Muslim', 'Al-Rabi’ ibn Habib', 'Nur al-Din al-Salimi'],
    keyBooksAr: ['الجامع الصحيح (مسند الربيع بن حبيب)', 'شرح النيل لمحمد أطفيش', 'مشارق أنوار العقول للسالمي'],
    keyBooksEn: ['Musnad al-Rabi’ ibn Habib', 'Sharh al-Nil (Atfayyish)', 'Mashariq Anwar al-Uqul'],
    sourcesAr: ['الملل والنحل للشهرستاني', 'تاريخ المذاهب الإسلامية لمحمد أبي زهرة', 'الديوان والمصادر الإباضية الموثقة'],
    sourcesEn: ['Al-Milal wal-Nihal', 'Tarikh al-Madhahib'],
  },

  // ===================== 4. EARLY & EXTINCT THEOLOGICAL SECTS =====================
  {
    id: 'murjia-sect',
    categoryId: 'early_theological',
    status: 'extinct',
    nameAr: 'المرجئة (الغلاة منهم ومرجئة الفقهاء)',
    nameEn: 'Murji’a',
    eraAr: 'القرن ١–٢ هـ — اندثرت الغالية وبقي رأي مرجئة الفقهاء في مسمى الإيمان',
    eraEn: '1st–2nd c. AH (extreme wing extinct)',
    originAr: 'نشأت رد فعلٍ معاكسٍ للخوارج؛ فـ«الإرجاء» إما تأخير الحكم على مرتكب الكبيرة إلى الله يوم القيامة، أو إخراج العمل من مسمى الإيمان.',
    originEn: 'Arose opposing Kharijite takfir by deferring final judgment on sinners to Allah and separating deeds from faith’s definition.',
    coreIdeasAr: [
      'المرجئة الغالية (الجهمية واليونسية والكرامية): الإيمان مجرد المعرفة بالقلب أو النطق باللسان، والمقولة الباطلة «لا يضر مع الإيمان ذنب».',
      'مرجئة الفقهاء (الحنفية وغيرهم كحماد بن أبي سليمان): الإيمان تصديق بالقلب وإقرار باللسان لا يزيد ولا ينقص في ذاته، مع إقرارهم بأن ترك الفرائض وفعل الكبائر يُعرض صاحبه للعقاب.',
    ],
    coreIdeasEn: [
      'Extreme wing held sin does not harm faith (rejected by consensus).',
      'Jurists’ Murji’a defined faith as heart affirmation and verbal testimony while upholding accountability for sin.',
    ],
    characteristicsAr: [
      'التفريق العلمي ضروري جداً بين المرجئة الغالية المذمومة ومرجئة الفقهاء الذين لم يُخرِجهم أهل السنة من دائرة السنة في الجملة.',
    ],
    characteristicsEn: [
      'Classical scholars sharply distinguish extreme Murji’a from the respected jurists’ usage.',
    ],
    prominentFiguresAr: ['جهم بن صفوان (ت ١٢٨ هـ — في الغلاة)', 'يونس بن عون النميري (مندثر)', 'حماد بن أبي سليمان (في مرجئة الفقهاء)'],
    prominentFiguresEn: ['Jahm ibn Safwan (extreme)', 'Hammad ibn Abi Sulayman (jurists’ view)'],
    keyBooksAr: ['لا مؤلفات مستقلة باقية للمرجئة الغالية؛ أما مسألة مرجئة الفقهاء فمبسوطة في الفقه الأكبر وشرح الطحاوية'],
    keyBooksEn: ['Preserved in classical heresiographies and Hanafi credal primers'],
    sourcesAr: ['مقالات الإسلاميين للأشعري', 'شرح العقيدة الطحاوية لابن أبي العز', 'الملل والنحل للشهرستاني'],
    sourcesEn: ['Maqalat al-Islamiyyin', 'Sharh al-Aqidah al-Tahawiyyah', 'Al-Milal wal-Nihal'],
  },
  {
    id: 'jahmiyya-jabriyya',
    categoryId: 'early_theological',
    status: 'extinct',
    nameAr: 'الجهمية والجبرية المحضة',
    nameEn: 'Jahmiyya & Pure Jabriyya',
    eraAr: 'القرن ٢ هـ — اندثرت تماماً كفرقة مستقلة',
    eraEn: '2nd c. AH – Extinct',
    originAr: 'نسبةً إلى الجهم بن صفوان الترمذي (ت ١٢٨ هـ)، وأخذ أصل التعطيل عن الجعد بن درهم.',
    originEn: 'Associated with Jahm ibn Safwan (d. 128 AH), drawing on earlier negationism of Ja’d ibn Dirham.',
    coreIdeasAr: [
      'الجبر المحض: الإنسان مجبور على أفعاله كالريشة في مهب الريح لا إرادة له ولا قدرة ولا اختيار.',
      'التعطيل المطلق للأسماء والصفات بدعوى التنزيه، والقول بخلق القرآن.',
      'القول بفناء الجنة والنار (خلافاً لإجماع الأمة في خلودهما).',
      'حصر الإيمان في مجرد المعرفة بالله في القلب دون العمل والقول.',
    ],
    coreIdeasEn: [
      'Absolute determinism (jabr): humans possess zero real agency.',
      'Sweeping negation of divine attributes and claim of eventual annihilation of Paradise/Hell.',
    ],
    characteristicsAr: [
      'واجهت إجماع أئمة السلف والأمة بالرفض الصريح والتبديع، فاندثرت كفرقة قائمة.',
    ],
    characteristicsEn: [
      'Universally rejected by classical Sunni consensus and became extinct.',
    ],
    prominentFiguresAr: ['الجعد بن درهم', 'الجهم بن صفوان (ت ١٢٨ هـ)'],
    prominentFiguresEn: ['Ja’d ibn Dirham', 'Jahm ibn Safwan'],
    keyBooksAr: ['لا كتب باقية لها؛ وثّق أئمة السنة الرد عليهم في «الرد على الجهمية» للإمام أحمد والدارمي'],
    keyBooksEn: ['No extant works; refuted in treatises by Ahmad ibn Hanbal and Al-Darimi'],
    sourcesAr: ['الرد على الجهمية والزنادقة للإمام أحمد', 'الرد على الجهمية لعثمان بن سعيد الدارمي', 'الفرق بين الفرق للبغدادي'],
    sourcesEn: ['Al-Radd ala al-Jahmiyya (Ahmad & Al-Darimi)', 'Al-Farq bayn al-Firaq'],
  },
  {
    id: 'karramiyya-sect',
    categoryId: 'early_theological',
    status: 'extinct',
    nameAr: 'الكَرّامية (فرقة منقرضة في خراسان)',
    nameEn: 'Karramiyya (Extinct)',
    eraAr: 'القرنان ٣–٦ هـ — مندثرة تماماً',
    eraEn: '3rd–6th c. AH – Extinct',
    originAr: 'أتباع محمد بن كرّام السجستاني (ت ٢٥٥ هـ)، انتشرت في نيسابور وخراسان وأفغانستان في عهد الغزنويين ثم زالت.',
    originEn: 'Followers of Muhammad ibn Karram (d. 255 AH); flourished briefly in Khorasan before disappearing.',
    coreIdeasAr: [
      'التجسيم في صفات الله تعالى (القول بأن الله جسم على العرش له حد وجهة خلافاً لأهل السنة).',
      'الإيمان هو الإقرار باللسان وحده ولو دون تصديق القلب (فسموا المنافق مؤمناً في الدنيا).',
    ],
    coreIdeasEn: [
      'Anthropomorphist theology and defining faith solely as verbal profession.',
    ],
    characteristicsAr: [
      'اشتهرت بالزهد الشكلي وبناء الخوانق المبكرة في خراسان ثم انقرضت بعد صراعها مع الأشعرية والحنفية.',
    ],
    characteristicsEn: [
      'Known for ascetic lodges in Khorasan before declining and vanishing.',
    ],
    prominentFiguresAr: ['محمد بن كرام السجستاني (ت ٢٥٥ هـ)', 'أبو عبد الله بن الهيصم'],
    prominentFiguresEn: ['Muhammad ibn Karram'],
    keyBooksAr: ['عذاب القبر لابن كرام (مفقود؛ نُقلت مقالاتهم في كتب التاريخ والفرق)'],
    keyBooksEn: ['Works lost; cited only in classical heresiographies'],
    sourcesAr: ['الفرق بين الفرق للبغدادي', 'الملل والنحل للشهرستاني', 'تاريخ الإسلام للذهبي'],
    sourcesEn: ['Al-Farq bayn al-Firaq', 'Al-Milal wal-Nihal'],
  },
  {
    id: 'qarmatians-extinct',
    categoryId: 'early_theological',
    status: 'extinct',
    nameAr: 'القرامطة والباطنية القديمة',
    nameEn: 'Qarmatians (Extinct)',
    eraAr: 'القرنان ٣–٥ هـ — مندثرة',
    eraEn: '3rd–5th c. AH – Extinct',
    originAr: 'حركة باطنية مسلحة انشقت عن الدعوة الإسماعيلية في جنوب العراق والبحرين والأحساء بقيادة حمدان قرمط وأبي سعيد الجنابي.',
    originEn: 'Militant esoteric offshoot in eastern Arabia and Iraq; collapsed in the 5th c. AH.',
    coreIdeasAr: [
      'تأويل النصوص الشرعية والعبادات تأويلاً باطنياً يُعطّل ظاهر الشريعة.',
      'رفع بعض الفرائض أو تحويل معانيها إلى رموز سياسية وتنظيمية.',
    ],
    coreIdeasEn: [
      'Radical esoteric allegory displacing outward Islamic obligations.',
    ],
    characteristicsAr: [
      'اعتدوا على الحجاج وسرقوا الحجر الأسود عام ٣١٧ هـ (ثم أُعيد عام ٣٣٩ هـ) وانهارت دولتهم على يد العيونيين.',
    ],
    characteristicsEn: [
      'Infamous for seizing the Black Stone in 317 AH before being defeated.',
    ],
    prominentFiguresAr: ['حمدان قرمط', 'أبو سعيد الجنابي', 'أبو طاهر الجنابي'],
    prominentFiguresEn: ['Hamdan Qarmat', 'Abu Sa’id al-Jannabi'],
    keyBooksAr: ['مقالاتهم موثقة في كتب الردود مثل «فضائح الباطنية» لأبي حامد الغزالي و«البداية والنهاية»'],
    keyBooksEn: ['Refuted in Ghazali’s Fada’ih al-Batiniyya'],
    sourcesAr: ['فضائح الباطنية للغزالي', 'الفرق بين الفرق للبغدادي', 'البداية والنهاية لابن كثير'],
    sourcesEn: ['Fada’ih al-Batiniyya', 'Al-Farq bayn al-Firaq', 'Al-Bidayah wal-Nihayah'],
  },

  // ===================== 5. HISTORICAL SHI'I MOVEMENTS =====================
  {
    id: 'zaydiyya-school',
    categoryId: 'shia_history',
    status: 'active',
    nameAr: 'الزيدية (أقرب فرق التشيّع لأهل السنة تاريخياً)',
    nameEn: 'Zaydiyya',
    eraAr: 'القرن ٢ هـ إلى اليوم',
    eraEn: '2nd c. AH – Present',
    originAr: 'نسبةً إلى الإمام زيد بن علي بن الحسين (ت ١٢٢ هـ)؛ وتتمركز تاريخياً في اليمن (وشهدت دولة الأدارسة مبكراً في المغرب).',
    originEn: 'Named after Zayd ibn Ali (d. 122 AH), historically established in Yemen.',
    coreIdeasAr: [
      'جواز إمامة المفضول مع وجود الأفضل؛ فلا يقدحون في خلافة أبي بكر وعمر ولا يُكفّرون الصحابة.',
      'اشتراط الخروج والدعوة إلى الحق لثبوت الإمامة لمن جمع شروطها من آل البيت، وعدم القول بعصمة الأئمة أو الغيبة.',
      'تقاربهم الشديد في الأصول الكلامية المتأخرة مع المعتزلة (الهادوية).',
    ],
    coreIdeasEn: [
      'Recognize validity of early caliphs (imamat al-mafdul), reject infallibility and occultation.',
      'Historically influenced by Mu’tazili theology in later Yemeni developments.',
    ],
    characteristicsAr: [
      'يُعدّون في كتب المقالات أكثر فرق التشيّع التاريخية اعتدالاً وقرباً من جمهور الأمة.',
    ],
    characteristicsEn: [
      'Widely regarded in classical works as the closest historical branch to Sunni orthodoxy.',
    ],
    prominentFiguresAr: ['زيد بن علي (ت ١٢٢ هـ)', 'يحيى بن الحسين الهادي إلى الحق (ت ٢٩٨ هـ)', 'ابن الوزير اليماني (ت ٨٤٠ هـ)', 'الشوكاني (ت ١٢٥٠ هـ — ترعرع في بيئتها ثم مال لطريقة أهل الحديث)'],
    prominentFiguresEn: ['Zayd ibn Ali', 'Al-Hadi ila al-Haqq'],
    keyBooksAr: ['المجموع الفقهي والحديثي المنسوب لزيد بن علي', 'البحر الزخار للمهدي أحمد بن يحيى المرتضى'],
    keyBooksEn: ['Al-Majmu’ (attributed to Zayd ibn Ali)', 'Al-Bahr al-Zakhkhar'],
    sourcesAr: ['الملل والنحل للشهرستاني', 'تاريخ المذاهب الإسلامية لمحمد أبي زهرة'],
    sourcesEn: ['Al-Milal wal-Nihal', 'Tarikh al-Madhahib'],
  },
  {
    id: 'ismailiyya-sect',
    categoryId: 'shia_history',
    status: 'active',
    nameAr: 'الإسماعيلية (الباطنية التاريخية والفاطمية)',
    nameEn: 'Isma’iliyya',
    eraAr: 'القرن ٢–٣ هـ إلى اليوم',
    eraEn: '2nd–3rd c. AH – Present',
    originAr: 'انشقت إبان منتصف القرن الثاني الهجري وأقامت الدولة الفاطمية في تونس (المهدية سنة ٢٩٧ هـ) ثم مصر؛ ثم انقسمت لاحقاً إلى نزارية ومستعلية (البهرة).',
    originEn: 'Established the Fatimid state starting in Mahdia (Tunisia, 297 AH) and later Egypt; split into Nizari and Musta’li branches.',
    coreIdeasAr: [
      'تقسيم الدين إلى ظاهر وباطن؛ والقول بتدرّج الدعوة ومراتب المعرفة الباطنية.',
      'استمداد بعض أصولها الكلامية المتأخرة من الفلسفة الأفلاطونية المحدثة.',
    ],
    coreIdeasEn: [
      'Dual exoteric/esoteric hermeneutics and Neoplatonic philosophical theology.',
    ],
    characteristicsAr: [
      'تاريخ بارز في تونس ومصر (بناء المهدية والمنصورية والقاهرة والجامع الأزهر في البداية قبل تحوله للسنة على يد صلاح الدين الأيوبي).',
    ],
    characteristicsEn: [
      'Founded Mahdia and Cairo before Sunni restoration under Salah al-Din al-Ayyubi.',
    ],
    prominentFiguresAr: ['عبيد الله المهدي (مؤسس الفاطمية)', 'القاضي النعمان المغربي (ت ٣٦٣ هـ)', 'حميد الدين الكرماني'],
    prominentFiguresEn: ['Ubayd Allah al-Mahdi', 'Al-Qadi al-Nu’man', 'Hamid al-Din al-Kirmani'],
    keyBooksAr: ['دعائم الإسلام للقاضي النعمان', 'راحة العقل للكرماني'],
    keyBooksEn: ['Da’a’im al-Islam', 'Rahat al-Aql'],
    sourcesAr: ['الملل والنحل للشهرستاني', 'تاريخ ابن خلدون', 'فضائح الباطنية للغزالي'],
    sourcesEn: ['Al-Milal wal-Nihal', 'Tarikh Ibn Khaldun', 'Fada’ih al-Batiniyya'],
  },
  {
    id: 'ghulat-extinct',
    categoryId: 'shia_history',
    status: 'extinct',
    nameAr: 'السبئية والخطابية (من فرق الغلاة المنقرضة)',
    nameEn: 'Saba’iyya & Khattabiyya (Extinct Ghulat)',
    eraAr: 'القرنان ١–٣ هـ — مندثرة',
    eraEn: '1st–3rd c. AH – Extinct',
    originAr: 'حركات غالية شاذة نُسبت إلى عبد الله بن سبأ وأبي الخطاب الأسدي، أُجمع على تكفير غلوّها وخروجها عن أصول الإسلام.',
    originEn: 'Early extreme splinter groups universally condemned across Islamic traditions.',
    coreIdeasAr: [
      'التأليه أو الحلول والرجعة والتناسخ في بعض قياداتهم.',
      'إباحة المحرمات بدعوى سقوط التكاليف عن الواصلين.',
    ],
    coreIdeasEn: [
      'Claimed divinity/incarnation and antinomian suspension of Islamic law.',
    ],
    characteristicsAr: [
      'تُذكر في كتب المقالات عبرةً وتاريخياً مع إجماع الأمة على بطلانها واندثارها.',
    ],
    characteristicsEn: [
      'Preserved in heresiography purely as rejected extinct historical anomalies.',
    ],
    prominentFiguresAr: ['عبد الله بن سبأ', 'أبو الخطاب الأسدي'],
    prominentFiguresEn: ['Abdullah ibn Saba', 'Abu al-Khattab al-Asadi'],
    keyBooksAr: ['لا كتب باقية لها؛ أخبارها في كتب المقالات والتاريخ'],
    keyBooksEn: ['No extant works'],
    sourcesAr: ['مقالات الإسلاميين للأشعري', 'الفرق بين الفرق للبغدادي', 'تاريخ الطبري'],
    sourcesEn: ['Maqalat al-Islamiyyin', 'Al-Farq bayn al-Firaq', 'Tarikh al-Tabari'],
  },

  // ===================== 6. SUFISM & SUFI ORDERS =====================
  {
    id: 'early-sunni-sufism',
    categoryId: 'sufism',
    status: 'active',
    nameAr: 'التصوف السني المبكر (مدرسة الجنيد البغدادي)',
    nameEn: 'Early Sunni Sufism (Junaydi School)',
    eraAr: 'القرن ٣ هـ إلى اليوم',
    eraEn: '3rd c. AH – Present',
    originAr: 'امتداد لمدارس الزهد والتزكية والإحسان؛ تقعّد على يد إمام الطائفة أبي القاسم الجنيد البغدادي (ت ٢٩٧ هـ) والقشيري والغزالي.',
    originEn: 'Rooted in prophetic ihsan and asceticism, codified by Junayd al-Baghdadi (d. 297 AH) and Al-Qushayri.',
    coreIdeasAr: [
      'قاعدة الجنيد الجامعة: «علمنا هذا مقيّد بالكتاب والسنة، فمن لم يحفظ القرآن ولم يكتب الحديث لا يُقتدى به في هذا الأمر».',
      'تطهير القلب من الرذائل (التخلية) وتحليته بالفضائل ومراقبة الله (التحلية).',
      'مرتبة الإحسان: أن تعبد الله كأنك تراه فإن لم تكن تراه فإنه يراك.',
    ],
    coreIdeasEn: [
      'Strict adherence to Quran and Sunnah; purification of the heart (tazkiyah) and attaining ihsan.',
    ],
    characteristicsAr: [
      'ينأى عن الحلول والاتحاد والشطحات المخالفة للشريعة.',
      'كان له أثر بالغ في نشر الإسلام بالأخلاق والدعوة الهادئة في إفريقيا وآسيا.',
    ],
    characteristicsEn: [
      'Explicitly rejects incarnationism; deeply instrumental in spreading Islam across Africa and Asia.',
    ],
    prominentFiguresAr: ['الجنيد البغدادي (ت ٢٩٧ هـ)', 'الحارث المحاسبي (ت ٢٤٣ هـ)', 'أبو القاسم القشيري (ت ٤٦٥ هـ)', 'أبو حامد الغزالي (ت ٥٠٥ هـ)'],
    prominentFiguresEn: ['Junayd al-Baghdadi', 'Al-Harith al-Muhasibi', 'Al-Qushayri', 'Al-Ghazali'],
    keyBooksAr: ['الرعاية لحقوق الله للمحاسبي', 'الرسالة القشيرية للقشيري', 'إحياء علوم الدين للغزالي', 'عوارف المعارف للسهروردي'],
    keyBooksEn: ['Al-Ri’aya (Muhasibi)', 'Al-Risala al-Qushayriyya', 'Ihya Ulum al-Din (Ghazali)'],
    sourcesAr: ['الرسالة القشيرية', 'مقدمة ابن خلدون (فصل علم التصوف)', 'تاريخ المذاهب الإسلامية'],
    sourcesEn: ['Al-Risala al-Qushayriyya', 'Muqaddimat Ibn Khaldun'],
  },
  {
    id: 'qadiriyya-order',
    categoryId: 'sufism',
    status: 'active',
    nameAr: 'الطريقة القادرية',
    nameEn: 'Qadiriyya Sufi Order',
    eraAr: 'القرن ٦ هـ إلى اليوم',
    eraEn: '6th c. AH – Present',
    originAr: 'منسوبة إلى الإمام الشيخ عبد القادر الجيلاني (ت ٥٦١ هـ) ببغداد؛ وتُعد من أقدم وأوسع الطرق الصوفية انتشاراً في المشرق والمغرب وإفريقيا جنوب الصحراء.',
    originEn: 'Attributed to Shaykh Abd al-Qadir al-Jilani (d. 561 AH) in Baghdad; one of the oldest and widest global orders.',
    coreIdeasAr: [
      'الالتزام التام بالشريعة الإسلامية والفقه السني (كان مؤسسها حنبلياً ثم انتشرت بين جميع المذاهب الأربعة).',
      'التوكل، وصدق النية، وإطعام الطعام، وخدمة الفقراء، والتواضع.',
    ],
    coreIdeasEn: [
      'Firm grounding in Sunni jurisprudence, sincere reliance on Allah, charity, and humility.',
    ],
    characteristicsAr: [
      'لها زوايا عريقة في تونس (الكاف والقيروان وتونس العاصمة) وفي الجزائر ومالي والسنغال والعراق.',
    ],
    characteristicsEn: [
      'Extensive historical zawiya network across Tunisia, Maghreb, West Africa, and Iraq.',
    ],
    prominentFiguresAr: ['عبد القادر الجيلاني (ت ٥٦١ هـ)', 'الشيخ سيدي المختار الكنتي'],
    prominentFiguresEn: ['Abd al-Qadir al-Jilani'],
    keyBooksAr: ['الغنية لطالبي طريق الحق والفتح الرباني لعبد القادر الجيلاني'],
    keyBooksEn: ['Al-Ghunya li-Talibi Tariq al-Haqq', 'Al-Fath al-Rabbani'],
    sourcesAr: ['سير أعلام النبلاء للذهبي', 'قلائد الجواهر للتادفي'],
    sourcesEn: ['Siyar A’lam al-Nubala', 'Qala’id al-Jawahir'],
  },
  {
    id: 'shadhiliyya-order',
    categoryId: 'sufism',
    status: 'active',
    nameAr: 'الطريقة الشاذلية (ذات الأثر التونسي العميق)',
    nameEn: 'Shadhiliyya Sufi Order',
    eraAr: 'القرن ٧ هـ إلى اليوم',
    eraEn: '7th c. AH – Present',
    originAr: 'منسوبة إلى الإمام أبي الحسن الشاذلي (ت ٦٥٦ هـ) الذي انطلق في دعوته من بلدة شاذلة بتونس (قرب جبل زغوان وجامع الزيتونة ومقامه الشهير في تونس العاصمة) قبل أن ينتقل إلى الإسكندرية.',
    originEn: 'Founded by Imam Abu al-Hasan al-Shadhili (d. 656 AH), who began teaching in Shadhila (Tunisia) and Tunis before settling in Alexandria.',
    coreIdeasAr: [
      'عدم ترك العمل والكسْب مع تحرير القلب من التعلّق بالدنيا.',
      'أركان الذكر والزهد القلبي والرضا والشكر وحسن الظن بالله.',
      'التمسك بالكتاب والسنة وعلم الكلام الأشعري والفقه المالكي في المغرب العربي.',
    ],
    coreIdeasEn: [
      'Balanced worldly livelihood paired with inner detachment, gratitude, and strict Maliki/Ash’ari grounding.',
    ],
    characteristicsAr: [
      'أكثر الطرق الصوفية انتشاراً وتأثيراً في تونس ومصر والمغرب العربي عبر فروعها (العيساوية، العروسية، الدرقاوية، المدنية).',
    ],
    characteristicsEn: [
      'Cornerstone spiritual lineage in Tunisia, Egypt, and the Maghreb.',
    ],
    prominentFiguresAr: ['أبو الحسن الشاذلي (ت ٦٥٦ هـ)', 'أبو العباس المرسي (ت ٦٨٦ هـ)', 'ابن عطاء الله السكندري (ت ٧٠٩ هـ)', 'الإمام أحمد زروق الفاسي (ت ٨٩٩ هـ)'],
    prominentFiguresEn: ['Abu al-Hasan al-Shadhili', 'Abu al-Abbas al-Mursi', 'Ibn Ata Allah al-Iskandari'],
    keyBooksAr: ['الحكم العطائية والتنوير في إسقاط التدبير لابن عطاء الله', 'لطائف المنن', 'قواعد التصوف لأحمد زروق', 'حزب البحر للشاذلي'],
    keyBooksEn: ['Al-Hikam al-Ata’iyyah', 'Lata’if al-Minan', 'Qawa’id al-Tasawwuf (Zarruq)'],
    sourcesAr: ['درة الأسرار لابن الصباغ', 'طبقات الأولياء لابن الملقن'],
    sourcesEn: ['Durrat al-Asrar (Ibn al-Sabbagh)'],
  },
  {
    id: 'naqshbandiyya-order',
    categoryId: 'sufism',
    status: 'active',
    nameAr: 'الطريقة النقشبندية',
    nameEn: 'Naqshbandiyya Order',
    eraAr: 'القرن ٨ هـ إلى اليوم',
    eraEn: '8th c. AH – Present',
    originAr: 'نسبةً إلى الإمام بهاء الدين شاه نقشبند البخاري (ت ٧٩١ هـ)؛ انتشرت في آسيا الوسطى وتركيا والهند وبلاد الشام.',
    originEn: 'Named after Baha al-Din Naqshband of Bukhara (d. 791 AH); widespread in Central Asia, Turkey, South Asia, and the Levant.',
    coreIdeasAr: [
      'اعتماد «الذكر الخفي» (القلبي) الصامت دون رفع الصوت أو الإيقاعات.',
      'قاعدة «خلوَتْ دَرْ أنْجُمَن» (الخلوة مع الله وسط مخالطة الناس).',
    ],
    coreIdeasEn: [
      'Silent heart-based dhikr (dhikr khafi) and inward solitude amidst society.',
    ],
    characteristicsAr: [
      'تُعد من أشد الطرق تمسكاً بالوقار الشرعي والاتباع الدقيق للسنة والعقيدة الماتريدية/الأشعرية.',
    ],
    characteristicsEn: [
      'Marked by sobriety, scriptural rigor, and scholarly integration.',
    ],
    prominentFiguresAr: ['بهاء الدين نقشبند (ت ٧٩١ هـ)', 'أحمد السرهندي (ت ١٠٣٤ هـ)', 'خالد البغدادي (ت ١٢٤٢ هـ)'],
    prominentFiguresEn: ['Baha al-Din Naqshband', 'Ahmad Sirhindi', 'Khalid al-Baghdadi'],
    keyBooksAr: ['رشحات عين الحياة للكاشفي', 'المكتوبات الربانية للسرهندي'],
    keyBooksEn: ['Rashahat Ayn al-Hayat', 'Maktubat (Sirhindi)'],
    sourcesAr: ['الحدائق الوردية لعبد المجيد الخاني'],
    sourcesEn: ['Al-Hada’iq al-Wardiyya'],
  },
  {
    id: 'tijaniyya-order',
    categoryId: 'sufism',
    status: 'active',
    nameAr: 'الطريقة التجانية والرفاعية',
    nameEn: 'Tijaniyya & Rifa’iyya Orders',
    eraAr: 'الرفاعية (القرن ٦ هـ) • التجانية (القرن ١٢ هـ) إلى اليوم',
    eraEn: 'Rifa’iyya (6th c. AH) • Tijaniyya (12th c. AH)',
    originAr: 'الرفاعية نسبةً للإمام أحمد الرفاعي (ت ٥٧٨ هـ) بالعراق؛ والتجانية نسبةً للشيخ أحمد التجاني (ت ١٢٣٠ هـ) الذي نشأ بعين ماضي وتلمسان واستقر بفاس.',
    originEn: 'Rifa’iyya founded in southern Iraq; Tijaniyya founded by Ahmad al-Tijani (d. 1230 AH) across Maghreb and West Africa.',
    coreIdeasAr: [
      'الرفاعية: التواضع الشديد، خدمة الضعفاء والأيتام، ومجاهدة النفس (مع التنبيه إلى رفض الخرافات الطارئة لاحقاً).',
      'التجانية: أوراد معلومة قائمة على الاستغفار والصلاة على النبي ﷺ والتهليل، ونبذ الخلوة المنعزلة.',
    ],
    coreIdeasEn: [
      'Rifa’iyya emphasizes humility and compassion; Tijaniyya centers on disciplined litanies of istighfar, salawat, and tahlil.',
    ],
    characteristicsAr: [
      'ساهمت التجانية تاريخياً في نشر التعليم القرآني في إفريقيا الغربية (السنغال، نيجيريا، مالي، ومناطق من الجنوب التونسي والجزائر).',
    ],
    characteristicsEn: [
      'Tijaniyya strongly shaped Quranic literacy across West Africa and Maghreb.',
    ],
    prominentFiguresAr: ['أحمد الرفاعي (ت ٥٧٨ هـ)', 'أحمد التجاني (ت ١٢٣٠ هـ)'],
    prominentFiguresEn: ['Ahmad al-Rifa’i', 'Ahmad al-Tijani'],
    keyBooksAr: ['البرهان المؤيد لأحمد الرفاعي', 'جواهر المعاني وبلوغ الأماني لعلي حرازم (في التجانية)'],
    keyBooksEn: ['Al-Burhan al-Mu’ayyad', 'Jawahir al-Ma’ani'],
    sourcesAr: ['وفيات الأعيان لابن خلكان (للرفاعي)', 'جواهر المعاني (للتجاني)'],
    sourcesEn: ['Wafayat al-A’yan', 'Jawahir al-Ma’ani'],
  },

  // ===================== 7. FIQH MADHHABS (ACTIVE & EXTINCT) =====================
  {
    id: 'four-sunni-madhhabs',
    categoryId: 'fiqh_madhhabs',
    status: 'active',
    nameAr: 'المذاهب الفقهية الأربعة المتبوعة (الحنفي، المالكي، الشافعي، الحنبلي)',
    nameEn: 'The Four Surviving Sunni Madhhabs',
    eraAr: 'القرنان ٢–٣ هـ إلى اليوم',
    eraEn: '2nd–3rd c. AH – Present',
    originAr: 'المدارس الفقهية الكبرى التي استقر عليها عمل جمهور الأمة الإسلامية، وحُفظت أصولها وفروعها بالتدوين والتدريس والقضاء المتواصل.',
    originEn: 'The four codified legal schools preserving Sunni jurisprudence through continuous scholarship and teaching.',
    coreIdeasAr: [
      'الحنفي (أبو حنيفة، ت ١٥٠ هـ): الكتاب والسنة والإجماع والقياس والاستحسان والعرف.',
      'المالكي (مالك بن أنس، ت ١٧٩ هـ): تقديم عمل أهل المدينة والمصالح المرسلة وسد الذرائع.',
      'الشافعي (محمد بن إدريس الشافعي، ت ٢٠٤ هـ): أول من دوّن علم أصول الفقه؛ الالتزام المنهجي بالحديث المتصل.',
      'الحنبلي (أحمد بن حنبل، ت ٢٤١ هـ): الوقوف القوي مع النصوص المرفوعة وأقوال الصحابة وتوسيع باب الشروط.',
    ],
    coreIdeasEn: [
      'Hanafi (Qiyas & Istihsan), Maliki (Amal Ahl al-Madinah & Masalih), Shafi’i (codified Usul al-Fiqh), Hanbali (textual reports & Sahabah consensus).',
    ],
    characteristicsAr: [
      'اتفقت في الأصول الكبرى والعبادات وتنوعت في الفروع الاجتهادية المأذون فيها شرعاً.',
    ],
    characteristicsEn: [
      'United on core fundamentals while differing respectfully on interpretive secondary rulings.',
    ],
    prominentFiguresAr: ['أبو حنيفة (ت ١٥٠ هـ)', 'مالك بن أنس (ت ١٧٩ هـ)', 'الشافعي (ت ٢٠٤ هـ)', 'أحمد بن حنبل (ت ٢٤١ هـ)'],
    prominentFiguresEn: ['Abu Hanifa', 'Malik ibn Anas', 'Al-Shafi’i', 'Ahmad ibn Hanbal'],
    keyBooksAr: ['المبسوط والهداية', 'الموطأ والمدونة الكبرى', 'الأم والرسالة والمجموع', 'المغني وكشاف القناع'],
    keyBooksEn: ['Al-Mabsut', 'Al-Muwatta & Al-Mudawwanah', 'Al-Umm & Al-Risalah', 'Al-Mughni'],
    sourcesAr: ['تاريخ المذاهب الإسلامية لمحمد أبي زهرة', 'الفكر السامي في تاريخ الفقه الإسلامي للحجوي'],
    sourcesEn: ['Tarikh al-Madhahib al-Islamiyya', 'Al-Fikr al-Sami'],
  },
  {
    id: 'zahiri-madhhab',
    categoryId: 'fiqh_madhhabs',
    status: 'active',
    nameAr: 'المذهب الظاهري',
    nameEn: 'Zahiri Madhhab',
    eraAr: 'القرن ٣ هـ — ضعف انتشاره وبقي تراثه ومؤيدوه الأفراد',
    eraEn: '3rd c. AH – Largely historical with lasting scholarly influence',
    originAr: 'أسسه الإمام داود بن علي الأصبهاني الظاهري (ت ٢٧٠ هـ) في بغداد، ثم جدّده وحرّر أصوله الإمام ابن حزم الأندلسي (ت ٤٥٦ هـ).',
    originEn: 'Founded by Dawud al-Zahiri (d. 270 AH) and rigorously systematized by Ibn Hazm (d. 456 AH).',
    coreIdeasAr: [
      'الاعتماد الحصري على ظاهر القرآن والسنة والإجماع المتيقّن (إجماع الصحابة).',
      'نفي القياس الفقهي والرأي والاستحسان والمصالح المرسلة.',
    ],
    coreIdeasEn: [
      'Strict adherence to literal Quran, Sunnah, and Sahabah consensus; rejection of analogical Qiyas.',
    ],
    characteristicsAr: [
      'خلف موسوعة فقهية مقارنة جليلة هي «المحلّى بالآثار» لا يستغني عنها أي فقيه أو باحث في الفقه المقارن.',
    ],
    characteristicsEn: [
      'Left behind the landmark comparative encyclopedia Al-Muhalla.',
    ],
    prominentFiguresAr: ['داود الظاهري (ت ٢٧٠ هـ)', 'ابن حزم الأندلسي (ت ٤٥٦ هـ)'],
    prominentFiguresEn: ['Dawud al-Zahiri', 'Ibn Hazm al-Andalusi'],
    keyBooksAr: ['المحلّى بالآثار لابن حزم', 'الإحكام في أصول الأحكام لابن حزم'],
    keyBooksEn: ['Al-Muhalla', 'Al-Ihkam fi Usul al-Ahkam'],
    sourcesAr: ['مقدمة ابن خلدون', 'تاريخ المذاهب الإسلامية لمحمد أبي زهرة'],
    sourcesEn: ['Muqaddimat Ibn Khaldun', 'Tarikh al-Madhahib'],
  },
  {
    id: 'extinct-fiqh-madhhabs',
    categoryId: 'fiqh_madhhabs',
    status: 'extinct',
    nameAr: 'المذاهب الفقهية السنية المندثرة (الأوزاعي، الليثي، الثوري، الجريري)',
    nameEn: 'Extinct Sunni Fiqh Schools (Awza’i, Laythi, Thawri, Jariri)',
    eraAr: 'القرنان ٢–٥ هـ — اندثرت عملياً (وتُحفظ آراؤها في كتب الفقه المقارن)',
    eraEn: '2nd–5th c. AH – Extinct in practice',
    originAr: 'مدارس فقهية سنية عظيمة عاصرت الأئمة الأربعة وكان لها أتباع وقضاة في الشام ومصر والعراق والأندلس، ثم تلاشت لضعف التدوين من تلاميذها أو لغلبة المذاهب الأربعة عليها.',
    originEn: 'Major Sunni legal schools that rivaled the four schools before fading due to less institutional codification.',
    coreIdeasAr: [
      'الأوزاعي (ت ١٥٧ هـ): ساد الشام والأندلس قرابة قرن قبل انتقال الأندلس للمالكي والشام للشافعي.',
      'الليث بن سعد (ت ١٧٥ هـ): إمام مصر؛ قال عنه الشافعي: «الليث أفقه من مالك إلا أن أصحابه لم يقوموا به».',
      'سفيان الثوري (ت ١٦١ هـ): إمام أهل الكوفة في الحديث والورع والفقه؛ اندثر مذهبه بالقرن ٤ هـ.',
      'الجريري (ابن جرير الطبري، ت ٣١٠ هـ): المفسر والمؤرخ والفقيه المجتهد المطلق؛ استمر مذهبه في بغداد حتى القرن ٥ هـ.',
    ],
    coreIdeasEn: [
      'Awza’i prevailed in Levant/Andalusia; Layth ibn Sa’d in Egypt; Thawri in Kufa; Jariri (al-Tabari) in Baghdad.',
    ],
    characteristicsAr: [
      'تؤكد كتب الخلاف العالي (كالمغني والمجموع وبداية المجتهد) أن هذه المذاهب محفوظة أقوالها في مسائل الإجماع والخلاف.',
    ],
    characteristicsEn: [
      'Their rulings remain carefully recorded in major comparative fiqh encyclopedias.',
    ],
    prominentFiguresAr: ['عبد الرحمن الأوزاعي (ت ١٥٧ هـ)', 'سفيان الثوري (ت ١٦١ هـ)', 'الليث بن سعد (ت ١٧٥ هـ)', 'محمد بن جرير الطبري (ت ٣١٠ هـ)'],
    prominentFiguresEn: ['Al-Awza’i', 'Sufyan al-Thawri', 'Al-Layth ibn Sa’d', 'Al-Tabari'],
    keyBooksAr: ['اختلاف الفقهاء لابن جرير الطبري', 'آراؤهم مبثوثة في المغني لابن قدامة والمجموع للنووي وبداية المجتهد لابن رشد'],
    keyBooksEn: ['Ikhtilaf al-Fuqaha (Al-Tabari)', 'Cited in Al-Mughni, Al-Majmu’, and Bidayat al-Mujtahid'],
    sourcesAr: ['سير أعلام النبلاء للذهبي', 'مقدمة ابن خلدون', 'تاريخ المذاهب الإسلامية لمحمد أبي زهرة', 'الفكر السامي للحجوي'],
    sourcesEn: ['Siyar A’lam al-Nubala', 'Muqaddimat Ibn Khaldun', 'Tarikh al-Madhahib'],
  },
];

export function filterIslamicSects(
  sects: IslamicSectEntry[],
  categoryId: SectCategoryId | 'all',
  status: SectStatus | 'all',
  query: string
): IslamicSectEntry[] {
  const q = query.trim().toLowerCase();
  return sects.filter((s) => {
    if (categoryId !== 'all' && s.categoryId !== categoryId) return false;
    if (status !== 'all' && s.status !== status) return false;
    if (!q) return true;
    const hay = [
      s.nameAr,
      s.nameEn,
      s.originAr,
      s.originEn,
      s.eraAr,
      ...s.coreIdeasAr,
      ...s.characteristicsAr,
      ...s.prominentFiguresAr,
      ...s.keyBooksAr,
      ...s.sourcesAr,
      ...(s.subGroupsAr || []),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}
