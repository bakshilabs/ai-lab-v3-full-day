// Check pictures of several steps in one run, for building: NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node check.mjs [tag] [WxH] [names...]
// Saves pictures/check/<tag>-<name>.jpg. Names: open, book, zoom, page2, page3, page4, firstlast, big, q1, q2, q3, question, reveal (the end of the mission's own piece), night.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = 8847, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const [tag = 'k', size = '1280x720', ...names] = process.argv.slice(2); const [W, H] = size.split('x').map(Number);
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: W, height: H } });
p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
fs.mkdirSync(path.join(here, 'pictures', 'check'), { recursive: true });
const load = async (at, extra = '') => { await p.goto(`http://localhost:${PORT}/${folder}/index.html?at=${at}${extra}${process.env.EXTRA || ''}`); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 }); await p.waitForTimeout(1500); };
const shot = async (name) => { await p.screenshot({ path: path.join(here, 'pictures', 'check', `${tag}-${name}.jpg`), type: 'jpeg', quality: 86 }); console.log('saved', name); };
const t = async (k, i = 0) => { const T = await p.evaluate(() => window.farm.targets); const a = T[k] && T[k][i]; if (!a) { console.log('no target', k, i, Object.keys(T)); return false; } await p.mouse.move(a.x, a.y, { steps: 4 }); await p.mouse.down(); await p.mouse.up(); return true; };
const list = names.length ? names : ['open', 'book', 'zoom', 'page2', 'page3', 'page4', 'firstlast', 'big', 'q1', 'q2', 'q3', 'question', 'reveal', 'night'];
try {
  for (const n of list) {
    if (n === 'pictures') { await p.setViewportSize({ width: 1420, height: 1200 }); await p.goto(`http://localhost:${PORT}/${folder}/thought-test.html`); await p.waitForFunction(() => window.done, null, { timeout: 60000 }); await p.screenshot({ path: path.join(here, 'pictures', 'check', `${tag}-pictures.jpg`), type: 'jpeg', quality: 86, fullPage: true }); await p.setViewportSize({ width: W, height: H }); console.log('saved pictures'); }
    if (n === 'open') { await load('open'); await shot(n); }
    if (n === 'book') { await load('book'); await shot(n); }
    if (n === 'zoom') { await load('book'); await t('ex', 3); await p.waitForTimeout(500); await shot(n); }
    if (/^page[234]$/.test(n)) { await load('book'); for (let k = 1; k < +n[4]; k++) { await t('next'); await p.waitForTimeout(800); } await shot(n); }
    if (n === 'firstlast') { await load('firstlast'); await shot(n); }
    if (n === 'big') { await load('firstlast'); await t('pic', 1); await p.waitForTimeout(500); await shot(n); }
    if (/^puzzle\d$/.test(n)) { await load(n); await p.waitForTimeout(1500); await shot(n); }
    if (n === 'wrong') { await load('puzzle1'); await p.waitForTimeout(1500); await t('photo', 2); await p.waitForTimeout(300); await shot(n); }
    if (n === 'right') { await load('puzzle1'); await p.waitForTimeout(1500); await t('photo', 1); await p.waitForTimeout(700); await shot(n); }
    if (/^q[123]$/.test(n)) { await load(n); await p.waitForTimeout(2500); await shot(n); }
    if (n === 'reveal') { await load('reveal', '&seg=ending'); await p.waitForTimeout(2500); await shot(n); }
    if (n === 'question') { await load('question'); await shot(n); }
    if (n === 'truck') { await p.goto(`http://localhost:${PORT}/${folder}/index.html?at=night&debug`); await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 60000 });
      console.log(JSON.stringify(await p.evaluate(() => { const { S, onPage, THREE } = window.__S; return [-90, -70, -55, -46, -40, -30, -20, -10, 0, 10].map((x) => { const v = onPage(new THREE.Vector3(x, 1, -44.6)); return [x, Math.round(v.x), Math.round(v.y)]; }); })));
      await p.waitForTimeout(3600); await shot('truck1'); await p.waitForTimeout(1500); await shot('truck2'); }
    if (n === 'night') { await load('night'); await p.waitForTimeout(6000); await shot(n); }
  }
  console.log(JSON.stringify(await p.evaluate(() => window.farm.counts)));
} catch (e) { console.log('FAILED', e.message.split('\n')[0]); }
await b.close(); srv.close(); process.exit(0);
