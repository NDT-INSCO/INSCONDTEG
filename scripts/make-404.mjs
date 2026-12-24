/**
 * SPA fallback for static hosts without rewrite rules.
 *
 * GitHub Pages serves `404.html` for unmatched paths; without one, visitors
 * following an old or mistyped link land on the default GitHub 404 page and
 * the app never boots. Copying the built index is the standard trick, and the
 * hash router then takes over. The same file gives Vercel a branded 404.
 *
 * Usage: node scripts/make-404.mjs <outDir>
 */
import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.argv[2] ?? 'docs';
const index = join(outDir, 'index.html');
const fallback = join(outDir, '404.html');

if (!existsSync(index)) {
  console.error(`make-404: ${index} not found — run vite build first.`);
  process.exit(1);
}
copyFileSync(index, fallback);
console.log(`make-404: ${fallback} written (copy of index.html).`);
