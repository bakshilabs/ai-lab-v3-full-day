// Saves one picture for each screen of the opening and the closing, at exactly 1280 by 720, in pictures/. Run it with Node from this folder.
// It serves docs/redesign on port 8801 and uses the pre-installed Chromium, which draws in software. "node make-pictures.mjs 4 r2" makes only those pictures;
// "node make-pictures.mjs --to=<folder> 4" saves them somewhere else, for a trial look.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8801);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), to = (args.find((a) => a.startsWith('--to=')) || '').slice(5) || path.join(here, 'pictures'), want = args.filter((a) => !a.startsWith('--'));
const all = ['1', '2', '3', '4', '5', '6', '7', 'r1', 'r2', 'r3', 'r4', 'r5'], list = want.length ? want : all; fs.mkdirSync(to, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const id of list) { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('ERR', id, e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', id, m.text()); });
  await p.goto(`http://localhost:8801/concepts/city-streets/opening-and-recap/scenes.html?s=${id}&fx=on`); await p.waitForFunction(() => window.ready, null, { timeout: 300000 }); await p.waitForTimeout(1500);
  const name = path.join(to, (id[0] === 'r' ? 'r' + id.slice(1).padStart(2, '0') : id.padStart(2, '0')) + '.jpg'); let q = 88; do { await p.screenshot({ path: name, type: 'jpeg', quality: q, timeout: 300000 }); q -= 6; } while (fs.statSync(name).size > 250000 && q > 40);
  console.log(id, Math.round(fs.statSync(name).size / 1024) + ' KB'); await p.close(); }
await b.close(); srv.close();
