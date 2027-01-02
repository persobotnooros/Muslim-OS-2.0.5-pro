import { Capacitor } from '@capacitor/core';

export const API_BASE_URL_STORAGE_KEY = 'muslim_os_api_base_url';

/**
 * Validates and normalizes an API base URL.
 * Returns empty string if input is blank.
 * Throws an Error if input is non-empty and not a valid http(s) URL.
 */
export function normalizeApiBaseUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) {
    return '';
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('Please enter a valid URL starting with https:// or http://');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Server URL must use https:// or http://');
  }

  return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, '');
}

/**
 * Safe URL normalization that returns null instead of throwing.
 */
export function safeNormalizeApiBaseUrl(raw: string | null | undefined): string {
  if (!raw) return '';
  try {
    return normalizeApiBaseUrl(raw);
  } catch {
    return '';
  }
}

/**
 * Resolves an API path against an optional override URL, optional env base URL,
 * or keeps it relative for web deployments where the frontend and Express API share an origin.
 */
export function resolveApiUrl(
  path: string,
  overrideBaseUrl?: string | null,
  envBaseUrl?: string | null
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const chosenBase =
    safeNormalizeApiBaseUrl(overrideBaseUrl) || safeNormalizeApiBaseUrl(envBaseUrl);

  if (!chosenBase) {
    return normalizedPath;
  }

  return `${chosenBase}${normalizedPath}`;
}

export function isNativePlatform(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function getSavedApiBaseUrl(): string {
  try {
    return safeNormalizeApiBaseUrl(localStorage.getItem(API_BASE_URL_STORAGE_KEY));
  } catch {
    return '';
  }
}

export function getMuslimAiEndpoint(): string {
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.VITE_API_BASE_URL as string | undefined)
      : undefined;
  return resolveApiUrl('/api/muslim-ai', getSavedApiBaseUrl(), envUrl);
}

export function getDetectLanguageEndpoint(): string {
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.VITE_API_BASE_URL as string | undefined)
      : undefined;
  return resolveApiUrl('/api/detect-language', getSavedApiBaseUrl(), envUrl);
}

export function getIslamicResearchEndpoint(): string {
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.VITE_API_BASE_URL as string | undefined)
      : undefined;
  return resolveApiUrl('/api/islamic-research', getSavedApiBaseUrl(), envUrl);
}

