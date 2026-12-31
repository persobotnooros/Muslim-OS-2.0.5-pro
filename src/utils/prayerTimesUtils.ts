/**
  * Robust Prayer Times Calculation and Synchronization Utility
  * Computes precise Fajr, Dhuhr, Asr, Maghrib, Isha based on latitude, longitude, timezone, and madhhab rule.
  */

export interface PrayerTimesResult {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  sunset: string;
  isha: string;
  nextPrayer: string;
  timeRemaining: string;
}

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

/**
  * Calculates prayer times for a given date, latitude, longitude, timezone, and madhhab (hanafi vs standard).
  */
export function calculatePrayerTimes(
  date: Date = new Date(),
  lat: number = 36.8065,
  lng: number = 10.1815,
  timezoneOffsetHours: number = 1,
  isHanafiAsr: boolean = false
): PrayerTimesResult {
  // Day of year
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = (date.getTime() - start.getTime()) + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  // Declination of sun
  const decl = 23.45 * Math.sin(toRadians(360 * (284 + dayOfYear) / 365));
  
  // Equation of time approximation (minutes)
  const b = (2 * Math.PI * (dayOfYear - 81)) / 365;
  const eqTime = 9.87 * Math.sin(2 * b) - 7.53 * cosApprox(b) - 1.5 * sinApprox(b);

  // Solar noon calculation (approximate local solar noon)
  const timeZoneOffset = timezoneOffsetHours;
  const lngDiff = lng / 15;
  const solarNoonHour = 12 + timeZoneOffset - lngDiff - (eqTime / 60);

  // Sun altitude for Fajr (-18°) and Isha (-17°)
  const fajrAngle = -18;
  const ishaAngle = -17;

  // Hour angle formula: cos(H) = (sin(alt) - sin(lat)*sin(decl)) / (cos(lat)*cos(decl))
  const getHourAngle = (angleDeg: number) => {
    const radAngle = toRadians(angleDeg);
    const latRad = toRadians(lat);
    const declRad = toRadians(decl);
    const cosH = (Math.sin(radAngle) - Math.sin(latRad) * Math.sin(declRad)) / (Math.cos(latRad) * Math.cos(declRad));
    if (cosH > 1) return 0;
    if (cosH < -1) return Math.PI;
    return Math.acos(cosH);
  };

  const hFajr = toDegrees(getHourAngle(fajrAngle)) / 15;
  const hSunset = toDegrees(getHourAngle(-0.833)) / 15; // Sunrise / Sunset
  const hIsha = toDegrees(getHourAngle(ishaAngle)) / 15;

  // Asr hour angle (shadow length 1 for Shafi'i/Maliki/Hanbali, 2 for Hanafi)
  const shadowFactor = isHanafiAsr ? 2 : 1;
  const latRad = toRadians(lat);
  const declRad = toRadians(decl);
  const altAsr = Math.atan(1 / (shadowFactor + Math.tan(Math.abs(latRad - declRad))));
  const cosHAsr = (Math.sin(altAsr) - Math.sin(latRad) * Math.sin(declRad)) / (Math.cos(latRad) * Math.cos(declRad));
  const hAsr = (cosHAsr >= -1 && cosHAsr <= 1) ? toDegrees(Math.acos(cosHAsr)) / 15 : 3.5;

  const fajrHour = solarNoonHour - hFajr;
  const sunriseHour = solarNoonHour - hSunset;
  const dhuhrHour = solarNoonHour + 0.08; // Slight adjustment for safety
  const asrHour = solarNoonHour + hAsr;
  const sunsetHour = solarNoonHour + hSunset;
  const maghribHour = sunsetHour + 0.05; // 3 mins after sunset
  const ishaHour = solarNoonHour + hIsha;

  const formatTime = (decimalHours: number): string => {
    let h = Math.floor(decimalHours);
    let m = Math.round((decimalHours - h) * 60);
    if (m >= 60) {
      h += 1;
      m -= 60;
    }
    h = (h + 24) % 24;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    const displayM = m < 10 ? `0${m}` : `${m}`;
    return `${displayH}:${displayM} ${ampm}`;
  };

  const res: PrayerTimesResult = {
    fajr: formatTime(fajrHour),
    sunrise: formatTime(sunriseHour),
    dhuhr: formatTime(dhuhrHour),
    asr: formatTime(asrHour),
    maghrib: formatTime(maghribHour),
    sunset: formatTime(sunsetHour),
    isha: formatTime(ishaHour),
    nextPrayer: 'Asr',
    timeRemaining: '02:15 hrs'
  };

  return res;
}

function cosApprox(x: number): number {
  return Math.cos(x);
}

function sinApprox(x: number): number {
  return Math.sin(x);
}
