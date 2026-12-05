// Saves the seven look-sample pictures of the shared town in pictures/, 1280 by 720, each under about 250 KB.
// Run it with Node from this folder:  node shoot.mjs            saves all seven, one after another
//                                     node shoot.mjs high-12    saves only the pictures that are named
// The names are street-9, hilltop-9, high-12, slant-15, down-1730, night-20 and craft. It serves docs/redesign on port 8820 and uses the
// pre-installed Playwright Chromium, which draws in software.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const NAMES = ['street-9', 'hilltop-9', 'high-12', 'slant-15', 'down-1730', 'night-20', 'craft'];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8820);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const asked = process.argv.slice(2), names = asked.length ? asked : NAMES;
fs.mkdirSync(path.join(here, 'pictures'), { recursive: true }); let failed = 0;
for (const name of names) { if (!NAMES.includes(name)) { console.log(name, 'is not a picture this script knows'); failed++; continue; }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } });
  try { const t0 = Date.now(); await p.goto(`http://localhost:8820/concepts/sky-routes/district/demo.html?shot=${name}&fx=on`); await p.waitForFunction(() => window.ready, null, { timeout: 300000 }); await p.waitForTimeout(2500);
    const file = path.join(here, 'pictures', `${name}.jpg`); let q = 88; do { await p.screenshot({ path: file, type: 'jpeg', quality: q, timeout: 180000 }); q -= 6; } while (fs.statSync(file).size > 250000 && q > 40);
    console.log(name, fs.statSync(file).size, 'bytes', Math.round((Date.now() - t0) / 1000) + 's', errors ? `with ${errors} page errors` : 'ok'); if (errors) failed++; }
  catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); failed++; }
  await p.close(); }
await b.close(); srv.close(); process.exit(failed ? 1 : 0);
