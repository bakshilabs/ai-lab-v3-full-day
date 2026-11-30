// Saves the posed pictures for the wireframe screens: node shoot.mjs [screens, for example 1,4] [folder]
// It serves docs/redesign on port 8806, opens scenes.html?s=N in the pre-installed Playwright Chromium with software WebGL and the
// lighting effects kept on, and saves pictures/01.jpg to 07.jpg at exactly 1280 by 720, each at most about 250 KB.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');   // docs/redesign
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const list = (process.argv[2] || '1,2,3,4,5,6,7').split(',').map(Number), out = path.resolve(process.argv[3] || path.join(here, 'pictures')); fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8806);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const n of list) { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.log('ERR', n, e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', n, m.text()); });
  await p.goto(`http://localhost:8806/concepts/city-streets/morning-rush/scenes.html?s=${n}&fx=on`, { timeout: 600000 });
  await p.waitForFunction(() => window.ready && [...document.images].every((i) => i.complete), null, { timeout: 600000 }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  const file = path.join(out, `${String(n).padStart(2, '0')}.jpg`); let q = 88; for (;;) { await p.screenshot({ path: file, type: 'jpeg', quality: q, timeout: 600000 }); if (fs.statSync(file).size <= 250000 || q <= 50) break; q -= 5; }
  console.log(file, Math.round(fs.statSync(file).size / 1024) + ' KB', 'quality ' + q); await p.close(); }
await b.close(); srv.close();
