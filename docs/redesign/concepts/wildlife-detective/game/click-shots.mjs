// Pictures for the "what can be pressed, and less clutter" revision (docs/redesign/CLICKABLE-AND-CLUTTER.md; CLICK-AUDIT.md in the game's folder).
// One picture of each screen of the game at 1280x720, before and after, and the contact sheets, the strips and the other sizes.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node click-shots.mjs before [first last]   the screens without the revision:
//        the levels' click layer and the shared effects are not served (the joined game's own page must still be the old one for the map screens)
//   ... after [first last]      the screens as they are now
//   ... sheets                  before-and-after contact sheets, one for each group of screens (pictures/click/sheet-*.jpg)
//   ... sizes                   the map, one level and the debrief at 1366x768, 1920x1080 and 1024x768 (pictures/click/sizes/)
//   ... strips                  twelve frames a third of a second apart: a screen with several pressable things, and a 3D pressable thing
// first and last pick a part of the list of screens by number, so that one run stays well under nine minutes. Port 8829, its own web server.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8829, [MODE = 'after', A = '0', B = '999'] = process.argv.slice(2);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const GAME = `http://localhost:${PORT}/concepts/wildlife-detective/game/index.html`, OUT = path.join(here, 'pictures', 'click');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), problems = [];
const log = (...a) => console.log(...a);

// the screens: [name, address of the joined game, what to wait for]
const L = (n, at) => [`level${n}-${at || 'start'}`, `?step=${n}${at ? `&part=at=${at}` : ''}`, 'level'];
const SCREENS = [
  ['start-world-map', '', 'level'], ['map-after-0', '?map=0', 'map'], ['map-after-3', '?map=3', 'map'], ['map-after-6', '?map=6', 'map'],
  L(0, 'landing'), L(0, 'jetty'), L(0, 'result'),
  L(1), L(1, 'photo'), L(1, 'shutter'), L(1, 'window'), L(1, 'wall'), L(1, 'result'),
  L(2, 'holt'), L(2, 'fork'), L(2, 'bridge'), L(2, 'riffle'), L(2, 'compare'), L(2, 'result'),
  L(3, 'deck'), L(3, 'bank'), L(3, 'bench'), L(3, 'buoy'), L(3, 'trust'), L(3, 'result'),
  L(4, 'platform'), L(4, 'high'), L(4, 'patches'), L(4, 'ring'), L(4, 'dates'), L(4, 'result'),
  L(5), L(5, 'weighed'), L(5, 'reason'), L(5, 'present'), L(5, 'result'),
  L(6, 'plans'), L(6, 'barrier'), L(6, 'rake'), L(6, 'spotter'), L(6, 'result'), L(6, 'end'),
  L(7, 's1'), L(7, 'debrief'), L(7, 'book'), L(7, 'q1'), L(7, 'q2'), L(7, 'q3'), L(7, 'last'),
];
const frameOf = (page) => page.frames().find((f) => f !== page.mainFrame() && /\/levels\//.test(f.url())) || null;
async function open(addr, size = [1280, 720], before = false) {
  const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] } }), page = await ctx.newPage();
  page.on('pageerror', (e) => problems.push(`${addr}: page error: ${e.message}`));
  if (before) await ctx.route(/reserve\/click\.(js|css)|pressable\/pressable\.(js|css)/, (r) => r.fulfill({ status: 200, contentType: r.request().url().endsWith('.css') ? 'text/css' : 'text/javascript', body: '' }));
  await page.addInitScript(() => { try { if (window.top === window && !sessionStorage.getItem('wd-shot')) { localStorage.clear(); sessionStorage.setItem('wd-shot', '1'); } } catch (e) { /* none */ } });
  await page.goto(`${GAME}${addr ? `${addr}&` : '?'}fx=on`); await page.waitForFunction(() => window.game, null, { timeout: 60000 }); return { ctx, page }; }
async function settle(page, kind) {
  if (kind === 'map') { await page.waitForFunction(() => window.game.playing < 0 && !window.game.busy && !window.game.arriving, null, { timeout: 90000 }); await sleep(1600); return; }
  const t0 = Date.now(); for (;;) { const f = frameOf(page); if (f) { try { if (await f.evaluate(() => !!(window.wild && window.wild.ready))) break; } catch (e) { /* loading */ } } if (Date.now() - t0 > 120000) throw new Error('the level did not open'); await sleep(250); }
  await sleep(1700); }
async function shots(before) { const dir = path.join(OUT, before ? 'before' : 'after'); fs.mkdirSync(dir, { recursive: true });
  for (const [k, [name, addr, kind]] of SCREENS.entries()) { if (k < +A || k > +B) continue; const t0 = Date.now();
    const { ctx, page } = await open(addr, [1280, 720], before);
    try { await settle(page, kind); await page.screenshot({ path: path.join(dir, `${String(k).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 80 }); log(`${k} ${name} ${((Date.now() - t0) / 1000).toFixed(0)} s`); }
    catch (e) { problems.push(`${name}: ${e.message.split('\n')[0]}`); }
    await ctx.close(); } }
async function sheet(files, to, cols, labels) { const W = Math.floor((2400 - 6) / cols) - 6, pg = await browser.newPage({ viewport: { width: cols * (W + 6) + 6, height: 400 } });
  await pg.setContent(`<body style="margin:0;background:#1f2a44;font:600 15px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(${cols},${W}px);gap:6px;padding:6px">${files.map((f, i) => `<figure style="margin:0">${f && fs.existsSync(f) ? `<img style="width:${W}px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}">` : `<div style="width:${W}px;height:${Math.round(W * 0.5625)}px;background:#333"></div>`}<figcaption style="padding:2px">${labels[i]}</figcaption></figure>`).join('')}</div></body>`);
  await sleep(600); await pg.screenshot({ path: to, type: 'jpeg', quality: 78, fullPage: true }); await pg.close(); log(`sheet ${path.relative(here, to)}`); }
try {
  if (MODE === 'before' || MODE === 'after') await shots(MODE === 'before');
  else if (MODE === 'sheets') { const groups = { start: /^(start|map)/, ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((n) => [`level${n}`, new RegExp(`^level${n}-`)])), closing: /^level7-/ };
    for (const [g, re] of Object.entries(groups)) { const files = [], labels = [];
      for (const [k, [name]] of SCREENS.entries()) { if (!re.test(name)) continue; const f = `${String(k).padStart(2, '0')}-${name}.jpg`; files.push(path.join(OUT, 'before', f), path.join(OUT, 'after', f)); labels.push(`before: ${name}`, `after: ${name}`); }
      await sheet(files, path.join(OUT, `sheet-${g}.jpg`), 4, labels); } }
  else if (MODE === 'sizes') { const dir = path.join(OUT, 'sizes'); fs.mkdirSync(dir, { recursive: true }); const files = [], labels = [];
    for (const [w, h] of [[1366, 768], [1920, 1080], [1024, 768]]) for (const [name, addr, kind] of [['map-after-3', '?map=3', 'map'], ['level1-photo', '?step=1&part=at=photo', 'level'], ['level7-debrief', '?step=7&part=at=debrief', 'level']]) {
      const { ctx, page } = await open(addr, [w, h]); try { await settle(page, kind); const f = path.join(dir, `${name}-${w}x${h}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); files.push(f); labels.push(`${name} ${w}x${h}`); } catch (e) { problems.push(`${name} ${w}x${h}: ${e.message.split('\n')[0]}`); } await ctx.close(); }
    await sheet(files, path.join(OUT, 'sheet-sizes.jpg'), 3, labels); }
  else if (MODE === 'strips') { // twelve frames a third of a second apart
    for (const [name, addr, kind, crop] of [['strip-buttons', '?step=1&part=at=photo', 'level', null], ['strip-map-plates', '?map=3', 'map', null], ['strip-3d-lures', '?step=0&part=at=landing', 'level', null], ['strip-3d-drone', '?step=4&part=at=platform', 'level', null]]) {
      const { ctx, page } = await open(addr); try { await settle(page, kind); const files = [], labels = []; for (let i = 0; i < 12; i++) { const f = path.join(OUT, `tmp-${i}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 78, ...(crop ? { clip: crop } : {}) }); files.push(f); labels.push(`${name} ${(i / 3).toFixed(2)} s`); await sleep(333); }
        await sheet(files, path.join(OUT, `${name}.jpg`), 4, labels); for (const f of files) fs.unlinkSync(f); } catch (e) { problems.push(`${name}: ${e.message.split('\n')[0]}`); } await ctx.close(); } }
} catch (e) { problems.push(`stopped: ${e.message}`); }
console.log(`\nproblems: ${problems.length}`); for (const p of problems) console.log('  ' + p);
await browser.close(); srv.close();
