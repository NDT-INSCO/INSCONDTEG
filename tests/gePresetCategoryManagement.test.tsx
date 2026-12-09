import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/#academy',
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLInputElement: dom.window.HTMLInputElement,
  HTMLSelectElement: dom.window.HTMLSelectElement,
  Element: dom.window.Element,
  Node: dom.window.Node,
  SVGElement: dom.window.SVGElement,
  SVGPathElement: dom.window.SVGPathElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
});

if (!globalThis.requestAnimationFrame) {
  const raf = (cb: FrameRequestCallback) => {
    const handle = setTimeout(() => cb(performance.now()), 16) as unknown as {
      unref?: () => void;
    };
    handle.unref?.();
    return handle as unknown as number;
  };
  const caf = (id: number) => clearTimeout(id);
  globalThis.requestAnimationFrame = raf;
  globalThis.cancelAnimationFrame = caf;
  (dom.window as unknown as Window).requestAnimationFrame = raf;
  (dom.window as unknown as Window).cancelAnimationFrame = caf;
}

const { render, fireEvent, cleanup } = await import('@testing-library/react');
const {
  GeRadiographicExposureTimeApp,
  GE_CUSTOM_PRESETS_STORAGE_KEY,
  GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY,
  GE_BUILTIN_CATEGORY_COLORS_STORAGE_KEY,
  readCustomPresetCategoriesFromStorage,
  readCustomUserPresetsFromStorage,
  readBuiltinCategoryColorsFromStorage,
  normalizeCategoryCustomHex,
  buildAutoCustomPresetName,
} = await import('../src/components/academy/virtuallab/GeRadiographicExposureTimeApp');

afterEach(() => {
  cleanup();
  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
  localStorage.removeItem(GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY);
  localStorage.removeItem(GE_BUILTIN_CATEGORY_COLORS_STORAGE_KEY);
});

test('normalizeCategoryCustomHex normalizes 3-digit and 6-digit hex strings and rejects invalid inputs', () => {
  assert.equal(normalizeCategoryCustomHex('#0EA5E9'), '#0ea5e9');
  assert.equal(normalizeCategoryCustomHex(' #f59 '), '#ff5599');
  assert.equal(normalizeCategoryCustomHex('not-hex'), undefined);
  assert.equal(normalizeCategoryCustomHex('#12345'), undefined);
});

test('Custom preset categories integrate directly into top preset bar tabs, dropdown, buttons list, and support inline color-badge reassignment & custom hex codes', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // 1. Clicking "+ Category" directly inside ge-preset-category-tabs expands manager & focuses input
  fireEvent.click(ui.getByTestId('ge-manage-categories-toggle'));
  assert.equal(ui.queryByTestId('ge-create-category-form'), null);
  fireEvent.click(ui.getByTestId('ge-preset-bar-new-category-btn'));
  assert.ok(ui.getByTestId('ge-create-category-form'));

  // 2. Create a custom category using a custom hex color badge (#0d9488)
  const hexInput = ui.getByTestId('ge-new-category-custom-hex-input') as HTMLInputElement;
  fireEvent.change(hexInput, { target: { value: '#0d9488' } });
  const nameInput = ui.getByTestId('ge-new-category-name-input') as HTMLInputElement;
  fireEvent.change(nameInput, { target: { value: 'Turbine Casings' } });

  const previewBadge = ui.getByTestId('ge-new-category-badge-preview');
  assert.equal(previewBadge.getAttribute('data-category-color'), 'custom');
  assert.equal(previewBadge.getAttribute('data-category-hex'), '#0d9488');

  fireEvent.click(ui.getByTestId('ge-create-category-btn'));

  const savedCategories = readCustomPresetCategoriesFromStorage();
  assert.equal(savedCategories.length, 1);
  const turbineCat = savedCategories[0];
  assert.equal(turbineCat.labelEn, 'Turbine Casings');
  assert.equal(turbineCat.customHex, '#0d9488');

  // 3. New custom category tab immediately appears in the top preset bar tabs with custom hex badge
  const customBarTab = ui.getByTestId(`ge-preset-tab-${turbineCat.id}`);
  assert.ok(customBarTab.textContent?.includes('Turbine Casings'));
  assert.equal(customBarTab.getAttribute('data-category-color'), 'custom');
  assert.equal(customBarTab.getAttribute('data-category-hex'), '#0d9488');

  // Selecting custom category tab with 0 presets shows empty CTA right in ge-preset-buttons-list
  fireEvent.click(customBarTab);
  assert.ok(ui.getByTestId('ge-preset-custom-tab-empty'));
  assert.ok(ui.getByTestId('ge-preset-custom-tab-save-cta'));

  // 4. Save a custom preset assigned to Turbine Casings
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '28' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), {
    target: { value: 'HP Casing Wall 28mm' },
  });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  const savedPreset = readCustomUserPresetsFromStorage().find(
    (p) => p.name === 'HP Casing Wall 28mm'
  )!;
  assert.ok(savedPreset);
  assert.equal(savedPreset.category, turbineCat.id);

  // Preset appears directly in ge-preset-buttons-list when the custom category tab is active
  const barCustomPresetBtn = ui.getByTestId(`ge-preset-bar-custom-preset-${savedPreset.id}`);
  assert.ok(barCustomPresetBtn.textContent?.includes('HP Casing Wall 28mm'));

  // Custom preset also appears in ge-preset-category-select dropdown
  const jumpSelect = ui.getByTestId('ge-preset-category-select') as HTMLSelectElement;
  assert.ok(
    Array.from(jumpSelect.options).some((opt) => opt.value === `custom:${savedPreset.id}`)
  );

  // Switch to built-in tab, then jump back to custom preset via dropdown
  fireEvent.click(ui.getByTestId('ge-preset-tab-pipe'));
  assert.equal(ui.queryByTestId(`ge-preset-bar-custom-preset-${savedPreset.id}`), null);
  fireEvent.change(jumpSelect, { target: { value: `custom:${savedPreset.id}` } });
  assert.equal(customBarTab.getAttribute('aria-selected'), 'true');
  assert.ok(ui.getByTestId(`ge-preset-bar-custom-preset-${savedPreset.id}`));

  // 5. Inline color badge reassignment on existing custom category (switch from custom hex to Cyan)
  fireEvent.click(ui.getByTestId(`ge-custom-category-color-btn-${turbineCat.id}`));
  assert.ok(ui.getByTestId(`ge-custom-category-color-picker-${turbineCat.id}`));
  fireEvent.click(ui.getByTestId(`ge-custom-category-color-option-${turbineCat.id}-cyan`));

  const updatedBadge = ui.getByTestId(`ge-custom-preset-category-badge-${savedPreset.id}`);
  assert.equal(updatedBadge.getAttribute('data-category-color'), 'cyan');
  assert.ok(updatedBadge.className.includes('bg-cyan-500/15'));
  assert.equal(customBarTab.getAttribute('data-category-color'), 'cyan');

  // 6. Assign custom color badge to a built-in category ("pipe" -> Indigo) and verify persistence
  fireEvent.click(ui.getByTestId('ge-custom-category-color-btn-pipe'));
  fireEvent.click(ui.getByTestId('ge-custom-category-color-option-pipe-indigo'));
  assert.equal(ui.getByTestId('ge-preset-tab-pipe').getAttribute('data-category-color'), 'indigo');
  assert.equal(readBuiltinCategoryColorsFromStorage().pipe?.color, 'indigo');

  // Reset built-in category badge color back to default
  fireEvent.click(ui.getByTestId('ge-custom-category-color-reset-pipe'));
  assert.equal(ui.getByTestId('ge-preset-tab-pipe').getAttribute('data-category-color'), 'default');

  // 7. Remount verifies custom category, preset, and updated color badge persist in localStorage
  cleanup();
  const remounted = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.equal(
    remounted.getByTestId(`ge-custom-preset-category-badge-${savedPreset.id}`).getAttribute(
      'data-category-color'
    ),
    'cyan'
  );
  assert.equal(
    remounted.getByTestId(`ge-preset-tab-${turbineCat.id}`).getAttribute('data-category-color'),
    'cyan'
  );

  // 8. Deleting active custom category switches preset bar tab back safely to 'pipe'
  fireEvent.click(remounted.getByTestId(`ge-preset-tab-${turbineCat.id}`));
  fireEvent.click(remounted.getByTestId(`ge-custom-category-delete-${turbineCat.id}`));
  assert.equal(remounted.queryByTestId(`ge-preset-tab-${turbineCat.id}`), null);
  assert.equal(remounted.getByTestId('ge-preset-tab-pipe').getAttribute('aria-selected'), 'true');
});

test('buildAutoCustomPresetName formats active isotope and thickness cleanly across metric and imperial units', () => {
  assert.equal(buildAutoCustomPresetName('ir192', 12, 'metric'), 'Ir-192 · 12mm');
  assert.equal(buildAutoCustomPresetName('co60', 45.5, 'metric'), 'Co-60 · 45.5mm');
  assert.equal(buildAutoCustomPresetName('se75', 25.4, 'imperial'), 'Se-75 · 1in');
  assert.equal(buildAutoCustomPresetName('xray_dir', 12.7, 'imperial'), 'X-Ray · 0.5in');
});

test('#ge-custom-presets-section provides an auto-save button using active isotope and thickness', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const section = ui.container.querySelector('#ge-custom-presets-section');
  assert.ok(section, 'Expected #ge-custom-presets-section to exist');

  const autoSaveBtn = ui.getByTestId('ge-custom-preset-auto-save-btn');
  assert.ok(section.contains(autoSaveBtn));

  // Switch active isotope to Se-75 and thickness to 25mm
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'se75' } });
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '25' } });
  assert.ok(autoSaveBtn.textContent?.includes('Se-75 · 25mm'));

  // Clicking auto-save immediately saves the current exposure setup without typing a manual name
  fireEvent.click(autoSaveBtn);

  const saved = readCustomUserPresetsFromStorage();
  assert.equal(saved.length, 1);
  assert.equal(saved[0].name, 'Se-75 · 25mm');
  assert.equal(saved[0].inputs.sourceType, 'se75');
  assert.equal(saved[0].inputs.materialThicknessMm, 25);

  const notice = ui.getByTestId('ge-custom-preset-feedback');
  assert.ok(notice.textContent?.includes('Se-75 · 25mm'));

  // Switch to imperial units + Co-60 and verify auto-save produces an imperial default name
  fireEvent.click(ui.getByTestId('ge-unit-toggle-imperial'));
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
  fireEvent.change(ui.getByTestId('ge-thickness-imperial-input'), { target: { value: '2' } });
  assert.ok(autoSaveBtn.textContent?.includes('Co-60 · 2in'));

  fireEvent.click(autoSaveBtn);
  const updatedSaved = readCustomUserPresetsFromStorage();
  assert.equal(updatedSaved.length, 2);
  assert.equal(updatedSaved[0].name, 'Co-60 · 2in');
  assert.equal(updatedSaved[0].inputs.sourceType, 'co60');
  assert.ok(Math.abs(updatedSaved[0].inputs.materialThicknessMm - 50.8) < 0.05);
});
