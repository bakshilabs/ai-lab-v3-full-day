// Takes the pictures for the checklist of Part B (LOOK-AND-FEEL-UPGRADE.md) and saves them in pictures/feel/, with a contact sheet pictures/feel/sheet.jpg.
//   node feel.mjs     (port 8826; run it only when no other render of this level is running)
// The recording machine draws slowly, so each short moment is caught by running the level slowly: ?speed= slows the level's own moves and effects,
// and the browser's animation rate slows the page's fades and arrivals. Nothing in the level changes for this; only the clock it is shown with.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..'), port = 8826;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(port);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${port}/concepts/sky-routes/levels/5-thirty-in-the-sky/index.html`, out = path.join(here, 'pictures/feel'); fs.mkdirSync(out, { recursive: true });
let errors = 0;
const rec = (pads) => JSON.stringify({ colour: 'orange', pads, rules: { painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 }, way: { path: 'wide', minutes: 6, delayed: 7, byHand: true } });
const open = async (query, { pads = [1, 3, 6], rate = 1, wait = true } = {}) => { const p = await browser.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(400000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
  await p.addInitScript((r) => { try { localStorage.setItem('skyroutes.v1', r); } catch (e) { /* none */ } }, rec(pads));
  if (rate !== 1) { const cdp = await p.context().newCDPSession(p); await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: rate }); }
  await p.goto(`${URL}?${query}`, { waitUntil: wait ? 'load' : 'commit' }); if (wait) await p.waitForFunction(() => window.sky && window.sky.step); return p; };
const shot = async (p, name) => { const f = path.join(out, `${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 240000 }); console.log(`pictures/feel/${name}.jpg`, fs.statSync(f).size, 'bytes', await p.evaluate(() => window.sky && window.sky.step).catch(() => 'not ready')); };
const press = (p, words) => p.waitForFunction((w) => [...document.querySelectorAll('button')].some((x) => x.textContent === w && !x.disabled), words).then(() => p.evaluate((w) => [...document.querySelectorAll('button')].find((x) => x.textContent === w).click(), words));   // pressed through the page, because a button still arriving can be outside the window for the pointer
const last = (p, what) => p.evaluate((w) => window.sky.feel.seen[w] || 0, what).then((n) => p.waitForFunction(([w, k]) => (window.sky.feel.seen[w] || 0) > k, [what, n], { timeout: 900000 }));   // counts each kind, so that a landing in between does not hide the moment
const GOOD = 'rush=groups&wind=slow&pad=next&sensor=land';

{ // B4: before the first picture the page is sky blue; then it fades in (the fade slowed to a tenth)
  const p = await open('speed=1', { rate: 0.01, wait: false }); await p.waitForFunction(() => document.body); await shot(p, '01-before-the-first-picture');
  await p.waitForFunction(() => document.body.classList.contains('ready')); await p.waitForTimeout(800); await shot(p, '02-fading-in-from-sky-blue'); await p.close(); }

{ // B2.2 and B2.1: a craft under the pointer, then pressed (the level at 0.03 of its speed, so the swell and the sparks last long enough to be drawn)
  // on the first screen, before the morning starts, when the craft stand still on their pads (a craft can be pressed at any time)
  const p = await open('speed=0.03'); await p.waitForTimeout(1500);
  const spot = await p.evaluate(() => { let best = null; for (let i = 0; i < 30; i++) { const q = window.sky.craftSpot(i); if (q && q[0] > 200 && q[0] < 1080 && q[1] > 140 && q[1] < 470 && (!best || q[1] > best[1])) best = q; } return best; });   // the craft nearest the camera
  if (spot) { await p.mouse.move(spot[0], spot[1]); await p.waitForTimeout(1500); console.log('hover', await p.evaluate(() => !!window.sky.feel.hover)); await shot(p, '03-craft-under-the-pointer'); await p.mouse.click(spot[0], spot[1]); await p.waitForTimeout(1800); await shot(p, '04-craft-pressed-swell-and-sparks'); /* at this speed the swell lasts 6 seconds and the sparks 13; the craft's sign stays for 3 seconds */ }
  else console.log('NO CRAFT on screen to press'); await p.close(); }

{ // B1.1: the camera's move back to the morning before a run again, caught part-way and at its end (the level at 0.05 of its speed)
  const p = await open('speed=0.05&at=afternoon'); await shot(p, '05-camera-before-the-move');
  await press(p, 'Run the morning again'); await p.waitForTimeout(9000); await shot(p, '06-camera-move-part-way');
  await p.waitForFunction(() => !window.sky.S.camFrom); await shot(p, '07-camera-move-ended');
  await p.close(); }

{ // B3.1: a close call, in the afternoon's strong wind (the level at 0.1 of its speed); in a morning run again the close calls come just as the camera
  // has cut down to the street for the noisy moment, where the ring in the air cannot be seen
  const p = await open('speed=0.1&at=afternoon'); await press(p, 'Start the afternoon'); await last(p, 'close'); await shot(p, '08-close-call-white-ring-and-lean');
  await p.close(); }

{ // B3.5: a landing, in a first morning (a morning run again plays at double speed and its craft stay in the air); the level at 0.1 of its speed
  const p = await open('speed=0.1'); await press(p, 'Start the morning'); await p.waitForFunction(() => (window.sky.feel.lands || 0) > 0, null, { timeout: 900000 }); await shot(p, '09-landing-dust-ring-and-pad-lights'); await p.close(); }

{ // B3.2: a place disturbed: the pad on the school roof (pads 2, 3, 6); the level and its red edge slowed to 0.05
  // the browser's slower animation rate also slows the level's own clock, so the level keeps speed=1 here (the two together would be 400 times slower)
  const p = await open('speed=1', { pads: [2, 3, 6], rate: 0.05 }); await press(p, 'Start the morning'); await last(p, 'school'); await p.waitForTimeout(1500); await shot(p, '10-school-disturbed-red-edge'); await p.close(); }

{ // B3.4: the day's rows arriving (the arrival slowed to 0.1)
  const p = await open(`speed=1&at=day&${GOOD}`, { rate: 0.1 }); await p.waitForTimeout(3500); await shot(p, '11-rows-arriving'); await p.close(); }

{ // B3.3: the wave of light from the Sky Tower when every mark is a tick (the level at 0.05 of its speed)
  const p = await open(`speed=0.05&at=day&${GOOD}`);
  await p.waitForFunction(() => (window.sky.feel.seen.wave || 0) > 0); await p.waitForTimeout(2500); await shot(p, '12-good-result-wave-of-light'); await p.close(); }

{ // B6: the evening, late in its part, with the windows and the lamps lit
  const p = await open('speed=1&at=evening'); await p.evaluate(() => { window.sky.S.holdAt = 0.9; }); await press(p, 'Start the evening'); await p.waitForFunction(() => window.sky.S.heldAt === 0.9);
  await p.waitForTimeout(1200); await shot(p, '13-evening-windows-and-lamps'); await p.close(); }

const files = fs.readdirSync(out).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort(), w = 400, h = 225;
const sp = await browser.newPage({ viewport: { width: 4 * (w + 8) + 8, height: Math.ceil(files.length / 4) * (h + 30) + 8 } });
await sp.setContent(`<body style="margin:0;padding:4px;background:#222;display:flex;flex-wrap:wrap;font:13px sans-serif;color:#eee">${files.map((f) => `<figure style="margin:4px;width:${w}px"><img src="http://localhost:${port}/concepts/sky-routes/levels/5-thirty-in-the-sky/pictures/feel/${f}" style="width:${w}px;height:${h}px;display:block"><figcaption>${f}</figcaption></figure>`).join('')}</body>`);
await sp.waitForLoadState('networkidle'); await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log(`pictures/feel/sheet.jpg made from ${files.length} pictures`);
console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
