// Single pictures of the joined game, one page load each, for looking at the valley map while it is built.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/shot.mjs --run=<new folder> --q="map=0,map=3,map=6" [--size=1366x768] [--wait=6000]
// Each query is opened as game/index.html?<query>; the pictures and a contact sheet go to pictures/<run>/. It serves docs/redesign on port 8911.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8911;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav', '.webp': 'image/webp' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const s = a.replace(/^--/, ''), i = s.indexOf('='); return i < 0 ? [s, true] : [s.slice(0, i), s.slice(i + 1)]; }));
const [VW, VH] = (args.size || '1280x720').split('x').map(Number), run = args.run || `shot-${Date.now()}`, WAIT = +(args.wait || 7000);
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const shots = []; let errors = 0, n = 0;
for (const q of String(args.q || 'map=0').split(',')) {
  const ctx = await b.newContext({ viewport: { width: VW, height: VH } }); const p = await ctx.newPage();
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', q, (e.stack || e.message).split('\n').slice(0, 3).join(' | ')); });
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('CONSOLE', q, m.text().slice(0, 200)); });
  await p.goto(`http://localhost:${PORT}/concepts/rescue-crew/game/index.html?${q}`); await p.waitForTimeout(WAIT);
  n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${q.replace(/[^a-z0-9=]+/gi, '_')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); shots.push(f);
  const info = await p.evaluate(() => window.game ? { say: window.game.say(), signs: window.game.signState(), hour: window.game.hour(), names: window.game.names(), t: window.game.targets() } : null).catch(() => null);
  console.log(q, JSON.stringify(info)); await ctx.close(); }
const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
const sp = await b.newPage({ viewport: { width: 2 * 650 + 30, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif}main{display:grid;grid-template-columns:repeat(2,640px);gap:8px;padding:8px}figure{margin:0}img{width:640px;display:block}</style><main>${cells}</main>`);
await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true });
await b.close(); if (srv) srv.close(); console.log('sheet', path.join(out, 'sheet.jpg'), `page errors: ${errors}`);
