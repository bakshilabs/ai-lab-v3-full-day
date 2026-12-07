// A building tool: single pictures of named steps into pictures/check/, for example: node shot.mjs platform patches pool --size 1024x768
// Each name is a value of ?at= (platform, high, patches, pool, ring, dates, arrow, result). It prints page errors and the sizes of people and animals.
// It serves docs/redesign on port 8825 and stops the server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8825, BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/4-the-whole-picture/index.html';
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const [W, H] = opt('--size', '1280x720').split('x').map(Number), names = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--size');
const out = path.join(here, 'pictures', 'check'); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage({ viewport: { width: W, height: H } }); page.setDefaultTimeout(120000); const errors = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  for (const name of names) { const at = name.split('+')[0];
    await page.goto(`${BASE}${LEVEL}?fx=on&ready&at=${at}&speed=3`); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
    await page.goto(`${BASE}${LEVEL}?fx=on&ready&at=${at}&speed=3`);
    await page.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 120000 }).catch(() => console.log('not ready', name));
    await page.waitForTimeout(1600);
    const f = path.join(out, `${name}${W === 1280 && H === 720 ? '' : `-${W}x${H}`}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 });
    console.log(name, 'step', await page.evaluate(() => window.wild && window.wild.step), JSON.stringify(await page.evaluate(() => window.wild && window.wild.sizes())));
    if (args.includes('--debug')) console.log('debug', JSON.stringify(await page.evaluate(() => window.wild.debug()))); }
  console.log('errors', errors.length ? errors.join(' | ') : 'none');
} finally { await browser.close(); srv.close(); }
