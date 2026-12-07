// Proof pictures for the repairs after the played review (REVIEW-played.md, faults 1, 3 and 13), saved in pictures/review-repairs/ at 1280x720.
// Every press, move, release and click is a real mouse action at a pixel position. The page is asked only where things are (window.sky.spot and spotAt),
// where the held pad is drawn (padPx) and whether any sign covers what it must not (clashes); it is never asked to do anything.
// A small arrow is drawn into each picture where the mouse is, because a screenshot does not show the pointer.
//   node proof.mjs            all the proofs, one after another
//   node proof.mjs --only A   one part: A placing and the result, B the reviewer's set 3, 2 and 4 to the end, C and D two more sets of signs, E the closing views
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const PORT = 8823, W = 1280, H = 720, OUT = path.join(here, 'pictures/review-repairs');
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/levels/2-landing-pads/index.html`; let errors = 0;
fs.mkdirSync(OUT, { recursive: true });
const open = async (query = '') => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(300000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
  await p.addInitScript(() => { try { localStorage.setItem('skyroutes.v1', JSON.stringify({ colour: 'orange' })); } catch (e) { /* no record */ }
    addEventListener('DOMContentLoaded', () => { const a = document.createElement('div'); a.id = 'proof-pointer'; a.style.cssText = 'position:fixed;left:-50px;top:-50px;width:0;height:0;z-index:99999;pointer-events:none';
      a.innerHTML = '<svg width="22" height="30" viewBox="0 0 22 30" style="position:absolute;left:-2px;top:-2px"><path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 16 L20 16 Z" fill="#fff" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>';
      document.body.append(a); addEventListener('pointermove', (e) => { a.style.left = `${e.clientX}px`; a.style.top = `${e.clientY}px`; }, true); }); });
  await p.goto(`${URL}?fx=on&${query}`); await p.waitForFunction(() => window.sky && window.sky.step, null, { timeout: 300000 }); await p.waitForTimeout(3000); return p; };
const wordsReady = (p) => p.waitForFunction(() => { const b = document.getElementById('say'); return b && !b.querySelector('.ghost') && b.getAnimations({ subtree: true }).every((a) => a.playState !== 'running'); }, null, { timeout: 20000 }).catch(() => {});
let n = 0; const mouse = { x: 0, y: 0 };
const shot = async (p, name, ms = 600, extra = '') => { await p.waitForTimeout(ms); await wordsReady(p); const file = path.join(OUT, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86 });
  const c = await p.evaluate(() => window.sky.clashes()); console.log(`${path.basename(file)}  ${extra}${c.length ? ` CLASHES: ${c.join(' | ')}` : ' no clashes'}`); };
const spot = (p, name) => p.evaluate((q) => window.sky.spot(q), name), at = (p, x, y, z) => p.evaluate((q) => window.sky.spotAt(...q), [x, y, z]);
const move = async (p, x, y, steps = 8) => { await p.mouse.move(x, y, { steps }); mouse.x = x; mouse.y = y; };
const still = (p) => p.waitForFunction(() => window.sky.camStill(), null, { timeout: 240000 });
// how far the held pad is drawn from the pointer, in pixels
const gap = async (p, i) => { const q = await p.evaluate((k) => window.sky.padPx(k), i); return `pad ${Math.round(Math.hypot(q[0] - mouse.x, q[1] - mouse.y))} px from the pointer;`; };
// a real drag that follows its target while the camera leans, as an eye would
const drag = async (p, from, to, i) => { await still(p); const [x0, y0] = await spot(p, from); await move(p, x0, y0, 2); await p.mouse.down(); await move(p, x0 + 5, y0 - 5, 2);
  for (let k = 0; k < 4; k++) { const [x1, y1] = typeof to === 'string' ? await spot(p, to) : await at(p, ...to); await move(p, x1, y1, k ? 3 : 12); await p.waitForTimeout(250); }
  const g = await gap(p, i); await p.mouse.up(); await p.waitForTimeout(700); return g; };
const send = async (p, site) => { const k = +site.replace('site', ''); for (let t = 0; t < 20; t++) { await still(p); await p.waitForTimeout(600); const q = await p.evaluate((m) => window.sky.sendPx(m), k); if (!q) { await p.waitForTimeout(500); continue; } const [x, y] = q; await move(p, x, y, 4); await p.mouse.click(x, y);
  try { await p.waitForFunction((q) => window.sky.sentSites().includes(q), k, { timeout: 8000 }); return; } catch (e) { console.log(`   ${site} did not send; clicking again`); } } };
const sendAll = async (p, list) => { for (const q of list) await send(p, q); await p.waitForFunction(() => window.sky.step === 'result', null, { timeout: 240000 }); };
const press = (p, words) => p.click(`button:text-is("${words}")`);
const toEnd = async (p, name) => { await press(p, 'Keep these pads'); await p.waitForFunction(() => window.sky.step === 'built' && window.sky.diveAt); await p.waitForTimeout(14000); await shot(p, name, 0, `eye ${JSON.stringify(await p.evaluate(() => window.sky.eyeFound))};`); };

if (!only || only === 'A') {   // placing, a missed drop, the two clicks, the signs while sending, the result, and trying again
  const p = await open(); await shot(p, 'opening', 500);
  { await still(p); const [x0, y0] = await spot(p, 'tray0'); await move(p, x0, y0, 2); await p.mouse.down(); await move(p, x0 + 5, y0 - 5, 2);
    for (let k = 0; k < 3; k++) { const [x1, y1] = await at(p, -66, 3, -22); await move(p, x1, y1, k ? 3 : 14); await p.waitForTimeout(300); }
    await shot(p, 'held-on-the-hill-beside-the-hospital', 300, await gap(p, 0));
    for (let k = 0; k < 3; k++) { const [x1, y1] = await spot(p, 'site1'); await move(p, x1, y1, k ? 2 : 8); await p.waitForTimeout(300); }
    await shot(p, 'held-over-the-hill-top-ring', 300, await gap(p, 0)); await p.mouse.up(); await shot(p, 'placed-on-the-hill-top', 1500); }
  { const g = await drag(p, 'tray1', [-6, 0, 40], 1); await shot(p, 'missed-drop-florence-says-how', 900, g); }
  { await still(p); const [x0, y0] = await spot(p, 'tray1'); await move(p, x0, y0, 6); await p.mouse.click(x0, y0); await shot(p, 'clicked-a-pad', 900);
    const [x1, y1] = await spot(p, 'site3'); await move(p, x1, y1, 10); await shot(p, 'pointer-on-a-ring-after-the-click', 700); await p.mouse.click(x1, y1); await shot(p, 'placed-by-two-clicks', 1500); }
  { const g = await drag(p, 'tray2', 'site2', 2); await shot(p, 'all-placed-send-signs-1-3-2', 1800, g); }
  await sendAll(p, ['site1', 'site3', 'site2']); await shot(p, 'result-school-speech-and-flags', 2500);
  await press(p, 'Move the pads and try again'); await shot(p, 'try-again-send-signs', 1800);
  { const g = await drag(p, 'site1', 'site8', 0); await shot(p, 'moved-hill-top-to-old-town-send-signs', 1800, g); }
  await sendAll(p, ['site8', 'site3', 'site2']); await shot(p, 'result-second-try', 2500);
  await toEnd(p, 'built-end-8-3-2-first-west-homes'); await p.close(); }
if (!only || only === 'B') {   // the reviewer's set: West Homes green, the school roof and the meadow, played to the end
  const p = await open('speed=2'); for (const [i, q] of [[0, 'site3'], [1, 'site2'], [2, 'site4']]) await drag(p, `tray${i}`, q, i); await shot(p, 'set-3-2-4-send-signs', 1500);
  await sendAll(p, ['site3', 'site2', 'site4']); await shot(p, 'set-3-2-4-result', 2500); await toEnd(p, 'built-end-3-2-4-reviewers-set'); await p.close(); }
for (const [tag, set] of [['C', '568'], ['D', '745'], ['D', '681']]) if (!only || only === tag) {
  const p = await open(); let i = 0; for (const q of set) { await drag(p, `tray${i}`, `site${q}`, i); i++; } await shot(p, `set-${set.split('').join('-')}-send-signs`, 1500); await p.close(); }
if (!only || only === 'E') {   // the closing view for each pad that can come first in the order the camera uses; these start at the end by the page's address
  for (const set of ['132', '645', '742', '245', '458']) { const p = await open(`at=built&pads=${set}`); await p.waitForTimeout(14000); await shot(p, `built-end-by-address-${set.split('').join('-')}`, 0, `eye ${JSON.stringify(await p.evaluate(() => window.sky.eyeFound))};`); await p.close(); } }
console.log('page errors', errors); await browser.close(); srv.close();
