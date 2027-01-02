import test from 'node:test';
import assert from 'node:assert/strict';
import { ISLAMIC_SCHOLARS, filterIslamicScholars } from './islamicScholarsData.ts';
import { FAMILY_CHAPTERS, FAMILY_GUIDE_TOPICS, filterFamilyTopics } from './familyGuideData.ts';
import { ISLAMIC_SCIENCES_EDGES, ISLAMIC_SCIENCES_NODES } from './islamicSciencesTreeData.ts';
import {
  ATLAS_DYNASTY_ERAS,
  ATLAS_JOURNEYS,
  ATLAS_LOCATIONS,
  projectLatLng,
  projectMaghrebTunisia,
} from './islamicAtlasData.ts';
import { QURAN_SCIENCES_CHAPTERS, filterQuranChapters } from './quranSciencesEncyclopediaData.ts';

test('Scholars encyclopedia has deep coverage and Tunisian/Qayrawan/Quran-science scholars', () => {
  assert.ok(ISLAMIC_SCHOLARS.length >= 20);
  const zaytunaResults = filterIslamicScholars(ISLAMIC_SCHOLARS, 'الزيتونة', 'all', 'all');
  assert.ok(zaytunaResults.length >= 3);
  assert.ok(zaytunaResults.some((s) => s.id === 'ibn-ashur'));
  assert.ok(zaytunaResults.some((s) => s.id === 'ibn-khaldun'));
  assert.ok(zaytunaResults.some((s) => s.id === 'ibn-arafa-tunisi'));
});

test('Family Guide covers all 12 chapters across all 5 Madhhabs including Dhahiri', () => {
  const realChapters = FAMILY_CHAPTERS.filter((c) => c.id !== 'all');
  assert.equal(realChapters.length, 12);
  assert.equal(FAMILY_GUIDE_TOPICS.length, 12);
  for (const ch of realChapters) {
    const match = filterFamilyTopics(FAMILY_GUIDE_TOPICS, ch.id as any, '');
    assert.equal(match.length, 1);
    const topic = match[0];
    assert.ok(topic.opinions.hanafi.sourceBookAr.length > 0);
    assert.ok(topic.opinions.maliki.sourceBookAr.length > 0);
    assert.ok(topic.opinions.shafii.sourceBookAr.length > 0);
    assert.ok(topic.opinions.hanbali.sourceBookAr.length > 0);
    assert.ok(topic.opinions.dhahiri.sourceBookAr.length > 0);
  }
});

test('Islamic Sciences Tree has 14 disciplines with valid graph edges and cross-references', () => {
  assert.equal(ISLAMIC_SCIENCES_NODES.length, 14);
  const nodeIds = new Set(ISLAMIC_SCIENCES_NODES.map((n) => n.id));
  const scholarIds = new Set(ISLAMIC_SCHOLARS.map((s) => s.id));

  for (const edge of ISLAMIC_SCIENCES_EDGES) {
    assert.ok(nodeIds.has(edge.from), `Unknown edge from ${edge.from}`);
    assert.ok(nodeIds.has(edge.to), `Unknown edge to ${edge.to}`);
  }
  for (const node of ISLAMIC_SCIENCES_NODES) {
    assert.equal(node.studyRoadmap.length, 3);
    for (const sid of node.scholarIds) {
      assert.ok(scholarIds.has(sid), `Unknown scholarId ${sid} on science ${node.id}`);
    }
  }
});

test('Islamic Atlas links cleanly to Scholars and includes Tunisia/Maghreb/Andalus centers', () => {
  const placeIds = new Set(ATLAS_LOCATIONS.map((p) => p.id));
  for (const s of ISLAMIC_SCHOLARS) {
    for (const pid of s.placeIds) {
      assert.ok(placeIds.has(pid), `Missing Atlas placeId ${pid} referenced by ${s.id}`);
    }
  }
  const tunisiaSpecial = ATLAS_LOCATIONS.filter((l) => l.isTunisiaSpecial);
  assert.ok(tunisiaSpecial.length >= 4);
  assert.ok(ATLAS_JOURNEYS.length >= 5);
  assert.ok(ATLAS_DYNASTY_ERAS.length >= 4);

  const worldPt = projectLatLng(35.6811, 10.1038);
  assert.ok(worldPt.x > 0 && worldPt.x < 1000 && worldPt.y > 0 && worldPt.y < 520);
  const maghrebPt = projectMaghrebTunisia(36.7972, 10.1711);
  assert.ok(maghrebPt.x > 0 && maghrebPt.x < 1000 && maghrebPt.y > 0 && maghrebPt.y < 520);
});

test('Quran Sciences Encyclopedia includes 18 complete chapters with 3 levels and quizzes', () => {
  assert.equal(QURAN_SCIENCES_CHAPTERS.length, 18);
  for (let i = 0; i < QURAN_SCIENCES_CHAPTERS.length; i++) {
    const ch = QURAN_SCIENCES_CHAPTERS[i];
    assert.equal(ch.chapterNumber, i + 1);
    assert.ok(ch.levelsContent.beginner.length > 20);
    assert.ok(ch.levelsContent.intermediate.length > 20);
    assert.ok(ch.levelsContent.specialist.length > 20);
    assert.ok(ch.canonicalReferencesAr.length >= 3);
    assert.ok(ch.quiz.length >= 1);
  }
  const naskh = filterQuranChapters(QURAN_SCIENCES_CHAPTERS, 'الناسخ والمنسوخ', 'all');
  assert.ok(naskh.some((c) => c.id === 'nasikh-mansukh'));
});
