import test from 'node:test';
import assert from 'node:assert';
import { TUNISIAN_RELIGIOUS_SITES } from './tunisianReligousSitesData';

test('Tunisian religious sites dataset integrity', () => {
  assert.ok(TUNISIAN_RELIGIOUS_SITES.length >= 10);
  
  // Verify Chebba Al-Adhima & Teboulba Al-Areeqa are present
  const hasChebba = TUNISIAN_RELIGIOUS_SITES.some(s => s.cityAr.includes('الشابة العظيمة'));
  const hasTeboulba = TUNISIAN_RELIGIOUS_SITES.some(s => s.cityAr.includes('طبلبة العريقة'));
  const hasKairouan = TUNISIAN_RELIGIOUS_SITES.some(s => s.cityAr.includes('القيروان'));

  assert.equal(hasChebba, true);
  assert.equal(hasTeboulba, true);
  assert.equal(hasKairouan, true);

  for (const site of TUNISIAN_RELIGIOUS_SITES) {
    assert.ok(site.id);
    assert.ok(site.nameAr);
    assert.ok(site.cityAr);
    assert.ok(site.descriptionAr);
    assert.ok(site.scholarlyReferences.length > 0);
  }
});
