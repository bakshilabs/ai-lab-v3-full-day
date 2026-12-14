// Saves the seven postcards of the shared port, 1280 by 720, measures the pictures each second at each camera, and makes a contact sheet.
// Run it with the Mac's graphics and full paths:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/shoot.mjs --out=round1                all seven
//   NODE_PATH=... node <this folder>/shoot.mjs --out=round1 handoff closing                                                           only those named
// The pictures go to pictures/<out>/ (pictures/samples/ when --out is not given), with sheet.jpg and measures.json. A new run is given a new
// folder; nothing is deleted. It serves docs/redesign on port 8910 and stops its own server at the end. --size=1366x768 takes the other size.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const NAMES = ['opening', 'jobs', 'sort', 'cranes', 'handoff', 'rush', 'closing'], PORT = 8910, folder = path.relative(root, here).split(path.sep).join('/');
const arg = (k, d) => { const a = process.argv.find((v) => v.startsWith(`--${k}=`)); return a ? a.split('=')[1] : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), outName = arg('out', 'samples');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const asked = process.argv.slice(2).filter((a) => !a.startsWith('--')), names = asked.length ? asked : NAMES, out = path.join(here, 'pictures', outName);
fs.mkdirSync(out, { recursive: true }); let failed = 0; const report = {};
for (const name of names) { let done = false;
  for (let attempt = 1; attempt <= 3 && !done; attempt++) { const p = await b.newPage({ viewport: { width: W, height: H } }); let errors = 0;
    p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text()); } });
    try { const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=${name}&fx=on`); await p.waitForFunction(() => window.ready, null, { timeout: 90000 }); await p.waitForTimeout(2000);
      const file = path.join(out, `${name}${W === 1280 ? '' : '-' + W}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 90 });
      await p.waitForFunction(() => window.portFps, null, { timeout: 90000 }); const r = await p.evaluate(() => ({ fps: window.portFps, sizes: window.sizes, stats: window.stats }));
      report[name] = r; console.log(name, Math.round(fs.statSync(file).size / 1024) + ' KB', Math.round((Date.now() - t0) / 1000) + 's', `${r.fps} pictures a second`, JSON.stringify(r.stats), errors ? `with ${errors} page errors` : 'ok');
      for (const sz of r.sizes) console.log('   ', sz.label, sz.px, sz.need && sz.px < sz.need ? 'SHORT' : ''); if (errors) failed++; done = true; }
    catch (e) { console.log(name, `attempt ${attempt} FAILED`, e.message.split('\n')[0]); if (attempt === 3) failed++; }
    await p.close(); } }
const mfile = path.join(out, 'measures.json'); fs.writeFileSync(mfile, JSON.stringify({ ...(fs.existsSync(mfile) ? JSON.parse(fs.readFileSync(mfile)) : {}), ...report }, null, 1));
// the contact sheet: every postcard in this folder, in the order of the levels, with its name
const files = NAMES.filter((n) => fs.existsSync(path.join(out, `${n}.jpg`)));
const sheet = await b.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 15px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(out, `${f}.jpg`)).toString('base64')}"><figcaption style="padding:3px 2px">${f}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(500); await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); console.log('sheet.jpg');
await b.close(); srv.close(); process.exit(failed ? 1 : 0);
