// node prove.mjs  ->  pictures/prove/: the repairs after the played review, proved with real mouse moves at fixed pixel positions at 1280 by 720.
// The record has a pad on the school roof (sites 2, 3 and 6), as in the reviewer's game. Nothing is driven through the page's own hooks: the
// script only moves and presses the mouse, and reads the page (the words on the signs and where they lie) to report any overlap.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..'), PORT = 8824, out = path.join(here, 'pictures/prove');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await browser.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(300000); let errors = 0; p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
await p.addInitScript(() => { try { localStorage.setItem('skyroutes.v1', JSON.stringify({ colour: 'orange', pads: [2, 3, 6] })); } catch (e) { /* no record */ } });
await p.goto(`http://localhost:${PORT}/concepts/sky-routes/levels/3-sky-rules/index.html?fx=on`); await p.waitForTimeout(6000);
let n = 0;
// every card, note, sign and label on show, and any two that lie on each other (or on the title band at the top)
const overlaps = () => p.evaluate(() => { globalThis.DIAG = true; const els = [...document.querySelectorAll('#plates .plate'), ...document.querySelectorAll('.top > *')].filter((e) => { const cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05; });
  const box = els.map((e) => ({ e, r: e.getBoundingClientRect() })).filter((q) => q.r.width > 0 && q.r.bottom > 0 && q.r.top < innerHeight), bad = [];
  for (let a = 0; a < box.length; a++) for (let b = a + 1; b < box.length; b++) { const A = box[a].r, B = box[b].r; if (A.left < B.right - 1 && B.left < A.right - 1 && A.top < B.bottom - 1 && B.top < A.bottom - 1) bad.push(`"${box[a].e.textContent.trim().slice(0, 22) || box[a].e.className}" on "${box[b].e.textContent.trim().slice(0, 22) || box[b].e.className}"` + (globalThis.DIAG ? ` [${[A.left,A.top,A.right,A.bottom].map(Math.round)}|${[B.left,B.top,B.right,B.bottom].map(Math.round)}]` : '')); }
  return { shown: box.length, bad }; });
const shot = async (name, ms = 600) => { await p.waitForTimeout(ms); const f = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 240000 }); const o = await overlaps(); const lk = await p.evaluate(() => { const s = window.sky, c = []; for (const i of [10, 11]) for (const x of [12 * i - 87, 12 * i - 75]) for (const z of [-39, -27]) for (const y of [0, 20]) c.push(s.proj(x, y, z));
    const L = [Math.min(...c.map((v) => v[0])), Math.min(...c.map((v) => v[1])), Math.max(...c.map((v) => v[0])), Math.max(...c.map((v) => v[1]))], g = document.querySelector('#plates .plate.gapw');
    if (!g || getComputedStyle(g).display === 'none' || +getComputedStyle(g).opacity < 0.05) return 'gap label not shown'; const r = g.getBoundingClientRect(); return (r.right > L[0] && r.left < L[2] && r.bottom > L[1] && r.top < L[3]) ? 'GAP LABEL OVER HERON LAKE' : `gap label "${g.textContent}" clear of Heron Lake`; });
  console.log(`${path.basename(f)}  ${o.shown} cards and labels on show, ${o.bad.length ? 'OVERLAP ' + o.bad.join(' | ') : 'none lying on another'}; ${lk}`); };
const centre = async (sel) => { const b = await p.locator(sel).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const clickAt = async (x, y) => { await p.mouse.move(x, y, { steps: 6 }); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(300); };
const press = async (words) => { const [x, y] = await centre(`button:text-is("${words}")`); await clickAt(x, y); };
const count = () => p.evaluate(() => document.querySelector('.rule .count span') && document.querySelector('.rule .count span').textContent);

// the pixel places of the squares in the painting view at 1280 by 720 (from the picture itself)
const LAKE_A = [779, 192], LAKE_B = [824, 189], SCHOOL = [483, 340];
await shot('opening-with-a-pad-on-the-school-roof');
await p.mouse.move(LAKE_A[0], LAKE_A[1], { steps: 10 }); await shot('pointer-over-heron-lake', 500);
await p.mouse.down(); await p.mouse.move(LAKE_B[0], LAKE_B[1], { steps: 10 }); await p.mouse.up(); await p.mouse.move(640, 430, { steps: 6 });
console.log('   no-fly squares after the drag over Heron Lake:', await count()); await shot('heron-lake-painted', 900);
await p.mouse.move(...SCHOOL, { steps: 6 }); await p.mouse.down(); await shot('school-square-pressed', 30); await p.mouse.up(); console.log('   no-fly squares after pressing the school square:', await count());
await p.waitForTimeout(2600);
{ const [x, y] = await centre('.stop[data-g="20"], button:text-is("20 drones long")'); await clickAt(x, y); } await shot('gap-of-20', 1500);
{ const [x, y] = await centre('.stop[data-g="5"], button:text-is("5 drones long")'); await clickAt(x, y); } await shot('gap-of-5', 500);
await press('Send the first 3 flights');
for (const [w, next] of [[1, 'Send the next 3 flights'], [2, 'Send the last 2 flights'], [3, null]]) {
  await shot(`test-wave-${w}-early`, 2200); await shot(`test-wave-${w}-later`, 2600);
  if (next) { await p.waitForSelector(`button:text-is("${next}")`); await press(next); } }
await p.waitForFunction(() => document.body.classList.contains('result'), null, { timeout: 120000 }); await shot('result', 2500);
const pinsAt = await p.evaluate(() => [...document.querySelectorAll('#plates .plate.pin')].map((e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
if (pinsAt.length) { await p.mouse.move(pinsAt[0][0], pinsAt[0][1], { steps: 8 }); await shot('result-pointer-on-a-pin', 500); }
await p.mouse.move(640, 700, { steps: 4 });
const rowFonts = await p.evaluate(() => [...document.querySelectorAll('.rrow .pic b')].map((e) => `${e.textContent} ${getComputedStyle(e).fontSize}`)); console.log('   row names:', rowFonts.join(', '));
console.log(errors ? `${errors} page errors` : 'no page errors');
await browser.close(); srv.close();
