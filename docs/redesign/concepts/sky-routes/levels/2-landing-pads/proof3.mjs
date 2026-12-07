// Proof pictures for the third round of repairs after the played review ("Third play" in REVIEW-played.md, new faults 4 and 6): bigger, stronger rings,
// every ring name joined to its ring by a line, and 'Send parcels here' kept off the speech bubbles. Saved in pictures/review-repairs-3/ at 1280x720.
// It is proof2.mjs with two additions: after each send the page is watched for six seconds for a button on a speech bubble, and pad 1 is placed by
// a click on the pad and a click on its ring.
// Every drag is a real mouse drag at pixel positions, done the way a person does it: the target is looked at once, before the press, and is never
// looked up again; then the mouse is pressed, moved in steps with pauses, and released. If the camera moved while the pad was held, such a drag misses.
// The page is asked only where things are (spot, spotAt, sendPx), how the camera stands (camPose), which names show (names, lines) and whether any sign
// covers what it must not (clashes); it is never asked to do anything.
//   node proof2.mjs            all the proofs, one after another
//   node proof2.mjs --size 1024x768 --only A   at another size, in a folder of its own
//   node proof2.mjs --only A   one part: A placing, moving by clicks and sending; B the 'Send parcels here' buttons for more sets of pads
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const SIZE = process.argv.includes('--size') ? process.argv[process.argv.indexOf('--size') + 1] : '1280x720', [W, H] = SIZE.split('x').map(Number);
const PORT = +(process.env.PORT || 8823), OUT = path.join(here, SIZE === '1280x720' ? 'pictures/review-repairs-3' : `pictures/review-repairs-3/${SIZE}`);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/levels/2-landing-pads/index.html`; let errors = 0, faults = 0;
fs.mkdirSync(OUT, { recursive: true });
const open = async (query = '') => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(300000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
  await p.addInitScript(() => { try { localStorage.setItem('skyroutes.v1', JSON.stringify({ colour: 'orange' })); } catch (e) { /* no record */ }
    addEventListener('DOMContentLoaded', () => { const a = document.createElement('div'); a.id = 'proof-pointer'; a.style.cssText = 'position:fixed;left:-50px;top:-50px;width:0;height:0;z-index:99999;pointer-events:none';
      a.innerHTML = '<svg width="22" height="30" viewBox="0 0 22 30" style="position:absolute;left:-2px;top:-2px"><path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 16 L20 16 Z" fill="#fff" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>';
      document.body.append(a); addEventListener('pointermove', (e) => { a.style.left = `${e.clientX}px`; a.style.top = `${e.clientY}px`; }, true); }); });
  await p.goto(`${URL}?fx=on&${query}`); await p.waitForFunction(() => window.sky && window.sky.step, null, { timeout: 300000 }); await p.waitForTimeout(3000); return p; };
const wordsReady = (p) => p.waitForFunction(() => { const b = document.getElementById('say'); return b && !b.querySelector('.ghost') && b.getAnimations({ subtree: true }).every((a) => a.playState !== 'running'); }, null, { timeout: 20000 }).catch(() => {});
let n = 0;
const shot = async (p, name, ms = 600, extra = '') => { await p.waitForTimeout(ms); await wordsReady(p); const file = path.join(OUT, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 86 });
  const c = await p.evaluate(() => window.sky.clashes()); const nm = await p.evaluate(() => { const q = window.sky.names(); return q.length ? `names ${q.filter((x) => x.shown).length} of ${q.length} shown, ${window.sky.lines()} lines;` : ''; });
  if (c.length) faults++; console.log(`${path.basename(file)}  ${extra} ${nm}${c.length ? ` CLASHES: ${c.join(' | ')}` : ' no clashes'}`); };
const spot = (p, name) => p.evaluate((q) => window.sky.spot(q), name), at = (p, x, y, z) => p.evaluate((q) => window.sky.spotAt(...q), [x, y, z]);
const pose = (p) => p.evaluate(() => window.sky.camPose()), same = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-3);
const still = (p) => p.waitForFunction(() => window.sky.camStill(), null, { timeout: 240000 });
const where = (p) => p.evaluate(() => window.sky.state());
// a drag as a person makes it: aim once, press, move in steps with pauses, release. `stops` are pictures taken on the way, by name and share of the way.
// It reports whether the camera stood still from the press to the release, and where the pad ended up.
const drag = async (p, from, to, stops = [], pauses = 6) => { await still(p); const [x0, y0] = await spot(p, from), [x1, y1] = typeof to === 'string' ? await spot(p, to) : await at(p, ...to);
  await p.mouse.move(x0, y0, { steps: 3 }); await p.mouse.down(); const c0 = await pose(p); let moved = false;
  for (let k = 1; k <= pauses; k++) { const f = k / pauses; await p.mouse.move(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, { steps: 6 }); await p.waitForTimeout(400);
    if (!same(c0, await pose(p))) moved = true; for (const s of stops) if (Math.abs(s.at - f) < 1e-6) await shot(p, s.name, 200, `camera ${moved ? 'MOVED' : 'still'} since the press;`); }
  await p.waitForTimeout(1200); if (!same(c0, await pose(p))) moved = true; await p.mouse.up(); await p.waitForTimeout(1200);
  const placed = await p.evaluate(() => window.sky.padSites());
  const line = `drag ${from} -> ${typeof to === 'string' ? to : JSON.stringify(to)}: camera ${moved ? 'MOVED' : 'still'} from press to release; pads now ${JSON.stringify(placed)}`; if (moved) faults++; console.log(`   ${line}`); return placed; };
const clickAt = async (p, x, y) => { await p.mouse.move(x, y, { steps: 6 }); await p.waitForTimeout(300); await p.mouse.click(x, y); };
const sendBy = async (p, n) => { for (let k = 0; k < 30; k++) { await still(p); await p.waitForTimeout(600); const q = await p.evaluate((m) => window.sky.sendPx(m), n); if (q) { await p.mouse.move(...q, { steps: 6 }); await p.waitForTimeout(300); const q2 = await p.evaluate((m) => window.sky.sendPx(m), n);
      if (!q2 || Math.hypot(q2[0] - q[0], q2[1] - q[1]) > 6) { console.log(`   the button of ${n} moved as the pointer came to it: ${JSON.stringify(q)} -> ${JSON.stringify(q2)}`); faults++; } await clickAt(p, ...q); try { await p.waitForFunction((m) => window.sky.sentSites().includes(m), n, { timeout: 8000 }); await watch(p, n); return; } catch (e) { /* again */ } } await p.waitForTimeout(500); } console.log(`   could not send ${n}`); faults++; };
// after a send: look at every sign twice a second for six seconds, while the neighbours speak, for a button lying on a speech bubble
const watch = async (p, n) => { const seen = new Set(); for (let k = 0; k < 12; k++) { await p.waitForTimeout(500); for (const c of await p.evaluate(() => window.sky.clashes())) seen.add(c); }
  const bad = [...seen].filter((c) => /on speech|on the pad/.test(c)); if (bad.length) faults++; console.log(`   after sending ${n}: ${bad.length ? `CLASHES ${bad.join(' | ')}` : 'no button on a speech bubble or a pad'}`); };
const press = (p, words) => p.click(`button:text-is("${words}")`);

if (!only || only === 'A') {
  const p = await open(); await shot(p, 'opening', 500);
  // the first pad, from the tray to the Hill Top green behind the hospital, with pictures on the way and just before the release
  // the first pad by two clicks at pixel positions: the pad in the tray, then the middle of the Hill Top ring
  { await still(p); const [x, y] = await spot(p, 'tray0'); await clickAt(p, x, y); await shot(p, 'first-pad-clicked-rings-and-names', 900); const [x1, y1] = await spot(p, 'site1'); await clickAt(p, x1, y1); await p.waitForTimeout(1500);
    const ok = (await p.evaluate(() => window.sky.padSites()))[0] === 1; if (!ok) faults++; console.log(`   click tray0, click the Hill Top ring: ${ok ? 'placed' : 'MISSED'}`);
    await p.mouse.move(640, 40, { steps: 4 }); await p.evaluate(() => {}); }
  // and dragged back to the tray, then dragged again, with pictures on the way and just before the release
  await drag(p, 'site1', 'tray0'); await drag(p, 'tray0', 'site1', [{ at: 1 / 3, name: 'first-drag-a-third-of-the-way-all-names' }, { at: 1, name: 'first-drag-over-hill-top-before-release' }]);
  await shot(p, 'hill-top-placed', 900);
  // the second pad held over the back of the room, past the board: the names stay over the board
  { await still(p); const [x0, y0] = await spot(p, 'tray1'), [x1, y1] = await at(p, -30, 0, -95); await p.mouse.move(x0, y0, { steps: 3 }); await p.mouse.down(); const c0 = await pose(p);
    for (let k = 1; k <= 5; k++) { await p.mouse.move(x0 + (x1 - x0) * k / 5, y0 + (y1 - y0) * k / 5, { steps: 6 }); await p.waitForTimeout(400); }
    await shot(p, 'held-past-the-back-of-the-board-names-stay-on-it', 300, `camera ${same(c0, await pose(p)) ? 'still' : 'MOVED'};`);
    const [x2, y2] = await spot(p, 'site5'); for (let k = 1; k <= 5; k++) { await p.mouse.move(x1 + (x2 - x1) * k / 5, y1 + (y2 - y1) * k / 5, { steps: 6 }); await p.waitForTimeout(400); }
    const moved = !same(c0, await pose(p)); if (moved) faults++; await p.mouse.up(); await p.waitForTimeout(1200); console.log(`   drag tray1 -> back of the board -> site5: camera ${moved ? 'MOVED' : 'still'}; pads now ${JSON.stringify(await p.evaluate(() => window.sky.padSites()))}`); }
  await drag(p, 'tray2', 'site3', [{ at: 0.5, name: 'third-drag-half-way-names-and-lines' }]);
  await shot(p, 'all-placed-send-buttons-1-5-3', 1500);
  // moving a placed pad by two clicks: the pad on the jetty, then the Old Town lane
  { await still(p); const [x, y] = await spot(p, 'site5'); await clickAt(p, x, y); const c0 = await pose(p); await shot(p, 'clicked-the-jetty-pad-picked-up', 900);
    const [x1, y1] = await spot(p, 'site8'); await p.mouse.move(x1, y1, { steps: 12 }); await shot(p, 'pointer-on-the-old-town-ring', 700); const moved = !same(c0, await pose(p)); if (moved) faults++;
    await p.mouse.click(x1, y1); await p.waitForTimeout(1500); console.log(`   click the jetty pad, click Old Town lane: camera ${moved ? 'MOVED' : 'still'}; pads now ${JSON.stringify(await p.evaluate(() => window.sky.padSites()))}`); await shot(p, 'moved-by-two-clicks-send-buttons-1-8-3', 1200); }
  // a placed pad dragged to another ring in the send step
  await drag(p, 'site1', 'site2', [{ at: 0.5, name: 'placed-pad-dragged-half-way' }]);
  await shot(p, 'moved-by-drag-send-buttons-2-8-3', 1500);
  // sending by the buttons
  for (const q of [2, 8, 3]) await sendBy(p, q); await p.waitForFunction(() => window.sky.step === 'result', null, { timeout: 240000 }); await shot(p, 'result', 2500);
  await p.close(); }
if (!only || only === 'B') {   // the 'Send parcels here' buttons for more sets of three pads, each placed by real drags
  for (const set of ['568', '745', '681', '324', '217', '146']) { const p = await open('speed=2'); let i = 0; for (const q of set) { await drag(p, `tray${i}`, `site${q}`, [], 4); i++; }
    await shot(p, `send-buttons-${set.split('').join('-')}`, 1500); await p.close(); } }
console.log('faults', faults, 'page errors', errors); await browser.close(); srv.close();
