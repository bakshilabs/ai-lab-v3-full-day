// Saves the posed pictures for the wireframe screens: node shoot.mjs [numbers]. Each is 1280 by 720, a JPEG of at most about 250 KB.
// It serves docs/redesign on port 8807 and uses the pre-installed Playwright Chromium, drawing in software, with the lighting effects on.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); }).listen(8807);
await new Promise((r) => srv.once('listening', r));
const out = process.env.OUT || path.join(here, 'pictures'); fs.mkdirSync(out, { recursive: true });
const want = process.argv.slice(2).map(Number).filter(Boolean), list = want.length ? want : [1, 2, 3, 4, 5, 6, 7];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const n of list) { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); p.on('pageerror', (e) => console.log('ERR', n, e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', n, m.text()); });
  await p.goto(`http://localhost:8807/concepts/city-streets/surprise-event/scenes.html?s=${n}&fx=on`, { timeout: 600000 }); await p.waitForFunction(() => window.poseReady, null, { timeout: 600000 }); await p.waitForTimeout(1500);
  const file = path.join(out, `${String(n).padStart(2, '0')}.jpg`); let q = 86; do { await p.screenshot({ path: file, type: 'jpeg', quality: q, timeout: 180000 }); q -= 6; } while (fs.statSync(file).size > 250000 && q > 40);
  console.log(n, Math.round(fs.statSync(file).size / 1024) + ' KB'); await p.close(); }
await b.close(); srv.close();
