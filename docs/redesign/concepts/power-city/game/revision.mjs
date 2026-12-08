// The pictures of the owner's revision of 8 December 2026 (no glow, turning outline on the next press, white words with a thin dark edge, one map
// button, no placeholder note), for Power City. It copies chosen pictures of the last plays (pictures/play, pictures/careless), takes the screens the
// plays did not reach, makes one contact sheet and one strip of five frames a third of a second apart of a "next" plate on the map.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node revision.mjs
// Port 8838, with its own web server that it stops at the end. Everything goes to pictures/revision-dec8/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PICS = path.join(here, 'pictures'), OUT = path.join(PICS, 'revision-dec8'); fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), problems = [];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8838);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const B = 'http://localhost:8838/concepts/power-city';

// 1. chosen pictures of the plays, by the end of their names (the newest of each)
const COPY = [['play', 'opening-world-map'], ['play', 'opening-amara-and-the-lanterns'], ['play', 'opening-everything-on'], ['play', 'demand-second-result'], ['play', 'weather-four-sky-cards'],
  ['play', 'weather-second-result'], ['play', 'battery-the-jar-hall'], ['play', 'battery-first-result'], ['play', 'balance-opens'], ['play', 'balance-second-result'], ['play', 'map-after-4-grid-balancer'],
  ['careless', 'careless-new-game-question'], ['careless', 'careless-back-from-weather-at-once']];
const order = []; let n = 0; const name = (s) => `${String(++n).padStart(2, '0')}-${s}.jpg`;
for (const [dir, end] of COPY) { const d = path.join(PICS, dir), f = fs.readdirSync(d).filter((x) => x.endsWith(`-${end}.jpg`)).sort().pop();
  if (!f) { problems.push(`no picture ending ${end} in ${dir}`); continue; } const to = path.join(OUT, name(end)); fs.copyFileSync(path.join(d, f), to); order.push(to); }

// 2. the screens the plays did not reach: the map with two open plates, Blackout Challenge's watch room (the darkest scene), the closing, the debrief and question 1
const nextOf = (pg) => pg.evaluate(() => { const one = (d) => [...d.querySelectorAll('[data-press="next"]')].filter((e) => e.getBoundingClientRect().width > 2 && getComputedStyle(e).visibility !== 'hidden').map((e) => (e.textContent.trim() || e.className).slice(0, 30));
  const fr = document.querySelector('#hold iframe'); let inner = []; try { if (fr) inner = one(fr.contentDocument); } catch (e) { /* none */ } return [...one(document), ...inner]; });
async function shot(url, label, wait, fn = null) { const pg = await browser.newPage({ viewport: { width: 1280, height: 720 } }); pg.on('pageerror', (e) => problems.push(`${label}: page error ${e.message}`));
  await pg.goto(url); await sleep(wait); if (fn) await fn(pg); const to = path.join(OUT, name(label)); await pg.screenshot({ path: to, type: 'jpeg', quality: 84 }); order.push(to);
  const nx = await nextOf(pg).catch(() => []); console.log(label, 'next:', nx.length ? nx.join(' / ') : 'none'); if (nx.length > 1) problems.push(`${label}: ${nx.length} things are "next"`); await pg.close(); }
await shot(`${B}/game/index.html?map=0`, 'map-two-open-plates', 8000);
await shot(`${B}/game/index.html?map=3`, 'map-one-open-plate', 8000);
await shot(`${B}/game/index.html?step=5`, 'blackout-the-watch-room', 14000);
await shot(`${B}/game/index.html?step=6`, 'closing-the-ribbon', 14000);
await shot(`${B}/levels/6-closing/index.html?record=sample&at=debrief`, 'closing-mission-debrief', 8000);
await shot(`${B}/levels/6-closing/index.html?record=sample&at=debrief`, 'closing-question-1', 8000, async (pg) => { const b = pg.getByRole('button', { name: /three questions/i }).first(); const r = await b.boundingBox();
  await pg.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await sleep(3000); });

// 3. the contact sheet, in order, each picture 400 pixels wide with its name under it
{ const W = 400, cols = 5, pg = await browser.newPage({ viewport: { width: cols * (W + 6) + 6, height: 400 } });
  await pg.setContent(`<body style="margin:0;background:#1f2a44;font:600 13px sans-serif;color:#fff"><div style="padding:6px 8px;font-size:16px">Power City, owner's revision of 8 Dec 2026, 1280 by 720</div><div style="display:grid;grid-template-columns:repeat(${cols},${W}px);gap:6px;padding:6px">${order.map((f) => `<figure style="margin:0"><img style="width:${W}px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f, '.jpg')}</figcaption></figure>`).join('')}</div></body>`);
  await sleep(600); await pg.screenshot({ path: path.join(OUT, 'contact-sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); await pg.close(); console.log('sheet', order.length); }

// 4. the strip: the one open plate on the map (the next press), five frames a third of a second apart
{ const pg = await browser.newPage({ viewport: { width: 1280, height: 720 } }); await pg.goto(`${B}/game/index.html?map=3`); await sleep(8000);
  const r = await pg.evaluate(() => { const e = document.querySelector('.plate.pcp[data-press="next"]'); if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height }; });
  if (!r) problems.push('strip: no "next" plate on the map'); else { const clip = { x: Math.round(Math.max(0, r.x - 40)), y: Math.round(Math.max(0, r.y - 40)), width: Math.round(r.w + 80), height: Math.round(r.h + 80) }; const shots = [];
    for (let k = 0; k < 5; k++) { shots.push((await pg.screenshot({ type: 'jpeg', quality: 88, clip })).toString('base64')); await sleep(333); }
    const sp = await browser.newPage({ viewport: { width: Math.round(5 * (clip.width * 1.5 + 6) + 6), height: 300 } });
    await sp.setContent(`<body style="margin:0;background:#1f2a44;font:600 13px sans-serif;color:#fff"><div style="display:flex;gap:6px;padding:6px">${shots.map((s, k) => `<figure style="margin:0"><img style="width:${clip.width * 1.5}px;display:block" src="data:image/jpeg;base64,${s}"><figcaption>${(k / 3).toFixed(2)} s</figcaption></figure>`).join('')}</div></body>`);
    await sleep(400); await sp.screenshot({ path: path.join(OUT, 'strip-next-outline.jpg'), type: 'jpeg', quality: 86, fullPage: true }); await sp.close(); console.log('strip done'); }
  await pg.close(); }
console.log(`problems: ${problems.length}`); for (const p of problems) console.log('  ' + p);
await browser.close(); srv.close();
