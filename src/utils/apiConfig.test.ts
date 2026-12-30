import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeApiBaseUrl,
  safeNormalizeApiBaseUrl,
  resolveApiUrl,
} from './apiConfig';

test('normalizeApiBaseUrl trims whitespace and trailing slashes', () => {
  assert.equal(normalizeApiBaseUrl('  https://muslimos.example.com/  '), 'https://muslimos.example.com');
  assert.equal(normalizeApiBaseUrl('https://muslimos.example.com/app///'), 'https://muslimos.example.com/app');
  assert.equal(normalizeApiBaseUrl('   '), '');
});

test('normalizeApiBaseUrl rejects invalid or unsupported schemes', () => {
  assert.throws(() => normalizeApiBaseUrl('not-a-url'));
  assert.throws(() => normalizeApiBaseUrl('ftp://example.com'));
  assert.throws(() => normalizeApiBaseUrl('javascript:alert(1)'));
});

test('safeNormalizeApiBaseUrl returns empty string for invalid values', () => {
  assert.equal(safeNormalizeApiBaseUrl(null), '');
  assert.equal(safeNormalizeApiBaseUrl('invalid'), '');
  assert.equal(safeNormalizeApiBaseUrl('http://localhost:3000/'), 'http://localhost:3000');
});

test('resolveApiUrl prefers override URL, falls back to env URL, then relative path', () => {
  assert.equal(
    resolveApiUrl('/api/muslim-ai', 'https://custom.example.com/', 'https://env.example.com'),
    'https://custom.example.com/api/muslim-ai'
  );
  assert.equal(
    resolveApiUrl('api/muslim-ai', '', 'https://env.example.com/'),
    'https://env.example.com/api/muslim-ai'
  );
  assert.equal(resolveApiUrl('/api/muslim-ai', '', ''), '/api/muslim-ai');
  assert.equal(resolveApiUrl('/api/muslim-ai', 'bad-url', ''), '/api/muslim-ai');
});
