// Single pictures while building, one after another: node dev.mjs name1 name2 ... (names below). Saves pictures/dev/<name>.jpg and prints where
// things land in the picture and any page errors. It serves docs/redesign on port 8831 with its own small server and stops it at the end.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node dev.mjs map square
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8831, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const SHOTS = {
  map: ['', 3], t2: ['t=2', 3], t5: ['t=5', 3], t9: ['t=9', 3], t13: ['t=13', 3], t17: ['t=17', 3], t20: ['t=20', 3], t23: ['t=23', 3], t25: ['t=25', 3], t26: ['t=26.5', 3],
  square: ['journey=off', 4], switch: ['at=switch', 3],
  homes: ['at=switch&order=homes', 3.5], trams: ['at=switch&order=trams', 3.5], shops: ['at=switch&order=shops', 3.5], glasshouses: ['at=switch&order=glasshouses', 3.5], stadium: ['at=switch&order=stadium', 3.5], wheel: ['at=switch&order=wheel', 3.5],
  engine: ['at=switch&order=homes,stadium,trams,shops', 6], allon: ['at=end&order=trams,shops,glasshouses,wheel', 4], job: ['at=end&order=trams,shops,glasshouses,wheel', 16], smog: ['at=end&order=homes,stadium,trams,shops,glasshouses,wheel', 24],
};
const args = process.argv.slice(2), size = (args.find((a) => a.startsWith('--size=')) || '--size=1280x720').slice(7).split('x').map(Number), names = args.filter((a) => !a.startsWith('--'));
const out = path.join(here, 'pictures', 'dev'); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] }), taken = [];
try {
  for (const name of names) { const [q, sec] = SHOTS[name] || [name, 3];
    const ctx = await b.newContext({ viewport: { width: size[0], height: size[1] } }); const p = await ctx.newPage(); let errors = 0;
    p.on('pageerror', (e) => { errors++; console.log('ERR', (e.stack || e.message).split('\n').slice(0, 4).join(' | ')); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CON', m.text().slice(0, 300)); } });
    const t0 = Date.now();
    try { await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on&${q}`); await p.waitForFunction(() => window.pc && window.pc.ready, null, { timeout: 40000 }); } catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); await ctx.close(); continue; }
    await p.waitForTimeout(sec * 1000);
    const file = path.join(out, `${name}${size[0] !== 1280 || size[1] !== 720 ? '-' + size.join('x') : ''}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86 });
    const where = await p.evaluate(() => Object.fromEntries(['tram', 'lantern-mint', 'lantern-sky', 'lantern-violet', 'sign-homes', 'sign-trams', 'sign-shops', 'sign-glasshouses', 'sign-stadium', 'sign-wheel', 'amara', 'cart', 'jars', 'wheel', 'smog'].map((n) => [n, (window.pc.where(n) || []).map(Math.round)])));
    console.log(name, Math.round((Date.now() - t0) / 1000) + 's', errors ? `${errors} errors` : 'ok', 'step', await p.evaluate(() => window.pc.step), JSON.stringify(where));
    taken.push([name, file]); await ctx.close(); }
  // a contact sheet of this run's pictures, three to a row, each 640 wide, with its name
  if (taken.length > 1) { const ctx = await b.newContext({ viewport: { width: 1920, height: 400 } }), p = await ctx.newPage();
    await p.setContent(`<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(3,640px);font:16px sans-serif;color:#fff">${taken.map(([n, f]) => `<div style="position:relative"><img style="width:640px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><b style="position:absolute;left:6px;top:4px;background:#000a;padding:2px 6px">${n}</b></div>`).join('')}</body>`);
    await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); await ctx.close(); console.log('sheet', path.join(out, 'sheet.jpg')); }
} finally { await b.close(); srv.close(); }
