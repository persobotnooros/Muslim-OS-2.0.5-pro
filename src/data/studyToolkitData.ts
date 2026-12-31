import type { MatnId } from './mutunData';

export type RoadmapLevel = 'beginner' | 'intermediate' | 'advanced';
export type FawaidCategory = 'fiqh' | 'tafsir' | 'aqidah' | 'hadith' | 'nahw' | 'tajweed' | 'other';

export interface GraduatedMatnItem {
  id: string;
  disciplineAr: string;
  disciplineEn: string;
  level: RoadmapLevel;
  titleAr: string;
  titleEn: string;
  authorAr: string;
  summaryAr: string;
  summaryEn: string;
  builtInMatnId?: MatnId;
  builtInTab?: 'tajweed' | 'mutun' | 'nahw' | 'fiqh' | 'aqidah' | 'knowledge';
}

export const GRADUATED_MUTUN_ROADMAP: GraduatedMatnItem[] = [
  // التجويد والقراءات
  {
    id: 'rm-tuhfah',
    disciplineAr: 'التجويد والقراءات',
    disciplineEn: 'Tajweed & Qira’at',
    level: 'beginner',
    titleAr: 'تحفة الأطفال (61 بيتاً)',
    titleEn: 'Tuhfat al-Atfal (61 verses)',
    authorAr: 'الشيخ سليمان الجمزوري',
    summaryAr: 'أول متن للمبتدئ في النون الساكنة والميم الساكنة والمدود.',
    summaryEn: 'Foundational poem covering Nun/Mim Sakinah and elongation.',
    builtInMatnId: 'tuhfah',
  },
  {
    id: 'rm-jazariyyah',
    disciplineAr: 'التجويد والقراءات',
    disciplineEn: 'Tajweed & Qira’at',
    level: 'intermediate',
    titleAr: 'المقدمة الجزرية (109 أبيات)',
    titleEn: 'Al-Muqaddimah al-Jazariyyah (109 verses)',
    authorAr: 'الإمام محمد بن الجزري',
    summaryAr: 'مخارج الحروف وصفاتها والوقف والابتداء والمقطوع والموصول.',
    summaryEn: 'Core treatise on articulation points, attributes, and pauses.',
    builtInMatnId: 'jazariyyah',
  },
  {
    id: 'rm-shatibiyyah',
    disciplineAr: 'التجويد والقراءات',
    disciplineEn: 'Tajweed & Qira’at',
    level: 'advanced',
    titleAr: 'الشاطبية والدرة وطيبة النشر',
    titleEn: 'Al-Shatibiyyah, Durrah & Tayyibah',
    authorAr: 'الإمام الشاطبي / ابن الجزري',
    summaryAr: 'متون القراءات السبع والثلاث المتممة والعشر الكبرى كاملة في خزانة التطبيق.',
    summaryEn: 'Complete classical corpora for the 7 and 10 Qira’at.',
    builtInMatnId: 'shatibiyyah',
  },
  // العقيدة
  {
    id: 'rm-usul-3',
    disciplineAr: 'العقيدة الإسلامية',
    disciplineEn: 'Islamic Creed (Aqidah)',
    level: 'beginner',
    titleAr: 'الأصول الثلاثة والقواعد الأربع',
    titleEn: 'The Three Fundamental Principles',
    authorAr: 'متون تأسيسية مختصرة',
    summaryAr: 'معرفة العبد ربه ودينه ونبيه ﷺ، وتأسيس توحيد العبادة بلغة ميسرة.',
    summaryEn: 'Concise primer on knowing Allah, Islam, and the Prophet ﷺ.',
    builtInTab: 'aqidah',
  },
  {
    id: 'rm-wasitiyyah',
    disciplineAr: 'العقيدة الإسلامية',
    disciplineEn: 'Islamic Creed (Aqidah)',
    level: 'intermediate',
    titleAr: 'العقيدة الواسطية والطحاوية',
    titleEn: 'Al-Wasitiyyah & Al-Tahawiyyah',
    authorAr: 'الإمام الطحاوي / ابن تيمية',
    summaryAr: 'قواعد الأسماء والصفات والقدر واليوم الآخر وموقف أهل السنة من الصحابة.',
    summaryEn: 'Balanced overview of Divine Names, Qadar, and creed foundations.',
    builtInTab: 'aqidah',
  },
  {
    id: 'rm-maarij',
    disciplineAr: 'العقيدة الإسلامية',
    disciplineEn: 'Islamic Creed (Aqidah)',
    level: 'advanced',
    titleAr: 'معارج القبول وشرح الطحاوية لابن أبي العز',
    titleEn: 'Ma’arij al-Qabul & Sharh al-Tahawiyyah',
    authorAr: 'ابن أبي العز / حافظ الحكمي',
    summaryAr: 'دراسة استدلالية معمقة لأصول الدين والرد على الشبهات بأدلة الكتاب والسنة.',
    summaryEn: 'In-depth analytical study of classical Sunni theology.',
    builtInTab: 'aqidah',
  },
  // الحديث
  {
    id: 'rm-arbain',
    disciplineAr: 'الحديث الشريف',
    disciplineEn: 'Hadith Sciences',
    level: 'beginner',
    titleAr: 'الأربعون النووية',
    titleEn: 'Forty Hadith of al-Nawawi',
    authorAr: 'الإمام يحيى بن شرف النووي',
    summaryAr: 'أجمع الأحاديث التي يدور عليها الإسلام في النية والإيمان والأخلاق والمعاملات.',
    summaryEn: 'Core prophetic narrations forming the pillars of Islamic practice.',
    builtInTab: 'knowledge',
  },
  {
    id: 'rm-umdat-ahkam',
    disciplineAr: 'الحديث الشريف',
    disciplineEn: 'Hadith Sciences',
    level: 'intermediate',
    titleAr: 'عمدة الأحكام من كلام خير الأنام',
    titleEn: 'Umdat al-Ahkam',
    authorAr: 'الحافظ عبد الغني المقدسي',
    summaryAr: 'أحاديث الأحكام المتفق عليها بين البخاري ومسلم مرتبة على أبواب الفقه.',
    summaryEn: 'Agreed-upon legal hadiths arranged by Fiqh chapters.',
    builtInTab: 'knowledge',
  },
  {
    id: 'rm-bulugh',
    disciplineAr: 'الحديث الشريف',
    disciplineEn: 'Hadith Sciences',
    level: 'advanced',
    titleAr: 'بلوغ المرام من أدلة الأحكام',
    titleEn: 'Bulugh al-Maram',
    authorAr: 'الحافظ ابن حجر العسقلاني',
    summaryAr: 'استنباط أدلة الأحكام الفقهية مع بيان درجات الأحاديث ومواطن الخلاف.',
    summaryEn: 'Comprehensive proof-text compendium with grading notes.',
    builtInTab: 'knowledge',
  },
  // الفقه
  {
    id: 'rm-fiqh-b',
    disciplineAr: 'الفقه المقارن',
    disciplineEn: 'Comparative Fiqh',
    level: 'beginner',
    titleAr: 'متن أبي شجاع / متن ابن عاشر',
    titleEn: 'Matn Abi Shuja / Ibn Ashir',
    authorAr: 'أبو شجاع الأصفهاني / ابن عاشر',
    summaryAr: 'مدخل عملي مختصر لأبواب الطهارة والصلاة والزكاة والصيام والحج.',
    summaryEn: 'Practical beginner handbook for core acts of worship.',
    builtInTab: 'fiqh',
  },
  {
    id: 'rm-fiqh-i',
    disciplineAr: 'الفقه المقارن',
    disciplineEn: 'Comparative Fiqh',
    level: 'intermediate',
    titleAr: 'عمدة الفقه / رسالة ابن أبي زيد القيرواني',
    titleEn: 'Umdat al-Fiqh / Risalat al-Qayrawani',
    authorAr: 'ابن قدامة / ابن أبي زيد القيرواني',
    summaryAr: 'تأصيل مسائل العبادات والمعاملات والنكاح والفرائض.',
    summaryEn: 'Intermediate study linking rulings with clear scriptural evidence.',
    builtInTab: 'fiqh',
  },
  {
    id: 'rm-fiqh-a',
    disciplineAr: 'الفقه المقارن',
    disciplineEn: 'Comparative Fiqh',
    level: 'advanced',
    titleAr: 'المغني / بداية المجتهد',
    titleEn: 'Al-Mughni / Bidayat al-Mujtahid',
    authorAr: 'ابن قدامة / ابن رشد الحفيد',
    summaryAr: 'فقه الخلاف المقارن ومناقشة مدارك الأئمة المجتهدين.',
    summaryEn: 'Advanced comparative jurisprudence across classical schools.',
    builtInTab: 'fiqh',
  },
  // اللغة والنحو
  {
    id: 'rm-ajurrumiyyah',
    disciplineAr: 'النحو واللغة العربية',
    disciplineEn: 'Arabic Grammar',
    level: 'beginner',
    titleAr: 'متن الآجرومية (كامل في التطبيق)',
    titleEn: 'Al-Ajurrumiyyah (Built-in)',
    authorAr: 'الإمام ابن آجروم الصنهاجي',
    summaryAr: 'أبواب الإعراب والبناء والمرفوعات والمنصوبات والمجرورات.',
    summaryEn: 'The gold-standard primer for Arabic syntax.',
    builtInTab: 'nahw',
  },
  {
    id: 'rm-qatr',
    disciplineAr: 'النحو واللغة العربية',
    disciplineEn: 'Arabic Grammar',
    level: 'intermediate',
    titleAr: 'متممة الآجرومية وقطر الندى',
    titleEn: 'Mutammimah & Qatr al-Nada',
    authorAr: 'الحطاب / ابن هشام الأنصاري',
    summaryAr: 'توسيع القواعد النحوية وتطبيقات الإعراب القرآني.',
    summaryEn: 'Expanding foundational grammar into applied Quranic analysis.',
    builtInTab: 'nahw',
  },
  {
    id: 'rm-alfiyyah',
    disciplineAr: 'النحو واللغة العربية',
    disciplineEn: 'Arabic Grammar',
    level: 'advanced',
    titleAr: 'ألفية ابن مالك (الخلاصة)',
    titleEn: 'Alfiyyah of Ibn Malik',
    authorAr: 'الإمام جمال الدين بن مالك',
    summaryAr: 'ألف بيت جامعة لأصول النحو والصرف للمتخصصين.',
    summaryEn: 'Classic 1,000-verse synthesis of Arabic grammar & morphology.',
    builtInTab: 'nahw',
  },
];

export interface FlashcardItem {
  id: string;
  category: FawaidCategory;
  frontAr: string;
  frontEn: string;
  backAr: string;
  backEn: string;
  sourceAr: string;
  /** Spaced repetition metadata */
  intervalDays: number;
  ease: number;
  reps: number;
  dueDate: string; // YYYY-MM-DD
}

export function getTodayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function addDaysIso(baseIso: string, days: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function scheduleNextReview(
  card: FlashcardItem,
  rating: 'again' | 'hard' | 'good' | 'easy',
  todayIso = getTodayIso()
): FlashcardItem {
  let { intervalDays, ease, reps } = card;
  if (rating === 'again') {
    reps = 0;
    intervalDays = 0;
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === 'hard') {
    intervalDays = Math.max(1, Math.round(intervalDays === 0 ? 1 : intervalDays * 1.2));
    ease = Math.max(1.3, ease - 0.15);
    reps += 1;
  } else if (rating === 'good') {
    if (reps === 0) intervalDays = 1;
    else if (reps === 1) intervalDays = 3;
    else intervalDays = Math.max(2, Math.round(intervalDays * ease));
    reps += 1;
  } else {
    if (reps === 0) intervalDays = 4;
    else intervalDays = Math.max(4, Math.round(intervalDays * ease * 1.3));
    ease = Math.min(3.0, ease + 0.15);
    reps += 1;
  }
  return {
    ...card,
    intervalDays,
    ease: Number(ease.toFixed(2)),
    reps,
    dueDate: addDaysIso(todayIso, intervalDays),
  };
}

export const INITIAL_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-tuhfah-1',
    category: 'tajweed',
    frontAr: 'أكمل بيت التحفة: لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ ...',
    frontEn: 'Complete Tuhfah: For Noon Sakinah and Tanwin...',
    backAr: 'أَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي: الإظهار، الإدغام (بقسميه)، الإقلاب، الإخفاء.',
    backEn: 'Four rules: Izhar, Idgham (with/without ghunnah), Iqlab, and Ikhfa.',
    sourceAr: 'تحفة الأطفال — الجمزوري',
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueDate: '2020-01-01',
  },
  {
    id: 'fc-jazari-1',
    category: 'tajweed',
    frontAr: 'ما عدد مخارج الحروف عند الإمام ابن الجزري ود. أيمن سويد؟',
    frontEn: 'How many specific Makharij per Ibn al-Jazari & Dr. Suwayd?',
    backAr: 'سبعة عشر (17) مخرجاً على الذي يختاره من اختبر، موزعة على 5 مخارج عامة (الجوف، الحلق، اللسان، الشفتان، الخيشوم).',
    backEn: '17 specific exits grouped under 5 major regions.',
    sourceAr: 'المقدمة الجزرية — باب مخارج الحروف',
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueDate: '2020-01-01',
  },
  {
    id: 'fc-aqidah-1',
    category: 'aqidah',
    frontAr: 'ما هي شروط كلمة التوحيد «لا إله إلا الله» السبعة؟',
    frontEn: 'List the 7 conditions of “La ilaha illa Allah”.',
    backAr: 'العلم، اليقين، القبول، الانقياد، الصدق، الإخلاص، والمحبة.',
    backEn: 'Knowledge, certainty, acceptance, submission, truthfulness, sincerity, love.',
    sourceAr: 'معارج القبول — حافظ الحكمي',
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueDate: '2020-01-01',
  },
  {
    id: 'fc-aqidah-2',
    category: 'aqidah',
    frontAr: 'ما مراتب الإيمان بالقدر الأربع؟',
    frontEn: 'What are the 4 levels of Qadar?',
    backAr: 'العلم السابق، الكتابة في اللوح المحفوظ، المشيئة النافذة، والخلق.',
    backEn: 'Knowledge, Writing, Will, and Creation.',
    sourceAr: 'أركان الإيمان — شرح الطحاوية',
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueDate: '2020-01-01',
  },
  {
    id: 'fc-hadith-1',
    category: 'hadith',
    frontAr: 'حديث جبريل: ما أركان الإيمان الستة؟',
    frontEn: 'Hadith of Jibril: What are the 6 pillars of Iman?',
    backAr: 'أن تؤمن بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، وتؤمن بالقدر خيره وشره.',
    backEn: 'Allah, angels, books, messengers, Last Day, and decree (good and bad).',
    sourceAr: 'صحيح مسلم (رقم 8)',
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueDate: '2020-01-01',
  },
  {
    id: 'fc-fiqh-1',
    category: 'fiqh',
    frontAr: 'ما الفروض المقدّرة في كتاب الله تعالى للمواريث؟',
    frontEn: 'What are the 6 Quranic fixed inheritance shares?',
    backAr: 'النصف (1/2)، الربع (1/4)، الثمن (1/8)، الثلثان (2/3)، الثلث (1/3)، السدس (1/6).',
    backEn: '1/2, 1/4, 1/8, 2/3, 1/3, and 1/6.',
    sourceAr: 'سورة النساء: الآيات 11–12 و176',
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueDate: '2020-01-01',
  },
  {
    id: 'fc-fiqh-2',
    category: 'fiqh',
    frontAr: 'ما مقدار نصاب الذهب والفضة والقدر الواجب في زكاتهما؟',
    frontEn: 'What is the Nisab and rate for gold & silver Zakat?',
    backAr: 'الذهب: 20 مثقالاً (≈ 85 جم عيار 24)، الفضة: 200 درهم (≈ 595 جم)، والمقدار الواجب ربع العُشر (2.5%) بعد تمام الحول.',
    backEn: 'Gold ~85g, Silver ~595g; rate is 2.5% after one lunar year.',
    sourceAr: 'صحيح البخاري (1454) ومسلم (979)',
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueDate: '2020-01-01',
  },
  {
    id: 'fc-nahw-1',
    category: 'nahw',
    frontAr: 'ما علامات الاسم في متن الآجرومية؟',
    frontEn: 'Signs of a noun (Ism) in Al-Ajurrumiyyah?',
    backAr: 'يُعرف بالخفض، والتنوين، ودخول الألف واللام، وحروف الخفض (ومنها حروف القسم).',
    backEn: 'Genitive case (Khafd), Tanwin, Al-, and prepositions.',
    sourceAr: 'متن الآجرومية — باب الكلام',
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueDate: '2020-01-01',
  },
];

export const FAWAID_CATEGORIES: Array<{ id: FawaidCategory; labelAr: string; labelEn: string }> = [
  { id: 'fiqh', labelAr: 'فقه', labelEn: 'Fiqh' },
  { id: 'tafsir', labelAr: 'تفسير', labelEn: 'Tafsir' },
  { id: 'aqidah', labelAr: 'عقيدة', labelEn: 'Aqidah' },
  { id: 'hadith', labelAr: 'حديث', labelEn: 'Hadith' },
  { id: 'nahw', labelAr: 'لغة ونحو', labelEn: 'Language & Grammar' },
  { id: 'tajweed', labelAr: 'تجويد وقراءات', labelEn: 'Tajweed & Qira’at' },
  { id: 'other', labelAr: 'متفرقات', labelEn: 'General' },
];

export interface FawaidNote {
  id: string;
  title: string;
  category: FawaidCategory;
  body: string;
  source: string;
  pinned: boolean;
  createdAt: string;
}
