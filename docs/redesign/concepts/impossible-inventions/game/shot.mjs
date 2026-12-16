// Single pictures of the joined game, one page load each, for checking the yard map: each --q is the page's address after "?", separated by "|".
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/shot.mjs --run=m1 "--q=map=0|map=3|map=6" [--size=1366x768] [--wait=4000]
// It serves docs/redesign on port 8908 (or uses the server already there), writes pictures/<run>/<n>.jpg and a contact sheet, and prints page errors,
// Florence's words, the banners' states and the overlaps of banners with each other and with the buttons.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8908, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, ...v] = a.replace(/^--/, '').split('='); return [k, v.length ? v.join('=') : true]; }));
const [VW, VH] = String(args.size || '1280x720').split('x').map(Number), run = args.run || `shot-${Date.now()}`, WAIT = +args.wait || 4500;
const out = path.join(here, 'pictures', run); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); const shots = []; let failed = 0;
try {
  for (const [k, q] of String(args.q || 'map=0').split('|').entries()) { const ctx = await b.newContext({ viewport: { width: VW, height: VH } }); const page = await ctx.newPage();
    page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', q, e.message); }); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', q, m.text().slice(0, 200)); });
    await page.goto(`http://localhost:${PORT}/${folder}/index.html?${q}`); await page.waitForTimeout(WAIT);
    const f = path.join(out, `${String(k + 1).padStart(2, '0')}-${q.replace(/[^a-z0-9]+/gi, '-')}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f);
    const r = await page.evaluate(() => { const g = window.game; if (!g) return null; const box = (el) => { const q = el.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; };
      const ban = [...document.querySelectorAll('.plate.iib')].filter((e) => e.offsetParent && getComputedStyle(e).display !== 'none').map(box), btns = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn, .band')].filter((e) => e.offsetParent).map(box);
      const meet = (a, c) => a[0] < c[2] && a[2] > c[0] && a[1] < c[3] && a[3] > c[1]; let laps = 0; for (let i = 0; i < ban.length; i++) { for (let j = i + 1; j < ban.length; j++) if (meet(ban[i], ban[j])) laps++; for (const c of btns) if (meet(ban[i], c)) laps++; }
      return { say: g.say(), banners: g.bannerState(), next: g.targets().nextCount, laps, out: ban.filter((a) => a[0] < 0 || a[2] > innerWidth || a[1] < 0).length }; });
    console.log(q, JSON.stringify(r)); if (r && (r.laps || r.out || r.next > 1)) failed++;
    await ctx.close(); }
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 650 + 40, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif}main{display:grid;grid-template-columns:repeat(3,640px);gap:10px;padding:10px}figure{margin:0}img{width:640px;display:block}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'));
} finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems');
