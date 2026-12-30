import { LatLngPoint, calculateDistanceMeters } from './mosqueUtils';

export const KAABA_COORDS: LatLngPoint = {
  lat: 21.4225,
  lng: 39.8262,
};

export interface QiblaInfo {
  bearingDegrees: number;
  distanceKm: number;
  cardinalEn: string;
  cardinalAr: string;
}

const CARDINALS_EN = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const;
const CARDINALS_AR = [
  'شمال',
  'شمال شرق',
  'شرق',
  'جنوب شرق',
  'جنوب',
  'جنوب غرب',
  'غرب',
  'شمال غرب',
] as const;

/**
 * Calculates initial great-circle Qibla bearing (0..360 deg from True North)
 * and distance in km from any coordinate to the Kaaba in Makkah.
 */
export function calculateQiblaInfo(origin: LatLngPoint): QiblaInfo {
  const distanceMeters = calculateDistanceMeters(origin, KAABA_COORDS);
  const distanceKm = Math.round(distanceMeters / 1000);

  if (distanceKm < 1) {
    return {
      bearingDegrees: 0,
      distanceKm: 0,
      cardinalEn: 'N',
      cardinalAr: 'شمال',
    };
  }

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;

  const lat1 = toRad(origin.lat);
  const lat2 = toRad(KAABA_COORDS.lat);
  const dLng = toRad(KAABA_COORDS.lng - origin.lng);

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

  const rawBearing = (toDeg(Math.atan2(y, x)) + 360) % 360;
  const bearingDegrees = Math.round(rawBearing);
  const sector = Math.round(bearingDegrees / 45) % 8;

  return {
    bearingDegrees,
    distanceKm,
    cardinalEn: CARDINALS_EN[sector],
    cardinalAr: CARDINALS_AR[sector],
  };
}
