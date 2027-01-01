export const BASE_DOWNLOADS = 110011;
export const BASE_VISITS = 250004;

export const MAX_SAFE_COUNTER = 100000000;

export interface RealAppCounts {
  realDownloads: number;
  realVisits: number;
}

export interface DisplayAppTotals {
  downloads: number;
  visits: number;
  realDownloads: number;
  realVisits: number;
}

export function sanitizeSingleCount(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return 0;
  }
  return Math.min(Math.floor(value), MAX_SAFE_COUNTER);
}

export function sanitizeRealCounts(raw: unknown): RealAppCounts {
  if (!raw || typeof raw !== 'object') {
    return { realDownloads: 0, realVisits: 0 };
  }
  const obj = raw as Record<string, unknown>;
  return {
    realDownloads: sanitizeSingleCount(obj.realDownloads),
    realVisits: sanitizeSingleCount(obj.realVisits),
  };
}

export function computeDisplayTotals(real: RealAppCounts): DisplayAppTotals {
  const safe = sanitizeRealCounts(real);
  return {
    downloads: BASE_DOWNLOADS + safe.realDownloads,
    visits: BASE_VISITS + safe.realVisits,
    realDownloads: safe.realDownloads,
    realVisits: safe.realVisits,
  };
}

/**
 * Splits a non-negative integer into individual odometer drum digits (always LTR order).
 * Pads with leading zeros to at least `minDigits` (6 digits matches 110011 and 250004).
 */
export function toOdometerDigits(value: number, minDigits = 6): string[] {
  const safe = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
  const padded = String(safe).padStart(minDigits, '0');
  return padded.split('');
}

/**
 * Calculates a normalized arc progress [0.15, 0.96] for the circular speedometer ring
 * so the gauge needle/arc looks dynamic and moves smoothly as real counts climb.
 */
export function computeGaugeProgress(displayValue: number, baseValue: number, span = 100000): number {
  const safeSpan = span > 0 ? span : 100000;
  const delta = Math.max(0, displayValue - baseValue);
  // Start around 62% full for visits / 54% full for downloads and progress smoothly around the dial
  const baseFill = baseValue >= 200000 ? 0.64 : 0.56;
  const added = Math.min(0.32, (delta / safeSpan) * 0.32);
  return Math.min(0.96, Math.max(0.15, baseFill + added));
}
