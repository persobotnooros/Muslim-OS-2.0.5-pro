/**
 * Hijri <-> Gregorian date conversion and Islamic fasting/occasion calendar utilities.
 */
export interface HijriDateFull {
  day: number;
  month: number;
  year: number;
  monthNameAr: string;
  monthNameEn: string;
  weekdayAr: string;
  weekdayEn: string;
  gregorianDateIso: string;
  formattedAr: string;
  formattedEn: string;
}

export interface DaySignificance {
  isFasting: boolean;
  isOccasion: boolean;
  isToday: boolean;
  isMonday: boolean;
  isThursday: boolean;
  isWhiteDay: boolean;
  fastingTypes: string[];
  fastingTypesEn: string[];
  occasions: string[];
  occasionsEn: string[];
  badgeColor?: 'amber' | 'emerald' | 'blue' | 'purple';
}

export interface CalendarDayCell {
  date: Date;
  iso: string;
  gregorianDay: number;
  gregorianMonth: number;
  gregorianYear: number;
  hijriDay: number;
  hijriMonth: number;
  hijriYear: number;
  hijriMonthNameAr: string;
  hijriMonthNameEn: string;
  isCurrentMonth: boolean;
  significance: DaySignificance;
}

export const HIJRI_MONTHS = [
  { number: 1, nameAr: 'المُحَرَّم', nameEn: 'Muharram' },
  { number: 2, name: 'صَفَر', nameEn: 'Safar' },
  { number: 3, name: 'رَبِيع الأَوَّل', nameEn: 'Rabiʻ I' },
  { number: 4, name: 'رَبِيع الآخِر', nameEn: 'Rabiʻ II' },
  { number: 5, name: 'جُمَادَى الأُولَى', nameEn: 'Jumada I' },
  { number: 6, name: 'جُمَادَى الآخِرَة', nameEn: 'Jumada II' },
  { number: 7, name: 'رَجَب', nameEn: 'Rajab' },
  { number: 8, name: 'شَعْبَان', nameEn: 'Shaʻban' },
  { number: 9, name: 'رَمَضَان', nameEn: 'Ramadan' },
  { number: 10, name: 'شَوَّال', nameEn: 'Shawwal' },
  { number: 11, name: 'ذُو القَعْدَة', nameEn: 'Dhu al-Qiʻdah' },
  { number: 12, name: 'ذُو الحِجَّة', nameEn: 'Dhu al-Hijjah' },
];

export const ISLAMIC_ANNUAL_OCCASIONS: Record<string, { nameAr: string; nameEn: string; isFasting?: boolean }> = {
  '1-1': { nameAr: 'رأس السنة الهجرية الجديدة', nameEn: 'Islamic New Year' },
  '1-9': { nameAr: 'تاسوعاء (مستحب صيامه مع عاشوراء)', nameEn: 'Tasu’a Sunnah Fast', isFasting: true },
  '1-10': { nameAr: 'يوم عاشوراء (صيام يكفّر سنة ماضية)', nameEn: 'Day of Ashura', isFasting: true },
  '3-12': { nameAr: 'ذكرى المولد النبوي الشريف', nameEn: 'Prophet’s Birthday (Mawlid)' },
  '7-27': { nameAr: 'ذكرى الإسراء والمعراج', nameEn: 'Isra and Mi’raj' },
  '8-15': { nameAr: 'ليلة النصف من شعبان', nameEn: 'Mid-Sha’ban' },
  '9-1': { nameAr: 'أول أيام شهر رمضان المبارك (فريضة الصيام)', nameEn: 'First Day of Ramadan', isFasting: true },
  '9-27': { nameAr: 'ليلة القدر (المتحرّاة في الوتر)', nameEn: 'Laylat al-Qadr (27th Night)' },
  '10-1': { nameAr: 'عيد الفطر المبارك (يحرم صيامه)', nameEn: 'Eid al-Fitr (Fasting Forbidden)' },
  '10-2': { nameAr: 'صيام الست من شوال (بداية الأيام المستحبة)', nameEn: 'Six Days of Shawwal', isFasting: true },
  '12-1': { nameAr: 'بداية العشر الأوائل من ذي الحجة (يستحب صيامها)', nameEn: 'First 10 Days of Dhu al-Hijjah', isFasting: true },
  '12-9': { nameAr: 'يوم عرفة (صيام مستحب يكفّر سنتين لغير الحاج)', nameEn: 'Day of Arafah', isFasting: true },
  '12-10': { nameAr: 'عيد الأضحى المبارك (يوم النحر)', nameEn: 'Eid al-Adha (Day of Sacrifice)' },
  '12-11': { nameAr: 'أول أيام التشريق', nameEn: 'Ayyam al-Tashreeq' },
  '12-12': { nameAr: 'ثاني أيام التشريق', nameEn: 'Ayyam al-Tashreeq' },
  '12-13': { nameAr: 'ثالث أيام التشريق', nameEn: 'Ayyam al-Tashreeq' },
};

/**
 * Converts a Gregorian date instance into full Hijri date details using Intl Umm al-Qura.
 */
export function convertGregorianToHijri(date: Date): HijriDateFull {
  const safeDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);

  const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).formatToParts(safeDate);
  const map: Record<string, string> = {};
  for (const p of parts) map[p.type] = p.value;

  const day = Number(map.day) || 1;
  const month = Number(map.month) || 1;
  const year = Number(map.year) || 1448;

  const monthNameAr = new Intl.DateTimeFormat('ar-u-ca-islamic-umalqura', { month: 'long' }).format(safeDate);
  const monthNameEn = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'long' }).format(safeDate);
  const weekdayAr = new Intl.DateTimeFormat('ar-TN', { weekday: 'long' }).format(safeDate);
  const weekdayEn = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(safeDate);

  const iso = `${safeDate.getFullYear()}-${String(safeDate.getMonth() + 1).padStart(2, '0')}-${String(safeDate.getDate()).padStart(2, '0')}`;

  return {
    day,
    month,
    year,
    monthNameAr,
    monthNameEn,
    weekdayAr,
    weekdayEn,
    gregorianDateIso: iso,
    formattedAr: `${weekdayAr}، ${day} ${monthNameAr} ${year} هـ`,
    formattedEn: `${weekdayEn}, ${day} ${monthNameEn} ${year} AH`,
  };
}

/**
 * Converts a Hijri date (year, month, day) to the corresponding Gregorian date.
 * Uses Kuwaiti/Umm al-Qura Julian Day algorithm refined with exact Intl checks.
 */
export function convertHijriToGregorian(hYear: number, hMonth: number, hDay: number): Date {
  const safeYear = Math.max(1300, Math.min(1600, Math.round(hYear)));
  const safeMonth = Math.max(1, Math.min(12, Math.round(hMonth)));
  const safeDay = Math.max(1, Math.min(30, Math.round(hDay)));

  // Julian Day calculation from Hijri calendar
  const jd =
    Math.floor((11 * safeYear + 3) / 30) +
    354 * safeYear +
    30 * safeMonth -
    Math.floor((safeMonth - 1) / 2) +
    safeDay +
    1948440 -
    385;

  // Convert Julian Day to Gregorian date
  const l = jd + 68569;
  const n = Math.floor((4 * l) / 146097);
  const l2 = l - Math.floor((146097 * n + 3) / 4);
  const i = Math.floor((4000 * (l2 + 1)) / 1461001);
  const l3 = l2 - Math.floor((1461 * i) / 4) + 31;
  const j = Math.floor((80 * l3) / 2447);
  const d = l3 - Math.floor((2447 * j) / 80);
  const l4 = Math.floor(j / 11);
  const m = j + 2 - 12 * l4;
  const y = 100 * (n - 49) + i + l4;

  const approx = new Date(y, m - 1, d, 12, 0, 0);

  // Exact matching against Intl.DateTimeFormat within small window
  for (const offset of [0, 1, -1, 2, -2, 3, -3]) {
    const candidate = new Date(approx.getFullYear(), approx.getMonth(), approx.getDate() + offset, 12, 0, 0);
    const converted = convertGregorianToHijri(candidate);
    if (converted.year === safeYear && converted.month === safeMonth && converted.day === safeDay) {
      return candidate;
    }
  }

  return approx;
}

/**
 * Evaluates fasting status and religious occasions for any given calendar date.
 */
export function evaluateDaySignificance(date: Date, todayDate: Date = new Date()): DaySignificance {
  const hijri = convertGregorianToHijri(date);
  const dayOfWeek = date.getDay(); // 0 = Sun, 1 = Mon, 4 = Thu

  const isToday =
    date.getFullYear() === todayDate.getFullYear() &&
    date.getMonth() === todayDate.getMonth() &&
    date.getDate() === todayDate.getDate();

  const isMonday = dayOfWeek === 1;
  const isThursday = dayOfWeek === 4;
  const isWhiteDay = hijri.day === 13 || hijri.day === 14 || hijri.day === 15;

  const fastingTypes: string[] = [];
  const fastingTypesEn: string[] = [];
  const occasions: string[] = [];
  const occasionsEn: string[] = [];

  if (isMonday) {
    fastingTypes.push('صيام الإثنين (سنة)');
    fastingTypesEn.push('Monday Sunnah Fast');
  }
  if (isThursday) {
    fastingTypes.push('صيام الخميس (سنة)');
    fastingTypesEn.push('Thursday Sunnah Fast');
  }
  if (isWhiteDay) {
    fastingTypes.push(`الأيام البيض (${hijri.day} ${hijri.monthNameAr})`);
    fastingTypesEn.push(`White Days (${hijri.day} ${hijri.monthNameEn})`);
  }

  // Check Ramadan (Month 9)
  if (hijri.month === 9) {
    fastingTypes.push('صيام رمضان (فريضة)');
    fastingTypesEn.push('Ramadan Obligatory Fast');
    occasions.push('شهر رمضان المبارك');
    occasionsEn.push('Holy Month of Ramadan');
  }

  // Check annual occasions map
  const key = `${hijri.month}-${hijri.day}`;
  const annual = ISLAMIC_ANNUAL_OCCASIONS[key];
  if (annual) {
    occasions.push(annual.nameAr);
    occasionsEn.push(annual.nameEn);
    if (annual.isFasting && !fastingTypes.includes(annual.nameAr)) {
      fastingTypes.push(annual.nameAr);
      fastingTypesEn.push(annual.nameEn);
    }
  }

  const isFasting = fastingTypes.length > 0;
  const isOccasion = occasions.length > 0;

  let badgeColor: DaySignificance['badgeColor'] = undefined;
  if (isToday) {
    badgeColor = 'blue';
  } else if (isOccasion && !isFasting) {
    badgeColor = 'purple';
  } else if (isFasting && isOccasion) {
    badgeColor = 'emerald';
  } else if (isFasting) {
    badgeColor = 'amber';
  }

  return {
    isFasting,
    isOccasion,
    isToday,
    isMonday,
    isThursday,
    isWhiteDay,
    fastingTypes,
    fastingTypesEn,
    occasions,
    occasionsEn,
    badgeColor,
  };
}

/**
 * Builds a complete monthly calendar grid (weeks of 7 days) for a given Gregorian year & month (0..11).
 */
export function buildMonthCalendarGrid(year: number, month: number, todayDate: Date = new Date()): CalendarDayCell[] {
  const firstDay = new Date(year, month, 1, 12, 0, 0);
  const startDayOfWeek = firstDay.getDay(); // 0 = Sun

  const cells: CalendarDayCell[] = [];

  // Start from Sunday of the first week
  const startDate = new Date(year, month, 1 - startDayOfWeek, 12, 0, 0);

  // 6 weeks * 7 days = 42 cells
  for (let i = 0; i < 42; i++) {
    const current = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i, 12, 0, 0);
    const isCurrentMonth = current.getMonth() === month;
    const hijri = convertGregorianToHijri(current);
    const significance = evaluateDaySignificance(current, todayDate);

    const iso = `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, '0')}-${String(current.getDate()).padStart(2, '0')}`;

    cells.push({
      date: current,
      iso,
      gregorianDay: current.getDate(),
      gregorianMonth: current.getMonth() + 1,
      gregorianYear: current.getFullYear(),
      hijriDay: hijri.day,
      hijriMonth: hijri.month,
      hijriYear: hijri.year,
      hijriMonthNameAr: hijri.monthNameAr,
      hijriMonthNameEn: hijri.monthNameEn,
      isCurrentMonth,
      significance,
    });
  }

  return cells;
}
