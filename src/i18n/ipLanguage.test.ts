import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countryCodeToLanguage,
  extractClientIp,
  isPrivateOrLoopbackIp,
  isValidPublicIp,
  languageFromAcceptLanguage,
} from './ipLanguage.ts';

test('countryCodeToLanguage maps representative countries to all 12 supported languages', () => {
  assert.equal(countryCodeToLanguage('TN'), 'ar');
  assert.equal(countryCodeToLanguage('sa'), 'ar');
  assert.equal(countryCodeToLanguage('FR'), 'fr');
  assert.equal(countryCodeToLanguage('TR'), 'tr');
  assert.equal(countryCodeToLanguage('ID'), 'id');
  assert.equal(countryCodeToLanguage('PK'), 'ur');
  assert.equal(countryCodeToLanguage('RU'), 'ru');
  assert.equal(countryCodeToLanguage('CN'), 'zh');
  assert.equal(countryCodeToLanguage('ES'), 'es');
  assert.equal(countryCodeToLanguage('BR'), 'pt');
  assert.equal(countryCodeToLanguage('JP'), 'ja');
  assert.equal(countryCodeToLanguage('KR'), 'ko');
  assert.equal(countryCodeToLanguage('US'), 'en');
  assert.equal(countryCodeToLanguage('XX'), null);
  assert.equal(countryCodeToLanguage('INVALID'), null);
});

test('isValidPublicIp rejects loopback, private, and malformed inputs', () => {
  assert.equal(isValidPublicIp('8.8.8.8'), true);
  assert.equal(isValidPublicIp('::ffff:196.203.10.2'), true);
  assert.equal(isValidPublicIp('2001:4860:4860::8888'), true);

  assert.equal(isPrivateOrLoopbackIp('127.0.0.1'), true);
  assert.equal(isValidPublicIp('127.0.0.1'), false);
  assert.equal(isValidPublicIp('::1'), false);
  assert.equal(isValidPublicIp('10.0.0.5'), false);
  assert.equal(isValidPublicIp('172.16.0.1'), false);
  assert.equal(isValidPublicIp('192.168.1.10'), false);
  assert.equal(isValidPublicIp('196.203.10.2/../../etc'), false);
  assert.equal(isValidPublicIp(''), false);
});

test('extractClientIp reads first forwarded IP and strips IPv4-mapped prefix', () => {
  assert.equal(extractClientIp('41.224.10.5, 10.0.0.1', '::ffff:127.0.0.1'), '41.224.10.5');
  assert.equal(extractClientIp(undefined, '::ffff:127.0.0.1'), '127.0.0.1');
  assert.equal(extractClientIp(null, null), null);
});

test('languageFromAcceptLanguage respects q-weights and regional subtags', () => {
  assert.equal(languageFromAcceptLanguage('zh-CN,zh;q=0.9,en;q=0.8'), 'zh');
  assert.equal(languageFromAcceptLanguage('de-DE;q=0.9,ja-JP;q=0.7,en;q=0.5'), 'ja');
  assert.equal(languageFromAcceptLanguage('de-DE,it;q=0.8'), null);
});
