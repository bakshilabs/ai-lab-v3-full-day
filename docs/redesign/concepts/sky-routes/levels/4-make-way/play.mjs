// Plays Make Way! from start to finish on the sample path of BRIEF.md and saves a picture of every step in pictures/play/.
// The north handle is stretched with real mouse presses, moves and releases, and the craft are clicked with the mouse during the run.
//   node play.mjs                    the sample path, pictures in pictures/play/
//   node play.mjs --again            the same, and before keeping a "Narrow path" run without clicking Taxi 7, then "Wide path, 6 minutes" shown again (pictures/play-again/)
//   --size 1024x768 or --size 1280x680 changes the size of the pictures, --speed 2 plays the animations faster
//   node play.mjs --at "name::at=result&path=wide&hand=1::5000" ...   single pictures of later steps, saved in pictures/check/, each with a check of the fit
// It serves docs/redesign on port 8825 and uses the pre-installed Playwright Chromium with software WebGL. It prints one line for each picture and every page error,
// and at the end the four counts and the record skyroutes.v1.
// Software drawing is slow (about one picture a second), so the script holds the level's own clock (sky.S.holdAt) at the moment it wants, clicks, and lets it go on.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = 8825;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; }, speed = +opt('--speed', 1), single = args.includes('--at') && !args.includes('--feel'), again = args.includes('--again'), [W, H] = opt('--size', '1280x720').split('x').map(Number);
const out = again ? 'pictures/play-again' : 'pictures/play';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/levels/4-make-way/index.html`; let errors = 0, n = 0;
const open = async (query) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(400000); p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript(() => { try { localStorage.removeItem('skyroutes.discovery.v1'); localStorage.setItem('skyroutes.v1', JSON.stringify({ colour: 'orange' })); } catch (e) { /* no record */ } }); await p.goto(`${URL}?fx=on&${query}`); await p.waitForFunction(() => window.sky && window.sky.step, null, { timeout: 400000 }); return p; };
// what is cut or too small: any text under 14 px, anything in the band or a sign that leaves the window, and any button of the list of tries that is cut
const fitCheck = (p) => p.evaluate(() => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.band *, .plate, .top *, #mins, #mins *')) { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (!r.width || cs.display === 'none' || el.closest('[hidden]') || el.closest('.plate[style*="display: none"]')) continue;
    const own = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()); if (own && parseFloat(cs.fontSize) < 14) bad.push(`small ${cs.fontSize}: ${el.textContent.trim().slice(0, 40)}`);
    if (own && el.closest('.band, .top') && (r.right > vw + 1 || r.bottom > vh + 1 || r.left < -1)) bad.push(`outside: ${el.textContent.trim().slice(0, 40)}`);
    if (own && el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible' && !el.classList.contains('chips')) bad.push(`cut: ${el.textContent.trim().slice(0, 40)}`); }
  for (const b of document.querySelectorAll('.band .btn')) { const r = b.getBoundingClientRect(); if (r.width && (r.right > vw + 1 || r.bottom > vh + 1)) bad.push(`button outside: ${b.textContent.trim()}`); }
  const box = document.querySelector('.chips'); if (box) { const c = box.getBoundingClientRect(); for (const q of box.querySelectorAll('.trybtn')) { const t = q.getBoundingClientRect(); if (t.bottom > c.top + 1 && t.top < c.bottom - 1 && (t.top < c.top - 3 || t.bottom > c.bottom + 1 || t.right > c.right + 1)) bad.push(`try button cut: ${q.textContent}`); } }
  const v = document.getElementById('view').getBoundingClientRect(); return { view: `${Math.round(v.width)}x${Math.round(v.height)}`, bad }; });
const save = async (p, dir, name) => { fs.mkdirSync(path.join(here, dir), { recursive: true }); const file = path.join(here, dir, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 300000 }); console.log(`${dir}/${name}.jpg`, fs.statSync(file).size, 'bytes', await p.evaluate(() => window.sky.step)); };

if (args.includes('--feel')) {   // pictures for the checklist of LOOK-AND-FEEL-UPGRADE.md Part B, taken with the level slowed down so that a short moment can be caught
  const dir = 'pictures/feel', at = async (p, name) => save(p, dir, name), feel = (p) => p.evaluate(() => { const f = window.sky.feel; return { closeAt: f.closeAt, landAt: f.landAt, waveAt: f.waveAt }; });
  // 1. the first picture fading in from sky blue, the press on the emergency drone, the camera half-way up, and the lights of the dusk sky
  let p = await open('speed=0.02'); await p.waitForFunction(() => document.getElementById('fadein') && getComputedStyle(document.getElementById('fadein')).opacity < 0.9, null, { polling: 50 }); await at(p, '01-first-picture-fading-in'); await p.close();
  p = await open('speed=0.1'); await p.waitForTimeout(7000); await at(p, '02-roof-dusk-lights');
  const [ex, ey] = await p.evaluate(() => window.sky.craftSpot('emergency')); await p.mouse.click(ex, ey); await p.waitForTimeout(700); await at(p, '03-press-swell-and-sparks');
  await p.waitForTimeout(9000); await at(p, '04-camera-half-way-up'); await p.close();
  // 2. the sweep, a drag held, the drop, and the carpet unrolling
  p = await open('at=path&speed=0.1'); await p.waitForTimeout(4000); await at(p, '05-sweep-from-the-sky-tower');
  { const [x0, y0] = await p.evaluate(() => window.sky.craftSpot('handleNorth')), [x1, y1] = await p.evaluate(() => window.sky.spotAt(0.5, 13)); await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x0 + 3, y0 - 3, { steps: 2 }); await p.mouse.move(x1, y1, { steps: 10 }); await p.waitForTimeout(1500); await at(p, '06-drag-held-places-glowing');
    const [x2, y2] = await p.evaluate(() => window.sky.spotAt(0.5, 21)); await p.mouse.move(x2, y2, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(3200); await at(p, '07-drop-dust-ring-and-carpet-unrolling'); }
  await p.close();
  // 3. a close call with no path, and the blue light under the emergency drone
  p = await open('at=path&speed=0.25'); await p.waitForTimeout(1500); await p.click('button:text-is("Send the emergency drone")', { force: true }); await p.waitForFunction(() => window.sky.feel.closeAt !== undefined, null, { polling: 50 }); await at(p, '08-close-call-ring-and-lean'); await p.close();
  // 4. a good result: the landing, the rows arriving, and the wave of light
  p = await open('at=path&speed=0.25'); await p.waitForTimeout(1500); await p.click('button:text-is("Wide path")', { force: true }); await p.waitForTimeout(2500); await at(p, '09-carpet-unrolling-after-a-mark');
  await p.click('button:text-is("Send the emergency drone")', { force: true }); await p.waitForFunction(() => window.sky.zipping >= 2, null, { polling: 50 }); await at(p, '09b-zip-craft-curl-off-the-path');
  await p.waitForFunction(() => window.sky.S.run && window.sky.S.run.warnedAt !== null, null, { polling: 50 });
  await p.evaluate(() => { window.sky.S.holdAt = window.sky.S.run.t; }); await p.waitForFunction(() => window.sky.S.heldAt !== null); const [tx, ty] = await p.evaluate(() => window.sky.craftSpot('taxi7')); await p.mouse.click(tx, ty); await p.waitForTimeout(500); await at(p, '10-taxi-7-pressed'); await p.evaluate(() => { window.sky.S.holdAt = null; window.sky.S.heldAt = null; });
  await p.waitForTimeout(6000); await at(p, '11-blue-light-on-the-roofs');
  await p.waitForFunction(() => window.sky.zipping >= 2 && window.sky.S.run.along > 45, null, { polling: 50 }); await at(p, '11b-zip-path-closing-behind');
  await p.waitForFunction(() => window.sky.diving, null, { polling: 50 }); await p.waitForTimeout(2600); await at(p, '11c-dive-to-the-green');
  await p.waitForFunction(() => window.sky.feel.landAt !== undefined, null, { polling: 50 }); await p.evaluate(() => { const f = window.sky.feel; f.fxHold = f.landAt + 0.5; window.sky.S.holdAt = window.sky.S.run.t; }); await p.waitForTimeout(2500); await at(p, '12-landing-dust-ring'); await p.evaluate(() => { window.sky.feel.fxHold = null; window.sky.S.holdAt = null; window.sky.S.heldAt = null; });
  await p.waitForFunction(() => window.sky.step === 'result', null, { polling: 50 }); await p.waitForTimeout(600); await at(p, '13-result-rows-arriving-and-cross-fade'); await p.waitForTimeout(1200); await at(p, '14-wave-of-light'); await p.waitForTimeout(6000); await at(p, '15-result-settled');
  console.log('feel moments', JSON.stringify(await feel(p))); await p.close();
  // 5. the result rows caught arriving one at a time, slowed twenty times
  p = await open('at=result&path=wide&hand=1&speed=0.05'); await p.waitForTimeout(2500); await at(p, '16-first-row-whole-next-arriving'); await p.close();
}
else if (single) { for (const a of args.slice(args.indexOf('--at') + 1).filter((q) => q.includes('::'))) { const [name, query, ms = 5000] = a.split('::'); const p = await open(query); await p.waitForTimeout(+ms); await save(p, 'pictures/check', name); const f = await fitCheck(p); console.log('   fit', f.view, f.bad.length ? f.bad.join(' | ') : 'nothing cut or small'); await p.close(); } }
else {
  const p = await open(`speed=${speed}`), shot = async (name, ms = 1200) => { await p.waitForTimeout(ms); await save(p, out, `${String(++n).padStart(2, '0')}-${name}`); };
  const spot = (name) => p.evaluate((q) => window.sky.craftSpot(q), name), step = (name) => p.waitForFunction((s) => window.sky.step === s, name);
  const press = (words) => p.click(`button:text-is("${words}")`, { force: true });
  // hold the flight at a moment of its own clock, and let it go on again
  const holdAt = async (sec) => { await p.evaluate((t) => { window.sky.S.heldAt = null; window.sky.S.holdAt = t; }, sec); await p.waitForFunction(() => window.sky.S.heldAt !== null || window.sky.step !== 'run'); };
  const holdWhen = async (test) => { await p.waitForFunction(test, null, { polling: 50 }); await p.evaluate(() => { const S = window.sky.S; S.heldAt = null; S.holdAt = S.run.t; }); await p.waitForFunction(() => window.sky.S.heldAt !== null || window.sky.step !== 'run'); };
  const goOn = () => p.evaluate(() => { window.sky.S.holdAt = null; window.sky.S.heldAt = null; });
  const clickCraft = async (name) => { const [x, y] = await spot(name); await p.mouse.click(x, y); await p.waitForTimeout(300); const c = await p.evaluate((q) => { const id = q === 'taxi7' ? 'crosser3' : q; return window.sky.S.run.craft.find((k) => k.id === id).clicked; }, name); console.log(`   clicked ${name} at (${Math.round(x)}, ${Math.round(y)}): ${c ? 'it is coming down' : 'THE CLICK DID NOT REACH IT'}`); };
  // a real drag: press on the north handle, move in small steps, and let go at the width wanted (side is how far north of the line, in units of the town)
  const stretch = async (side, name) => { const [x0, y0] = await spot('handleNorth'), [x1, y1] = await p.evaluate((s) => window.sky.spotAt(0.5, s), side);
    await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x0 + 3, y0 - 3, { steps: 2 }); await p.mouse.move(x1, y1, { steps: 16 }); await p.mouse.up(); await p.waitForTimeout(500);
    console.log(`   dragged the north handle from (${Math.round(x0)}, ${Math.round(y0)}) to (${Math.round(x1)}, ${Math.round(y1)}): the path is now "${await p.evaluate(() => window.sky.S.path)}", wanted "${name}"`); };
  const result = async (label) => { await step('result'); const r = await p.evaluate(() => ({ run: window.sky.run(), rows: [...document.querySelectorAll('.rrow')].map((q) => `${q.innerText.replace(/\s+/g, ' ').trim()} [${q.querySelector('.mark').getAttribute('aria-label')}]`), tried: [...document.querySelectorAll('.trybtn')].map((q) => q.textContent) }));
    const q = r.run; console.log(`   ${label}: ${q.path}, ${q.minutes} minutes, ${q.delayed} made to wait, ${q.hand} sent down by hand besides Taxi 7, Taxi 7 sent down by hand: ${q.byHand ? 'yes' : 'no'}`); for (const x of r.rows) console.log(`     ${x}`); console.log(`     tried: ${r.tried.join(' | ')}`); return q; };
  const t00 = Date.now();
  await shot('roof', 6000);
  const [ex, ey] = await spot('emergency'); await p.mouse.click(ex, ey); await step('path'); await shot('sky-screen', 2500);
  // 1. no path, after a look at the narrow one (way.check)
  for (const w of ['narrow', 'none']) { await p.click(`.marks .btn[data-path="${w}"]`, { force: true }); await p.waitForTimeout(900); }
  await press('Send the emergency drone'); await step('run');
  await holdAt(5); await shot('no-path-5-seconds', 300); await goOn();
  await holdAt(15); await shot('no-path-15-seconds', 300); await goOn();
  await holdAt(17); await clickCraft('crosser4'); await goOn(); await holdAt(18.5); await shot('no-path-crosser-4-sent-down', 300); await goOn();
  await result('first run'); await shot('no-path-result', 1500);
  // 2. the whole sky
  await press('Try a different path'); await step('path'); await stretch(26, 'whole'); await shot('whole-sky-stretched', 800);
  await press('Send the emergency drone'); await step('run');
  await holdWhen(() => window.sky.S.run && window.sky.S.run.warnedAt !== null && window.sky.S.run.t >= window.sky.S.run.warnedAt + 1); await shot('whole-sky-taxi-7-ringed', 300); await clickCraft('taxi7'); await goOn();
  await holdAt(8); await shot('whole-sky-8-seconds', 300); await goOn();
  await result('second run'); await shot('whole-sky-result', 1500);
  // 3. the wide path
  await press('Try a different path'); await step('path'); await stretch(17, 'wide'); await shot('wide-path-stretched', 800);
  await press('Send the emergency drone'); await step('run');
  await holdWhen(() => window.sky.S.run && window.sky.S.run.warnedAt !== null && window.sky.S.run.t >= window.sky.S.run.warnedAt + 1); await clickCraft('taxi7'); await goOn();
  const wide = await result('third run'); await shot('wide-path-result-three-runs', 1500);
  let other = null;
  if (again) {   // the second check: a narrow path and no click on Taxi 7
    await press('Try a different path'); await step('path'); await stretch(10, 'narrow'); await shot('again-narrow-stretched', 800);
    await press('Send the emergency drone'); await step('run');
    await holdWhen(() => window.sky.S.run && window.sky.S.run.warnedAt !== null && window.sky.S.run.t >= window.sky.S.run.warnedAt + 2); await shot('again-narrow-taxi-7-not-clicked', 300); await goOn();
    other = await result('fourth run, narrow, Taxi 7 not clicked'); await shot('again-narrow-result', 1500);
    await press('Wide path, 6 minutes'); await p.waitForTimeout(800); const shown = await p.evaluate(() => window.sky.run()); console.log(`   shown again: ${shown.path}, ${shown.minutes} minutes`); await shot('again-wide-shown-again', 1200);
  }
  await press('Keep this path'); await step('end'); await shot('end', 2500);
  console.log(`   the whole play took ${Math.round((Date.now() - t00) / 1000)} s on this machine`);
  if (other) console.log(`   second check: the sample path's kept run took ${wide.minutes} minutes with ${wide.delayed} made to wait; the narrow run without Taxi 7 took ${other.minutes} minutes with ${other.delayed} made to wait: ${other.minutes !== wide.minutes || other.delayed !== wide.delayed ? 'DIFFERENT' : 'THE SAME'}`);
  console.log('counts', JSON.stringify(await p.evaluate(() => window.sky.counts))); console.log('   every wait:', (await p.evaluate(() => window.sky.waits)).join(', '));
  console.log('discoveries earned:', await p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('skyroutes.discovery.v1') || '{}').got) || {}).join(', ') || 'none')); 
  console.log('record skyroutes.v1:', await p.evaluate(() => window.sky.record())); const f = await fitCheck(p); console.log('   fit at the end', f.view, f.bad.length ? f.bad.join(' | ') : 'nothing cut or small'); await p.close(); }
console.log(errors ? `${errors} page errors` : 'no page errors'); await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
