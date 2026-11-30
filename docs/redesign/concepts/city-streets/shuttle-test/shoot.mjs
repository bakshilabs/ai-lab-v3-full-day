// Saves the posed pictures as pictures/01.jpg to 06.jpg, each exactly 1280 by 720, with the pre-installed Playwright Chromium.
// Run it from this folder:  node shoot.mjs            saves all six
//                           node shoot.mjs 4          saves only picture 4;  node shoot.mjs 3 4 5  saves those three
//                           node shoot.mjs 4 some/folder   a word that is not a number is another folder to save into
// It serves docs/redesign itself on port 8805, unless a server is already answering there.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire('/')('playwright'), args = process.argv.slice(2), nums = args.filter((a) => /^[1-6]$/.test(a)).map(Number), out = args.find((a) => !/^\d+$/.test(a)) || 'pictures'; fs.mkdirSync(out, { recursive: true });
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
const own = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(8805, () => res(true)); });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (let n = 1; n <= 6; n++) { if (nums.length && !nums.includes(n)) continue; const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
  await p.goto(`http://localhost:8805/concepts/city-streets/shuttle-test/scenes.html?s=${n}&fx=on`); await p.waitForFunction(() => window.shuttleScene, null, { timeout: 120000 }); await p.waitForTimeout(6000);
  const f = `${out}/${String(n).padStart(2, '0')}.jpg`; let q = 86; do { await p.screenshot({ path: f, type: 'jpeg', quality: q, timeout: 180000 }); q -= 6; } while (fs.statSync(f).size > 250000 && q > 40);
  console.log(f, Math.round(fs.statSync(f).size / 1024), 'KB'); await p.close(); }
await b.close(); if (own) srv.close();
