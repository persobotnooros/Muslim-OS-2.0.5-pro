export interface MadhhabOption {
  id: 'hanafi' | 'maliki' | 'shafii' | 'hanbali' | 'jafari' | 'general';
  nameEn: string;
  nameAr: string;
  description: string;
}

export const MADHHABS: MadhhabOption[] = [
  { id: 'general', nameEn: 'General Islamic / No Specific Madhhab', nameAr: 'عام / بدون مذهب معين', description: 'Follows general authentic consensus and Quran/Sunnah without restricting to a single school.' },
  { id: 'hanafi', nameEn: 'Hanafi School', nameAr: 'المذهب الحنفي', description: 'Founded by Imam Abu Hanifa. Emphasizes Ray (reasoned opinion) and extensive juristic preference (Istihsan).' },
  { id: 'maliki', nameEn: 'Maliki School', nameAr: 'المذهب المالكي', description: 'Founded by Imam Malik. Emphasizes the practice of the people of Medina (Amal Ahl al-Madinah).' },
  { id: 'shafii', nameEn: 'Shafi\'i School', nameAr: 'المذهب الشافعي', description: 'Founded by Imam Al-Shafi\'i. Strong emphasis on systematic legal theory (Usul al-Fiqh) and Hadith.' },
  { id: 'hanbali', nameEn: 'Hanbali School', nameAr: 'المذهب الحنبلي', description: 'Founded by Imam Ahmad ibn Hanbal. Strict reliance on Quran, Sunnah, Sahabah statements, and hadith.' },
  { id: 'jafari', nameEn: 'Twelver Ja\'fari School', nameAr: 'المذهب الجعفري الاثنا عشري', description: 'Twelver Shia jurisprudence based on the teachings of Ja\'far al-Sadiq and the Ahl al-Bayt.' },
];

export const CITIES = [
  { name: 'Mecca, Saudi Arabia', lat: 21.3891, lng: 39.8579, timezone: 'Asia/Riyadh' },
  { name: 'Tunis, Tunisia', lat: 36.8065, lng: 10.1815, timezone: 'Africa/Tunis' },
  { name: 'Cairo, Egypt', lat: 30.0444, lng: 31.2357, timezone: 'Africa/Cairo' },
  { name: 'Dubai, UAE', lat: 25.2048, lng: 55.2708, timezone: 'Asia/Dubai' },
  { name: 'London, UK', lat: 51.5074, lng: -0.1278, timezone: 'Europe/London' },
  { name: 'New York, USA', lat: 40.7128, lng: -74.0060, timezone: 'America/New_York' },
  { name: 'Istanbul, Turkey', lat: 41.0082, lng: 28.9784, timezone: 'Europe/Istanbul' },
];

export const SURAHS = [
  { number: 1, name: 'Al-Fatihah', arabic: 'الفاتحة', ayat: 7, revelation: 'Meccan' },
  { number: 2, name: 'Al-Baqarah', arabic: 'البقرة', ayat: 286, revelation: 'Medinan' },
  { number: 3, name: 'Ali \'Imran', arabic: 'آل عمران', ayat: 200, revelation: 'Medinan' },
  { number: 4, name: 'An-Nisa\'', arabic: 'النساء', ayat: 176, revelation: 'Medinan' },
  { number: 5, name: 'Al-Ma\'idah', arabic: 'المائدة', ayat: 120, revelation: 'Medinan' },
  { number: 6, name: 'Al-An\'am', arabic: 'الأنعام', ayat: 165, revelation: 'Meccan' },
  { number: 7, name: 'Al-A\'raf', arabic: 'الأعراف', ayat: 206, revelation: 'Meccan' },
  { number: 18, name: 'Al-Kahf', arabic: 'الكهف', ayat: 110, revelation: 'Meccan' },
  { number: 36, name: 'Ya-Sin', arabic: 'يس', ayat: 83, revelation: 'Meccan' },
  { number: 55, name: 'Ar-Rahman', arabic: 'الرحمن', ayat: 78, revelation: 'Medinan' },
  { number: 56, name: 'Al-Waqi\'ah', arabic: 'الواقعة', ayat: 96, revelation: 'Meccan' },
  { number: 67, name: 'Al-Mulk', arabic: 'الملك', ayat: 30, revelation: 'Meccan' },
  { number: 112, name: 'Al-Ikhlas', arabic: 'الإخلاص', ayat: 4, revelation: 'Meccan' },
  { number: 113, name: 'Al-Falaq', arabic: 'الفلق', ayat: 5, revelation: 'Meccan' },
  { number: 114, name: 'An-Nas', arabic: 'الناس', ayat: 6, revelation: 'Meccan' },
];

export const SAMPLE_ADHKAR = [
  {
    id: 1,
    category: 'morning',
    titleEn: 'Ayat al-Kursi',
    titleAr: 'آية الكرسي',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تأخذُهُ سنَةٌ وَلَا نَوْمٌ...',
    translation: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep...',
    source: 'Sahih Al-Bukhari / Muslim',
    count: 1,
  },
  {
    id: 2,
    category: 'morning',
    titleEn: 'Sayyid al-Istighfar',
    titleAr: 'سيد الاستغفار',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ...',
    translation: 'O Allah, You are my Lord, there is no deity except You. You created me and I am your servant...',
    source: 'Sahih Al-Bukhari (No. 6306)',
    count: 1,
  },
  {
    id: 3,
    category: 'evening',
    titleEn: 'Subhan Allah wa Bihamdihi',
    titleAr: 'سبحان الله وبحمله',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ',
    translation: 'Glory be to Allah and praise be to Him, by the weight of His creation, the pleasure of His Self, the weight of His Throne, and the ink of His words.',
    source: 'Sahih Muslim (No. 2726)',
    count: 3,
  },
];

export const SAMPLE_HADITHS = [
  {
    id: 1,
    collection: 'Sahih al-Bukhari',
    number: 1,
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    translation: 'Actions are but by intention and every man shall have but what he intended.',
    grade: 'Sahih (Authentic)',
  },
  {
    id: 2,
    collection: 'Sahih Muslim',
    number: 2564,
    arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
    translation: 'Whoever travels a path in search of knowledge, Allah will make easy for him a path to Paradise.',
    grade: 'Sahih (Authentic)',
  },
  {
    id: 3,
    collection: 'Sunan al-Tirmidhi',
    number: 2516,
    arabic: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأْتِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',
    translation: 'Fear Allah wherever you are, follow up a bad deed with a good deed it will wipe it out, and behave toward people with good character.',
    grade: 'Hasan (Good)',
  },
];

export const ISLAMIC_OCCASIONS = [
  { name: 'Ramadan 1447 AH', date: 'March 1, 2026 (approx)', description: 'The blessed month of fasting, Quran, and spiritual reflection.' },
  { name: 'Eid al-Fitr', date: 'March 30, 2026', description: 'Celebration of breaking the fast after Ramadan.' },
  { name: 'Day of Arafah', date: 'May 28, 2026', description: 'Pivotal day of Hajj; fasting expiates past and coming year sins.' },
  { name: 'Eid al-Adha', date: 'May 29, 2026', description: 'The Festival of Sacrifice commemorating Prophet Ibrahim’s devotion.' },
  { name: 'Islamic New Year (1448 AH)', date: 'June 18, 2026', description: 'Marking the migration (Hijrah) of Prophet Muhammad (PBUH).' },
  { name: 'Ashura', date: 'June 27, 2026', description: '10th of Muharram; recommended day of fasting.' },
];
