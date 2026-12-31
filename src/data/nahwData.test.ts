import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { NAHW_AJURRUMIYYAH_CHAPTERS, NAHW_QUIZ_QUESTIONS, type NahwChapter } from './nahwData';
import {
  AJURRUMIYYAH_UNIFIED_MAP,
  ALFIYYAH_GROUPS,
  IMRITI_GROUPS,
  NAHW_EXTRA_QUIZ_QUESTIONS,
  UNIFIED_NAHW_TOPICS,
  filterPoemChapters,
  filterUnifiedTopics,
  getNahwPresetSources,
  toggleNahwSourceSelection,
  type NahwPoemChapter,
  type NahwPoemWork,
} from './nahwMutunData';

function loadPoemFromDisk(id: 'imriti' | 'alfiyyah'): NahwPoemWork {
  const filePath = path.join(process.cwd(), 'public', 'data', 'nahw', `${id}.json`);
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as NahwPoemWork;
}

test('Imriti JSON contains complete 34 chapters and 254 sequential verses with tafsir', () => {
  const imriti = loadPoemFromDisk('imriti');
  assert.equal(imriti.id, 'imriti');
  assert.equal(imriti.totalVerses, 254);
  assert.equal(imriti.chapters.length, 34);

  const imritiGroupIds = new Set(IMRITI_GROUPS.map((g) => g.id));
  const unifiedTopicIds = new Set(UNIFIED_NAHW_TOPICS.map((t) => t.id));
  const mappedImritiIds = new Set(UNIFIED_NAHW_TOPICS.flatMap((t) => t.imritiIds));

  const seenNumbers: number[] = [];
  for (let i = 0; i < imriti.chapters.length; i++) {
    const ch = imriti.chapters[i];
    assert.equal(ch.order, i + 1);
    assert.ok(imritiGroupIds.has(ch.groupId as (typeof IMRITI_GROUPS)[number]['id']));
    assert.ok(ch.titleAr.trim().length > 0);
    assert.ok(ch.summaryAr.trim().length > 10);
    assert.ok(ch.summaryEn.trim().length > 10);
    assert.ok(unifiedTopicIds.has(ch.unifiedTopicId), `Unknown unifiedTopicId ${ch.unifiedTopicId}`);
    assert.ok(mappedImritiIds.has(ch.id), `Imriti chapter ${ch.id} missing in UNIFIED_NAHW_TOPICS`);
    assert.ok(ch.verses.length > 0);

    for (const v of ch.verses) {
      seenNumbers.push(v.number);
      assert.ok(v.sadrAr.trim().length > 3, `Empty sadr at Imriti v.${v.number}`);
      assert.ok(v.ajuzAr.trim().length > 3, `Empty ajuz at Imriti v.${v.number}`);
      assert.ok(v.tafsirAr.trim().length > 8, `Empty tafsirAr at Imriti v.${v.number}`);
      assert.ok(v.tafsirEn.trim().length > 8, `Empty tafsirEn at Imriti v.${v.number}`);
    }
  }

  assert.deepEqual(
    seenNumbers,
    Array.from({ length: 254 }, (_, idx) => idx + 1)
  );
});

test('Alfiyyah JSON contains complete 82 chapters and 1002 sequential verses with tafsir', () => {
  const alfiyyah = loadPoemFromDisk('alfiyyah');
  assert.equal(alfiyyah.id, 'alfiyyah');
  assert.equal(alfiyyah.totalVerses, 1002);
  assert.equal(alfiyyah.chapters.length, 82);

  const alfGroupIds = new Set(ALFIYYAH_GROUPS.map((g) => g.id));
  const unifiedTopicIds = new Set(UNIFIED_NAHW_TOPICS.map((t) => t.id));
  const mappedAlfIds = new Set(UNIFIED_NAHW_TOPICS.flatMap((t) => t.alfiyyahIds));

  const seenNumbers: number[] = [];
  for (let i = 0; i < alfiyyah.chapters.length; i++) {
    const ch = alfiyyah.chapters[i];
    assert.equal(ch.order, i + 1);
    assert.ok(alfGroupIds.has(ch.groupId as (typeof ALFIYYAH_GROUPS)[number]['id']));
    assert.ok(ch.titleAr.trim().length > 0);
    assert.ok(ch.summaryAr.trim().length > 10);
    assert.ok(ch.summaryEn.trim().length > 10);
    assert.ok(unifiedTopicIds.has(ch.unifiedTopicId), `Unknown unifiedTopicId ${ch.unifiedTopicId}`);
    assert.ok(mappedAlfIds.has(ch.id), `Alfiyyah chapter ${ch.id} missing in UNIFIED_NAHW_TOPICS`);
    assert.ok(ch.verses.length > 0);

    for (const v of ch.verses) {
      seenNumbers.push(v.number);
      assert.ok(v.sadrAr.trim().length > 3, `Empty sadr at Alfiyyah v.${v.number}`);
      assert.ok(v.ajuzAr.trim().length > 3, `Empty ajuz at Alfiyyah v.${v.number}`);
      assert.ok(v.tafsirAr.trim().length > 8, `Empty tafsirAr at Alfiyyah v.${v.number}`);
      assert.ok(v.tafsirEn.trim().length > 8, `Empty tafsirEn at Alfiyyah v.${v.number}`);
    }
  }

  assert.deepEqual(
    seenNumbers,
    Array.from({ length: 1002 }, (_, idx) => idx + 1)
  );
});

test('All Ajurrumiyyah chapters map cleanly into UNIFIED_NAHW_TOPICS', () => {
  const mappedAjur = new Set(UNIFIED_NAHW_TOPICS.flatMap((t) => t.ajurrumiyyahIds));
  const unifiedIds = new Set(UNIFIED_NAHW_TOPICS.map((t) => t.id));
  for (const ch of NAHW_AJURRUMIYYAH_CHAPTERS) {
    assert.ok(mappedAjur.has(ch.id), `Missing ${ch.id} in UNIFIED_NAHW_TOPICS`);
    assert.ok(
      unifiedIds.has(AJURRUMIYYAH_UNIFIED_MAP[ch.id]),
      `Missing AJURRUMIYYAH_UNIFIED_MAP for ${ch.id}`
    );
  }
});

test('Source selection presets, toggles, and search filters work reliably', () => {
  // Never allow toggling off the last remaining active source
  assert.deepEqual(toggleNahwSourceSelection(['imriti'], 'imriti'), ['imriti']);
  assert.deepEqual(toggleNahwSourceSelection(['imriti'], 'alfiyyah'), ['imriti', 'alfiyyah']);
  assert.deepEqual(toggleNahwSourceSelection(['ajurrumiyyah', 'imriti', 'alfiyyah'], 'ajurrumiyyah'), [
    'imriti',
    'alfiyyah',
  ]);
  assert.deepEqual(getNahwPresetSources('imriti_alfiyyah'), ['imriti', 'alfiyyah']);
  assert.deepEqual(getNahwPresetSources('all_three'), ['ajurrumiyyah', 'imriti', 'alfiyyah']);

  const imriti = loadPoemFromDisk('imriti');
  const alfiyyah = loadPoemFromDisk('alfiyyah');

  const ishtighalChapters = filterPoemChapters(alfiyyah.chapters, 'all', 'الاشتغال');
  assert.ok(ishtighalChapters.some((c) => c.id === 'alf-19-ishtighal'));

  const tasrifOnly = filterPoemChapters(alfiyyah.chapters, 'alf_tasrif', '');
  assert.equal(tasrifOnly.length, 10);

  const ajMap = new Map<string, NahwChapter>(NAHW_AJURRUMIYYAH_CHAPTERS.map((c) => [c.id, c]));
  const imMap = new Map<string, NahwPoemChapter>(imriti.chapters.map((c) => [c.id, c]));
  const alfMap = new Map<string, NahwPoemChapter>(alfiyyah.chapters.map((c) => [c.id, c]));

  const combinedResults = filterUnifiedTopics(
    UNIFIED_NAHW_TOPICS,
    'all',
    'الكلام',
    ['imriti', 'alfiyyah'],
    ajMap,
    imMap,
    alfMap
  );
  assert.ok(combinedResults.some((t) => t.id === 'u-kalam'));
});

test('Nahw and extended Imriti/Alfiyyah quiz questions are valid', () => {
  for (const q of [...NAHW_QUIZ_QUESTIONS, ...NAHW_EXTRA_QUIZ_QUESTIONS]) {
    assert.equal(q.optionsAr.length, 4);
    assert.equal(q.optionsEn.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
  }
});
