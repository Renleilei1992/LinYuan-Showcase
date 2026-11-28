// LinYuan-Showcase font release smoke test.
// Runs on the built static output; never uploads, rewrites, or extracts font data.
import { existsSync, openSync, closeSync, readSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const fonts = [
  { file: 'ly-display-v1.woff2', stylesheet: 'ly-display-woff2.css', signature: 'wOF2' },
  { file: 'ly-display-v1.otf', stylesheet: 'ly-display-otf.css', signature: 'OTTO' },
  { file: 'ly-display-v1.ttf', stylesheet: 'ly-display-ttf.css', signature: '\u0000\u0001\u0000\u0000' },
];
const active = fonts.find(({ file }) => existsSync(join(root, 'public', 'fonts', file)));
const homepage = join(root, 'dist', 'index.html');

if (!existsSync(homepage)) {
  console.error('[font-check] Build output missing: dist/index.html. Run npm run build first.');
  process.exit(1);
}

const html = readFileSync(homepage, 'utf8');
if (!active) {
  if (html.includes('has-custom-display-font')) {
    console.error('[font-check] No font file exists but the built page enables custom typography.');
    process.exit(1);
  }
  console.log('[font-check] No display WebFont installed; fallback typography verified.');
  process.exit(0);
}

const publicPath = join(root, 'public', 'fonts', active.file);
const distPath = join(root, 'dist', 'fonts', active.file);
if (!existsSync(distPath)) {
  console.error('[font-check] Astro did not copy ' + active.file + ' to dist/fonts.');
  process.exit(1);
}
const bytes = statSync(publicPath).size;
if (bytes !== statSync(distPath).size) {
  console.error('[font-check] Copied font size does not match source file.');
  process.exit(1);
}

const handle = openSync(publicPath, 'r');
const header = Buffer.alloc(12);
let n;
try {
  n = readSync(handle, header, 0, header.length, 0);
} finally {
  closeSync(handle);
}
if (n !== header.length || !header.subarray(0, 4).equals(Buffer.from(active.signature, 'binary'))) {
  console.error('[font-check] Invalid font header for ' + active.file);
  process.exit(1);
}
if (active.file.endsWith('.woff2') && header.readUInt32BE(8) !== bytes) {
  console.error('[font-check] WOFF2 declared file length does not match actual byte count.');
  process.exit(1);
}
if (!html.includes('/fonts/' + active.stylesheet) || !html.includes('has-custom-display-font') ||
    (active.file.endsWith('.woff2') && !html.includes('/fonts/ly-display-v1.woff2'))) {
  console.error('[font-check] Built homepage does not activate the uploaded display WebFont.');
  process.exit(1);
}

console.log('[font-check] OK: ' + active.file + ', ' + (bytes / 1024 / 1024).toFixed(2) + ' MiB, signature/copy/layout passed.');
if (bytes > 15 * 1024 * 1024) {
  console.warn('[font-check] Consider reducing WebFont size; large font downloads can slow mobile visitors.');
}
