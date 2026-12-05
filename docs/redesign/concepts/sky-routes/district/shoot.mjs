// Saves the look-sample pictures of the shared town in pictures/, 1280 by 720, each under about 250 KB.
// Run it with Node from this folder:  node shoot.mjs                 saves all sixteen, one after another
//                                     node shoot.mjs high-12         saves only the pictures that are named
//                                     node shoot.mjs --stats high-12 also prints the draw calls, the triangles and the time between pictures
//                                     node shoot.mjs --late 2 lake-9  waits 2 seconds more before the picture (and saves lake-9-late.jpg as well)
// The names are street-9, hilltop-9, high-12, slant-15, down-1730, night-20, craft, lake-9, south-road-9, tower-dusk, hilltop-19, above-1730 and above-20,
// and the three review views of the proud test: above-9, above-12 and chase-12.
// It serves docs/redesign on the port in PORT (default 8820) and uses the pre-installed Playwright Chromium, which draws in software.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const NAMES = ['street-9', 'hilltop-9', 'high-12', 'slant-15', 'down-1730', 'night-20', 'craft', 'lake-9', 'south-road-9', 'tower-dusk', 'hilltop-19', 'above-1730', 'above-20', 'above-9', 'above-12', 'chase-12'];
const PORT = +process.env.PORT || 8820, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const args = process.argv.slice(2), stats = args.includes('--stats'), li = args.indexOf('--late'), late = li >= 0 ? +args[li + 1] : 0;
const asked = args.filter((a, i) => !a.startsWith('--') && !(li >= 0 && i === li + 1)), names = asked.length ? asked : NAMES;
fs.mkdirSync(path.join(here, 'pictures'), { recursive: true }); let failed = 0;
const snap = async (p, file) => { let q = 88; do { await p.screenshot({ path: file, type: 'jpeg', quality: q, timeout: 300000 }); q -= 6; } while (fs.statSync(file).size > 250000 && q > 40); };
for (const name of names) { if (!NAMES.includes(name)) { console.log(name, 'is not a picture this script knows'); failed++; continue; }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } });
  try { const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=${name}&fx=on${stats ? '&stats' : ''}`); await p.waitForFunction(() => window.ready, null, { timeout: 600000 }); await p.waitForTimeout(2500);
    const file = path.join(here, 'pictures', `${name}.jpg`); await snap(p, file);
    if (late) { await p.waitForTimeout(late * 1000); await snap(p, path.join(here, 'pictures', `${name}-late.jpg`)); }
    if (stats) { await p.waitForFunction(() => window.stats, null, { timeout: 900000 }); console.log(name, 'stats', JSON.stringify(await p.evaluate(() => window.stats))); }
    console.log(name, fs.statSync(file).size, 'bytes', Math.round((Date.now() - t0) / 1000) + 's', errors ? `with ${errors} page errors` : 'ok'); if (errors) failed++; }
  catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); failed++; }
  await p.close(); }
await b.close(); srv.close(); process.exit(failed ? 1 : 0);
