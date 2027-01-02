import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MY_DASHBOARD_STORAGE_KEY,
  MY_OS_WIDGET_CATALOG,
  createDefaultMyMuslimOsState,
  recommendWidgetsForInterests,
  reorderWidgetList,
  shiftWidgetPosition,
} from './myMuslimOsLayout.ts';

test('My Muslim OS storage key preserves local backup sync prefix', () => {
  assert.ok(MY_DASHBOARD_STORAGE_KEY.startsWith('muslim_os_'));
  assert.ok(MY_OS_WIDGET_CATALOG.length >= 12);
});

test('recommendWidgetsForInterests activates matching widgets and keeps catalog complete', () => {
  const list = recommendWidgetsForInterests(['family_life']);
  assert.equal(list.length, MY_OS_WIDGET_CATALOG.length);
  const familyWidget = list.find((w) => w.widgetId === 'family_guide_card');
  assert.equal(familyWidget?.visible, true);
  const tasbihWidget = list.find((w) => w.widgetId === 'tasbih_counter');
  assert.equal(tasbihWidget?.visible, false);
});

test('reorderWidgetList moves source widget to target slot accurately', () => {
  const base = createDefaultMyMuslimOsState().layouts[0].widgets;
  const firstId = base[0].widgetId;
  const thirdId = base[2].widgetId;
  const next = reorderWidgetList(base, firstId, thirdId);
  assert.equal(next[2].widgetId, firstId);
  assert.equal(next.length, base.length);
});

test('shiftWidgetPosition shifts only across visible cards cleanly', () => {
  const base = createDefaultMyMuslimOsState().layouts[0].widgets;
  const visible = base.filter((w) => w.visible);
  assert.ok(visible.length >= 3);
  const movedDown = shiftWidgetPosition(base, visible[0].widgetId, 'down');
  const nextVisible = movedDown.filter((w) => w.visible);
  assert.equal(nextVisible[1].widgetId, visible[0].widgetId);
});
