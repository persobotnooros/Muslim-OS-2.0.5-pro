export interface LatLngPoint {
  lat: number;
  lng: number;
}

const EARTH_RADIUS_METERS = 6371000;

/**
 * Computes great-circle distance between two WGS84 coordinates in meters.
 */
export function calculateDistanceMeters(a: LatLngPoint, b: LatLngPoint): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return 2 * EARTH_RADIUS_METERS * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Formats distance cleanly in meters (< 1 km) or kilometers (>= 1 km).
 */
export function formatDistance(meters: number, kmUnit = 'km', mUnit = 'm'): string {
  if (!Number.isFinite(meters) || meters < 0) return '';
  if (meters < 1000) {
    return `${Math.round(meters)} ${mUnit}`;
  }
  const km = meters / 1000;
  const formatted =
    km < 10 ? (Math.round((km + Number.EPSILON) * 10) / 10).toFixed(1) : Math.round(km).toString();
  return `${formatted} ${kmUnit}`;
}

/**
 * Builds a Google Maps directions URL for a mosque coordinate pair.
 * Note: For opening the place page itself, prefer Place.googleMapsURI when available.
 */
export function buildGoogleMapsDirectionsUrl(dest: LatLngPoint): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${dest.lat},${dest.lng}`
  )}`;
}

/**
 * Builds a Google Maps mosque search URL centered on the user's or selected city's coordinates.
 */
export function buildGoogleMapsSearchUrl(center: LatLngPoint): string {
  return `https://www.google.com/maps/search/mosque/@${center.lat.toFixed(6)},${center.lng.toFixed(
    6
  )},14z`;
}

/**
 * Validates that an external URL uses http(s) so broken or unsafe links are never rendered.
 */
export function isSafeHttpUrl(raw?: string | null): boolean {
  if (!raw || typeof raw !== 'string') return false;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Builds a verified Quran.com link for reading and listening to a Surah (1..114).
 */
export function buildQuranComUrl(surahNumber: number, isArabic = false): string {
  const num = Number.isFinite(surahNumber) ? Math.min(114, Math.max(1, Math.round(surahNumber))) : 1;
  return isArabic ? `https://quran.com/ar/${num}` : `https://quran.com/${num}`;
}

/**
 * Builds an OpenStreetMap search link around the user's/city's own coordinates
 * (does not send any Google Places data to OpenStreetMap).
 */
export function buildOpenStreetMapSearchUrl(center: LatLngPoint): string {
  return `https://www.openstreetmap.org/search?query=mosque#map=15/${center.lat.toFixed(
    5
  )}/${center.lng.toFixed(5)}`;
}

/**
 * Extracts plain lat/lng from either a POJO or google.maps.LatLng instance.
 */
export function extractLatLng(
  loc: { lat: number | (() => number); lng: number | (() => number) } | null | undefined
): LatLngPoint | null {
  if (!loc) return null;
  const lat = typeof loc.lat === 'function' ? loc.lat() : loc.lat;
  const lng = typeof loc.lng === 'function' ? loc.lng() : loc.lng;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return { lat, lng };
}

/**
 * Checks whether an error object/message indicates Google Maps Platform quota exhaustion.
 */
export function isQuotaExceededError(err: unknown): boolean {
  if (!err) return false;
  const status = (err as any)?.status || (err as any)?.code;
  if (status === 429 || status === 'RESOURCE_EXHAUSTED' || status === 'OVER_QUERY_LIMIT') {
    return true;
  }
  const msg = String((err as any)?.message || err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('429')
  );
}
