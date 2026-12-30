export interface MadhhabOption {
  id: 'hanafi' | 'maliki' | 'shafii' | 'hanbali' | 'jafari' | 'general';
  nameEn: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
}

export const MADHHABS: MadhhabOption[] = [
  {
    id: 'general',
    nameEn: 'General Islamic / No Specific Madhhab',
    nameAr: 'عام / بدون مذهب معين',
    description: 'Follows general authentic consensus and Quran/Sunnah without restricting to a single school.',
    descriptionAr: 'يتبع الإجماع الصحيح والقرآن والسنة دون التقيّد بمذهب واحد بعينه.',
  },
  {
    id: 'hanafi',
    nameEn: 'Hanafi School',
    nameAr: 'المذهب الحنفي',
    description: 'Founded by Imam Abu Hanifa. Emphasizes Ray (reasoned opinion) and extensive juristic preference (Istihsan).',
    descriptionAr: 'مذهب الإمام أبي حنيفة النعمان. يتميز بالاعتماد على الرأي والقياس والاستحسان.',
  },
  {
    id: 'maliki',
    nameEn: 'Maliki School',
    nameAr: 'المذهب المالكي',
    description: 'Founded by Imam Malik. Emphasizes the practice of the people of Medina (Amal Ahl al-Madinah).',
    descriptionAr: 'مذهب الإمام مالك بن أنس. يعتمد على عمل أهل المدينة والمصالح المرسلة.',
  },
  {
    id: 'shafii',
    nameEn: 'Shafi\'i School',
    nameAr: 'المذهب الشافعي',
    description: 'Founded by Imam Al-Shafi\'i. Strong emphasis on systematic legal theory (Usul al-Fiqh) and Hadith.',
    descriptionAr: 'مذهب الإمام محمد بن إدريس الشافعي. مؤسس علم أصول الفقه والالتزام المنهجي بالحديث.',
  },
  {
    id: 'hanbali',
    nameEn: 'Hanbali School',
    nameAr: 'المذهب الحنبلي',
    description: 'Founded by Imam Ahmad ibn Hanbal. Strict reliance on Quran, Sunnah, Sahabah statements, and hadith.',
    descriptionAr: 'مذهب الإمام أحمد بن حنبل. يعتمد بشدة على النصوص من القرآن والسنة وأقوال الصحابة.',
  },
  {
    id: 'jafari',
    nameEn: 'Twelver Ja\'fari School',
    nameAr: 'المذهب الجعفري الاثنا عشري',
    description: 'Twelver Shia jurisprudence based on the teachings of Ja\'far al-Sadiq and the Ahl al-Bayt.',
    descriptionAr: 'الفقه الجعفري الاثنا عشري المستند إلى تعاليم الإمام جعفر الصادق وأهل البيت.',
  },
];

export interface CityOption {
  name: string;
  nameAr: string;
  lat: number;
  lng: number;
  timezone: string;
}

export const CITIES: CityOption[] = [
  { name: 'Mecca, Saudi Arabia', nameAr: 'مكة المكرمة، السعودية', lat: 21.3891, lng: 39.8579, timezone: 'Asia/Riyadh' },
  { name: 'Tunis, Tunisia', nameAr: 'تونس، تونس', lat: 36.8065, lng: 10.1815, timezone: 'Africa/Tunis' },
  { name: 'Cairo, Egypt', nameAr: 'القاهرة، مصر', lat: 30.0444, lng: 31.2357, timezone: 'Africa/Cairo' },
  { name: 'Dubai, UAE', nameAr: 'دبي، الإمارات', lat: 25.2048, lng: 55.2708, timezone: 'Asia/Dubai' },
  { name: 'London, UK', nameAr: 'لندن، المملكة المتحدة', lat: 51.5074, lng: -0.1278, timezone: 'Europe/London' },
  { name: 'New York, USA', nameAr: 'نيويورك، الولايات المتحدة', lat: 40.7128, lng: -74.0060, timezone: 'America/New_York' },
  { name: 'Istanbul, Turkey', nameAr: 'إسطنبول، تركيا', lat: 41.0082, lng: 28.9784, timezone: 'Europe/Istanbul' },
];

export interface SurahItem {
  number: number;
  name: string;
  arabic: string;
  ayat: number;
  revelation: 'Meccan' | 'Medinan';
  revelationAr: string;
}

export const SURAHS: SurahItem[] = [
  { number: 1, name: 'Al-Fatihah', arabic: 'الفاتحة', ayat: 7, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 2, name: 'Al-Baqarah', arabic: 'البقرة', ayat: 286, revelation: 'Medinan', revelationAr: 'مدنية' },
  { number: 3, name: 'Ali \'Imran', arabic: 'آل عمران', ayat: 200, revelation: 'Medinan', revelationAr: 'مدنية' },
  { number: 4, name: 'An-Nisa\'', arabic: 'النساء', ayat: 176, revelation: 'Medinan', revelationAr: 'مدنية' },
  { number: 5, name: 'Al-Ma\'idah', arabic: 'المائدة', ayat: 120, revelation: 'Medinan', revelationAr: 'مدنية' },
  { number: 6, name: 'Al-An\'am', arabic: 'الأنعام', ayat: 165, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 7, name: 'Al-A\'raf', arabic: 'الأعراف', ayat: 206, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 18, name: 'Al-Kahf', arabic: 'الكهف', ayat: 110, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 36, name: 'Ya-Sin', arabic: 'يس', ayat: 83, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 55, name: 'Ar-Rahman', arabic: 'الرحمن', ayat: 78, revelation: 'Medinan', revelationAr: 'مدنية' },
  { number: 56, name: 'Al-Waqi\'ah', arabic: 'الواقعة', ayat: 96, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 67, name: 'Al-Mulk', arabic: 'الملك', ayat: 30, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 112, name: 'Al-Ikhlas', arabic: 'الإخلاص', ayat: 4, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 113, name: 'Al-Falaq', arabic: 'الفلق', ayat: 5, revelation: 'Meccan', revelationAr: 'مكية' },
  { number: 114, name: 'An-Nas', arabic: 'الناس', ayat: 6, revelation: 'Meccan', revelationAr: 'مكية' },
];

export const SAMPLE_ADHKAR = [
  {
    id: 1,
    category: 'morning',
    categoryAr: 'أذكار الصباح',
    titleEn: 'Ayat al-Kursi',
    titleAr: 'آية الكرسي',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ...',
    translation: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep...',
    benefitAr: 'من قرأها حين يصبح أُجير من الجن حتى يمسي، ومن قرأها حين يمسي أُجير منهم حتى يصبح.',
    source: 'Sahih Al-Bukhari / Muslim',
    sourceAr: 'صحيح البخاري / مسلم',
    count: 1,
  },
  {
    id: 2,
    category: 'morning',
    categoryAr: 'أذكار الصباح',
    titleEn: 'Sayyid al-Istighfar',
    titleAr: 'سيد الاستغفار',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ...',
    translation: 'O Allah, You are my Lord, there is no deity except You. You created me and I am your servant...',
    benefitAr: 'من قالها موقناً بها في الصباح فمات من يومه دخل الجنة، وكذلك في المساء.',
    source: 'Sahih Al-Bukhari (No. 6306)',
    sourceAr: 'صحيح البخاري (رقم 6306)',
    count: 1,
  },
  {
    id: 3,
    category: 'evening',
    categoryAr: 'أذكار المساء',
    titleEn: 'Subhan Allah wa Bihamdihi',
    titleAr: 'سبحان الله وبحمده',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ',
    translation: 'Glory be to Allah and praise be to Him, by the weight of His creation, the pleasure of His Self, the weight of His Throne, and the ink of His words.',
    benefitAr: 'تُقال ثلاث مرات صباحاً، وهي من أعظم الأذكار أجراً.',
    source: 'Sahih Muslim (No. 2726)',
    sourceAr: 'صحيح مسلم (رقم 2726)',
    count: 3,
  },
];

export const SAMPLE_HADITHS = [
  {
    id: 1,
    collection: 'Sahih al-Bukhari',
    collectionAr: 'صحيح البخاري',
    number: 1,
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    translation: 'Actions are but by intention and every man shall have but what he intended.',
    explanationAr: 'أصل عظيم في الإسلام يدل على أن قبول الأعمال وثوابها مرتبط بإخلاص النية لله تعالى.',
    grade: 'Sahih (Authentic)',
    gradeAr: 'صحيح',
  },
  {
    id: 2,
    collection: 'Sahih Muslim',
    collectionAr: 'صحيح مسلم',
    number: 2564,
    arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
    translation: 'Whoever travels a path in search of knowledge, Allah will make easy for him a path to Paradise.',
    explanationAr: 'بشارة عظيمة لطالب العلم الشرعي والنافع بأن الله ييسر له طريق الخير والجنة.',
    grade: 'Sahih (Authentic)',
    gradeAr: 'صحيح',
  },
  {
    id: 3,
    collection: 'Sunan al-Tirmidhi',
    collectionAr: 'سنن الترمذي',
    number: 2516,
    arabic: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',
    translation: 'Fear Allah wherever you are, follow up a bad deed with a good deed it will wipe it out, and behave toward people with good character.',
    explanationAr: 'وصية نبوية جامعة تجمع بين تقوى الله في السر والعلن، والتوبة، وحسن التعامل مع الناس.',
    grade: 'Hasan (Good)',
    gradeAr: 'حسن',
  },
];

export const ISLAMIC_OCCASIONS = [
  {
    name: 'Ramadan 1447 AH',
    nameAr: 'رمضان ١٤٤٧ هـ',
    date: 'March 1, 2026 (approx)',
    dateAr: '1 مارس 2026 (تقريباً)',
    description: 'The blessed month of fasting, Quran, and spiritual reflection.',
    descriptionAr: 'شهر الصيام المبارك وتلاوة القرآن والتزكية الروحية.',
  },
  {
    name: 'Eid al-Fitr',
    nameAr: 'عيد الفطر المبارك',
    date: 'March 30, 2026',
    dateAr: '30 مارس 2026',
    description: 'Celebration of breaking the fast after Ramadan.',
    descriptionAr: 'فرحة إتمام صيام شهر رمضان المبارك وزكاة الفطر.',
  },
  {
    name: 'Day of Arafah',
    nameAr: 'يوم عرفة',
    date: 'May 28, 2026',
    dateAr: '28 مايو 2026',
    description: 'Pivotal day of Hajj; fasting expiates past and coming year sins.',
    descriptionAr: 'أعظم أيام الحج؛ صيامه يكفّر ذنوب سنة ماضية وسنة قادمة.',
  },
  {
    name: 'Eid al-Adha',
    nameAr: 'عيد الأضحى المبارك',
    date: 'May 29, 2026',
    dateAr: '29 مايو 2026',
    description: 'The Festival of Sacrifice commemorating Prophet Ibrahim’s devotion.',
    descriptionAr: 'عيد التضحية إحياءً لسنّة نبي الله إبراهيم عليه السلام.',
  },
  {
    name: 'Islamic New Year (1448 AH)',
    nameAr: 'رأس السنة الهجرية ١٤٤٨ هـ',
    date: 'June 18, 2026',
    dateAr: '18 يونيو 2026',
    description: 'Marking the migration (Hijrah) of Prophet Muhammad (PBUH).',
    descriptionAr: 'ذكرى الهجرة النبوية الشريفة من مكة إلى المدينة.',
  },
  {
    name: 'Ashura',
    nameAr: 'يوم عاشوراء',
    date: 'June 27, 2026',
    dateAr: '27 يونيو 2026',
    description: '10th of Muharram; recommended day of fasting.',
    descriptionAr: 'العاشر من شهر محرم؛ يوم يستحب صيامه شكراً لله.',
  },
];

export const DHIKR_OPTIONS = [
  { id: 'subhanallah', labelEn: 'SubhanAllah (سبحان الله)', shortEn: 'SubhanAllah', labelAr: 'سبحان الله', shortAr: 'سبحان الله' },
  { id: 'alhamdulillah', labelEn: 'Alhamdulillah (الحمد لله)', shortEn: 'Alhamdulillah', labelAr: 'الحمد لله', shortAr: 'الحمد لله' },
  { id: 'allahuakbar', labelEn: 'Allahu Akbar (الله أكبر)', shortEn: 'Allahu Akbar', labelAr: 'الله أكبر', shortAr: 'الله أكبر' },
];

export const DAILY_PRAYER_SCHEDULE = [
  { key: 'fajr', nameEn: 'Fajr', nameAr: 'الفجر', timeEn: '05:15 AM', timeAr: '05:15 ص' },
  { key: 'sunrise', nameEn: 'Sunrise', nameAr: 'الشروق', timeEn: '06:42 AM', timeAr: '06:42 ص' },
  { key: 'dhuhr', nameEn: 'Dhuhr', nameAr: 'الظهر', timeEn: '12:20 PM', timeAr: '12:20 م' },
  { key: 'asr', nameEn: 'Asr', nameAr: 'العصر', timeEn: '03:15 PM', timeAr: '03:15 م' },
  { key: 'maghrib', nameEn: 'Maghrib', nameAr: 'المغرب', timeEn: '05:55 PM', timeAr: '05:55 م' },
  { key: 'isha', nameEn: 'Isha', nameAr: 'العشاء', timeEn: '07:18 PM', timeAr: '07:18 م' },
];

export const RECOMMENDED_FASTING_DAYS = [
  { labelEn: 'Mondays and Thursdays', labelAr: 'الإثنين والخميس من كل أسبوع', tagEn: 'Sunnah', tagAr: 'سُنّة' },
  { labelEn: 'White Days (13th, 14th, 15th Hijri)', labelAr: 'الأيام البيض (13 و14 و15 هـ)', tagEn: 'Recommended', tagAr: 'مستحب' },
  { labelEn: 'Six Days of Shawwal', labelAr: 'ستة أيام من شوال', tagEn: 'Post-Ramadan', tagAr: 'بعد رمضان' },
  { labelEn: 'Day of Arafah & Ashura', labelAr: 'يوم عرفة وعاشوراء', tagEn: 'High Reward', tagAr: 'أجر عظيم' },
];

export const DAILY_HABIT_ITEMS = [
  { key: 'prayers', labelEn: '5 Daily Prayers on Time', labelAr: 'الصلوات الخمس في وقتها' },
  { key: 'quran', labelEn: 'Daily Quran Reading (1 Page+)', labelAr: 'الورد القرآني اليومي (صفحة فأكثر)' },
  { key: 'adhkar', labelEn: 'Morning & Evening Adhkar', labelAr: 'أذكار الصباح والمساء' },
  { key: 'charity', labelEn: 'Daily Sadaqah / Good Deed', labelAr: 'صدقة يومية أو عمل صالح' },
];
