import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  TUNISIAN_RELIGIOUS_SITES,
  TUNISIAN_REGIONS,
  TUNISIAN_SITE_CATEGORIES,
  filterTunisianSites,
} from './tunisianReligousSitesData';

test('Tunisian religious sites dataset integrity, Sufi zawiyas, and local image assets', () => {
  assert.ok(TUNISIAN_RELIGIOUS_SITES.length >= 25);

  const hasChebba = TUNISIAN_RELIGIOUS_SITES.some((s) => s.cityAr.includes('الشابة العظيمة'));
  const hasTeboulba = TUNISIAN_RELIGIOUS_SITES.some((s) => s.cityAr.includes('طبلبة العريقة'));
  const hasKairouan = TUNISIAN_RELIGIOUS_SITES.some((s) => s.cityAr.includes('القيروان'));
  const hasZawiyaMadaniya = TUNISIAN_RELIGIOUS_SITES.some((s) => s.id === 'ts-zawiya-madaniya');

  assert.equal(hasChebba, true);
  assert.equal(hasTeboulba, true);
  assert.equal(hasKairouan, true);
  assert.equal(hasZawiyaMadaniya, true);

  for (const site of TUNISIAN_RELIGIOUS_SITES) {
    assert.ok(site.id);
    assert.ok(site.nameAr && site.nameEn);
    assert.ok(site.cityAr && site.cityEn);
    assert.ok(site.descriptionAr && site.descriptionEn);
    assert.ok(site.imageUrl.startsWith('/assets/tunisia/'));
    assert.ok(site.imageSourceType === 'real' || site.imageSourceType === 'ai');
    assert.ok(site.imageSourceLabelAr && site.imageSourceLabelEn);
    assert.ok(site.scholarlyReferencesAr.length > 0);
    assert.ok(site.scholarlyReferencesEn.length > 0);

    const diskPath = path.join(process.cwd(), 'public', site.imageUrl);
    assert.equal(fs.existsSync(diskPath), true, `Missing image file: ${diskPath}`);
  }
});

test('Tunisian sites filter helpers support region, Sufi zawiyas category, and Ksibet spelling variants', () => {
  assert.equal(TUNISIAN_REGIONS.length, 5);
  assert.equal(TUNISIAN_SITE_CATEGORIES.length, 5);

  const sahelOnly = filterTunisianSites(TUNISIAN_RELIGIOUS_SITES, '', 'sahel', 'all');
  assert.ok(sahelOnly.some((s) => s.cityAr === 'الشابة العظيمة'));
  assert.ok(sahelOnly.some((s) => s.cityAr === 'طبلبة العريقة'));
  assert.ok(sahelOnly.some((s) => s.id === 'ts-zawiya-madaniya'));

  const zawiyasOnly = filterTunisianSites(TUNISIAN_RELIGIOUS_SITES, '', 'all', 'zawiya');
  assert.ok(zawiyasOnly.length >= 14);
  assert.ok(zawiyasOnly.some((s) => s.id === 'ts-zawiya-madaniya'));

  const ribatsOnly = filterTunisianSites(TUNISIAN_RELIGIOUS_SITES, '', 'all', 'ribat');
  assert.ok(ribatsOnly.length >= 3);

  const zawiyaMadaniya = TUNISIAN_RELIGIOUS_SITES.find((s) => s.id === 'ts-zawiya-madaniya');
  assert.ok(zawiyaMadaniya);
  assert.equal(zawiyaMadaniya.imageSourceType, 'real');
  assert.equal(zawiyaMadaniya.imageUrl, '/assets/tunisia/real_zawiya_madaniya.jpg');
  assert.equal(zawiyaMadaniya.cityAr, 'قصيبة المديوني');

  for (const site of TUNISIAN_RELIGIOUS_SITES) {
    assert.equal(site.nameAr.includes('قصبة المديوني'), false);
    assert.equal(site.cityAr.includes('قصبة المديوني'), false);
    assert.equal(site.descriptionAr.includes('قصبة المديوني'), false);
  }

  const ksibetSearch = filterTunisianSites(TUNISIAN_RELIGIOUS_SITES, 'قصيبة المديوني', 'all', 'all');
  assert.ok(ksibetSearch.some((s) => s.id === 'ts-zawiya-madaniya'));

  const kairouanSearch = filterTunisianSites(TUNISIAN_RELIGIOUS_SITES, 'البلوي', 'all', 'all');
  assert.equal(kairouanSearch.length, 1);
  assert.equal(kairouanSearch[0].id, 'ts-sidi-sahbi');
});
