// Saves the postcards of the shared house at 1280 by 720, one after another, into a new folder for each round, and makes the contact sheet.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /full/path/house/shoot.mjs r1              every postcard into pictures/postcards-r1
//   NODE_PATH=... node /full/path/house/shoot.mjs r1 opening kitchen                                                     only those, then the sheet of the folder
//   NODE_PATH=... node /full/path/house/shoot.mjs r1 --wide opening                                                      at 1366 by 768 as well
// It serves docs/redesign on port 8909 with its own small server, and stops it at the end. It prints each person's height in pixels.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const NAMES = ['opening', 'cake', 'kitchen', 'vision', 'passes', 'chain', 'spill', 'countdown', 'party', 'slips', 'map'];
const PORT = 8909, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), round = args[0] && !NAMES.includes(args[0]) && !args[0].startsWith('--') ? args.shift() : 'r1', wide = args.includes('--wide');
const asked = args.filter((a) => !a.startsWith('--')), names = asked.length ? asked : NAMES;
const out = path.join(here, 'pictures', `postcards-${round}`); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] }); let failed = 0;
try {
  for (const name of names) { if (!NAMES.includes(name)) { console.log(name, 'is not a postcard this script knows'); failed++; continue; }
    for (const [w, h] of wide ? [[1280, 720], [1366, 768]] : [[1280, 720]]) {
      const p = await b.newPage({ viewport: { width: w, height: h } }); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text().slice(0, 300)); } });
      try { const t0 = Date.now(); await p.goto(`http://localhost:${PORT}/${folder}/demo.html?shot=${name}`); await p.waitForFunction(() => window.ready, null, { timeout: 180000 }); await p.waitForTimeout(2500);
        const file = path.join(out, `${name}${w === 1366 ? '-1366' : ''}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86 });
        const hs = await p.evaluate(() => window.heights);
        console.log(name, w, Math.round(fs.statSync(file).size / 1024) + ' KB', Math.round((Date.now() - t0) / 1000) + 's', errors ? `with ${errors} page errors` : 'ok', JSON.stringify(hs)); if (errors) failed++; }
      catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); failed++; }
      await p.close(); } }
  const files = fs.readdirSync(out).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg' && NAMES.includes(f.replace('.jpg', ''))).sort((a, c) => NAMES.indexOf(a.replace('.jpg', '')) - NAMES.indexOf(c.replace('.jpg', '')));
  const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 650 + 10, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 16px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,640px);gap:10px;padding:10px}figure{margin:0}img{width:640px;height:360px;display:block}figcaption{padding:4px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); console.log('sheet', files.length, 'pictures in', out);
} finally { await b.close(); srv.close(); }
process.exit(failed ? 1 : 0);
