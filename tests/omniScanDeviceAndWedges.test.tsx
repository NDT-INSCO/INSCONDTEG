import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import {
  OMNISCAN_YOUTUBE_CHASSIS_HOTSPOTS,
  OMNISCAN_YOUTUBE_REVIEW_MODULES,
  PAUT_WEDGE_CATALOG,
} from '../src/data/pautDeviceEngine';
import { PautOmniScanDevice } from '../src/components/academy/virtuallab/PautOmniScanDevice';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/',
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLCanvasElement: dom.window.HTMLCanvasElement,
});

if (!dom.window.HTMLCanvasElement.prototype.getContext) {
  // @ts-expect-error jsdom canvas mock
  dom.window.HTMLCanvasElement.prototype.getContext = () => ({
    fillRect: () => {},
    clearRect: () => {},
    strokeRect: () => {},
    getImageData: () => ({ data: new Array(4) }),
    putImageData: () => {},
    createImageData: () => [],
    setTransform: () => {},
    drawImage: () => {},
    save: () => {},
    fillText: () => {},
    restore: () => {},
    beginPath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    closePath: () => {},
    stroke: () => {},
    fill: () => {},
    arc: () => {},
    ellipse: () => {},
    quadraticCurveTo: () => {},
    createLinearGradient: () => ({ addColorStop: () => {} }),
    createRadialGradient: () => ({ addColorStop: () => {} }),
    setLineDash: () => {},
  });
}

const { render, fireEvent, cleanup } = await import('@testing-library/react');
afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('Phased Array Wedge catalog & YouTube Review synthesis contain complete hardware, calibration, and wedge specs', () => {
  assert.equal(PAUT_WEDGE_CATALOG.length, 11);
  assert.equal(OMNISCAN_YOUTUBE_CHASSIS_HOTSPOTS.length, 6);
  assert.equal(OMNISCAN_YOUTUBE_REVIEW_MODULES.length, 4);

  const straightZero = PAUT_WEDGE_CATALOG.find((w) => w.id === 'SA12-0L')!;
  assert.equal(straightZero.waveMode, 'longitudinal');
  assert.equal(straightZero.nominalAngleDeg, 0);
  assert.equal(straightZero.scanLawMode, 'linear');

  const ultem = PAUT_WEDGE_CATALOG.find((w) => w.id === 'SA32-N55S-ULTEM')!;
  assert.equal(ultem.maxTempC, 150);
  assert.equal(ultem.wedgeVelocityMs, 2480);

  const aod = PAUT_WEDGE_CATALOG.find((w) => w.id === 'SA12-N55S-AOD')!;
  assert.equal(aod.targetGeometry, 'curved');
  assert.equal(aod.contourType, 'curved_aod_matched');

  const dma = PAUT_WEDGE_CATALOG.find((w) => w.id === 'DMA-DLA-TRL')!;
  assert.equal(dma.waveMode, 'longitudinal');
});

test('PautOmniScanDevice supports YouTube review hotspots, comprehensive wedge selection, and live wedge equipping', () => {
  const ui = render(<PautOmniScanDevice language="ar" />);

  // 1. Open YouTube Review, Chassis Anatomy & Wedges Atlas tab
  fireEvent.click(ui.getByTestId('paut-ws-tab-youtube_wedges_guide'));
  assert.ok(ui.getByTestId('paut-youtube-wedges-hub'));

  // 2. Inspect hardware hotspots on SVG chassis diagram
  fireEvent.click(ui.getByTestId('paut-hotspot-btn-hs_paut_port'));
  assert.ok(ui.getByTestId('paut-hotspot-detail-card').textContent?.includes('IPEX'));

  fireEvent.click(ui.getByTestId('paut-hotspot-btn-hs_right_keypad'));
  assert.ok(ui.getByTestId('paut-hotspot-detail-card').textContent?.includes('ZOOM'));

  // 3. Filter wedges by category & inspect High-Temp ULTEM 150°C and Straight 0°L
  fireEvent.click(ui.getByTestId('paut-wedge-cat-special_ht_ihc_dma'));
  fireEvent.click(ui.getByTestId('paut-wedge-card-SA32-N55S-ULTEM'));
  assert.ok(ui.getByTestId('paut-wedge-detail-panel').textContent?.includes('150°C'));
  assert.ok(ui.getByTestId('paut-wedge-detail-panel').textContent?.includes('2480'));

  fireEvent.click(ui.getByTestId('paut-wedge-cat-straight_zero'));
  fireEvent.click(ui.getByTestId('paut-wedge-card-SA12-0L'));
  assert.ok(ui.getByTestId('paut-wedge-detail-panel').textContent?.includes('5920'));

  // 4. Equip SA12-0L directly onto the live OmniScan X4 hardware deck
  fireEvent.click(ui.getByTestId('paut-equip-wedge-btn'));
  assert.ok(ui.getByTestId('paut-chassis-active-wedge-btn').textContent?.includes('SA12-0L'));
  assert.ok(ui.getByTestId('x4-touch-tile-materialVelocityMs').textContent?.includes('5920'));

  // 5. Return to Wedges hub -> select AOD curved wedge -> launch Calibration Lab directly
  fireEvent.click(ui.getByTestId('paut-chassis-active-wedge-btn'));
  fireEvent.click(ui.getByTestId('paut-wedge-cat-curved_aod_cod'));
  fireEvent.click(ui.getByTestId('paut-wedge-card-SA12-N55S-AOD'));
  fireEvent.click(ui.getByTestId('paut-calibrate-wedge-btn'));
  assert.ok(ui.getByTestId('omniscan-x4-cal-lab'));
  assert.ok(ui.getByTestId('omniscan-x4-cal-lab').textContent?.includes('SA12-N55S-AOD'));

  // 6. Layout guardrail: zero .whitespace-nowrap
  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);
});

test('Physical OmniScan ZOOM (2x), FILE .OPD, CAL WIZ hardkeys and Red-Circle Touch Cue operate authentically', () => {
  const ui = render(<PautOmniScanDevice language="en" />);

  // 1. Tapping a touch telemetry tile triggers the Red-Circle touch feedback cue
  fireEvent.click(ui.getByTestId('x4-touch-tile-gainDb'));
  assert.ok(ui.getByTestId('x4-red-touch-cue'));
  assert.ok(ui.getByTestId('x4-touch-numpad'));
  fireEvent.click(ui.getByTestId('x4-numpad-apply'));

  // 2. Physical ZOOM (2x) hardkey toggles full-screen scan mode & restores split view
  fireEvent.click(ui.getByTestId('paut-hardkey-zoom'));
  assert.ok(ui.getByTestId('paut-lcd-waveforms-pane'));
  assert.equal(ui.queryByTestId('paut-hw-page-panel-ut_settings'), null);

  fireEvent.click(ui.getByTestId('paut-hardkey-zoom'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-ut_settings'));

  // 3. Physical FILE .OPD and CAL WIZ hardkeys launch the in-screen touchscreen apps
  fireEvent.click(ui.getByTestId('paut-hardkey-file'));
  assert.ok(ui.getByTestId('x4-screen-opd-files-panel'));

  fireEvent.click(ui.getByTestId('paut-hardkey-calwiz'));
  assert.ok(ui.getByTestId('x4-screen-cal-wizard'));

  // 4. YouTube Review quick-action launches Curved Calibration directly
  fireEvent.click(ui.getByTestId('paut-ws-tab-youtube_wedges_guide'));
  fireEvent.click(ui.getByTestId('paut-yt-action-yt_curved_calibration'));
  assert.ok(ui.getByTestId('omniscan-x4-cal-lab'));
  assert.ok(ui.getByTestId('x4-cal-curved-comp-toggle'));

  // 5. Layout guardrail: zero .whitespace-nowrap
  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);
});
