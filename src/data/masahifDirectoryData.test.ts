import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOW_TO_CHOOSE_GUIDES,
  MASAHIF_DIRECTORY,
  buildMushafDirectPdfUrl,
  buildMushafEmbedUrl,
  filterMasahifDirectory,
} from './masahifDirectoryData';

test('Masahif directory contains single narrations, comparative Qiraat editions, and valid Archive references', () => {
  assert.ok(MASAHIF_DIRECTORY.length >= 25);

  const single = MASAHIF_DIRECTORY.filter((m) => m.category === 'single_narration');
  const comparative = MASAHIF_DIRECTORY.filter((m) => m.category === 'comparative_qiraat');

  assert.ok(single.length >= 16);
  assert.ok(comparative.length >= 8);

  const ids = new Set<string>();
  for (const item of MASAHIF_DIRECTORY) {
    assert.ok(item.id && !ids.has(item.id), `Duplicate or missing id: ${item.id}`);
    ids.add(item.id);
    assert.ok(item.titleAr && item.titleEn);
    assert.ok(item.narrationAr && item.narrationEn);
    assert.ok(item.publisherAr && item.publisherEn);
    assert.ok(item.featuresAr && item.bestUseAr);
    assert.ok(item.availabilityAr);
    assert.ok(item.archiveIdentifier.length > 0);
    assert.ok(item.pdfFileName.toLowerCase().endsWith('.pdf'));
    assert.ok(buildMushafEmbedUrl(item.archiveIdentifier).startsWith('https://archive.org/embed/'));
    assert.ok(buildMushafDirectPdfUrl(item.archiveIdentifier, item.pdfFileName).startsWith('https://archive.org/download/'));
  }

  for (const guide of HOW_TO_CHOOSE_GUIDES) {
    assert.ok(guide.recommendedIds.length >= 2);
    for (const recId of guide.recommendedIds) {
      assert.ok(ids.has(recId), `Recommended id not found in catalog: ${recId}`);
    }
  }
});

test('Filter helper supports search by name/narration/publisher, category tabs, and bookmarked filter', () => {
  const emptySet = new Set<string>();
  assert.equal(
    filterMasahifDirectory(MASAHIF_DIRECTORY, '', 'all', false, emptySet).length,
    MASAHIF_DIRECTORY.length
  );

  const warshResults = filterMasahifDirectory(MASAHIF_DIRECTORY, 'ورش', 'single_narration', false, emptySet);
  assert.ok(warshResults.some((m) => m.id === 'mushaf-mohammedi-warsh'));

  const fahdResults = filterMasahifDirectory(MASAHIF_DIRECTORY, 'مجمع الملك فهد', 'all', false, emptySet);
  assert.ok(fahdResults.some((m) => m.id === 'mushaf-madinah-hafs'));
  assert.ok(fahdResults.some((m) => m.id === 'mushaf-fahd-susi'));

  const damrahResults = filterMasahifDirectory(MASAHIF_DIRECTORY, 'توفيق ضمرة', 'comparative_qiraat', false, emptySet);
  assert.ok(damrahResults.length >= 3);

  const bookmarked = new Set(['mushaf-qalun-tunisia', 'mushaf-tawafuqat-color']);
  const favOnly = filterMasahifDirectory(MASAHIF_DIRECTORY, '', 'all', true, bookmarked);
  assert.equal(favOnly.length, 2);
});
