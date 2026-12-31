import test from 'node:test';
import assert from 'node:assert/strict';
import {
  segmentTajweedText,
  getTajweedRuleName,
  getTajweedRuleClass,
  type TajweedRuleKind,
} from './tajweedColorizer';

test('Tajweed Colorizer segments Madd, Ghunnah, Ikhfa, and Qalqalah accurately', () => {
  // 1. Madd test
  const maddSegments = segmentTajweedText('السَّمَآءِ');
  assert.ok(
    maddSegments.some((s) => s.rule === 'madd'),
    'Expected Madd rule to be detected in السَّمَآءِ'
  );

  // 2. Ghunnah test
  const ghunnahSegments = segmentTajweedText('إِنَّ');
  assert.ok(
    ghunnahSegments.some((s) => s.rule === 'ghunnah'),
    'Expected Ghunnah rule to be detected in إِنَّ'
  );

  // 3. Ikhfa test
  const ikhfaSegments = segmentTajweedText('مِن قَبْلِ');
  assert.ok(
    ikhfaSegments.some((s) => s.rule === 'ikhfa'),
    'Expected Ikhfa rule to be detected in مِن قَبْلِ'
  );

  // 4. Qalqalah test
  const qalqalahSegments = segmentTajweedText('قَدْ');
  assert.ok(
    qalqalahSegments.some((s) => s.rule === 'qalqalah'),
    'Expected Qalqalah rule to be detected in قَدْ'
  );
});

test('getTajweedRuleName provides descriptive names in Arabic and English', () => {
  const rules: TajweedRuleKind[] = ['madd', 'ghunnah', 'ikhfa', 'qalqalah'];

  for (const rule of rules) {
    const arName = getTajweedRuleName(rule, true);
    const enName = getTajweedRuleName(rule, false);
    assert.ok(arName.length > 0, `Arabic rule name for ${rule} should not be empty`);
    assert.ok(enName.length > 0, `English rule name for ${rule} should not be empty`);
  }

  assert.equal(getTajweedRuleName('normal', true), '');
});

test('getTajweedRuleClass returns distinct, high-contrast classes for dark and light modes', () => {
  const rules: TajweedRuleKind[] = ['madd', 'ghunnah', 'ikhfa', 'qalqalah'];

  for (const rule of rules) {
    const lightClass = getTajweedRuleClass(rule, false);
    const darkClass = getTajweedRuleClass(rule, true);

    assert.ok(lightClass.includes('font-bold'), `Light class for ${rule} should have font-bold`);
    assert.ok(darkClass.includes('font-bold'), `Dark class for ${rule} should have font-bold`);
    assert.ok(lightClass.includes('text-'), `Light class for ${rule} should set text color`);
    assert.ok(darkClass.includes('text-'), `Dark class for ${rule} should set text color`);
  }
});

test('Arabic words remain intact without chopped or separated letters (غير مقطعة)', () => {
  const ayah = 'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ ﴿٧﴾';
  const segments = segmentTajweedText(ayah);

  // Reconstructed text must exactly match original string
  const reconstructed = segments.map((s) => s.text).join('');
  assert.equal(reconstructed, ayah);

  // The word ٱلضَّآلِّينَ must be in one intact segment with rule 'madd'
  const dallinSegment = segments.find((s) => s.text === 'ٱلضَّآلِّينَ');
  assert.ok(dallinSegment, 'Word ٱلضَّآلِّينَ should exist as one intact segment without mid-word splits');
  assert.equal(dallinSegment?.rule, 'madd');

  // No segment should be an isolated letter inside a word like 'آ'
  const isolatedAlef = segments.find((s) => s.text === 'آ');
  assert.equal(isolatedAlef, undefined, 'There should be no isolated chopped Madd letters');
});
