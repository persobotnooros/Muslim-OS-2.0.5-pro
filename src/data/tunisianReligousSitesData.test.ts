import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TUNISIAN_RELIGIOUS_SITES,
  TUNISIAN_REGIONS,
  TUNISIAN_SITE_CATEGORIES,
  filterTunisianSites,
} from './tunisianReligousSitesData';

test('Tunisian religious sites dataset integrity and verified city coverage', () => {
  assert.ok(TUNISIAN_RELIGIOUS_SITES.length >= 12);

  // Required cities explicitly mentioned by user
  const hasChebba = TUNISIAN_RELIGIOUS_SITES.some((s) => s.cityAr.includes('الشابة العظيمة'));
  const hasTeboulba = TUNISIAN_RELIGIOUS_SITES.some((s) => s.cityAr.includes('طبلبة العريقة'));
  const hasKairouan = TUNISIAN_RELIGIOUS_SITES.some((s) => s.cityAr.includes('القيروان'));

  assert.equal(hasChebba, true);
  assert.equal(hasTeboulba, true);
  assert.equal(hasKairouan, true);

  for (const site of TUNISIAN_RELIGIOUS_SITES) {
    assert.ok(site.id);
    assert.ok(site.nameAr && site.nameEn);
    assert.ok(site.cityAr && site.cityEn);
    assert.ok(site.descriptionAr && site.descriptionEn);
    assert.ok(site.imageUrl.startsWith('/assets/tunisia/'));
    assert.ok(site.scholarlyReferencesAr.length > 0);
    assert.ok(site.scholarlyReferencesEn.length > 0);
  }
});

test('Tunisian sites filter helpers support region, category, and bilingual search', () => {
  assert.equal(TUNISIAN_REGIONS.length, 5);
  assert.equal(TUNISIAN_SITE_CATEGORIES.length, 5);

  const sahelOnly = filterTunisianSites(TUNISIAN_RELIGIOUS_SITES, '', 'sahel', 'all');
  assert.ok(sahelOnly.some((s) => s.cityAr === 'الشابة العظيمة'));
  assert.ok(sahelOnly.some((s) => s.cityAr === 'طبلبة العريقة'));

  const ribatsOnly = filterTunisianSites(TUNISIAN_RELIGIOUS_SITES, '', 'all', 'ribat');
  assert.ok(ribatsOnly.length >= 3);

  const kairouanSearch = filterTunisianSites(TUNISIAN_RELIGIOUS_SITES, 'البلوي', 'all', 'all');
  assert.equal(kairouanSearch.length, 1);
  assert.equal(kairouanSearch[0].id, 'ts-sidi-sahbi');
});
