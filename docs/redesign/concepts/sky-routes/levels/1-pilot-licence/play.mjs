// Plays Pilot Licence from start to finish on the sample path of BRIEF.md and saves a numbered picture of every step in pictures/play/.
// The flights are truly flown: the script moves the real mouse pointer over the picture, a little at a time, as a child would, reading
// where the drone is after each move and putting the pointer to the left or right, above or below the middle, to steer towards the next point.
//   node play.mjs                 the sample path, then a careless flight (low over Tower Square and straight at the Glass Towers) opened
//                                 with ?at=fly1, whose report is compared with the sample's first report
//   node play.mjs --again         the sample path and the try-again path ("Fly again, with wind and birds"), saved in pictures/play-again/
//   node play.mjs --no-careless   leaves out the careless flight
//   --size 1024x768 or 1280x680 changes the size, --speed 2 plays twice as fast, --port changes the port (8822)
//   node play.mjs --feel          pictures of the feel (LOOK-AND-FEEL-UPGRADE.md part B), each taken at a set moment, saved in pictures/feel/
//   node play.mjs --at "name::at=end::6000" ...   single pictures of later steps, saved in pictures/check/, each with a check that nothing is cut
// It serves docs/redesign on port 8822 and uses the pre-installed Playwright Chromium with software WebGL. It prints one line for each picture,
// every page error, the four counts and the record skyroutes.v1.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; };
const feelRun = args.includes('--feel');
const PORT = +opt('--port', 8822), speed = +opt('--speed', 1), single = args.includes('--at'), again = args.includes('--again'), careless = !args.includes('--no-careless') && !again;
const [W, H] = opt('--size', '1280x720').split('x').map(Number), out = again ? 'pictures/play-again' : 'pictures/play';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/levels/1-pilot-licence/index.html`; let errors = 0, n = 0;
const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(300000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript(() => { try { localStorage.removeItem('skyroutes.v1'); } catch (e) { /* no record */ } }); await p.goto(`${URL}?fx=on&${query}`); await p.waitForFunction(() => window.sky && window.sky.step, null, { timeout: 300000 }); return p; };
const save = async (p, dir, name) => { fs.mkdirSync(path.join(here, dir), { recursive: true }); const file = path.join(here, dir, `${name}.jpg`); await p.evaluate(() => window.sky.pause(true)); await p.waitForTimeout(300);
  await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 240000 }); const st = await p.evaluate(() => window.sky.state()); await p.evaluate(() => window.sky.pause(false));
  console.log(`${dir}/${name}.jpg`, fs.statSync(file).size, 'bytes', st.step, `t=${st.t.toFixed(1)}`, st.phase === 'fly' ? `drone at ${Math.round(st.x)}, ${Math.round(st.y)}, ${Math.round(st.z)}` : ''); };
// whether anything in the band or over the picture is cut or outside the window
const fitCheck = (p) => p.evaluate(() => { const vw = innerWidth, vh = innerHeight, bad = [];
  for (const el of document.querySelectorAll('.band, .band *, .top, .top *, #hud > *')) { if (!el.getClientRects().length || getComputedStyle(el).display === 'none') continue; const r = el.getBoundingClientRect();
    if (r.width && (r.right > vw + 0.5 || r.bottom > vh + 0.5 || r.left < -0.5)) bad.push(`${el.className || el.tagName} outside the window`);
    if ((el.matches('p, h3, button, span, b') && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible')) bad.push(`${el.className || el.tagName} cut`); }
  const small = [...document.querySelectorAll('.band *, .top *, #hud *')].filter((el) => el.childNodes.length && [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 14).map((el) => `${el.className || el.tagName} ${getComputedStyle(el).fontSize}`);
  return { scroll: document.documentElement.scrollHeight > vh + 1 || document.documentElement.scrollWidth > vw + 1, bad: [...new Set(bad)], small: [...new Set(small)] }; });

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TURN = 70 * Math.PI / 180;
// Flies the drone with the real mouse through the points, until the landing starts. shots is a list of [seconds since take-off, name].
async function flyMouse(p, pts, shots, t0, prefix) {
  let i = 0, k = 0, moves = 0, lastX = -1, lastY = -1; await p.waitForFunction(() => window.sky.state().phase === 'fly');
  for (;;) { const st = await p.evaluate(() => window.sky.state()); if (st.phase !== 'fly') break;
    if (k < shots.length && st.t - t0 >= shots[k][0]) { await save(p, out, `${String(++n).padStart(2, '0')}-${prefix}${shots[k][1]}`); k++; continue; }
    let w = pts[i]; while (i < pts.length - 1 && Math.hypot(w[0] - st.x, w[2] - st.z) < 8) w = pts[++i];
    const err = wrap(Math.atan2(w[0] - st.x, w[2] - st.z) - st.heading), rate = clamp(err * 2.5, -TURN, TURN), tt = -rate / TURN, px = Math.abs(tt) < 0.01 ? 0 : Math.sign(tt) * (0.1 + 0.9 * Math.abs(tt));
    const cr = clamp((w[1] - st.y) * 1.5, -5, 5) / 5, py = Math.abs(cr) < 0.01 ? 0 : Math.sign(cr) * (0.12 + 0.88 * Math.abs(cr)), r = st.rect;
    const x = Math.round(r.left + (px + 1) / 2 * (r.width - 1)), y = Math.round(r.top + (1 - py) / 2 * (r.height - 1));
    if (x !== lastX || y !== lastY) { await p.mouse.move(x, y, { steps: 3 }); moves++; lastX = x; lastY = y; } else await p.waitForTimeout(120); }
  for (; k < shots.length; k++) console.log(`   (no picture at ${shots[k][0]} s: the landing had begun)`);
  return moves;
}
const press = (p, words) => p.click(`button:text-is("${words}")`, { force: true });
const step = (p, name) => p.waitForFunction((s) => window.sky.step === s, name);
const simT = (p) => p.evaluate(() => window.sky.state().t);
const waitSim = (p, t) => p.waitForFunction((v) => window.sky.state().t >= v, t, { polling: 200 });
const cardText = (p) => p.evaluate(() => { const c = document.querySelector('#repCard .paper') || document.querySelector('.tray .paper'); return c ? c.innerText.replace(/\s+/g, ' ').trim() : ''; });
async function land(p, speedOf) { await p.waitForFunction(() => window.sky.state().phase === 'down'); await save(p, out, `${String(++n).padStart(2, '0')}-landing`); await p.evaluate((v) => window.sky.land(v), speedOf); }
async function report(p, name, which) { await step(p, which); await waitSim(p, (await simT(p)) + 2.2); await save(p, out, `${String(++n).padStart(2, '0')}-${name}`); }

const FLY1 = [[20, 20, -9], [16, 30, -30], [-9, 32, -32], [-40, 20, -33], [-57, 18, -33]], FLY2 = [[-40, 20, -33], [-9, 32, -30], [20, 24, -14], [39, 5, -9]];
// a picture of a moment: the level stops its own clock a set time after a named moment, and the picture is taken while it is held
async function held(p, name) { try { await p.waitForFunction(() => window.sky.paused(), null, { polling: 40, timeout: 90000 }); } catch (e) { console.log(`   (no picture ${name}: the moment did not come)`); return; } await p.waitForTimeout(250); fs.mkdirSync(path.join(here, 'pictures/feel'), { recursive: true });
  const file = path.join(here, 'pictures/feel', `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 240000 }); const st = await p.evaluate(() => window.sky.state());
  console.log(`pictures/feel/${name}.jpg`, fs.statSync(file).size, 'bytes', st.step, st.phase, `t=${st.t.toFixed(2)}`, `fov ${st.fov.toFixed(1)} tilt ${(st.roll * 180 / Math.PI).toFixed(1)} deg`); await p.evaluate(() => window.sky.pause(false)); }
const after = (p, name, sec) => p.evaluate(([a, b]) => window.sky.pauseAfter(a, b), [name, sec]);
const flyTo = (p, pts) => p.evaluate((q) => { window.sky.fly(q); }, pts);
if (feelRun) {
  const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(300000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); });
  await p.addInitScript(() => { try { localStorage.removeItem('skyroutes.v1'); } catch (e) { /* no record */ } }); await p.goto(`${URL}?fx=on`);
  fs.mkdirSync(path.join(here, 'pictures/feel'), { recursive: true }); await p.screenshot({ path: path.join(here, 'pictures/feel/f01-before-first-picture.jpg'), type: 'jpeg', quality: 84 }); console.log('pictures/feel/f01-before-first-picture.jpg');
  await p.waitForFunction(() => window.sky && window.sky.firstAt); await p.waitForTimeout(3500); await p.evaluate(() => window.sky.pause(true)); await held(p, 'f02-first-picture-faded-in');
  await after(p, 'takeoff', 0.2); await press(p, 'Take off'); await held(p, 'f03-camera-0.2s-into-take-off');
  await flyTo(p, [[24, 9, -4], [12, 9, -5], [4, 6, -16], [-2, 5, -14], [-6, 8, -14], [9, 14, -22], [-4, 26, -10], [-20, 31, -2], [-34, 31, 14], [-14, 31, 26], [-30, 22, -20], [-40, 20, -33], [-57, 16, -33]]);
  await after(p, 'wave', 0.7); await held(p, 'f04-people-wave-up-at-a-high-quiet-drone');
  await after(p, 'low', 0.35); await held(p, 'f05-low-over-people-red-edge');
  await after(p, 'close', 0.15); await held(p, 'f06-close-call-ring-and-lean');
  await after(p, 'wisp', 0.55); await held(p, 'f07-cloud-wisp-above-28');
  await p.waitForFunction(() => { const st = window.sky.state(); return Math.abs(st.rate) > 0.9 && st.phase === 'fly' && st.t > window.sky.wispAt + 2; }, null, { polling: 40 }); await p.evaluate(() => window.sky.pause(true)); await held(p, 'f08-speed-lines-and-tilt-in-a-turn');
  await after(p, 'approach', 0.4); await held(p, 'f09-camera-half-way-into-the-landing');
  await p.waitForFunction(() => window.sky.state().phase === 'down'); await after(p, 'touch', 0.2); await p.evaluate(() => { window.sky.land(1.5); }); await held(p, 'f10-landing-dust-and-pad-lights');
  await after(p, 'report', 0.55); await held(p, 'f11-report-rows-arriving-camera-gliding');
  await p.close();
  const q = await open('at=thirty'); await waitSim(q, 3); const pt = await q.evaluate(() => window.sky.thirtyScreen(4)); await q.mouse.move(pt[0], pt[1], { steps: 4 }); await q.waitForTimeout(400);
  await after(q, 'press', 0.1); const pt2 = await q.evaluate(() => window.sky.thirtyScreen(4)); await q.mouse.click(pt2[0], pt2[1]); await held(q, 'f12-press-on-a-drone-swell-and-sparks');
  await after(q, 'thirtyEnd', 0.8); await held(q, 'f13-trails-knotted-over-the-town');
  await q.close();
}
else if (single) { for (const a of args.slice(args.indexOf('--at') + 1).filter((q) => q.includes('::'))) { const [name, query, ms = 6000] = a.split('::'); const p = await open(query); await p.waitForTimeout(+ms); await save(p, 'pictures/check', name);
  console.log('   fit', JSON.stringify(await fitCheck(p))); await p.close(); } }
else {
  const p = await open(`speed=${speed}`);
  await p.waitForTimeout(4000); await save(p, out, `${String(++n).padStart(2, '0')}-brief`); console.log('   fit', JSON.stringify(await fitCheck(p)));
  // the first flight, to the Hill Top green
  await press(p, 'Take off'); let t0 = await simT(p);
  let moves = await flyMouse(p, FLY1, [[3, 'fly1-3s'], [8, 'fly1-8s'], [14, 'fly1-14s'], [20, 'fly1-20s']], t0, '');
  console.log(`   first flight: ${moves} mouse moves, ${(await simT(p) - t0).toFixed(1)} s to the landing`);
  await land(p, 1.5); await report(p, 'report1', 'report1'); const sample = await cardText(p); console.log('   report:', sample); console.log('   fit', JSON.stringify(await fitCheck(p)));
  // the flight back, with five other pilots
  await press(p, 'Fly back to the Depot'); t0 = await simT(p);
  moves = await flyMouse(p, FLY2, [[5, 'fly2-5s'], [15, 'fly2-15s']], t0, '');
  console.log(`   second flight: ${moves} mouse moves, ${(await simT(p) - t0).toFixed(1)} s to the landing`);
  await land(p, 3); await report(p, 'report2', 'report2'); console.log('   report:', await cardText(p)); console.log('   fit', JSON.stringify(await fitCheck(p)));
  // thirty drones
  await press(p, 'Show me thirty'); t0 = await simT(p); await waitSim(p, t0 + 4); await save(p, out, `${String(++n).padStart(2, '0')}-thirty-4s`);
  await p.waitForSelector('button:text-is("Next")'); await save(p, out, `${String(++n).padStart(2, '0')}-thirty-10s`); console.log('   close calls of the thirty:', await p.evaluate(() => window.sky.thirtyCount()));
  await press(p, 'Next'); await step(p, 'end'); await waitSim(p, (await simT(p)) + 1.8); await save(p, out, `${String(++n).padStart(2, '0')}-end`); console.log('   fit', JSON.stringify(await fitCheck(p)));
  if (again) {
    await press(p, 'Fly again, with wind and birds'); t0 = await simT(p);
    moves = await flyMouse(p, FLY1, [[12, 'again-12s']], t0, ''); console.log(`   flight again: ${moves} mouse moves`);
    await land(p, 1.5); await report(p, 'again-report', 'report1'); console.log('   report:', await cardText(p));
    await press(p, 'Back to my licence'); await step(p, 'end'); await waitSim(p, (await simT(p)) + 1.8); await save(p, out, `${String(++n).padStart(2, '0')}-licence-three-flights`);
    await press(p, 'First flight'); await step(p, 'look'); await waitSim(p, (await simT(p)) + 2.2); await save(p, out, `${String(++n).padStart(2, '0')}-first-flight-again`); console.log('   report:', await cardText(p));
    await press(p, 'Back to my licence'); await step(p, 'end'); }
  console.log('flights:', JSON.stringify(await p.evaluate(() => window.sky.flights())));
  console.log('decisions:', JSON.stringify(await p.evaluate(() => window.sky.decisions)));
  const c = await p.evaluate(() => window.sky.counts);
  console.log(`moveOn ${c.moveOn}, decisions ${c.decisions}, longestWait ${c.longestWait} s, firstAction ${c.firstAction} s`);
  console.log('record written:', await p.evaluate(() => window.sky.record())); await p.close();
  if (careless) {   // a careless flight: low over Tower Square and straight at the Glass Towers, landed by holding "Come down" with the mouse
    const q = await open(`speed=${speed}&at=fly1`); const t1 = await simT(q);
    await flyMouse(q, [[22, 5, -14], [2, 4, -18], [-9, 6, -21], [-40, 11, -33], [-57, 9, -33]], [[6, 'careless-6s'], [11, 'careless-11s']], t1, '');
    await q.waitForFunction(() => window.sky.state().phase === 'down'); let bb = null; for (let i = 0; i < 100 && !bb; i++) { const b = await q.$('button:text-is("Come down"):visible'); bb = b && await b.boundingBox(); if (!bb) await q.waitForTimeout(150); } if (!bb) throw new Error('no Come down button on the careless flight');
    await q.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await q.mouse.down(); await q.waitForFunction(() => window.sky.state().phase !== 'down'); await q.mouse.up();
    await step(q, 'report1'); await waitSim(q, (await simT(q)) + 2.2); await save(q, out, `${String(++n).padStart(2, '0')}-careless-report`); const other = await cardText(q);
    console.log('   careless report:', other); console.log('   careless flight:', JSON.stringify(await q.evaluate(() => window.sky.flights())));
    console.log(other && other !== sample ? 'the careless report differs from the sample report: yes' : 'the careless report differs from the sample report: NO'); await q.close(); }
}
console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
