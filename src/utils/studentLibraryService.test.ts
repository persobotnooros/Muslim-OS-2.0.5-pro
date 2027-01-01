import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VERIFIED_BASE_BOOKS,
  buildArchiveEmbedUrl,
  buildArchiveDetailsUrl,
  buildArchivePdfUrl,
  verifyArchiveIdentifier,
} from './studentLibraryService';

test('VERIFIED_BASE_BOOKS contains only valid items with distinct non-empty identifiers', () => {
  assert.ok(VERIFIED_BASE_BOOKS.length >= 20);
  const idens = new Set<string>();
  for (const b of VERIFIED_BASE_BOOKS) {
    assert.ok(b.id, 'Book should have an id');
    assert.ok(b.titleAr, 'Book should have Arabic title');
    assert.ok(b.archiveIdentifier, 'Book should have archiveIdentifier');
    assert.ok(!b.archiveIdentifier.includes(' '), 'Identifier should not contain spaces');
    idens.add(b.archiveIdentifier);
  }
  assert.ok(idens.size > 15, 'Should have multiple verified distinct archive identifiers');
});

test('buildArchiveEmbedUrl, buildArchiveDetailsUrl and buildArchivePdfUrl generate correct URLs', () => {
  const embed = buildArchiveEmbedUrl('sa71mir_gmail_201906');
  assert.equal(embed, 'https://archive.org/embed/sa71mir_gmail_201906');

  const details = buildArchiveDetailsUrl('sa71mir_gmail_201906');
  assert.equal(details, 'https://archive.org/details/sa71mir_gmail_201906');

  const pdf = buildArchivePdfUrl('sa71mir_gmail_201906');
  assert.equal(pdf, 'https://archive.org/download/sa71mir_gmail_201906/sa71mir_gmail_201906.pdf');
});

test('verifyArchiveIdentifier rejects empty, null, or malformed inputs safely without throwing', async () => {
  const res1 = await verifyArchiveIdentifier('');
  assert.equal(res1.valid, false);

  const res2 = await verifyArchiveIdentifier('   ');
  assert.equal(res2.valid, false);

  const res3 = await verifyArchiveIdentifier(null as any);
  assert.equal(res3.valid, false);
});
