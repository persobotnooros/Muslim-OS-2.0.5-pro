export interface HijriDateInfo {
  day: number;
  month: number;
  year: number;
  monthNameAr: string;
  monthNameEn: string;
}

export type FastingType = 'thursday' | 'monday' | 'white_days' | 'annual';

export interface VoluntaryFastingItem {
  id: string;
  type: FastingType;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  targetDate: string; // YYYY-MM-DD
  dateLabelAr: string;
  dateLabelEn: string;
  hijriLabelAr: string;
  hijriLabelEn: string;
  daysRemaining: number; // 0 = today, 1 = tomorrow, 2 = after tomorrow, etc.
  remainingLabelAr: string;
  remainingLabelEn: string;
  meritAr: string;
  meritEn: string;
  hadithSourceAr: string;
  hadithSourceEn: string;
}

export const FASTING_ALERTS_STORAGE_KEY = 'muslim_os_fasting_alerts_v1';

/**
 * Formats a Date instance as YYYY-MM-DD in local time.
 */
export function formatLocalDateToISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Parses YYYY-MM-DD into a midday Date instance to prevent timezone shift.
 */
export function parseISOLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
}

/**
 * Calculates calendar day difference between target date and base date.
 */
export function getCalendarDaysDiff(targetIso: string, baseDate: Date = new Date()): number {
  const target = parseISOLocalDate(targetIso);
  const base = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), 12, 0, 0);
  const msDiff = target.getTime() - base.getTime();
  return Math.round(msDiff / (1000 * 60 * 60 * 24));
}

/**
 * Formats remaining days into clean, grammatical Arabic and English countdown labels.
 */
export function formatDaysRemaining(days: number, isArabic = true): string {
  if (days < 0) {
    return isArabic ? 'انقضى' : 'Passed';
  }
  if (days === 0) {
    return isArabic ? 'اليوم (فرصة الصيام الآن)' : 'Today (Fasting Day)';
  }
  if (days === 1) {
    return isArabic ? 'غداً (متبقي يوم واحد)' : 'Tomorrow (1 day left)';
  }
  if (days === 2) {
    return isArabic ? 'بعد يومين (متبقي يومان)' : 'In 2 days';
  }
  if (days >= 3 && days <= 10) {
    return isArabic ? `بعد ${days} أيام` : `In ${days} days`;
  }
  return isArabic ? `بعد ${days} يوماً` : `In ${days} days`;
}

/**
 * Retrieves Hijri date parts and month name using standard Intl.DateTimeFormat islamic-umalqura.
 */
export function getHijriDateInfo(date: Date): HijriDateInfo {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    }).formatToParts(date);
    const map: Record<string, string> = {};
    for (const p of parts) map[p.type] = p.value;

    const monthAr = new Intl.DateTimeFormat('ar-u-ca-islamic-umalqura', { month: 'long' }).format(date);
    const monthEn = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'long' }).format(date);

    return {
      day: Number(map.day) || 1,
      month: Number(map.month) || 1,
      year: Number(map.year) || 1448,
      monthNameAr: monthAr || 'رجب',
      monthNameEn: monthEn || 'Rajab',
    };
  } catch {
    return {
      day: 1,
      month: 1,
      year: 1448,
      monthNameAr: 'رجب',
      monthNameEn: 'Rajab',
    };
  }
}

/**
 * Formats a Gregorian Date cleanly in Arabic (e.g. "الخميس 31 ديسمبر 2026")
 * and English (e.g. "Thursday, Dec 31, 2026").
 */
export function formatGregorianLabel(date: Date, isArabic = true): string {
  try {
    if (isArabic) {
      return new Intl.DateTimeFormat('ar-TN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(date);
    }
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  } catch {
    return formatLocalDateToISO(date);
  }
}

/**
 * Generates the upcoming voluntary fasting schedule:
 * 1. Coming Thursday
 * 2. Coming Monday
 * 3. Coming White Days (13, 14, 15 Hijri)
 * Ordered soonest first.
 */
export function getUpcomingVoluntaryFastingDays(baseDate: Date = new Date()): VoluntaryFastingItem[] {
  const now = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), 12, 0, 0);
  const currentDayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 4 = Thursday, 6 = Saturday

  const items: VoluntaryFastingItem[] = [];

  // 1. Next Thursday (day 4)
  const daysUntilThu = (4 - currentDayOfWeek + 7) % 7;
  const thuDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysUntilThu);
  const thuHijri = getHijriDateInfo(thuDate);
  items.push({
    id: `fasting_thursday_${formatLocalDateToISO(thuDate)}`,
    type: 'thursday',
    titleAr: daysUntilThu === 0 ? 'صيام اليوم (الخميس)' : 'صيام يوم الخميس',
    titleEn: daysUntilThu === 0 ? "Today's Fast (Thursday)" : 'Thursday Sunnah Fast',
    categoryAr: 'سُنّة أسبوعية مؤكدة',
    categoryEn: 'Weekly Sunnah',
    targetDate: formatLocalDateToISO(thuDate),
    dateLabelAr: formatGregorianLabel(thuDate, true),
    dateLabelEn: formatGregorianLabel(thuDate, false),
    hijriLabelAr: `${thuHijri.day} ${thuHijri.monthNameAr} ${thuHijri.year} هـ`,
    hijriLabelEn: `${thuHijri.day} ${thuHijri.monthNameEn} ${thuHijri.year} AH`,
    daysRemaining: daysUntilThu,
    remainingLabelAr: formatDaysRemaining(daysUntilThu, true),
    remainingLabelEn: formatDaysRemaining(daysUntilThu, false),
    meritAr: 'تُعرَض الأعمالُ يومَ الاثنينِ والخميسِ، فأُحِبُّ أن يُعرَضَ عملي وأنا صائمٌ',
    meritEn: 'Deeds are presented on Monday and Thursday, and I love that my deeds are presented while fasting.',
    hadithSourceAr: 'سنن الترمذي (حديث حسن صحيح)',
    hadithSourceEn: 'Sunan al-Tirmidhi (Hasan Sahih)',
  });

  // 2. Next Monday (day 1)
  const daysUntilMon = (1 - currentDayOfWeek + 7) % 7;
  const monDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysUntilMon);
  const monHijri = getHijriDateInfo(monDate);
  items.push({
    id: `fasting_monday_${formatLocalDateToISO(monDate)}`,
    type: 'monday',
    titleAr: daysUntilMon === 0 ? 'صيام اليوم (الإثنين)' : 'صيام يوم الإثنين',
    titleEn: daysUntilMon === 0 ? "Today's Fast (Monday)" : 'Monday Sunnah Fast',
    categoryAr: 'سُنّة أسبوعية مؤكدة',
    categoryEn: 'Weekly Sunnah',
    targetDate: formatLocalDateToISO(monDate),
    dateLabelAr: formatGregorianLabel(monDate, true),
    dateLabelEn: formatGregorianLabel(monDate, false),
    hijriLabelAr: `${monHijri.day} ${monHijri.monthNameAr} ${monHijri.year} هـ`,
    hijriLabelEn: `${monHijri.day} ${monHijri.monthNameEn} ${monHijri.year} AH`,
    daysRemaining: daysUntilMon,
    remainingLabelAr: formatDaysRemaining(daysUntilMon, true),
    remainingLabelEn: formatDaysRemaining(daysUntilMon, false),
    meritAr: 'ذاكَ يومٌ وُلِدتُ فيه، ويومٌ بُعِثتُ أو أُنزِلَ عليَّ فيه',
    meritEn: 'That was the day on which I was born, and the day on which revelation was sent down to me.',
    hadithSourceAr: 'صحيح مسلم (رقم 1162)',
    hadithSourceEn: 'Sahih Muslim (No. 1162)',
  });

  // 3. Next White Days (13, 14, 15 Hijri)
  let whiteStart: { date: Date; daysUntil: number; hijri: HijriDateInfo } | null = null;
  const whiteRangeDates: Date[] = [];

  for (let offset = 0; offset <= 50; offset++) {
    const candidate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const h = getHijriDateInfo(candidate);
    if (h.day === 13 || h.day === 14 || h.day === 15) {
      if (!whiteStart) {
        whiteStart = { date: candidate, daysUntil: offset, hijri: h };
      }
      whiteRangeDates.push(candidate);
      if (whiteRangeDates.length === 3) break;
    }
  }

  if (whiteStart) {
    const endDate = whiteRangeDates[whiteRangeDates.length - 1] || whiteStart.date;
    const startIso = formatLocalDateToISO(whiteStart.date);
    const endIso = formatLocalDateToISO(endDate);

    const rangeLabelAr = `${whiteStart.date.getDate()} - ${endDate.getDate()} ${new Intl.DateTimeFormat('ar-TN', { month: 'long', year: 'numeric' }).format(endDate)}`;
    const rangeLabelEn = `${new Intl.DateTimeFormat('en-US', { month: 'short' }).format(whiteStart.date)} ${whiteStart.date.getDate()} - ${endDate.getDate()}, ${endDate.getFullYear()}`;

    items.push({
      id: `fasting_white_days_${startIso}`,
      type: 'white_days',
      titleAr: 'صيام الأيام البيض (13 و14 و15)',
      titleEn: 'White Days Fast (13, 14 & 15)',
      categoryAr: 'سُنّة شهرية مباركة',
      categoryEn: 'Monthly Sunnah',
      targetDate: startIso,
      dateLabelAr: rangeLabelAr,
      dateLabelEn: rangeLabelEn,
      hijriLabelAr: `13 و14 و15 ${whiteStart.hijri.monthNameAr} ${whiteStart.hijri.year} هـ`,
      hijriLabelEn: `13th, 14th & 15th ${whiteStart.hijri.monthNameEn} ${whiteStart.hijri.year} AH`,
      daysRemaining: whiteStart.daysUntil,
      remainingLabelAr: formatDaysRemaining(whiteStart.daysUntil, true),
      remainingLabelEn: formatDaysRemaining(whiteStart.daysUntil, false),
      meritAr: 'صيامُ ثلاثةِ أيامٍ من كلِّ شهرٍ صيامُ الدَّهرِ، وأيامُ البيضِ صبيحةَ ثلاثَ عشرةَ وأربعَ عشرةَ وخمسَ عشرةَ',
      meritEn: 'Fasting three days of each month is like fasting for a lifetime, and the white days are the 13th, 14th, and 15th.',
      hadithSourceAr: 'سنن النسائي وصحيح أبي داود',
      hadithSourceEn: "Sunan al-Nasa'i & Sahih Abi Dawud",
    });
  }

  // Sort soonest arrival first
  items.sort((a, b) => a.daysRemaining - b.daysRemaining);
  return items;
}

/**
 * Loads saved fasting reminder states from localStorage.
 */
export function loadSavedFastingAlerts(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(FASTING_ALERTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Saves fasting reminder states to localStorage.
 */
export function persistFastingAlerts(alerts: Record<string, boolean>): void {
  try {
    localStorage.setItem(FASTING_ALERTS_STORAGE_KEY, JSON.stringify(alerts));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Requests browser notification permission if available.
 */
export async function requestBrowserNotificationPermission(): Promise<
  'granted' | 'denied' | 'default' | 'unsupported'
> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    if (Notification.permission === 'granted') {
      return 'granted';
    }
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return 'unsupported';
  }
}

/**
 * Sends a native browser notification if granted.
 */
export function triggerFastingNotification(title: string, body: string): boolean {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  try {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/icons/icon-192.png',
        badge: '/icons/icon-192.png',
        tag: 'muslim-os-fasting-reminder',
      });
      return true;
    }
  } catch {
    // Ignore errors
  }
  return false;
}
