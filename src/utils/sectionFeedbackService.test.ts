import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXCLUDED_FEEDBACK_TABS,
  INCLUDED_FEEDBACK_SECTIONS,
  SECTION_FEEDBACK_MAX_AUTHOR,
  SECTION_FEEDBACK_MAX_MESSAGE,
  isSectionFeedbackEnabled,
  validateFeedbackInput,
} from './sectionFeedbackService';

test('Excluded tabs never enable section feedback and all other 32 sections are enabled', () => {
  for (const excluded of ['settings', 'about', 'privacy', 'contact']) {
    assert.equal(EXCLUDED_FEEDBACK_TABS.has(excluded), true);
    assert.equal(isSectionFeedbackEnabled(excluded), false);
  }

  assert.equal(INCLUDED_FEEDBACK_SECTIONS.length, 32);
  for (const section of INCLUDED_FEEDBACK_SECTIONS) {
    assert.equal(isSectionFeedbackEnabled(section), true);
  }
  assert.equal(isSectionFeedbackEnabled('masahif'), true);
  assert.equal(isSectionFeedbackEnabled('quran-encyclopedia'), true);
  assert.equal(isSectionFeedbackEnabled('sciences-tree'), true);
  assert.equal(isSectionFeedbackEnabled('scholars'), true);
  assert.equal(isSectionFeedbackEnabled('islamic-atlas'), true);
  assert.equal(isSectionFeedbackEnabled('family'), true);

  assert.equal(isSectionFeedbackEnabled('unknown_tab'), false);
});

test('Feedback payload validation enforces category, section, length limits, and optional author', () => {
  const validAnon = validateFeedbackInput({
    sectionId: 'tajweed',
    category: 'dua',
    authorName: '',
    message: 'بارك الله فيكم ونفع بكم الأمة',
  });
  assert.equal(validAnon.ok, true);
  if (validAnon.ok) {
    assert.equal(validAnon.data.authorName, '');
    assert.equal(validAnon.data.category, 'dua');
  }

  const validNamed = validateFeedbackInput({
    sectionId: 'shrines',
    category: 'thanks',
    authorName: '  طالب علم   من تونس  ',
    message: 'جزاكم الله خيراً على توثيق زاوية قصيبة المديوني',
  });
  assert.equal(validNamed.ok, true);
  if (validNamed.ok) {
    assert.equal(validNamed.data.authorName, 'طالب علم من تونس');
  }

  const tooShort = validateFeedbackInput({
    sectionId: 'library',
    category: 'benefit',
    message: 'ok',
  });
  assert.deepEqual(tooShort, { ok: false, reason: 'too_short' });

  const tooLong = validateFeedbackInput({
    sectionId: 'library',
    category: 'opinion',
    message: 'ا'.repeat(SECTION_FEEDBACK_MAX_MESSAGE + 1),
  });
  assert.deepEqual(tooLong, { ok: false, reason: 'too_long' });

  const rejectedExcluded = validateFeedbackInput({
    sectionId: 'settings',
    category: 'opinion',
    message: 'تجربة قسم الإعدادات',
  });
  assert.deepEqual(rejectedExcluded, { ok: false, reason: 'invalid_section' });

  const longAuthor = validateFeedbackInput({
    sectionId: 'quran',
    category: 'benefit',
    authorName: 'س'.repeat(SECTION_FEEDBACK_MAX_AUTHOR + 20),
    message: 'استفادة عظيمة من المصحف الكريم',
  });
  assert.equal(longAuthor.ok, true);
  if (longAuthor.ok) {
    assert.equal(longAuthor.data.authorName.length, SECTION_FEEDBACK_MAX_AUTHOR);
  }
});
