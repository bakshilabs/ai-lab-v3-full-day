// Plays the joined game of Operation Surprise with the real mouse: it reads where things are on the screen (the game's window.game.targets(), each
// level's own window.surprise.targets and the elements of the level's page inside the frame) and then moves, presses and releases the mouse there.
// It never calls a function of the game or of a level to make anything happen. Each level is played by its own sample path (its play.mjs).
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --from 0 --to 0      the opening, from a fresh start
//                                (the offer of Game 0 passed over, Start, the world map, the ride, the briefing card, the porch)
//   ... --from 1 --to 1, --from 2 --to 2, ... --from 5 --to 5     (one level a run; run them one after another; --from 0 --to 5 plays it all at once).
//                     In an attempt that is not complete yet, Surprise Countdown goes on by "Go on" into the ending of the game: the Surprise Party Studio (invitation, three
//                     changes, one shout, "I’ve finished for now"; its own script is ../levels/7-party-studio/play.mjs), the candles, the debrief,
//                     the three questions, the clue choice, the reveal with the stamp and the turned postcard, the farewell, "Finish", the world map,
//                     and the game opened again with its choices. The discoveries that were earned are printed and kept in pictures/earned.json
//   --back            goes back into finished levels from the map (Cake Smuggler left half-way by the map button, Nook's Clue Chain opened again)
//   --careless        a careless child on the map (locked tags, many quick presses, empty places, the hub, the music) and in a level's frame
//   --questions       the closing's three questions inside the game: with the hint, with another answer first, and the one meant; every question
//                     sheet measured by ../../debrief/one-sheet-check.mjs
//   --ending          the ending alone, from a device whose Surprise Countdown has just been kept (used at 1366 by 768)
//   --closings        the whole party from its tag, "Finish" and the world map, the choices of a finished game, "My Discoveries", the house map, and
//                     "Start a new game" with its question (no, then yes: a new attempt, on the porch with the briefing card)
//   --test            one test picture: the house map as when the opening and Cake Smuggler are done (?map=1)
//   --size 1366x768   the size of the window (1280 by 720 when not given); --speed 2 passes ?speed=2 to the levels
//   --site <games/ecotown/dist>   plays the built site in place of docs/redesign; --out <folder>  the folder under pictures/ for the runs
// Every run writes its pictures to a new folder pictures/run-<time>-<kind>/ with a contact sheet (sheet.jpg). The device memory (localStorage) is
// carried from one straight run to the next in pictures/state.json. Port 9643, or the next free one, or --port.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
let PORT = +(process.argv[process.argv.indexOf('--port') + 1] && process.argv.includes('--port') ? process.argv[process.argv.indexOf('--port') + 1] : 9643); const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.json': 'application/json' };
const SITE = process.argv.includes('--site') ? path.resolve(process.argv[process.argv.indexOf('--site') + 1]) : '';   // the built site, served in place of docs/redesign
const srv = http.createServer((q, r) => { const f = path.join(SITE || root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(SITE || root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('listening', res); srv.on('error', (e) => { if (e.code === 'EADDRINUSE' && PORT < 9649 && !process.argv.includes('--port')) srv.listen(++PORT); else throw e; }); srv.listen(PORT); });
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; }, has = (k) => args.includes(k);
const FROM = +opt('--from', 0), TO = +opt('--to', FROM), SPEED = opt('--speed', ''), BACK = has('--back'), CARELESS = has('--careless'), QUESTIONS = has('--questions'), CLOSINGS = has('--closings'), ENDING = has('--ending'), TEST = has('--test');
const [W, H] = opt('--size', '1280x720').split('x').map(Number);
const kind = TEST ? 'test' : BACK ? 'back' : CARELESS ? 'careless' : QUESTIONS ? 'questions' : CLOSINGS ? 'closings' : ENDING ? 'ending' : `straight-${FROM}-${TO}`;
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', opt('--out', ''), `run-${stamp}-${kind}${W === 1280 && H === 720 ? '' : `-${W}x${H}`}`); fs.mkdirSync(out, { recursive: true });
const STATE = path.join(here, 'pictures', 'state.json');
const BASE = `http://localhost:${PORT}/${SITE ? 'eco-town/' : ''}${folder}/`;
const BACKW = 'Back to the map of the house';
const LEVEL = ['0-opening', '1-cake-smuggler', '2-guest-pass-dash', '3-nooks-clue-chain', '4-secret-spill', '5-surprise-countdown', '6-surprise', '7-party-studio'];
let errors = 0, n = 0; const shots = [], T0 = Date.now();
const problem = (why) => { errors++; console.log('  PROBLEM', why); };

// on the Mac the shim gives the Mac's own graphics; in the cloud copy the browser draws with SwiftShader (BUILDER-RULES.md section 5)
const b = await chromium.launch({ timeout: 180000, args: process.platform === 'darwin' ? ['--ignore-gpu-blocklist'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } });
const page = await ctx.newPage(); if (process.platform !== 'darwin') page.setDefaultTimeout(300000);   // a machine that draws one picture a second needs more than half a minute
const seenErr = new Map();
page.on('pageerror', (e) => { const m = (e.stack || e.message).split('\n').slice(0, 3).join(' | '), c = (seenErr.get(m) || 0) + 1; seenErr.set(m, c); if (c <= 2) problem(`page error: ${m}`); else errors++; });
page.on('response', (q) => { if (q.status() === 404) problem(`missing file: ${q.url()}`); });
page.on('console', (m) => { if (m.type() === 'error') console.log('  CONSOLE', m.text().slice(0, 400)); });
const sleep = (ms) => page.waitForTimeout(ms);

// ---- the frame of the level that is playing, seen as a page: evaluating and finding things inside it, the mouse and pictures on the whole page ------
const frameOf = (i) => page.frames().find((f) => f !== page.mainFrame() && f.url().includes(`/levels/${LEVEL[i]}/`));
async function levelPage(i) { let f = null; for (let k = 0; k < 600 && !f; k++) { f = frameOf(i); if (!f) await sleep(100); } if (!f) throw new Error(`level ${i} did not open in the frame`);
  // levels 1 to 6 set window.ready after thirty drawn pictures (their core.js); the opening has no core.js and is ready once its first step is set
  await f.waitForFunction((k) => (k === 0 ? !!(window.surprise && window.surprise.step) : k === 7 ? !!(window.studio && window.studio.ready) : !!window.ready), i, { timeout: 180000 * SLOW, polling: 200 });
  await f.evaluate(() => { if (typeof window.__gc === 'number') return; window.__gc = 0; let last = performance.now();
    const L = (now) => { window.__gc += Math.min(0.1, Math.max(0, now - last) / 1000); last = now; requestAnimationFrame(L); }; requestAnimationFrame(L); });
  const box = await (await f.frameElement()).boundingBox(); if (Math.abs(box.x) > 1 || Math.abs(box.y) > 1) problem(`the frame does not start at the corner of the window (${box.x}, ${box.y})`);
  return { evaluate: (...a) => f.evaluate(...a), locator: (s) => f.locator(s), waitForFunction: (...a) => f.waitForFunction(...a), waitForTimeout: (ms) => page.waitForTimeout(ms), mouse: page.mouse, frame: f }; }

// ---- pictures, with the checks every picture gets ------------------------------------------------------------------------------------------------
const BAD = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'];
async function shot(name) { const file = path.join(out, `${String(++n).padStart(3, '0')}-${name}.jpg`); await page.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  let text = ''; for (const f of page.frames()) { try { text += ' ' + await f.evaluate(() => document.body ? document.body.innerText : ''); } catch (e) { /* a frame that is going away */ } }
  // the questions' lead says "There is no score." (the party's level.js, as in the other games' question screens): that one sentence is the promise, not a score
  const bad = BAD.filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text.replace(/There is no score\./g, ''))); if (bad.length) problem(`[${name}] forbidden words: ${bad.join(', ')}`);
  console.log(`  ${((Date.now() - T0) / 1000).toFixed(0)}s picture ${path.basename(file)}`); }
// a wait of s seconds of the level's own clock. The level kit's clock moves at most a tenth of a second for each picture drawn, so where pictures are
// drawn slowly (one or two a second in the cloud copy) the level's clock runs slower than the wall clock; the frame counts that clock in window.__gc
// (installed by levelPage), and the wait lasts until it has moved s seconds. Off the Mac every other time limit is also SLOW times longer.
const SLOW = process.platform === 'darwin' ? 1 : 6;
async function sec(p, s) { const want = s / (+SPEED || 1); if (!p.frame) return p.waitForTimeout(want * 1000);
  try { const g0 = await p.frame.evaluate(() => window.__gc); if (typeof g0 !== 'number') return p.waitForTimeout(want * 1000);
    await p.frame.waitForFunction((t) => window.__gc >= t, g0 + want, { timeout: want * 1000 * 100 + 120000, polling: 100 }); }
  catch (e) { if (/detached|closed|destroyed/i.test(e.message)) return; throw e; } }
const until = (p, fn, arg, t = 120000) => p.waitForFunction(fn, arg, { timeout: t * SLOW, polling: 100 });
const mid = async (p, sel, o = {}) => { const l = p.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: (o.timeout || 60000) * (o.timeout && o.timeout < 10000 ? 1 : SLOW) }); const bx = await l.boundingBox(); return [bx.x + bx.width / 2, bx.y + bx.height / 2]; };
async function press(p, sel, o = {}) { const [x, y] = await mid(p, sel, o); await page.mouse.move(x - 20, y - 8); await page.mouse.move(x, y, { steps: 4 }); await page.mouse.click(x, y); await page.waitForTimeout(o.after ?? 350); }
async function tryPress(p, sel, o = {}) { try { await press(p, sel, { timeout: 4000, ...o }); return true; } catch (e) { console.log(`  (${sel} was not there; went on)`); return false; } }
const pressText = (p, text, o) => press(p, `#tray button:has-text("${text}")`, o);
async function clickXY(x, y, wait = 350) { await page.mouse.move(x - 20, y - 8); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }

// ---- the game around the levels --------------------------------------------------------------------------------------------------------------------
const G = (fn, a) => page.evaluate(fn, a);
let shown = 0;
async function atMap(name, o = {}) {
  await page.waitForFunction((k) => window.game && window.game.playing < 0 && !window.game.busy && !window.game.arriving && window.game.mapShown > k, shown, { timeout: 180000 * SLOW, polling: 100 });
  shown = await G(() => window.game.mapShown); await sleep(o.wait ?? 1200); await shot(name);
  const m = await G(() => ({ say: window.game.say(), tags: window.game.tagState(), hat: window.game.hat(), shelf: window.game.shelf(), list: window.game.list(), clash: window.game.clash, done: window.game.done(), t: window.game.targets(), music: window.game.music(), glide: window.game.lastGlide }));
  console.log(`  map: done=${JSON.stringify(m.done)} hat=${m.hat} shelf=${m.shelf} list=${JSON.stringify(m.list)} glide=${m.glide}`); console.log(`  map: tags=${JSON.stringify(m.tags)}`); console.log(`  map: Florence says "${m.say}"`);
  console.log(`  map: targets=${JSON.stringify(m.t)} music=${JSON.stringify(m.music)}`);
  if (m.clash && m.clash.length) problem(`[${name}] tags overlap something: ${JSON.stringify(m.clash)}`);
  if (!m.say) problem(`[${name}] Florence says nothing on the map`);
  if (m.t.nextCount > 1) problem(`[${name}] ${m.t.nextCount} things carry the turning outline`);
  for (const k of [1, 2, 3, 4, 5, 6]) if (m.t[`tag${k}`]) { const [x, y] = m.t[`tag${k}`]; if (x < 0 || y < 0 || x > W || y > H) problem(`[${name}] tag ${k} is off the screen at ${x},${y}`); }
  return m; }
async function clickTag(i) { const t = await G(() => window.game.targets()); const at = t[`tag${i}`]; if (!at) throw new Error(`no tag ${i} on the map`); await clickXY(at[0], at[1], 500); }
async function lastPress(p, i) { const sel = i === 0 ? '#tray button:has-text("Start Operation Surprise")' : i === 6 ? '[data-os6="finish"]' : `button:has-text("${BACKW}")`;
  await press(p, sel, { after: 800, timeout: 90000 }); }
const complete = () => G(() => { try { return JSON.parse(localStorage.getItem('opsurprise.attempt.v1')).complete === true; } catch (e) { return false; } });
async function mapButton() { const t = await G(() => window.game.targets()); if (!t.mapButton) throw new Error('no map button over the level'); await clickXY(t.mapButton[0], t.mapButton[1], 600); }

// ---- the levels, by their own sample paths -------------------------------------------------------------------------------------------------------
async function opening(p) {
  const tgt = async (k) => { for (let i = 0; i < 80 * SLOW; i++) { const q = await p.evaluate((key) => window.surprise && window.surprise.targets[key], k); if (q) return q; await sleep(100); } throw new Error(`no target ${k}`); };
  const at = async (k, wait = 350) => { const [x, y] = await tgt(k); await clickXY(x, y, wait); };
  const band = async (sel, wait = 400) => { const l = p.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 30000 * SLOW }); await l.click({ force: true }); await sleep(wait); };
  const bandText = (t, wait) => band(`#tray button:has-text("${t}")`, wait);
  const NEXT = '[data-instruct="next"], [data-instruct="last"]';
  const phaseIs = async (ph, ms = 30000) => { for (let i = 0; i < ms * SLOW / 100; i++) { if ((await p.evaluate(() => window.surprise.phase)) === ph) return; await sleep(100); } problem(`the opening's phase ${ph} did not come`); };
  await sleep(2000); await shot('0-title');
  await sleep(2500); const st = await p.evaluate(() => window.surprise.step); if (st !== 'title') problem(`the opening moved behind the title: ${st}`);
  const corner = await G(() => document.getElementById('play').classList.contains('nocorner')); if (!corner) problem('the map button shows over the title');
  await band('button.world-start', 300);
  for (let i = 0; i < 160 * SLOW; i++) { if (await p.evaluate(() => !!document.querySelector('.plate.tap'))) break; await sleep(100); }
  await sleep(400); await shot('0-world-map'); await at('sign', 200);
  const r0 = Date.now(); for (const t of [2500, 6500, 10500]) { await sleep(Math.max(0, t - (Date.now() - r0))); if ((await p.evaluate(() => window.surprise.phase)) !== 'ride') break; await shot(`0-ride-${t / 1000}s`); }
  await phaseIs('arrive', 20000); await p.locator('.brief-go').waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(1500); await shot('0-briefing');
  if (!await p.evaluate(() => document.body.dataset.brief === 'on')) problem('the briefing card is not marked on the page'); await band('.brief-go', 300); await sleep(4000); await shot('0-arrive');
  await p.locator(NEXT).first().waitFor({ state: 'visible', timeout: 20000 * SLOW }); await sleep(300); await shot('0-told-1');
  await band(NEXT); await band(NEXT); await band(NEXT, 600); await shot('0-colour');
  await at('roll:teal', 1300); await at('roll:violet', 1300); await shot('0-violet');
  await band('[data-instruct="hold"]', 300); await sleep(3800);
  await p.locator(NEXT).first().waitFor({ state: 'visible', timeout: 15000 * SLOW }); await sleep(300); await shot('0-vision-1');
  await band(NEXT); await band('[data-instruct="showme"]', 1500); await sleep(3800); await at('vision', 900); await shot('0-vision-on');
  await band(NEXT); await band(NEXT, 700); await shot('0-look');
  await at('ring:peep', 700); await at('ring:gateSensor', 700); await at('ring:letterbox', 700);
  await at('plate:gate', 200); await sleep(8000); await shot('0-gate');
  await bandText('Try the other way', 200); await sleep(5800); await shot('0-door');
  await bandText('Try the other way', 200); await sleep(6200);
  await p.locator('[data-o0="next"]').click(); await sleep(7000); await shot('0-glass');
  await band('[data-instruct="hold"]', 800); await shot('0-end');
  const cornerNow = await G(() => !document.getElementById('play').classList.contains('nocorner')); console.log(`  the map button shows at the end of the opening: ${cornerNow}`);
}
async function cake(p) {
  const next = (k = 'next') => press(p, `[data-instruct="${k}"]`, { after: 500 });
  await sec(p, 1); await shot('1-title');
  await press(p, '[data-instruct="showme"]'); await sec(p, 6.5); await press(p, '[data-cs="ring-blink"]'); await sec(p, 0.6);
  await next('next'); await sec(p, 1.2); await next('last');
  await press(p, '[data-cs="ring-squint"]'); await press(p, '[data-cs="ring-tubeMouth"]'); await sec(p, 0.5); await shot('1-choose');
  // the kitchen run
  await press(p, '[data-cs="sign-kitchen"]'); await sec(p, 4.2);
  await press(p, '[data-cs="tile"]'); await sec(p, 1.6); await next('last'); await sec(p, 0.8);
  await pressText(p, 'Read the label'); await sec(p, 2.4);
  await until(p, () => !window.surprise.kitchen.coneOn(2) && !window.surprise.kitchen.lock && !window.surprise.kitchen.moving);
  await until(p, () => window.surprise.kitchen.coneOn(2)); await press(p, '[data-cs="tile"]'); await sec(p, 1.4); await shot('1-kitchen-seen'); await sec(p, 2.2);
  await until(p, () => window.surprise.kitchen.coneOn(2) && !window.surprise.kitchen.moving); await press(p, '[data-cs="tile"]'); await sec(p, 1.4);
  await until(p, () => !window.surprise.kitchen.moving); await press(p, '[data-cs="tile"]'); await sec(p, 1.6);
  await pressText(p, 'Yes, and have a look inside'); await sec(p, 4.4);
  await press(p, '[data-cs="tile"]'); await sec(p, 1.6);
  await pressText(p, 'Let Ladle unpack it'); await sec(p, 4.5);
  await press(p, '[data-cs="tile"]'); await until(p, () => window.surprise.step === 'result'); await sec(p, 6); await shot('1-kitchen-result');
  await press(p, '.cs-clue'); await sec(p, 0.8); await press(p, '[data-cs="again"]'); await sec(p, 1.5);
  // the garden run (PROUD-PLAN item 6: the garden way, as in the level's own play.mjs gardenRun); hold the mouse to walk, let go before a danger
  await press(p, '[data-cs="sign-garden"]'); await sec(p, 4.2);
  const cv = await p.locator('#c').boundingBox(), mx = cv.x + cv.width * 0.5, my = cv.y + cv.height * 0.55;
  await page.mouse.move(mx, my); await page.mouse.down(); await sec(p, 1.2); await page.mouse.up(); await sec(p, 0.4);
  await next('next'); await next('last'); await sec(p, 0.4);
  let down = false, lastScene = null, logT = 0, shotLawn = false, shotGreen = false; const t0 = Date.now();
  while (Date.now() - t0 < 180000 * SLOW) {
    const g = await p.evaluate(() => { const G = window.surprise.garden, st = window.surprise.step; if (!G) return { st }; const [e, s] = G.at();
      return { st, scene: G.scene, u: G.u, fork: G.fork, e, s, wet: [G.sprWet(0), G.sprWet(1)], munch: G.munchE(), lined: [G.lined(1), G.lined(3)], doors: [G.doorK(0), G.doorK(1)] }; });
    if (g.st !== 'garden') break;
    if (g.scene !== lastScene) { lastScene = g.scene; if (down) { await page.mouse.up(); down = false; await sec(p, 0.4); } }
    if (Date.now() - logT > 10000) { logT = Date.now(); console.log('  garden', JSON.stringify(g), 'mouse down:', down); }
    if (g.fork) { if (down) { await page.mouse.up(); down = false; } await sec(p, 0.5); await press(p, '[data-cs="arm-stones"]'); await page.mouse.move(mx, my); continue; }
    let go = true;
    if (g.scene === 'lawn') { if (!shotLawn && g.s > 11.6) { shotLawn = true; await shot('1-garden-lawn'); }
      [10.9, 12.45].forEach((sv, i) => { if (sv - g.s > 0 && sv - g.s < 0.75 && g.wet[i]) go = false; });
      if (14.0 - g.s > 0 && 14.0 - g.s < 0.8 && Math.abs(g.munch - 43.6) < 1.6) go = false; }
    if (g.scene === 'pond' && g.e - 47.8 > 0 && g.e - 47.8 < 0.5 && !g.lined[0]) go = false;
    if (g.scene === 'green') { if (!shotGreen && g.u > 2.0) { shotGreen = true; await shot('1-garden-greenhouse'); } [52.0, 46.0].forEach((de, i) => { if (g.e - de > -0.1 && g.e - de < 0.8 && g.doors[i] < 0.99) go = false; }); }
    if (go && !down) { await page.mouse.move(mx, my); await page.mouse.down(); down = true; } else if (!go && down) { await page.mouse.up(); down = false; }
    await sleep(60);
  }
  if (down) await page.mouse.up();
  await until(p, () => window.surprise.step === 'result', null, 180000); await sec(p, 6); await shot('1-garden-result');
  await press(p, '[data-cs="keep"]'); await sec(p, 1);
  await press(p, '[data-cs="run-garden"]'); await until(p, () => window.surprise.step === 'end'); await sec(p, 1.5); await shot('1-end');
}
async function guests(p) {
  const next = (k = 'next') => press(p, `[data-instruct="${k}"]`, { after: 600 });
  const spot = async (id) => { await mid(p, `[data-gp="ring-${id}"]`); return p.evaluate((id) => { const t = window.surprise.targets[id], r = document.querySelector('#view').getBoundingClientRect(); return [r.left + t[0], r.top + t[1]]; }, id); };
  const drag = async (width, id) => { const [x0, y0] = await mid(p, `[data-gp="band-${width}"]`); const [x1, y1] = await spot(id);
    await page.mouse.move(x0, y0); await page.mouse.down(); for (let k = 1; k <= 14; k++) { await page.mouse.move(x0 + (x1 - x0) * k / 14, y0 + (y1 - y0) * k / 14); await sleep(25); } await page.mouse.up(); await sleep(350); };
  const clickGive = async (width, id) => { await press(p, `[data-gp="band-${width}"]`); const [x, y] = await spot(id); await clickXY(x, y); };
  const length = (L) => press(p, `[data-gp="chip-${L}"]`, { after: 500 });
  const waitHere = (ids) => until(p, (ids) => ids.every((id) => { const r = document.querySelector(`[data-gp="ring-${id}"]`); return r && !r.hidden; }), ids);
  // a visitor's ring shows while the visitor is still walking up the path, so the band is given only once the visitor stands still (two places,
  // a little apart on the level's clock, the same); afterwards the band and its length are checked on that visitor
  const still = async (id) => { let a = null; for (let k = 0; k < 60; k++) { const q = await p.evaluate((id) => window.surprise.targets[id] || null, id);
    if (a && q && Math.abs(a[0] - q[0]) < 1.5 && Math.abs(a[1] - q[1]) < 1.5) return; a = q; await sec(p, 0.35); } problem(`Guest Pass Dash: ${id} never stood still on the porch`); };
  const giveAll = async (bands, o = {}) => { for (const [id, width, L] of bands) { await waitHere([id]); await sec(p, 0.6); await still(id); if (o.click) await clickGive(width, id); else await drag(width, id); await length(L);
    const got = await p.evaluate((id) => window.surprise.bands[id] || null, id); if (!got || got.width !== width || got.length !== L) problem(`Guest Pass Dash: ${id} should wear ${width}/${L} but wears ${JSON.stringify(got)}`); } };
  await sec(p, 1.2); await shot('2-title'); await sec(p, 4.5);
  await until(p, () => !!document.querySelector('[data-instruct="next"]')); await sec(p, 1);
  await next(); await press(p, '[data-instruct="showme"]'); await sec(p, 6.7); await next();
  await drag('thin', 'trolley'); await sec(p, 0.6); await next(); await next('last'); await sec(p, 0.8);
  await length('short'); await waitHere(['dot', 'pop']); await sec(p, 1.5); await shot('2-porch');
  const hear = async (id) => { await still(id); const at = await spot(id);
    const on = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? (e.dataset.gp || e.className || e.tagName) : 'nothing'; }, at); await clickXY(...at); await sec(p, 0.6);
    console.log(`  asked ${id} at ${at.map(Math.round)}, on ${on}`, JSON.stringify(await p.evaluate(() => window.discovery.got().filter((k) => /^pass/.test(k))))); };   // ask the visitors what they came for, as the level's own sample path does
  await hear('dot'); await hear('pop');
  await giveAll([['dot', 'thin', 'short'], ['pop', 'broad', 'always']]);
  await waitHere(['mabel']); await sec(p, 1.6); await hear('mabel'); await giveAll([['mabel', 'thin', 'short']], { click: true });
  await giveAll([['cousins', 'thin', 'party'], ['okoro', 'middle', 'short']]); await sec(p, 0.5); await shot('2-ready');
  await pressText(p, 'Open the front door'); await sec(p, 5); await shot('2-run');
  await until(p, () => window.surprise.step === 'tuesday'); await sec(p, 1.5);
  await next('hold'); await until(p, () => window.surprise.step === 'result'); await sec(p, 4); await shot('2-result');
  await press(p, '[data-gp="face-pop"]'); await sec(p, 0.8); await press(p, '[data-gp="face-mabel"]'); await sec(p, 1); await shot('2-two-trails');
  await pressText(p, 'Change the bands'); await sec(p, 1);
  await giveAll([['pop', 'thin', 'short'], ['mabel', 'thin', 'party'], ['okoro', 'thin', 'short']]);
  await pressText(p, 'Open the front door'); await until(p, () => window.surprise.step === 'tuesday'); await sec(p, 1.5);
  await next('hold'); await until(p, () => window.surprise.step === 'result'); await sec(p, 4); await shot('2-result-2');
  await pressText(p, 'Go on'); await until(p, () => !!document.querySelector('[data-gp="last"]'), null, 60000); await sec(p, 1.5); await shot('2-end');
}
async function chain(p) {
  const next = (k = 'next') => press(p, `[data-instruct="${k}"]`, { after: 600 });
  const partSel = async (kind, from) => { if (from) return `[data-cc="fitted-${from}"]`; if (kind === 'cork') return '[data-cc="corks"]';
    const i = await p.evaluate(() => [0, 1, 2].reverse().find((k) => { const e = document.querySelector(`[data-cc="funnel-${k}"]`); return e && !e.classList.contains('cc-gone'); })); return `[data-cc="funnel-${i}"]`; };
  const drag = async (kind, to, o = {}) => { const [x0, y0] = await mid(p, await partSel(kind, o.from)); await page.mouse.move(x0, y0); await page.mouse.down(); await page.mouse.move(x0 + 12, y0 - 12, { steps: 3 });
    const [x1, y1] = await mid(p, `[data-cc="top-${to}"]`); for (let k = 1; k <= 14; k++) { await page.mouse.move(x0 + (x1 - x0) * k / 14, y0 + (y1 - y0) * k / 14); await sleep(25); } await page.mouse.up(); await sleep(450); };
  const clickFit = async (kind, to, o = {}) => { await press(p, await partSel(kind, o.from)); await press(p, `[data-cc="top-${to}"]`, { after: 450 }); };
  const waitResult = () => until(p, () => window.surprise.step === 'result' && !!document.querySelector('[data-cc="go-on"]'), null, 120000);
  await sec(p, 1.2); await shot('3-title'); await sec(p, 3.5);
  await until(p, () => !!document.querySelector('[data-instruct="next"]')); await sec(p, 1.6);
  await next(); await next('last'); await sec(p, 6.4); await shot('3-run');
  await until(p, () => window.surprise.step === 'guess'); await sec(p, 1.2); await shot('3-guess');
  await press(p, '[data-cc="bell"]'); await until(p, () => window.surprise.step === 'back' && !!document.querySelector('[data-cc^="rail-"]')); await sec(p, 1); await shot('3-rail');
  const rail = await p.evaluate(() => [...document.querySelectorAll('[data-cc^="rail-"]')].map((e) => e.dataset.cc)); console.log('  the rail holds', JSON.stringify(rail));
  for (const id of ['rail-joined-eat', 'rail-joined-birthday', 'rail-lights']) await tryPress(p, `[data-cc="${id}"]`, { after: 1200, timeout: SLOW > 1 ? 30000 : 4000 });   // four seconds are too short where one or two pictures a second are drawn
  await until(p, () => window.surprise.step === 'parts', null, 30000); await sec(p, 0.8); await shot('3-parts');
  await next(); await next(); await press(p, '[data-instruct="showme"]'); await sec(p, 4.9); await next('last'); await sec(p, 0.8);
  await drag('funnel', 'peep'); await clickFit('funnel', 'list'); await drag('funnel', 'lights'); await sec(p, 0.8); await shot('3-fitted');
  await pressText(p, 'Run the afternoon'); await waitResult(); await sec(p, 2.6); await shot('3-result');
  await pressText(p, 'Change the parts'); await sec(p, 0.8);
  await drag('funnel', 'calendar', { from: 'list' }); await clickFit('funnel', 'speaker', { from: 'lights' }); await sec(p, 0.6);
  await pressText(p, 'Run the afternoon'); await waitResult(); await sec(p, 2.6); await shot('3-result-2');
  await pressText(p, 'Go on'); await until(p, () => !!document.querySelector('#tray [data-cc="last"]'), null, 60000); await sec(p, 3.5); await shot('3-end');
}
async function spill(p) {
  const ss = (k) => `[data-ss="${k}"]`, next = (k = 'next') => press(p, `[data-instruct="${k}"]`, { after: 600 });
  const still = () => until(p, () => !window.ss || !window.ss.camState.moving, null, 30000);
  const drag = async (kind, dev) => { const [x0, y0] = await mid(p, ss(`tag-${kind}`)); await page.mouse.move(x0, y0); await page.mouse.down(); await page.mouse.move(x0 + 10, y0 - 12, { steps: 3 });
    const [x1, y1] = await mid(p, ss(`ring-${dev}`)); for (let k = 1; k <= 16; k++) { await page.mouse.move(x0 + (x1 - x0) * k / 16, y0 + (y1 - y0) * k / 16); await sleep(25); } await page.mouse.up(); await sleep(450); };
  const waitChecked = () => until(p, () => window.surprise.step === 'checked' && !!document.querySelector('#tray [data-ss="next"]'), null, 90000);
  const waitResult = () => until(p, () => window.surprise.step === 'result' && !!document.querySelector('#tray [data-ss="go-on"]') && !!document.querySelector('.ss-mark'), null, 120000);
  await sec(p, 1.4); await shot('4-title'); await sec(p, 4.8);
  await until(p, () => !!document.querySelector('[data-instruct="next"]'), null, 60000); await sec(p, 0.8);
  await next(); await press(p, '[data-instruct="showme"]'); await sec(p, 5);
  await press(p, ss('knot')); await sec(p, 0.9); await still(); await sec(p, 0.6); await shot('4-living');
  await next('last'); await sec(p, 0.8);
  await press(p, ss('ring-sofaLamp')); await sec(p, 0.4); await press(p, ss('from-sofaLamp')); await sec(p, 0.7);
  await press(p, ss('ring-smokeEar')); await sec(p, 0.4); await press(p, ss('from-smokeEar')); await sec(p, 0.4);
  await until(p, () => !!document.querySelector('[data-instruct="next"]'), null, 20000); await sec(p, 0.6);
  await next(); await next(); await drag('off', 'smokeEar'); await sec(p, 0.6); await shot('4-hung');
  await next('last'); await waitChecked(); await sec(p, 0.6); await shot('4-checked-off');
  await press(p, `#tray ${ss('choose')}`); await still(); await sec(p, 0.6);
  await drag('job', 'smokeEar'); await waitChecked(); await sec(p, 0.6);
  await press(p, `#tray ${ss('next')}`); await until(p, () => window.surprise.step === 'chase', null, 60000); await sec(p, 0.6);
  for (let k = 0; k < 2; k++) { await press(p, ss('knot')); await still(); await sec(p, 0.6); }
  await until(p, () => window.surprise.step === 'fork', null, 20000);
  await press(p, ss('ring-tap')); await sec(p, 0.6); await press(p, ss('from-tap')); await sec(p, 0.8);
  await press(p, ss('ring-toothbrush')); await sec(p, 0.6); await press(p, ss('from-toothbrush')); await sec(p, 0.8);
  await drag('ask', 'toothbrush'); await waitChecked(); await sec(p, 0.4); await shot('4-checked-ask');
  await press(p, `#tray ${ss('next')}`); await until(p, () => !!document.querySelector('[data-instruct="hold"]'), null, 30000); await sec(p, 0.6);
  await next('hold'); await sec(p, 0.8);
  await press(p, ss('ring-welcomeBox')); await sec(p, 1.4); await until(p, () => !!document.querySelector('[data-instruct="hold"]'), null, 30000); await sec(p, 0.4);
  await next('hold'); await sec(p, 0.8); await shot('4-dial');
  await press(p, `#tray ${ss('answer')}`, { timeout: 30000 }); await sec(p, 3);
  await until(p, () => !!document.querySelector('#tray [data-ss="next"]'), null, 60000); await sec(p, 0.6);
  await press(p, `#tray ${ss('next')}`); await waitResult(); await sec(p, 0.8); await shot('4-result');
  await press(p, `#tray ${ss('change')}`); await sec(p, 0.6);
  await press(p, `#tray ${ss('portrait-welcomeBox')}`); await still(); await sec(p, 0.6);
  await press(p, ss('stud-hello')); await sec(p, 0.4);
  await press(p, `#tray ${ss('answer')}`, { timeout: 30000 }); await waitResult(); await sec(p, 0.8); await shot('4-result-2');
  await press(p, `#tray ${ss('go-on')}`); await until(p, () => !!document.querySelector('#tray [data-ss="last"]'), null, 60000); await sec(p, 2.5); await shot('4-end');
}
async function countdown(p) {
  const sc = (k) => `[data-sc="${k}"]`, next = (k = 'next') => press(p, `[data-instruct="${k}"]`, { after: 600 });
  const setChip = async (id, v) => { await press(p, sc(`ring-${id}`)); await press(p, sc(`chip-${id}-${v}`)); };
  const dragBand = async (v) => { const [x0, y0] = await mid(p, sc(`band-${v}`)); await page.mouse.move(x0, y0); await page.mouse.down(); await page.mouse.move(x0 + 10, y0 - 12, { steps: 3 });
    const [x1, y1] = await mid(p, sc('okoro')); for (let k = 1; k <= 14; k++) { await page.mouse.move(x0 + (x1 - x0) * k / 14, y0 + (y1 + 30 - y0) * k / 14); await sleep(25); } await page.mouse.up(); await sleep(450); };
  await sec(p, 1.2); await shot('5-title'); await sec(p, 2.4);
  await until(p, () => !!document.querySelector('[data-instruct="next"]'), null, 60000); await sec(p, 0.6);
  await next(); await press(p, '[data-instruct="showme"]'); await sec(p, 2.6); await until(p, () => !!document.querySelector('[data-instruct="next"]'), null, 20000); await sec(p, 0.4);
  await next(); await next(); await next('last'); await sec(p, 0.6);
  if (!/is on/.test(await p.locator('.os-vision').first().innerText())) { await press(p, '.os-vision button'); await sec(p, 0.6); }   // "Show me" may have turned it on already
  await press(p, sc('ring-music')); await sec(p, 0.5); await press(p, sc('ring-peep')); await sec(p, 0.5); await press(p, sc('ring-meter')); await sec(p, 0.8); await shot('5-cards'); await press(p, sc('ring-meter'));   // three cards looked at, as the level's own sample path does
  await setChip('music', 'speakers'); await setChip('peep', 'chime'); await sec(p, 0.4); await shot('5-set');
  await press(p, sc('start')); await sec(p, 1.0); await shot('5-run-starts');
  // the half hour: whatever the house asks is answered as the level's sample path answers it (the questions depend on the record of the levels before)
  const did = new Set(); const t0 = Date.now(); let shotAsk = false;
  while (Date.now() - t0 < 240000 * SLOW) { const s = await p.evaluate(() => ({ step: window.surprise.step, asks: (window.surprise.state && window.surprise.state.asks) || [], hide: !!document.querySelector('[data-sc="hide"]') }));
    if (s.step !== 'run') break;
    if (s.hide && !did.has('hide')) { did.add('hide'); await sec(p, 0.4); await shot('5-hide'); await press(p, sc('hide')); continue; }
    for (const a of s.asks) { if (did.has(a)) continue; did.add(a); await sec(p, 0.6); if (!shotAsk) { shotAsk = true; await shot(`5-ask-${a}`); }
      if (a === 'guest') await dragBand('sun'); else if (a === 'early') await tryPress(p, sc('chip-dad-somebody')); else if (a === 'teddy') await tryPress(p, sc('teddy')); else console.log(`  (the house asks ${a}; the sample path leaves it)`); }
    await sleep(150); }
  console.log('  answered', JSON.stringify([...did]));
  await until(p, () => window.surprise.step === 'ending' || window.surprise.step === 'ended', null, 60000); await sec(p, 4.5); await shot('5-ending');
  await until(p, () => window.surprise.step === 'ended' && !!document.querySelector('#tray [data-sc="next"]'), null, 240000); await shot('5-ending-next');
  // round 3: the ending is seen inside the Sun Room
  if (!await p.evaluate(() => document.body.classList.contains('sc-sun'))) problem('Surprise Countdown: the ending is not in the Sun Room');
  await press(p, `#tray ${sc('next')}`); await until(p, () => window.surprise.step === 'result' && !!document.querySelector('#tray [data-sc="go-on"]'), null, 120000); await sec(p, 0.6); await shot('5-result');
  await press(p, sc('pic-0')); await sec(p, 0.5); await press(p, sc('pic-1')); await sec(p, 1.0); await shot('5-result-closer');
  const a = await p.evaluate(() => window.surprise.agree && window.surprise.agree()); console.log('  the counts agree:', JSON.stringify(a)); if (a && !a.ok) problem('Surprise Countdown: the counts do not agree');
  await press(p, sc('go-on')); await sec(p, 1.0); await until(p, () => !!document.querySelector(`#tray button`), null, 60000); await sec(p, 1.5); await shot('5-end');
}
async function party(p, o = {}) {
  const os6 = (k) => `[data-os6="${k}"]`;
  const answer = async (which) => { const r = await p.evaluate(() => window.surprise.right), wrong = [0, 1, 2].filter((k) => k !== r); const i = which === 'yes' ? r : which === 'other2' ? wrong[1] : wrong[0]; await press(p, `.dq-q .dq-ans >> nth=${i}`, { after: 500 }); };
  const measure = o.measure ? (await import(pathToFileURL(path.join(root, 'concepts/debrief/one-sheet-check.mjs')).href)).measureSheet : null;
  const one = async (k, q = {}) => { await until(p, (v) => window.surprise.step === `quiz-${v}` && !!document.querySelector('.dq-q .dq-ans'), k, 60000); await sec(p, 0.8); await shot(`6-quiz-${k}`);
    if (measure) { const m = await measure(p.frame); console.log(`  question ${k}:`, JSON.stringify(m)); if (m.bad.length) problem(`question ${k}: ${m.bad.join('; ')}`); }
    if (q.hint) { await press(p, '.dq-hint'); await sec(p, 0.5); await shot(`6-quiz-${k}-hint`); await press(p, '.dq-hint'); }
    if (q.other) { await answer('other'); await sec(p, 0.6); await shot(`6-quiz-${k}-other`); }
    if (q.two) { await answer('other2'); await sec(p, 3); await shot(`6-quiz-${k}-two-others`); if (measure) { const m = await measure(p.frame); if (m.bad.length) problem(`question ${k} after two others: ${m.bad.join('; ')}`); } }
    if (!q.two) { await answer('yes'); await sec(p, 2.6); await shot(`6-quiz-${k}-yes`); }
    await press(p, '.dq-on', { after: 700 }); };
  if (await p.locator('.disc-glass').count() && o.seg) problem('the discovery glass shows in the ending');
  await sec(p, 1.2); await shot('6-title'); await sec(p, 3.0);
  await until(p, () => !!document.querySelector('[data-os6="see"]'), null, 60000); await sec(p, 0.4); await shot('6-cheer');
  await press(p, os6('see'), { after: 900 }); await shot('6-debrief');
  await press(p, '[data-card="happened"]', { after: 700 }); await press(p, '.dq-big', { after: 500 });
  await press(p, os6('turn'), { after: 800 }); await shot('6-debrief-notes'); await press(p, os6('back'), { after: 700 });
  await press(p, os6('questions'), { after: 900 });
  await one(1, { hint: true, other: true }); await one(2, o.measure ? { other: true, two: true } : { other: true }); await one(3, { hint: true });
  await until(p, () => !!document.querySelector('[data-os6="hold"]'), null, 60000); await sec(p, 0.4); await shot('6-clues');
  await press(p, os6('hold'), { after: 700 });
  await press(p, os6('forget'), { after: 900 }); await sec(p, 2.2); await shot('6-forgotten');
  await until(p, () => !!document.querySelector('#tray [data-os6="next"]'), null, 60000); await sec(p, 0.3);
  await press(p, os6('next'), { after: 1500 }); if (o.seg) return;
  await sec(p, 2.0); await until(p, () => !!document.querySelector('[data-os6="finish"]'), null, 60000); await sec(p, 0.4); await shot('6-end');
}
const PLAY = [opening, cake, guests, chain, spill, countdown, party];

// ---- the device memory between runs -----------------------------------------------------------------------------------------------------------------
async function restore(store) { await page.goto(`${BASE}game.css`); await page.evaluate((s) => { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, store); }
const keep = async () => { const s = await page.evaluate(() => ({ ...localStorage })); fs.writeFileSync(STATE, JSON.stringify(s, null, 1)); console.log('  device memory kept in', STATE); };
const gameUrl = (q = '') => `${BASE}index.html${q || SPEED ? '?' : ''}${[q, SPEED ? `speed=${SPEED}` : ''].filter(Boolean).join('&')}`;

async function playLevel(i, how = 'tag') {
  const was = i === 5 ? await complete() : null;
  if (how === 'tag') { await clickTag(i); }
  const p = await levelPage(i); console.log(`level ${i} (${LEVEL[i]}) opened in the frame; its address ${p.frame.url().replace(BASE, '')}`);
  const t = Date.now(); await PLAY[i](p); console.log(`  level ${i} took ${Math.round((Date.now() - t) / 1000)}s`);
  if (i === 6) return p;
  if (i === 5 && was !== null && !was) { if (!await G(() => JSON.parse(localStorage.getItem('opsurprise.attempt.v1') || '{}').complete)) problem('the mission is not complete at the end of Surprise Countdown');
    await press(p, '#tray button:has-text("Go on")', { after: 800, timeout: 90000 }); return ending(); }
  await lastPress(p, i); await atMap(`map-after-${i}`); }

// the level's frame as the game page sets it for a piece of the ending
const pieceIs = async (part) => { await page.waitForFunction((x) => window.game.ending() === x, part, { timeout: 180000 * SLOW, polling: 100 }); const c = await G(() => document.getElementById('play').classList.contains('nocorner')); if (part === 'creative' ? c : part !== 'reveal' && !c) problem(part === 'creative' ? 'the map button does not show over the studio' : `the map button shows in the ${part}`); };
const whole = { evaluate: (...a) => page.evaluate(...a), locator: (s) => page.locator(s), waitForFunction: (...a) => page.waitForFunction(...a) };
async function earned() { const e = await G(() => { try { return JSON.parse(localStorage.getItem('opsurprise.discovery.v1') || '{}'); } catch (x) { return {}; } }); const ids = Object.keys(e.got || {}); console.log('  discoveries earned:', JSON.stringify(ids)); return ids; }
async function theReveal(name = 'reveal') { await page.waitForFunction(() => window.game.night && document.querySelector('.ms-reveal') && document.querySelector('#tray button'), null, { timeout: 180000 * SLOW, polling: 100 }); await sleep(4000); await shot(name);
  const stamped = await G(() => JSON.parse(localStorage.getItem('opsurprise.rewards.v1') || '{}').stamp === true); console.log('  the stamp:', stamped);
  if (stamped) { await press(whole, '#tray button', { after: 300 }); await page.waitForFunction(() => document.querySelector('.ms-turn.over') && document.querySelector('#tray button'), null, { timeout: 60000 * SLOW, polling: 100 }); await sleep(5000); await shot(`${name}-stamped`); }
  await press(whole, '#tray button', { after: 800 }); return stamped; }
async function theChoices(name) { await page.waitForFunction(() => window.game && window.game.night && document.querySelector('.ms-choices'), null, { timeout: 180000 * SLOW, polling: 100 }); await sleep(3000); await shot(name);
  const c = await G(() => ({ words: [...document.querySelectorAll('.ms-choices button')].filter((e) => e.offsetParent).map((e) => e.innerText.trim()), band: document.getElementById('say').innerText.trim() + document.getElementById('tray').innerText.trim(), other: [...document.querySelectorAll('#corner .btn, .press-corner-btn, .plate.ostag, .oslist, .os-hat')].filter((e) => e.offsetParent).length })); console.log('  the choices:', JSON.stringify(c));
  if (c.words.length !== 4 || !/Continue Creating/.test(c.words.join())) problem('the finished game does not show its three choices and the way to the map'); if (c.band !== 'You have finished this mission. Now you can choose what to do next.') problem('Florence does not say her sentence behind the choices'); if (c.other) problem('something of the house map shows on the night map'); }
// the creative play in the ending: the invitation, three changes, one shout, and out by its own button
async function theStudio() { const p = await levelPage(7); await pieceIs('creative'); await sec(p, 1); await shot('7-invitation'); await press(p, '#tray .btn', { after: 900 });
  await press(p, '[data-ps="lantern"]'); for (const k of [1, 2, 3]) await press(p, `[data-ps="lantern-${k}"]`); await sec(p, 0.5); await shot('7-three-lanterns');
  await press(p, '[data-ps="shout"]'); await until(p, () => !document.querySelector('.ps-shout').hidden, null, 60000); await shot('7-surprise'); await until(p, () => window.studio.phase === 'build', null, 60000); await sec(p, 1.2);
  if (await p.locator('.disc-glass').count()) problem('the discovery glass shows in the studio'); await shot('7-after-the-shout'); await press(p, '.leave', { after: 800 }); }
async function ending() { await theStudio(); await pieceIs('debrief'); let p = await levelPage(6); await party(p, { seg: true }); await pieceIs('reveal'); await earned(); await theReveal();
  await pieceIs('farewell'); p = await levelPage(6); const os6 = (k) => `[data-os6="${k}"]`; await p.locator(os6('finish')).waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sec(p, 0.4); await shot('farewell');
  const goes = page.waitForURL(/world\/index\.html/, { timeout: 30000 * SLOW }).then(() => true).catch(() => false); await press(p, os6('finish'), { after: 800 }); const went = await goes; console.log(`  "Finish" went to the world map: ${went}`); if (!went) problem('"Finish" did not go to the world map');
  await sleep(9000); await shot('world-after'); const s = await page.evaluate(() => ({ ...localStorage })); console.log('  on the device:', s['opsurprise.game.v1'], s['opsurprise.attempt.v1'], s['opsurprise.rewards.v1']); if (!/6/.test(s['opsurprise.game.v1'])) problem('the party is not in the finished list');
  await page.goto(gameUrl()); shown = 0; await theChoices('opened-again'); }
async function endingOnly() { await page.goto(`${BASE}game.css`); await page.evaluate(() => { localStorage.clear(); localStorage.setItem('explorer.v1', '{"offered":true}'); localStorage.setItem('opsurprise.game.v1', '[0,1,2,3,4,5]'); });
  if (fs.existsSync(STATE)) { const s = JSON.parse(fs.readFileSync(STATE, 'utf8')); await page.evaluate((s) => { for (const k of ['opsurprise.v1', 'opsurprise.discovery.v1']) if (s[k]) localStorage.setItem(k, s[k]); }, s); } else console.log('  no pictures/state.json: the ending is played with no discoveries, so without the stamp');
  await page.goto(gameUrl()); await ending(); }
// a finished game opens with its three choices; "Go to the map" is the way to its house map
async function toMap(name) { await page.waitForFunction(() => window.game && (window.game.mapShown || document.querySelector('.ms-choices')), null, { timeout: 180000 * SLOW, polling: 100 }); if (await page.locator('.ms-choices').count()) await press(whole, '.ms-choices .ms-small', { after: 300 }); return atMap(name); }

async function straight() {
  if (FROM === 0) { await page.goto(gameUrl()); await page.evaluate(() => localStorage.clear()); await page.goto(gameUrl()); await page.locator('.sh-offer').waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(1500); await shot('offer');
    await press(whole, '.sh-row button >> nth=0', { after: 300 }); await playLevel(0, 'opened'); await keep(); }
  else { let s = null; try { s = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (e) { /* none */ }
    if (s) { await restore(s); await page.goto(gameUrl()); } else { console.log('no pictures/state.json: the map is opened with the ready-made record'); await page.goto(gameUrl(`map=${FROM - 1}`)); }
    await toMap(`map-before-${FROM}`); }
  for (let i = Math.max(1, FROM); i <= TO; i++) {
    const before = await G(() => window.game.done()); if (!before.includes(i - 1)) problem(`level ${i - 1} is not marked done before level ${i}`);
    if (i === 6) { const p = await playLevel(6); const goes = page.waitForURL(/world\/index\.html/, { timeout: 30000 * SLOW }).then(() => true).catch(() => false);
      await lastPress(p, 6); if (!await goes) problem('"Finish" did not go to the world map'); await page.goto(gameUrl()); shown = 0; await theChoices('after-6'); }
    else await playLevel(i); if (i < TO) await keep(); }   // kept after every level, so that a run that is cut off can go on with --from
  if (TO < 5 || !await complete()) await earned(); else { const e = await earned(); fs.writeFileSync(path.join(here, 'pictures', 'earned.json'), JSON.stringify(e)); }
  await keep(); }

async function back() {
  let s = null; try { s = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (e) { /* none */ }
  if (s) { await restore(s); await page.goto(gameUrl()); } else await page.goto(gameUrl('map=6'));
  await toMap('back-map');
  await clickTag(1); let p = await levelPage(1); await sec(p, 6); await shot('back-cake-again'); await mapButton(); await atMap('back-map-after-cake');
  const done = await G(() => window.game.done()); if (!done.includes(1)) problem('Cake Smuggler lost its mark after leaving half-way');
  await clickTag(3); p = await levelPage(3); await sec(p, 8); await shot('back-chain-again'); await mapButton(); await atMap('back-map-after-chain');
  await clickTag(6); p = await levelPage(6); await sec(p, 6); await shot('back-party-again'); await mapButton(); await atMap('back-map-after-party'); }

async function careless() {
  await page.goto(gameUrl('map=0')); await atMap('careless-map');
  for (const k of [6, 2, 5]) { await clickTag(k); await sleep(300); await shot(`careless-locked-${k}`); console.log(`  locked tag ${k}: Florence says "${await G(() => window.game.say())}"`); }
  for (const [x, y] of [[40, H - 60], [W / 2, 40], [W - 80, H / 2], [W / 3, H * 0.7]]) await clickXY(x, y, 250); await shot('careless-empty');
  const t = await G(() => window.game.targets()); if (t.hub) { for (let k = 0; k < 3; k++) await clickXY(t.hub[0], t.hub[1], 500); await shot('careless-hub'); }
  for (const k of Object.keys(t)) if (/^Music/.test(k) && t[k]) { await clickXY(t[k][0], t[k][1], 400); await shot('careless-music'); const t2 = await G(() => window.game.targets()); const k2 = Object.keys(t2).find((q) => /^Music/.test(q) && t2[q]); if (k2) await clickXY(t2[k2][0], t2[k2][1], 400); break; }
  const t1 = (await G(() => window.game.targets())).tag1; for (let k = 0; k < 5; k++) { await page.mouse.click(t1[0], t1[1]); await sleep(60); }
  const p = await levelPage(1); const frames = page.frames().filter((f) => f.url().includes('/levels/')).length; console.log(`  five quick presses opened ${frames} frame(s)`); if (frames !== 1) problem('quick presses opened more than one level');
  await sec(p, 5); for (const [x, y] of [[W / 2, H / 2], [100, 100], [W - 100, H - 100], [W / 2, H - 40], [30, H / 2], [W / 2, H / 3]]) await clickXY(x, y, 200); await shot('careless-in-cake');
  await mapButton(); await atMap('careless-map-again'); }

async function questionsOnly() { await page.goto(gameUrl('step=6')); const p = await levelPage(6); await party(p, { measure: true }); }

async function closings() {
  await page.goto(gameUrl('step=6&stay=1')); const p = await levelPage(6); await party(p); await lastPress(p, 6); await sleep(800);
  const to = await G(() => window.game.toWorld); console.log(`  "Finish" asks for the world map: ${to}`); if (!to) problem('"Finish" did not ask for the world map');
  await page.evaluate(() => { const m = { n: 1, complete: true, stage: 'over', briefed: true }; localStorage.setItem('opsurprise.attempt.v1', JSON.stringify(m)); localStorage.setItem('opsurprise.rewards.v1', JSON.stringify({ once: true, attempt: 1, stamp: true, badge: 'privacy-protector', postcard: true, shown: true, seen: 1 })); });
  await page.goto(`${BASE}../../world/index.html?from=surp`); await sleep(9000); await shot('closings-world');
  await page.goto(gameUrl()); shown = 0; await theChoices('closings-choices');
  await press(whole, '.ms-choices button:has-text("My Discoveries")', { after: 2500 }); await shot('closings-discoveries'); await press(whole, '#tray button', { after: 800 }); if (!await page.locator('.ms-choices').isVisible()) problem('"My Discoveries" did not come back to the choices');
  await toMap('closings-map'); let t = await G(() => window.game.targets());
  const names = Object.keys(t).filter((k) => /discover|new game|Music/i.test(k) && t[k]); console.log('  the row:', names.join(', ')); if (names.length !== 3) problem('the row of small buttons is not whole');
  await clickXY(...t['My discoveries'], 2500); await shot('closings-map-discoveries'); await press(whole, '#tray button', { after: 800 }); await atMap('closings-map-back');
  t = await G(() => window.game.targets()); await clickXY(...t['Start a new game'], 1500); await page.locator('.ms-slip').waitFor({ state: 'visible' }); await shot('closings-question');
  await press(whole, '.ms-no', { after: 800 }); await atMap('closings-said-no'); if ((await G(() => window.game.done())).length !== 7) problem('"no" changed the finished list');
  t = await G(() => window.game.targets()); await clickXY(...t['Start a new game'], 1500); await press(whole, '.ms-yes', { after: 800 });
  const p0 = await levelPage(0); await p0.locator('.brief-go').waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(1500); await shot('closings-new-attempt');
  console.log(`  the new attempt: ${p0.frame.url().replace(BASE, '')} the record ${JSON.stringify(await G(() => window.game.record()))}, done ${JSON.stringify(await G(() => window.game.done()))}`); if ((await G(() => window.game.done())).length) problem('the finished list was not cleared');
  if (!await G(() => JSON.parse(localStorage.getItem('opsurprise.rewards.v1')).stamp)) problem('the stamp was lost'); }

async function test() { await page.goto(gameUrl('map=1')); await atMap('test-map', { wait: 4000 }); }

try {
  if (TEST) await test();
  else if (BACK) await back();
  else if (CARELESS) await careless();
  else if (QUESTIONS) await questionsOnly();
  else if (CLOSINGS) await closings();
  else if (ENDING) await endingOnly();
  else await straight();
} catch (e) { problem(`FAILED ${e.message.split('\n').slice(0, 3).join(' ')}`); await page.screenshot({ path: path.join(out, 'failed.jpg'), type: 'jpeg', quality: 80 }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }
const real = shots.filter((f) => fs.existsSync(f));
if (real.length) { const cells = real.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 4 * 400 + 50, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(4,400px);gap:10px;padding:10px}figure{margin:0}img{width:400px;display:block;border-radius:4px}figcaption{padding:2px 0 0}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 78, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg')); }
await b.close(); srv.close();
console.log(`${Math.round((Date.now() - T0) / 1000)}s in all`); console.log(errors ? `${errors} problems` : 'no problems'); process.exit(errors ? 1 : 0);
