import { LanguageCode, isSupportedLanguageCode } from './translations.ts';

const COUNTRY_TO_LANG: Record<string, LanguageCode> = {
  // Arabic
  SA: 'ar', TN: 'ar', EG: 'ar', DZ: 'ar', MA: 'ar', LY: 'ar', AE: 'ar',
  QA: 'ar', KW: 'ar', BH: 'ar', OM: 'ar', JO: 'ar', LB: 'ar', SY: 'ar',
  IQ: 'ar', YE: 'ar', PS: 'ar', SD: 'ar', MR: 'ar', SO: 'ar', DJ: 'ar', KM: 'ar',
  // French
  FR: 'fr', BE: 'fr', MC: 'fr', LU: 'fr', SN: 'fr', CI: 'fr', CM: 'fr',
  MG: 'fr', ML: 'fr', NE: 'fr', BF: 'fr', TG: 'fr', BJ: 'fr', GN: 'fr',
  TD: 'fr', CG: 'fr', CD: 'fr', GA: 'fr', HT: 'fr',
  // Turkish
  TR: 'tr', CY: 'tr',
  // Indonesian / Malay region
  ID: 'id', MY: 'id', BN: 'id',
  // Urdu
  PK: 'ur',
  // Russian-speaking region
  RU: 'ru', BY: 'ru', KZ: 'ru', KG: 'ru', TJ: 'ru', UZ: 'ru', MD: 'ru', AM: 'ru',
  // Chinese-speaking region
  CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh', SG: 'zh',
  // Spanish-speaking region
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es',
  EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
  SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es', PR: 'es', GQ: 'es',
  // Portuguese-speaking region
  PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
  // Japanese
  JP: 'ja',
  // Korean
  KR: 'ko',
  // English
  US: 'en', GB: 'en', CA: 'en', AU: 'en', NZ: 'en', IE: 'en', ZA: 'en',
  NG: 'en', KE: 'en', GH: 'en', PH: 'en', IN: 'en',
};

export function countryCodeToLanguage(countryCode?: string | null): LanguageCode | null {
  if (!countryCode) return null;
  const normalized = countryCode.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalized) || normalized === 'XX' || normalized === 'ZZ') {
    return null;
  }
  return COUNTRY_TO_LANG[normalized] ?? null;
}

export function stripIpv6MappedPrefix(ip: string): string {
  const trimmed = ip.trim();
  return trimmed.startsWith('::ffff:') ? trimmed.slice(7) : trimmed;
}

export function isPrivateOrLoopbackIp(rawIp: string): boolean {
  const ip = stripIpv6MappedPrefix(rawIp);
  if (!ip) return true;
  if (ip === '::1' || ip === '::' || ip === '0.0.0.0') return true;
  if (/^127\./.test(ip)) return true;
  if (/^10\./.test(ip)) return true;
  if (/^192\.168\./.test(ip)) return true;
  if (/^169\.254\./.test(ip)) return true;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(ip)) return true;
  if (/^0\./.test(ip)) return true;
  const lower = ip.toLowerCase();
  if (lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80:')) {
    return true;
  }
  return false;
}

const IPV4_RE =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
const IPV6_RE = /^[0-9a-fA-F:]{2,45}$/;

export function isValidPublicIp(rawIp?: string | null): boolean {
  if (!rawIp) return false;
  const ip = stripIpv6MappedPrefix(rawIp);
  const syntaxOk = IPV4_RE.test(ip) || (ip.includes(':') && IPV6_RE.test(ip));
  if (!syntaxOk) return false;
  return !isPrivateOrLoopbackIp(ip);
}

export function extractClientIp(
  forwardedForHeader?: string | string[] | null,
  remoteAddress?: string | null
): string | null {
  const rawForwarded = Array.isArray(forwardedForHeader)
    ? forwardedForHeader[0]
    : forwardedForHeader;
  if (rawForwarded && typeof rawForwarded === 'string') {
    const first = rawForwarded.split(',')[0]?.trim();
    if (first) return stripIpv6MappedPrefix(first);
  }
  if (remoteAddress && typeof remoteAddress === 'string') {
    return stripIpv6MappedPrefix(remoteAddress);
  }
  return null;
}

export function languageFromAcceptLanguage(header?: string | null): LanguageCode | null {
  if (!header) return null;
  const parts = header
    .split(',')
    .map((item) => {
      const [tagPart, qPart] = item.trim().split(';');
      const base = (tagPart || '').trim().toLowerCase().split('-')[0];
      let q = 1;
      if (qPart) {
        const match = qPart.trim().match(/^q=([0-9.]+)$/i);
        if (match) q = Number(match[1]);
      }
      return { base, q: Number.isFinite(q) ? q : 0 };
    })
    .filter((entry) => entry.base.length > 0)
    .sort((a, b) => b.q - a.q);

  for (const entry of parts) {
    if (isSupportedLanguageCode(entry.base)) {
      return entry.base;
    }
  }
  return null;
}
