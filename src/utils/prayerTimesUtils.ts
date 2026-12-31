/**
 * Astronomical Prayer Times Calculation & Multi-Timezone Synchronization Utility.
 * Uses solar ephemeris (USNO/Meeus approximation) + IANA timezone offset resolution
 * + regional Fiqh & official calculation method angles + Madhhab Asr shadow factor.
 */

export type PrayerKey = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface CalculationMethodParams {
  id: string;
  nameAr: string;
  nameEn: string;
  fajrAngle: number;
  ishaAngle?: number;
  ishaIntervalMinutes?: number;
}

export interface PrayerScheduleEntry {
  key: PrayerKey;
  nameAr: string;
  nameEn: string;
  timeEn: string; // e.g. "05:42 AM"
  minutesFromMidnight: number;
}

export interface PrayerTimesResult {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  sunset: string;
  isha: string;
  schedule: PrayerScheduleEntry[];
  nextPrayerKey: PrayerKey;
  nextPrayerNameAr: string;
  nextPrayerNameEn: string;
  nextPrayerTime: string;
  remainingMinutes: number;
  timeRemainingEn: string;
  timeRemainingAr: string;
  timezone: string;
  utcOffsetHours: number;
  cityLocalTime: string;
  method: CalculationMethodParams;
}

export function getCalculationMethodForCity(countryEn?: string, region?: string): CalculationMethodParams {
  const country = (countryEn || '').toLowerCase();
  if (country === 'saudi arabia' || region === 'Gulf') {
    return {
      id: 'umm-al-qura',
      nameAr: 'تقويم أم القرى',
      nameEn: 'Umm al-Qura University, Makkah',
      fajrAngle: 18.5,
      ishaIntervalMinutes: 90,
    };
  }
  if (country === 'egypt' || country === 'sudan' || country === 'syria' || country === 'palestine' || country === 'jordan' || country === 'lebanon' || country === 'iraq' || country === 'libya') {
    return {
      id: 'egyptian',
      nameAr: 'الهيئة المصرية العامة للمساحة',
      nameEn: 'Egyptian General Authority of Survey',
      fajrAngle: 19.5,
      ishaAngle: 17.5,
    };
  }
  if (region === 'South Asia') {
    return {
      id: 'karachi',
      nameAr: 'جامعة العلوم الإسلامية بكراتشي',
      nameEn: 'University of Islamic Sciences, Karachi',
      fajrAngle: 18,
      ishaAngle: 18,
    };
  }
  if (region === 'Southeast Asia') {
    return {
      id: 'kemenag-jakim',
      nameAr: 'المعيار الشرعي لجنوب شرق آسيا',
      nameEn: 'JAKIM / Kemenag',
      fajrAngle: 20,
      ishaAngle: 18,
    };
  }
  if (region === 'Americas') {
    return {
      id: 'isna',
      nameAr: 'الجمعية الإسلامية بأمريكا الشمالية (ISNA)',
      nameEn: 'Islamic Society of North America (ISNA)',
      fajrAngle: 15,
      ishaAngle: 15,
    };
  }
  // Tunisia, Maghreb, Turkey, Africa, Europe -> MWL / Tunisia standard (18° / 17°)
  return {
    id: 'mwl-tunisia',
    nameAr: country === 'tunisia' ? 'وزارة الشؤون الدينية (تونس) / رابطة العالم الإسلامي' : 'رابطة العالم الإسلامي',
    nameEn: country === 'tunisia' ? 'Tunisia Ministry / MWL' : 'Muslim World League (MWL)',
    fajrAngle: 18,
    ishaAngle: 17,
  };
}

/**
 * Resolves exact UTC offset (in decimal hours, e.g. 1, 3, -5, 5.5) for an IANA timezone at a given Date.
 */
export function getTimezoneOffsetHours(timezone: string, date: Date = new Date()): number {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      timeZoneName: 'shortOffset',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date);

    const tzName = parts.find((p) => p.type === 'timeZoneName')?.value || '';
    // Matches "GMT", "GMT+1", "GMT-05:00", "UTC+5:30", etc.
    if (tzName === 'GMT' || tzName === 'UTC') return 0;
    const match = tzName.match(/([+-])(\d{1,2})(?::?(\d{2}))?/);
    if (match) {
      const sign = match[1] === '-' ? -1 : 1;
      const hrs = parseInt(match[2], 10);
      const mins = match[3] ? parseInt(match[3], 10) : 0;
      return sign * (hrs + mins / 60);
    }
  } catch {
    // Fallback if invalid IANA timezone
  }
  return -date.getTimezoneOffset() / 60;
}

/**
 * Returns local calendar date (year, month 1..12, day) and local minutes since midnight in the target IANA timezone.
 */
export function getCityLocalClock(timezone: string, date: Date = new Date()): {
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  minutesFromMidnight: number;
  formattedTime: string;
} {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date);

    const getVal = (type: string) => parseInt(parts.find((p) => p.type === type)?.value || '0', 10);
    const year = getVal('year');
    const month = getVal('month');
    const day = getVal('day');
    let hours = getVal('hour');
    if (hours === 24) hours = 0;
    const minutes = getVal('minute');
    const minutesFromMidnight = hours * 60 + minutes;
    return {
      year,
      month,
      day,
      hours,
      minutes,
      minutesFromMidnight,
      formattedTime: formatMinutesAs12h(minutesFromMidnight),
    };
  } catch {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const minutesFromMidnight = hours * 60 + minutes;
    return {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      hours,
      minutes,
      minutesFromMidnight,
      formattedTime: formatMinutesAs12h(minutesFromMidnight),
    };
  }
}

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

function fixAngle(a: number): number {
  let res = a - 360 * Math.floor(a / 360);
  if (res < 0) res += 360;
  return res;
}

function fixHour(h: number): number {
  let res = h - 24 * Math.floor(h / 24);
  if (res < 0) res += 24;
  return res;
}

function computeJulianDay(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
}

export function formatMinutesAs12h(totalMinutesRaw: number): string {
  const totalMinutes = ((Math.round(totalMinutesRaw) % 1440) + 1440) % 1440;
  const h24 = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const ampm = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const hStr = h12 < 10 ? `0${h12}` : `${h12}`;
  const mStr = m < 10 ? `0${m}` : `${m}`;
  return `${hStr}:${mStr} ${ampm}`;
}

export function formatRemainingDuration(diffMinutes: number): { en: string; ar: string } {
  const clamped = Math.max(0, Math.round(diffMinutes));
  const hrs = Math.floor(clamped / 60);
  const mins = clamped % 60;
  if (hrs === 0) {
    return {
      en: `in ${mins}m`,
      ar: `بعد ${mins} د`,
    };
  }
  return {
    en: `in ${hrs}h ${mins}m`,
    ar: `بعد ${hrs} س ${mins} د`,
  };
}

export interface CalculatePrayerOptions {
  date?: Date;
  lat: number;
  lng: number;
  timezone?: string;
  timezoneOffsetHours?: number;
  isHanafiAsr?: boolean;
  countryEn?: string;
  region?: string;
}

/**
 * Calculates accurate daily prayer times and the active next prayer countdown for any city/location.
 */
export function calculatePrayerTimes(options: CalculatePrayerOptions): PrayerTimesResult {
  const {
    date = new Date(),
    lat,
    lng,
    timezone = 'UTC',
    timezoneOffsetHours,
    isHanafiAsr = false,
    countryEn,
    region,
  } = options;

  const tzOffset =
    typeof timezoneOffsetHours === 'number'
      ? timezoneOffsetHours
      : getTimezoneOffsetHours(timezone, date);

  const cityClock = getCityLocalClock(timezone, date);
  const method = getCalculationMethodForCity(countryEn, region);

  // Solar position at local noon for high precision
  const jd = computeJulianDay(cityClock.year, cityClock.month, cityClock.day) + 0.5 - tzOffset / 24;
  const d = jd - 2451545.0;

  const g = fixAngle(357.529 + 0.98560028 * d);
  const q = fixAngle(280.459 + 0.98564736 * d);
  const L = fixAngle(q + 1.915 * Math.sin(toRadians(g)) + 0.02 * Math.sin(toRadians(2 * g)));
  const e = 23.439 - 0.00000036 * d;

  const RA = toDegrees(Math.atan2(Math.cos(toRadians(e)) * Math.sin(toRadians(L)), Math.cos(toRadians(L)))) / 15;
  const decl = toDegrees(Math.asin(Math.sin(toRadians(e)) * Math.sin(toRadians(L))));
  const eqTime = q / 15 - fixHour(RA);

  const dhuhrSolarHours = fixHour(12 + tzOffset - lng / 15 - eqTime);

  const sunAngleTimeOffset = (angleDeg: number): number => {
    const latRad = toRadians(lat);
    const declRad = toRadians(decl);
    const altRad = toRadians(angleDeg);
    const num = Math.sin(altRad) - Math.sin(latRad) * Math.sin(declRad);
    const den = Math.cos(latRad) * Math.cos(declRad);
    const cosH = Math.max(-1, Math.min(1, num / (den || 1e-6)));
    return toDegrees(Math.acos(cosH)) / 15;
  };

  const asrOffset = (shadowFactor: number): number => {
    const latRad = toRadians(lat);
    const declRad = toRadians(decl);
    const angleDeg = -toDegrees(Math.atan(1 / (shadowFactor + Math.tan(Math.abs(latRad - declRad)))));
    // Note: in sunAngleTimeOffset above, positive zenith depressions are passed negative (-angle), whereas Asr altitude is positive (+acot)
    const altRad = Math.atan(1 / (shadowFactor + Math.tan(Math.abs(latRad - declRad))));
    const num = Math.sin(altRad) - Math.sin(latRad) * Math.sin(declRad);
    const den = Math.cos(latRad) * Math.cos(declRad);
    const cosH = Math.max(-1, Math.min(1, num / (den || 1e-6)));
    void angleDeg;
    return toDegrees(Math.acos(cosH)) / 15;
  };

  const sunriseHours = dhuhrSolarHours - sunAngleTimeOffset(-0.833);
  const sunsetHours = dhuhrSolarHours + sunAngleTimeOffset(-0.833);
  const fajrHours = dhuhrSolarHours - sunAngleTimeOffset(-method.fajrAngle);
  const dhuhrHours = dhuhrSolarHours + 2 / 60; // Standard 2-minute Zawal safety margin
  const asrHours = dhuhrSolarHours + asrOffset(isHanafiAsr ? 2 : 1);
  const maghribHours = sunsetHours + 3 / 60; // Standard 3-minute sunset horizon buffer
  const ishaHours = method.ishaIntervalMinutes
    ? maghribHours + method.ishaIntervalMinutes / 60
    : dhuhrSolarHours + sunAngleTimeOffset(-(method.ishaAngle ?? 17));

  const toMinutes = (hrs: number) => ((Math.round(fixHour(hrs) * 60) % 1440) + 1440) % 1440;

  const fajrMin = toMinutes(fajrHours);
  const sunriseMin = toMinutes(sunriseHours);
  const dhuhrMin = toMinutes(dhuhrHours);
  const asrMin = toMinutes(asrHours);
  const maghribMin = toMinutes(maghribHours);
  const ishaMin = toMinutes(ishaHours);

  const schedule: PrayerScheduleEntry[] = [
    { key: 'fajr', nameAr: 'الفجر', nameEn: 'Fajr', timeEn: formatMinutesAs12h(fajrMin), minutesFromMidnight: fajrMin },
    { key: 'sunrise', nameAr: 'الشروق', nameEn: 'Sunrise', timeEn: formatMinutesAs12h(sunriseMin), minutesFromMidnight: sunriseMin },
    { key: 'dhuhr', nameAr: 'الظهر', nameEn: 'Dhuhr', timeEn: formatMinutesAs12h(dhuhrMin), minutesFromMidnight: dhuhrMin },
    { key: 'asr', nameAr: 'العصر', nameEn: 'Asr', timeEn: formatMinutesAs12h(asrMin), minutesFromMidnight: asrMin },
    { key: 'maghrib', nameAr: 'المغرب', nameEn: 'Maghrib', timeEn: formatMinutesAs12h(maghribMin), minutesFromMidnight: maghribMin },
    { key: 'isha', nameAr: 'العشاء', nameEn: 'Isha', timeEn: formatMinutesAs12h(ishaMin), minutesFromMidnight: ishaMin },
  ];

  // Determine the next upcoming prayer using the target city's current local clock
  const nowMin = cityClock.minutesFromMidnight;
  let nextEntry = schedule.find((entry) => entry.minutesFromMidnight > nowMin);
  let remainingMinutes = 0;

  if (nextEntry) {
    remainingMinutes = nextEntry.minutesFromMidnight - nowMin;
  } else {
    nextEntry = schedule[0]; // Tomorrow's Fajr
    remainingMinutes = 1440 - nowMin + nextEntry.minutesFromMidnight;
  }

  const remaining = formatRemainingDuration(remainingMinutes);

  return {
    fajr: schedule[0].timeEn,
    sunrise: schedule[1].timeEn,
    dhuhr: schedule[2].timeEn,
    asr: schedule[3].timeEn,
    maghrib: schedule[4].timeEn,
    sunset: formatMinutesAs12h(toMinutes(sunsetHours)),
    isha: schedule[5].timeEn,
    schedule,
    nextPrayerKey: nextEntry.key,
    nextPrayerNameAr: nextEntry.nameAr,
    nextPrayerNameEn: nextEntry.nameEn,
    nextPrayerTime: nextEntry.timeEn,
    remainingMinutes,
    timeRemainingEn: remaining.en,
    timeRemainingAr: remaining.ar,
    timezone,
    utcOffsetHours: tzOffset,
    cityLocalTime: cityClock.formattedTime,
    method,
  };
}
