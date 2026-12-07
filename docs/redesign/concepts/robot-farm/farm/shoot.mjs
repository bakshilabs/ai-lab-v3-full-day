// Saves the seven postcards of the shared farm in pictures/samples/, 1280 by 720, measures the pictures each second at each camera, and makes
// the contact sheet pictures/samples/sheet.jpg. Run it from this folder with the Mac's graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shoot.mjs              all seven, then the sheet
//   NODE_PATH=... node shoot.mjs opening table                                                     only those named (the sheet is made from whatever is saved)
// It serves docs/redesign on port 8810 and stops its own server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const NAMES = ['opening', 'table', 'weeds', 'doctor', 'water', 'harvest', 'harvest-close', 'supper'], PORT = 8810, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const asked = process.argv.slice(2).filter((a) => !a.startsWith('--')), names = asked.length ? asked : NAMES, out = path.join(here, 'pictures', 'samples');
fs.mkdirSync(out, { recursive: true }); let failed = 0; const report = {};
for (const name of names) { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let errors = 0;
  p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } });
  try { const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=${name}&fx=on`); await p.waitForFunction(() => window.ready, null, { timeout: 45000 }); await p.waitForTimeout(1500);
    const file = path.join(out, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 90 });
    await p.waitForFunction(() => window.farmFps, null, { timeout: 60000 }); const r = await p.evaluate(() => ({ fps: window.farmFps, sizes: window.sizes, stats: window.stats }));
    report[name] = r; console.log(name, Math.round(fs.statSync(file).size / 1024) + ' KB', Math.round((Date.now() - t0) / 1000) + 's', `${r.fps} pictures a second`, JSON.stringify(r.stats), errors ? `with ${errors} page errors` : 'ok');
    for (const sz of r.sizes) console.log('   ', sz.label, sz.px, sz.need && sz.px < sz.need ? 'SHORT' : ''); if (errors) failed++; }
  catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); failed++; }
  await p.close(); }
fs.writeFileSync(path.join(out, 'measures.json'), JSON.stringify({ ...(fs.existsSync(path.join(out, 'measures.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'measures.json'))) : {}), ...report }, null, 1));
// the contact sheet: every postcard that exists, in the order of the levels, with its name
const files = NAMES.filter((n) => fs.existsSync(path.join(out, `${n}.jpg`)));
const sheet = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 15px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(out, `${f}.jpg`)).toString('base64')}"><figcaption style="padding:3px 2px">${f}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(500); await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); console.log('sheet.jpg');
await b.close(); srv.close(); process.exit(failed ? 1 : 0);
