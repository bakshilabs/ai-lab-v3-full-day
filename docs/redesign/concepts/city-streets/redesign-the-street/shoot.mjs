// Saves the six posed pictures as pictures/01.jpg to 06.jpg, 1280 by 720. Run it with Node from this folder: node shoot.mjs [screen numbers]
// It serves docs/redesign on port 8804 and uses the pre-installed Playwright Chromium, which draws in software.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8804);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), only = process.argv.slice(2).map(Number);
fs.mkdirSync(path.join(here, 'pictures'), { recursive: true });
if (process.argv[2] === 'cartown') { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('ERR', e.message));   // the one test picture in the look of car town
  await p.goto('http://localhost:8804/concepts/city-streets/redesign-the-street/scenes.html?s=2&cartown&fx=on'); await p.waitForFunction(() => window.posed, null, { timeout: 300000 }); await p.waitForTimeout(2500);
  const file = path.join(here, 'pictures', 'test-car-town-02.jpg'); let q = 88; do { await p.screenshot({ path: file, type: 'jpeg', quality: q, timeout: 180000 }); q -= 6; } while (fs.statSync(file).size > 250000 && q > 40); console.log('cartown', fs.statSync(file).size); await b.close(); srv.close(); process.exit(0); }
for (let n = 1; n <= 6; n++) { if (only.length && !only.includes(n)) continue; const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
  await p.goto(`http://localhost:8804/concepts/city-streets/redesign-the-street/scenes.html?s=${n}&fx=on`); await p.waitForFunction(() => window.posed, null, { timeout: 300000 }); await p.waitForTimeout(2500);
  const file = path.join(here, 'pictures', `0${n}.jpg`); let q = 88; do { await p.screenshot({ path: file, type: 'jpeg', quality: q, timeout: 180000 }); q -= 6; } while (fs.statSync(file).size > 250000 && q > 40);
  console.log(n, fs.statSync(file).size); await p.close(); }
await b.close(); srv.close();
