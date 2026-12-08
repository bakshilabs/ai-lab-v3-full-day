// Single pictures for the pressable-and-clutter revision, and strips of twelve frames a third of a second apart.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node click-shot.mjs <name> <page under docs/redesign> [WxH] [wait ms] [strip] [crop x,y,w,h]
// e.g. node click-shot.mjs map game concepts/robot-farm/game/index.html?map=3 1280x720 9000
// The picture goes to pictures/click/test/<name>.jpg (a strip to pictures/click/<name>.jpg). Page errors are printed. Port 8818, its own server.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const [name, page0, size = '1280x720', waitMs = '8000', mode = '', crop = ''] = process.argv.slice(2);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8818);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
// --many name=page@wait name=page@wait ... : several single pictures at 1280 by 720, one after another, in one run
if (name === '--many') { const dir = path.join(here, 'pictures', 'click', 'test'); fs.mkdirSync(dir, { recursive: true });
  for (const job of process.argv.slice(3)) { const [nm, rest] = job.split('='), at = rest.lastIndexOf('@'), url = rest.slice(0, at), ms = +rest.slice(at + 1);
    const c = await browser.newContext({ viewport: { width: 1280, height: 720 } }), p = await c.newPage(); p.on('pageerror', (e) => console.log(nm, 'PAGE ERROR', e.message));
    await p.goto(`http://localhost:8818/${url}`); await p.waitForTimeout(ms); await p.screenshot({ path: path.join(dir, `${nm}.jpg`), type: 'jpeg', quality: 82 }); console.log('picture', nm); await c.close(); }
  await browser.close(); srv.close(); process.exit(0); }
const [w, h] = size.split('x').map(Number), ctx = await browser.newContext({ viewport: { width: w, height: h } }), pg = await ctx.newPage();
pg.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); pg.on('console', (m) => { if (m.type() === 'error') console.log('console error', m.text()); });
await pg.goto(`http://localhost:8818/${page0}`); await pg.waitForTimeout(+waitMs);
const dir = path.join(here, 'pictures', 'click', mode === 'strip' ? '' : 'test'); fs.mkdirSync(dir, { recursive: true });
if (mode === 'strip') {
  const clip = crop ? (([x, y, cw, ch]) => ({ x, y, width: cw, height: ch }))(crop.split(',').map(Number)) : undefined, frames = [];
  for (let i = 0; i < 12; i++) { frames.push((await pg.screenshot({ type: 'jpeg', quality: 80, clip })).toString('base64')); await pg.waitForTimeout(333); }
  const cw = clip ? clip.width : w, ch = clip ? clip.height : h, cols = 4, tw = Math.min(580, cw), th = Math.round(ch * tw / cw);
  const sp = await browser.newPage({ viewport: { width: cols * (tw + 10) + 10, height: 300 } });
  await sp.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px system-ui;color:#fff"><div style="display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:10px;padding:10px">${frames.map((b, i) => `<figure style="margin:0"><img style="width:${tw}px;height:${th}px;display:block" src="data:image/jpeg;base64,${b}"><figcaption>${(i / 3).toFixed(2)} s</figcaption></figure>`).join('')}</div></body>`);
  await sp.waitForTimeout(300); await sp.screenshot({ path: path.join(dir, `${name}.jpg`), type: 'jpeg', quality: 80, fullPage: true }); console.log('strip', path.join(dir, `${name}.jpg`));
} else { const f = path.join(dir, `${name}.jpg`); await pg.screenshot({ path: f, type: 'jpeg', quality: 82 }); console.log('picture', f); }
await browser.close(); srv.close();
