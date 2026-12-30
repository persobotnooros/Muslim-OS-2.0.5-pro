import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LANGUAGES,
  TRANSLATIONS,
  getDirection,
  isRtlLang,
  normalizeLanguageCode,
} from './translations.ts';

test('supports all 12 required languages', () => {
  const codes = LANGUAGES.map((l) => l.code);
  assert.deepEqual(codes, [
    'en',
    'ar',
    'fr',
    'tr',
    'id',
    'ur',
    'ru',
    'zh',
    'es',
    'pt',
    'ja',
    'ko',
  ]);
});

test('marks Arabic and Urdu as RTL and all other 10 languages as LTR', () => {
  assert.equal(getDirection('ar'), 'rtl');
  assert.equal(isRtlLang('ar'), true);
  assert.equal(getDirection('ur'), 'rtl');
  assert.equal(isRtlLang('ur'), true);

  for (const code of ['en', 'fr', 'tr', 'id', 'ru', 'zh', 'es', 'pt', 'ja', 'ko'] as const) {
    assert.equal(getDirection(code), 'ltr');
    assert.equal(isRtlLang(code), false);
  }
});

test('normalizeLanguageCode validates all 12 supported codes and defaults to en', () => {
  for (const code of ['en', 'ar', 'fr', 'tr', 'id', 'ur', 'ru', 'zh', 'es', 'pt', 'ja', 'ko'] as const) {
    assert.equal(normalizeLanguageCode(code), code);
    assert.equal(normalizeLanguageCode(` ${code.toUpperCase()} `), code);
  }
  assert.equal(normalizeLanguageCode('de'), 'en');
  assert.equal(normalizeLanguageCode(null), 'en');
  assert.equal(normalizeLanguageCode(''), 'en');
});

test('all 12 languages contain non-empty values matching English structure including fiqhDisclaimer', () => {
  const en = TRANSLATIONS.en;

  function checkMatches(template: Record<string, any>, candidate: Record<string, any>, path: string) {
    for (const key of Object.keys(template)) {
      const nextPath = `${path}.${key}`;
      assert.ok(key in candidate, `Missing translation key: ${nextPath}`);
      if (typeof template[key] === 'string') {
        assert.equal(typeof candidate[key], 'string', `Expected string at ${nextPath}`);
        assert.ok(candidate[key].trim().length > 0, `Empty translation string at ${nextPath}`);
      } else {
        checkMatches(template[key], candidate[key], nextPath);
      }
    }
  }

  for (const lang of LANGUAGES) {
    checkMatches(en, TRANSLATIONS[lang.code], lang.code);
    assert.ok(TRANSLATIONS[lang.code].settings.fiqhDisclaimer.length > 20);
  }
});
