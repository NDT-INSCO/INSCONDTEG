/**
 * Screenshot the #workshops page at a phone and a desktop width and report any
 * element whose box escapes the page width (that is the "icon outside the page"
 * symptom this script exists to catch).
 */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { launch, out } from './harness.mjs';

const base = process.env.QA_URL ?? 'http://127.0.0.1:8099/';
const sizes = [
  { name: 'phone', width: 390, height: 1400 },
  { name: 'tablet', width: 768, height: 1400 },
  { name: 'desktop', width: 1440, height: 1200 },
];

mkdirSync(out, { recursive: true });
const browser = await launch({ disableWebGL: true });
for (const size of sizes) {
  const page = await browser.newPage({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1 });
  await page.goto(`${base}#workshops`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  const overflow = await page.evaluate(() => {
    const wide = [];
    const docWidth = document.documentElement.clientWidth;
    for (const el of document.querySelectorAll('button, a, svg, h1, h2, h3, p, div, span')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > docWidth + 1 || r.left < -1) {
        wide.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.getAttribute('class') || '').slice(0, 90),
          text: (el.textContent || '').trim().slice(0, 40),
          left: Math.round(r.left),
          right: Math.round(r.right),
        });
      }
    }
    return { docWidth, scrollWidth: document.documentElement.scrollWidth, wide: wide.slice(0, 25) };
  });
  console.log(`\n=== ${size.name} (${size.width}px) doc=${overflow.docWidth} scroll=${overflow.scrollWidth}`);
  for (const w of overflow.wide) console.log(`  ${w.tag} [${w.left}..${w.right}] ${w.text} | ${w.cls}`);
  const file = join(out, `workshops-${size.name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log(`  shot: ${file}`);
  await page.close();
}
await browser.close();
