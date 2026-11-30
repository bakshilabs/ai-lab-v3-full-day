// Saves the test pictures of the shared district in pictures/, 1280 by 720, each under about 250 KB.
// Run it with Node from this folder:  node shoot.mjs            saves all four test pictures, one after another
//                                     node shoot.mjs high-0     saves only the pictures that are named
// The names are high-0, high-1, street-0, street-1 and check-night. It serves docs/redesign on port 8817 and uses the pre-installed Playwright Chromium, which draws in software.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const SHOTS = { 'high-0': 'view=high&better=0', 'high-1': 'view=high&better=1', 'street-0': 'view=street&better=0', 'street-1': 'view=street&better=1', 'check-night': 'view=street&better=0.4&night=1&time=9:40' };
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8817);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const asked = process.argv.slice(2), names = asked.length ? asked : ['high-0', 'high-1', 'street-0', 'street-1'];
fs.mkdirSync(path.join(here, 'pictures'), { recursive: true }); let failed = 0;
for (const name of names) { if (!SHOTS[name]) { console.log(name, 'is not a picture this script knows'); failed++; continue; }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { console.log('CON', m.text()); } });
  try { await p.goto(`http://localhost:8817/concepts/city-streets/district/demo.html?${SHOTS[name]}&fx=on`); await p.waitForFunction(() => window.ready, null, { timeout: 300000 }); await p.waitForTimeout(2500);
    const file = path.join(here, 'pictures', `${name}.jpg`); let q = 88; do { await p.screenshot({ path: file, type: 'jpeg', quality: q, timeout: 180000 }); q -= 6; } while (fs.statSync(file).size > 250000 && q > 40);
    console.log(name, fs.statSync(file).size, 'bytes', errors ? `with ${errors} page errors` : 'ok'); if (errors) failed++; }
  catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); failed++; }
  await p.close(); }
await b.close(); srv.close(); process.exit(failed ? 1 : 0);
