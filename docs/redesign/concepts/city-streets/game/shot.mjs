// A quick picture of one page of City Streets at 1280 by 720, for checking the revision of 8 Dec 2026, and a note of the "next" presses on it.
//   node shot.mjs <page under concepts/city-streets/> <out.jpg> [wait ms] [press words, separated by |]
// It serves docs/redesign on port 8831 and uses the pre-installed Playwright Chromium.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const [page, outFile, wait = '12000', presses = ''] = process.argv.slice(2), PORT = 8831;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
let errors = 0; p.setDefaultTimeout(600000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
await p.goto(`http://localhost:${PORT}/concepts/city-streets/${page}`); await p.waitForTimeout(+wait);
const press = async (t) => { const q = await (await p.waitForFunction((t) => { for (const d of [document, ...[...document.querySelectorAll('iframe')].map((f) => f.contentDocument)]) { const x = [...d.querySelectorAll('button')].find((b) => b.textContent.trim() === t && b.offsetParent && getComputedStyle(b).visibility !== 'hidden'); if (x) { const r = x.getBoundingClientRect(), o = d === document ? { x: 0, y: 0 } : d.defaultView.frameElement.getBoundingClientRect(); return [o.x + r.x + r.width / 2, o.y + r.y + r.height / 2]; } } return null; }, t)).jsonValue(); await p.mouse.click(q[0], q[1]); await p.waitForTimeout(+wait); };
for (const t of presses.split('|').filter(Boolean)) await press(t);
const taps = await p.evaluate(() => [...document.querySelectorAll(".plate.tap, button")].map((e) => `${e.textContent.trim().slice(0,20)}=${e.dataset.press}`).join(", ")); console.log("TAPS", taps);
const info = await p.evaluate(() => [document, ...[...document.querySelectorAll('iframe')].map((f) => f.contentDocument)].map((d) => ({ next: [...d.querySelectorAll('[data-press="next"]')].filter((e) => e.getBoundingClientRect().width > 2 && getComputedStyle(e).visibility !== 'hidden').map((e) => (e.textContent || e.className).trim().slice(0, 30) + (e.dataset.pressRing === 'no' ? ' (plain)' : '')), note: d.defaultView.csNext || null })));
console.log(JSON.stringify(info)); await p.screenshot({ path: outFile, type: 'jpeg', quality: 82 }); console.log(outFile, errors, 'errors'); await b.close(); srv.close();
