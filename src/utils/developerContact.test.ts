import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_CATEGORIES,
  CONTACT_MESSAGE_TYPES,
  DEVELOPER_WHATSAPP_DISPLAY,
  DEVELOPER_WHATSAPP_INTL,
  buildDeveloperWhatsAppUrl,
  formatDeveloperWhatsAppMessage,
} from './developerContact';

test('Developer contact constants match official WhatsApp number', () => {
  assert.equal(DEVELOPER_WHATSAPP_DISPLAY, '0021653991109');
  assert.equal(DEVELOPER_WHATSAPP_INTL, '21653991109');
});

test('Contact categories cover all major app sections and message types', () => {
  const ids = CONTACT_CATEGORIES.map((c) => c.id);
  for (const required of [
    'quran',
    'tajweed',
    'mutun',
    'nahw',
    'fiqh',
    'prayer',
    'adhkar',
    'fasting',
    'finance',
    'knowledge',
    'mosques',
    'notes',
    'settings',
    'general',
  ]) {
    assert.ok(ids.includes(required as never), `Missing category ${required}`);
  }
  assert.ok(CONTACT_MESSAGE_TYPES.length >= 4);
});

test('formatDeveloperWhatsAppMessage includes selected section, type, name, and body', () => {
  const formatted = formatDeveloperWhatsAppMessage({
    categoryId: 'mutun',
    messageType: 'scholarly',
    senderName: 'يوسف',
    body: 'ملاحظة بخصوص بيت في الشاطبية',
  });
  assert.ok(formatted.includes('خزانة المتون العلمية'));
  assert.ok(formatted.includes('تصحيح أو ملاحظة علمية'));
  assert.ok(formatted.includes('يوسف'));
  assert.ok(formatted.includes('ملاحظة بخصوص بيت في الشاطبية'));
});

test('buildDeveloperWhatsAppUrl encodes text safely targeting wa.me/21653991109', () => {
  const msg = 'السلام عليكم\nتجربة & اختبار';
  const url = buildDeveloperWhatsAppUrl(msg);
  assert.ok(url.startsWith('https://wa.me/21653991109?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), msg);
});
