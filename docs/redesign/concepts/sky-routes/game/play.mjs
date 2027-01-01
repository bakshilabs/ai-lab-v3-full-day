// Plays the whole game of Sky Routes from the town map, with the sample path of every level's own play script, and saves pictures in pictures/play/.
//   node play.mjs                  the whole game in the order of BRIEF.md: the opening; Landing Pads; Pilot Licence; Sky Rules; Make Way!; Thirty in the Sky;
//                                  then the ending in the shared order ("Go on", the night town and the rule book, the three questions, the postcard and the badge,
//                                  the farewell, the three choices); then Landing Pads again from the map with pads 1, 3 and 7; then a locked sign clicked in a ?map=0 game;
//                                  then the pointer rested on the nurse
//   node play.mjs --from 3 --to 4  plays only the levels from position 3 to position 4 of that order (1 is the opening), with the ready-made record before them
//   node play.mjs --from 7           the ending alone, with the whole ledger of the sample path, for the other window size (--size 1366x768)
//   node play.mjs --from 8           only what follows the ending: the levels played again from the map, the locked sign and the nurse
//   node play.mjs --size 1024x768  another window (the default is 1280x720, so a level has 1280x680 under the bar of the game)
//   node play.mjs --music          also prints every change of the music and its loudness then (31 December 2026)
//   node play.mjs --no-glow        leaves the glow out, which takes less memory
//   node play.mjs --journey        plays the bus ride of the opening too (it is left out by default with ?journey=off, because it takes long on this machine)
// It serves docs/redesign on port 9571 with its own server and uses the pre-installed Playwright Chromium with software WebGL. It saves a picture of the map
// each time it shows, one at the start and one at the end of each level, prints the record after each level and every page error, and prints the four counts
// of the whole game. It ends with the contact sheet pictures/play/sheet.jpg.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(here, '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; };
const PORT = +opt('--port', 9571), size = opt('--size', '1280x720'), [W, H] = size.split('x').map(Number), from = +opt('--from', 1), to = +opt('--to', 7), journey = args.includes('--journey');
const every = args.includes('--every');   // also a picture of each new step of a level, taken just before its first press (the click revision, 7 Dec 2026)
const out = opt('--out', null) || (size === '1280x720' && from === 1 && to === 7 ? 'pictures/play' : `pictures/play-${size}-${from}-${to}`);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (process.env.SITE_ROOT && !q.url.startsWith("/api/")) console.log("MISSING FILE", q.url); r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const URL = `http://localhost:${PORT}/concepts/sky-routes/game/index.html`; let errors = 0, n = 0; const problems = [], levelCounts = [];
fs.rmSync(path.resolve(here, out), { recursive: true, force: true }); fs.mkdirSync(path.resolve(here, out), { recursive: true });
const T = 900000;   // the longest any one wait may take on this machine

// the order of play (BRIEF.md): positions 1 to 7 are these level numbers
const ORDER = [0, 2, 1, 3, 4, 5, 6], NAMES = ['opening', 'landing-pads', 'pilot-licence', 'sky-rules', 'make-way', 'thirty-in-the-sky', 'rule-book'];
const ID = ['0-opening', '1-pilot-licence', '2-landing-pads', '3-sky-rules', '4-make-way', '5-thirty-in-the-sky', '6-closing'];

async function openGame(query, clear = true) { const p = await browser.newPage({ viewport: { width: W, height: H } }); p.setDefaultTimeout(T);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
  if (clear) await p.addInitScript(() => { try { if (window === window.top && !sessionStorage.getItem('played')) { localStorage.clear(); sessionStorage.setItem('played', '1'); } } catch (e) { /* no record */ } });
  if (args.includes('--music')) { await p.exposeFunction('heardMusic', (s) => console.log('   MUSIC', s)); await p.addInitScript(() => { if (window !== window.top) return;   // every change the game's music is told of, and what the music is then (BUILD-PLAN.md, 2.19)
    const where = () => { let step = ''; try { step = window.game.frame.contentWindow.sky.step || ''; } catch (e) { /* on the map */ } const g = window.game || {}; return `${g.playing >= 0 ? `level ${g.playing} ${step}` : 'map'}${g.ending ? ` ending:${document.body.dataset.ending || ''}` : ''}`; };
    addEventListener('engage:music', (e) => window.heardMusic(`told ${JSON.stringify(e.detail)} at ${where()}`)); let was = '';
    setInterval(() => { try { const m = window.game.music(), s = m.state, now = `stage ${s.stage}, mood ${s.mood}, much ${s.much}, dip ${s.dip}, layers ${s.layers.join('+') || 'none'}`; if (now !== was) { was = now; const f = (v) => (v == null ? v : +v.toFixed(3)); setTimeout(() => { const a = window.game.music(); window.heardMusic(`${now} at ${where()} | after 1.4 s: loudness ${f(a.loudness)}, playing ${a.now ? `${a.now.name} ${f(a.now.gain)}` : 'nothing'}, mood gain ${f(a.state.moodGain)}, layers ${JSON.stringify(a.state.layerGains)}`); }, 1400); } } catch (e) { /* not ready */ } }, 150); }); }
  await p.goto(`${URL}?${args.includes("--no-glow") ? "plain=1" : "fx=on"}${journey ? '' : '&journey=off'}${query ? `&${query}` : ''}`); await p.waitForFunction(() => window.game, null, { timeout: T }); return p; }
// every word in sight on the game's own page: cut, past the window, or under 14 pixels (the levels check their own words with their own scripts)
const checkWords = (p, name) => p.evaluate(() => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.top .step, .top .trial, .say p, .btn, .plate, .bar *, .ask *')) { const st = getComputedStyle(el), r = el.getBoundingClientRect(); if (st.display === 'none' || st.visibility === 'hidden' || !r.width || !el.textContent.trim() || el.closest('[hidden]')) continue;
    if (el.closest('.play[hidden]')) continue; const own = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()); if (!own) continue;
    const px = parseFloat(st.fontSize); if (px < 14) bad.push(`"${el.textContent.trim().slice(0, 40)}" is ${px} px`);
    if (r.left < -1 || r.right > vw + 1 || r.bottom > vh + 1 || r.top < -1) bad.push(`"${el.textContent.trim().slice(0, 40)}" goes past the window`);
    if (el.scrollWidth > el.clientWidth + 1 && st.overflow !== 'visible') bad.push(`"${el.textContent.trim().slice(0, 40)}" is cut`); }
  return bad; }).then((bad) => { for (const b of bad) { problems.push(`${name}: ${b}`); console.log(`   WORDS: ${b}`); } });
const save = async (p, name, words = true) => { const file = path.join(path.resolve(here, out), `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 300000 }); console.log(`${out}/${path.basename(file)}`, fs.statSync(file).size, 'bytes'); if (words) await checkWords(p, name); };
const record = (p) => p.evaluate(() => localStorage.getItem('skyroutes.v1'));

// ---- the map --------------------------------------------------------------------------------------------------------------------------------
// waits until the map has shown for the k-th time and any new marks have finished arriving, then takes its picture; prints what moved on the signs
let shown = 0;
async function mapShot(p, name) { shown++; await p.waitForFunction((k) => window.game.mapShown >= k && !window.game.arriving && window.game.playing < 0, shown, { timeout: T }); await p.waitForTimeout(1500);
  const g = await p.evaluate(() => ({ why: window.game.why, played: window.game.played })); if (g.why && Object.keys(g.why).length) { console.log('   SIGNS COVER SOMETHING', JSON.stringify(g.why)); problems.push(`${name}: signs ${JSON.stringify(g.why)}`); }
  await save(p, `map-${name}`); }
// a click on a sign, as a child would: the pointer is moved onto it first
async function clickSign(p, i) { const [x, y] = await p.evaluate((k) => window.game.signSpot(k), i); await p.mouse.move(x, y, { steps: 6 }); await p.waitForTimeout(300); await p.mouse.click(x, y); }
// the frame of the level being played, and where its top-left corner is on the page
async function frameOf(p, i) { await p.waitForFunction((k) => window.game.playing === k && window.game.frame, i, { timeout: T });
  let f = null; for (let k = 0; k < 600 && !f; k++) { f = p.frames().find((x) => x.url().includes(`/levels/${ID[i]}/index.html`)); if (!f) await p.waitForTimeout(300); }
  await f.waitForFunction(() => window.sky && (window.sky.step || window.sky.ready !== undefined), null, { timeout: T }); const b = await p.locator('#hold iframe').boundingBox(); return { f, ox: b.x, oy: b.y }; }

// ---- the levels, each with the sample path of its own play script; f is the level's frame, M the mouse in the frame's own pixels -------------------------
const mouseIn = (p, ox, oy) => ({ move: (x, y, o) => p.mouse.move(x + ox, y + oy, o), click: (x, y, o) => p.mouse.click(x + ox, y + oy, o), down: () => p.mouse.down(), up: () => p.mouse.up() });
let shotP = null, shotLevel = '', shotLast = '';
// with --every: before a press, a picture of the step if this step has no picture yet
async function stepShot(f) { if (!every || !shotP) return; const s = await f.evaluate(() => (window.sky && window.sky.step) || '').catch(() => ''); const key = `${shotLevel}-${s}`; if (!s || key === shotLast) return; shotLast = key; await save(shotP, `${shotLevel}-step-${s}`, false);
  // the owner's revision (8 Dec 2026): exactly one next press on a screen, with its turning outline, or the plain outline where the turning one would be cut
  const nx = await f.evaluate(() => (window.skyNext ? window.skyNext() : null)).catch(() => null); console.log(`   next press: ${JSON.stringify(nx)}`); if (nx && nx.marked > 1) problems.push(`${shotLevel}-${s}: ${nx.marked} next presses`); }
const pressIn = (f) => async (words) => { await stepShot(f); return f.click(`button:text-is("${words}")`, { force: true, timeout: T }); };
const until = (f, fn, arg) => f.waitForFunction(fn, arg, { timeout: T });

const LEVEL = {
  async 0(p, { f, ox, oy }) { const M = mouseIn(p, ox, oy), press = pressIn(f);
    const clickAt = async (name) => { const xy = await f.evaluate((q) => window.sky.where(q), name); await M.move(xy[0], xy[1]); await p.waitForTimeout(300); await M.click(xy[0], xy[1]); };
    if (journey) { await f.waitForSelector('button:text-is("Set off for Sky Routes")', { timeout: T }); await save(p, 'opening-start'); await press('Set off for Sky Routes'); }
    // the briefing card stands over the Depot roof before the level writes anything in the band
    await f.waitForSelector('.brief-go', { timeout: T }); await p.waitForTimeout(2500); await save(p, 'opening-briefing'); await f.click('.brief-go', { force: true });
    await until(f, () => window.sky.step === 'colour' && window.sky.ready); if (!journey) await save(p, 'opening-start');
    await clickAt('teal'); await p.waitForTimeout(3000); await clickAt('orange'); await p.waitForTimeout(3000);
    await press('This is our colour'); await until(f, () => window.sky.step === 'race' && window.sky.ready);
    await clickAt('drone'); await until(f, () => window.sky.race.done.drone); await until(f, () => window.sky.ready);
    await clickAt('van'); await until(f, () => window.sky.step === 'end'); await until(f, () => !window.sky.race.busy); await p.waitForTimeout(1500); },
  async 1(p, { f, ox, oy }) { const M = mouseIn(p, ox, oy), press = pressIn(f), step = (s) => until(f, (q) => window.sky.step === q, s);
    const simT = () => f.evaluate(() => window.sky.state().t), waitSim = (t) => f.waitForFunction((v) => window.sky.state().t >= v, t, { polling: 200, timeout: T });
    const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TURN = 70 * Math.PI / 180;
    // the button of the mouse is held while another craft is near, which slows the drone (pilot.safer)
    let held = false; const fly = async (pts) => { let i = 0, lastX = -1, lastY = -1; await until(f, () => window.sky.state().phase === 'fly');
      for (;;) { const st = await f.evaluate(() => window.sky.state()); if (st.phase !== 'fly') break; if (!!st.near !== held) { held = !!st.near; if (held) await M.down(); else await M.up(); } let w = pts[i]; while (i < pts.length - 1 && Math.hypot(w[0] - st.x, w[2] - st.z) < 8) w = pts[++i];
        const err = wrap(Math.atan2(w[0] - st.x, w[2] - st.z) - st.heading), rate = clamp(err * 2.5, -TURN, TURN), tt = -rate / TURN, px = Math.abs(tt) < 0.01 ? 0 : Math.sign(tt) * (0.1 + 0.9 * Math.abs(tt));
        const cr = clamp((w[1] - st.y) * 1.5, -5, 5) / 5, py = Math.abs(cr) < 0.01 ? 0 : Math.sign(cr) * (0.12 + 0.88 * Math.abs(cr)), r = st.rect;
        const x = Math.round(r.left + (px + 1) / 2 * (r.width - 1)), y = Math.round(r.top + (1 - py) / 2 * (r.height - 1)); if (x !== lastX || y !== lastY) { await M.move(x, y, { steps: 3 }); lastX = x; lastY = y; } else await p.waitForTimeout(120); } if (held) { held = false; await M.up(); } };
    const land = async (v) => { await until(f, () => window.sky.state().phase === 'down'); await f.evaluate((q) => window.sky.land(q), v); };
    await p.waitForTimeout(4000); await save(p, 'pilot-licence-start');
    await press('Look at the route'); await waitSim((await simT()) + 2.5); for (const k of ['towers', 'people']) { await f.click(`.ring[data-k="${k}"]`, { force: true, timeout: T }); await p.waitForTimeout(1200); } await save(p, 'pilot-licence-route');
    await press('Take off'); await fly([[20, 20, -9], [16, 30, -30], [-9, 32, -32], [-40, 20, -33], [-57, 18, -33]]); await land(1.5); await step('report1'); await waitSim((await simT()) + 2.2);
    await press('Fly back to the Depot'); await fly([[-40, 20, -33], [-9, 32, -30], [20, 24, -14], [39, 5, -9]]); await land(3); await step('report2'); await waitSim((await simT()) + 2.2);
    await press('Show me thirty'); await f.waitForSelector('button:text-is("Next")', { timeout: T }); await press('Next'); await step('end'); await waitSim((await simT()) + 1.8); },
  async 2(p, { f, ox, oy }, sites = [[1, 5, 8], [6, 3]]) { const M = mouseIn(p, ox, oy), press = pressIn(f), step = (s) => until(f, (q) => window.sky.step === q, s);
    const spot = (name) => f.evaluate((q) => window.sky.spot(q), name), still = () => until(f, () => window.sky.camStill());
    const drag = async (a, b) => { await still(); const [x0, y0] = await spot(a); await M.move(x0, y0); await M.down(); await M.move(x0 + 4, y0 - 4, { steps: 2 });
      for (let i = 0; i < 4; i++) { const [x1, y1] = await spot(b); await M.move(x1, y1, { steps: i ? 4 : 12 }); await p.waitForTimeout(220); } await M.up(); await p.waitForTimeout(400); };
    const send = async (site) => { const k = +site.replace('site', ''); for (let t = 0; t < 20; t++) { await still(); await p.waitForTimeout(600); const q = await f.evaluate((m) => window.sky.sendPx(m), k); if (!q) { await p.waitForTimeout(500); continue; } const [x, y] = q; await M.click(x, y);   /* second repairs: parcels go by the "Send parcels here" button; a click on a pad picks it up */ try { await f.waitForFunction((q) => window.sky.sentSites().includes(q), k, { timeout: 45000 }); return; } catch (e) { console.log(`   the click on ${site} did not send its parcels; clicking again`); } } };
    await p.waitForTimeout(4000); await save(p, sites.length === 1 ? 'landing-pads-again-start' : 'landing-pads-start');
    if (sites.length > 1) { for (const k of ['teacher', 'ranger']) { await f.click(`.askb[data-k="${k}"]`, { force: true, timeout: T }); await p.waitForTimeout(1200); } await save(p, 'landing-pads-people'); }
    const [first, second] = sites; await drag('tray0', `site${first[0]}`); await drag('tray1', `site${first[1]}`); await drag('tray2', `site${first[2]}`);
    for (const s of first) await send(`site${s}`); await step('result');
    if (second) { await press('Move the pads and try again'); await step('send'); await drag('site5', `site${second[0]}`); await drag('site8', `site${second[1]}`);
      for (const s of [first[0], ...second]) await send(`site${s}`); await step('result'); }
    await p.waitForTimeout(1500); await press('Keep these pads'); await step('built'); await p.waitForTimeout(10000); },
  async 3(p, { f, ox, oy }, short = false) { const M = mouseIn(p, ox, oy), press = async (w) => { await pressIn(f)(w); await p.waitForTimeout(250); }, step = (s) => until(f, (q) => window.sky.step === q, s);
    const spot1 = (i, j) => f.evaluate(([a, b]) => window.sky.cellSpot(a, b), [i, j]);
    // the camera of Sky Rules glides between its steps: a square is pressed only once its place on the screen has stopped moving
    const spot = async (i, j) => { let a = await spot1(i, j); for (let k = 0; k < 60; k++) { await p.waitForTimeout(300); const b = await spot1(i, j); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.5) return b; a = b; } return a; };
    const paint = async (...cells) => { const pts = []; for (const [i, j] of cells) pts.push(await spot(i, j)); await M.move(pts[0][0], pts[0][1]); await M.down(); for (const [x, y] of pts.slice(1)) await M.move(x, y, { steps: 8 }); await M.up(); await p.waitForTimeout(350); };
    const dragGap = async (g) => { const sl = await f.locator('.slider').boundingBox(), k = await f.locator('.slider .knob').boundingBox(), at = { 1: 0.166, 5: 0.5, 20: 0.834 }[g];
      await p.mouse.move(k.x + k.width / 2, k.y + k.height / 2); await p.mouse.down(); await p.mouse.move(sl.x + sl.width * at, sl.y + sl.height / 2, { steps: 12 }); await p.mouse.up(); await p.waitForTimeout(300); };
    const heights = async (h) => { await f.click(`.pick[data-h="${h}"]`, { timeout: T }); await p.waitForTimeout(300); };
    const waves = async () => { await press('Send the first 3 flights'); await step('test');
      for (;;) { if (await f.evaluate(() => window.sky.step) === 'result') break; for (const w of ['Send the next 3 flights', 'Send the last 2 flights']) { const b = f.locator(`button:text-is("${w}")`); if (await b.count() && await b.isVisible() && await b.isEnabled()) await b.click(); } await p.waitForTimeout(150); } };
    const pin = async () => { const b = f.locator('.plate.pin').first(); if (await b.count()) { await b.click({ force: true, timeout: T }); await p.waitForTimeout(1200); await save(p, 'sky-rules-pin'); } };
    await p.waitForTimeout(4000); await save(p, 'sky-rules-start');
    await press('Send one sky taxi with no rules'); await p.waitForTimeout(6000);
    await paint([4, 7]); await waves(); await p.waitForTimeout(1500); if (!short) await pin();
    // played again after Thirty in the Sky: only the school's square is closed, and these rules are kept
    if (short) { await press('Keep these rules'); await step('end'); await p.waitForTimeout(4000); return; }
    await press('Change my rules and test again'); await step('build'); await paint([10, 3], [11, 3]); await paint([10, 7], [11, 7]); await paint([7, 6], [7, 7]); await paint([8, 6], [8, 7]); await dragGap(20); await heights(2); await waves(); await p.waitForTimeout(1500);
    await press('Change my rules and test again'); await step('build'); await paint([7, 6], [7, 7]); await paint([8, 6], [8, 7]); await dragGap(5); await waves(); await p.waitForTimeout(1500);
    await press('Keep these rules'); await step('end'); await p.waitForTimeout(6000); },
  async 4(p, { f, ox, oy }, short = false) { const M = mouseIn(p, ox, oy), press = pressIn(f), step = (s) => until(f, (q) => window.sky.step === q, s), spot = (name) => f.evaluate((q) => window.sky.craftSpot(q), name);
    const holdWhen = async (test) => { await f.waitForFunction(test, null, { polling: 50, timeout: T }); await f.evaluate(() => { const S = window.sky.S; S.heldAt = null; S.holdAt = S.run.t; }); await until(f, () => window.sky.S.heldAt !== null || window.sky.step !== 'run'); };
    const holdAt = async (sec) => { await f.evaluate((t) => { window.sky.S.heldAt = null; window.sky.S.holdAt = t; }, sec); await until(f, () => window.sky.S.heldAt !== null || window.sky.step !== 'run'); };
    const goOn = () => f.evaluate(() => { window.sky.S.holdAt = null; window.sky.S.heldAt = null; });
    const clickCraft = async (name) => { const [x, y] = await spot(name); await M.click(x, y); await p.waitForTimeout(300); };
    const stretch = async (side) => { const [x0, y0] = await spot('handleNorth'), [x1, y1] = await f.evaluate((s) => window.sky.spotAt(0.5, s), side); await M.move(x0, y0); await M.down(); await M.move(x0 + 3, y0 - 3, { steps: 2 }); await M.move(x1, y1, { steps: 16 }); await M.up(); await p.waitForTimeout(500); };
    const warned = () => window.sky.S.run && window.sky.S.run.warnedAt !== null && window.sky.S.run.t >= window.sky.S.run.warnedAt + 1;
    await p.waitForTimeout(6000); await save(p, 'make-way-start');
    await clickCraft('emergency'); await step('path'); await p.waitForTimeout(2500);
    if (!short) { await f.click('.marks .btn[data-path="narrow"]', { force: true, timeout: T }); await p.waitForTimeout(900); await f.click('.marks .btn[data-path="none"]', { force: true, timeout: T }); await p.waitForTimeout(900); }
    await press('Send the emergency drone'); await step('run'); await holdAt(17); await clickCraft('crosser4'); await goOn(); await step('result'); await p.waitForTimeout(1500);
    // played again after Thirty in the Sky: the first path is kept
    if (short) { await press('Keep this path'); await step('end'); await p.waitForTimeout(2500); return; }
    await press('Try a different path'); await step('path'); await stretch(26); await press('Send the emergency drone'); await step('run'); await holdWhen(warned); await clickCraft('taxi7'); await goOn(); await step('result'); await p.waitForTimeout(1500);
    await press('Try a different path'); await step('path'); await stretch(17); await press('Send the emergency drone'); await step('run'); await holdWhen(warned); await clickCraft('taxi7'); await goOn(); await step('result'); await p.waitForTimeout(1500);
    await press('Keep this path'); await step('end'); await p.waitForTimeout(2500); },
  async 5(p, { f }) { const press = pressIn(f), step = (s) => until(f, (q) => window.sky.step === q, s);
    const run = async (button, part) => { await press(button); await step(`after-${part}`); await p.waitForTimeout(1000); };
    const rules = async (...choices) => { await press('My rules'); await step('rules'); for (const c of choices) { await press(c); await p.waitForTimeout(300); } };
    await p.waitForTimeout(4000); await save(p, 'thirty-in-the-sky-start');
    await run('Start the morning', 'morning'); { const b = f.locator('.plate.pin').first(); if (await b.count()) { await b.click({ force: true, timeout: T }); await p.waitForTimeout(1200); await save(p, 'thirty-in-the-sky-pin'); } } await rules('Send drones in small groups'); await press('Back to the sky'); await step('after-morning'); await run('Run the morning again', 'morning');
    await run('Start the afternoon', 'afternoon'); await rules('Fly slowly and leave a bigger gap', 'Take the parcel back to the Depot'); await press('Back to the sky'); await step('after-afternoon'); await run('Run the afternoon again', 'afternoon');
    await rules('Go to the next nearest pad'); await press('Back to the sky'); await step('after-afternoon'); await run('Run the afternoon again', 'afternoon');
    await run('Start the evening', 'evening'); await rules('Land on the nearest pad and call for help'); await press('Back to the sky'); await step('after-evening'); await run('Run the evening again', 'evening');
    await press('See the whole day'); await step('day'); await p.waitForTimeout(1500); await press('Keep this day'); await step('end'); await p.waitForTimeout(4000); },
  // the two pieces of the closing: `debrief` ends on "Go on" after the questions, `farewell` on the last button
  async 6(p, { f }, piece = 'debrief') { const press = pressIn(f), ring = (k) => f.click(`.ring[data-k="${k}"]`, { force: true, timeout: T });
    const drag = async (card, box) => { const a = await f.locator(`.wcard[data-card="${card}"]`).boundingBox(), b = await f.locator(`.dbox[data-box="${box}"]`).boundingBox();
      await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + 10, a.y + a.height / 2 + 10, { steps: 2 }); await p.mouse.move(b.x + b.width / 2, b.y + b.height * 0.6, { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(500); };
    await f.waitForFunction(() => window.ready, null, { timeout: T }); if (piece === 'farewell') { await f.waitForFunction(() => document.querySelector('.ring[data-k="drone"]'), null, { timeout: T }); await p.waitForTimeout(3000); await save(p, 'farewell-start');
      await ring('drone'); await until(f, () => window.sky.step === 'end'); await p.waitForTimeout(1500); await save(p, 'farewell-end'); return; }
    await p.waitForTimeout(4000); await save(p, 'rule-book-start');
    if (await f.locator('.ring[data-k="pad"]').count()) await ring('pad'); await p.waitForTimeout(1200); if (await f.locator('.ring[data-k="flight"]').count()) await ring('flight'); await p.waitForTimeout(1200);
    // since the Mission Debrief (DEBRIEF-AND-QUIZ.md, game 3): the night, then "Who decides?", then the rule book as the debrief, then Florence's three questions
    await press('Next'); await p.waitForTimeout(1500);
    await drag(1, 'people'); await drag(4, 'people'); await p.waitForTimeout(2400); await drag(2, 'people'); await drag(3, 'people'); await drag(5, 'autopilot');
    await f.waitForSelector('button:text-is("Next")', { timeout: T }); await p.waitForTimeout(1200); await press('Next'); await until(f, () => window.sky.step === 'debrief'); await p.waitForTimeout(3200); await save(p, 'rule-book-debrief');
    await press("Florence's three questions");
    for (let k = 1; k <= 3; k++) { await until(f, (q) => window.sky.step === q && document.querySelector('.dq-ans'), `q${k}`); await p.waitForTimeout(800); // the answers are clicked in order until Florence has the one she was looking for (QUIZ-RETHINK.md, 10 Dec 2026: it is no longer the first)
      for (let i = 0; i < 3 && !(await f.locator('.dq-ans.is-meant').count()); i++) { const a = f.locator('.dq-ans').nth(i); if (await a.isDisabled()) continue; const bb = await a.boundingBox();
        await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 4 }); await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(1600); }
      if (k === 2) await save(p, 'rule-book-question2');
      await press(k < 3 ? 'Next question' : 'Go on'); }
    await until(f, () => window.sky.step === 'asked'); await p.waitForTimeout(1500); await save(p, 'questions-end'); },
};

// plays level i from the moment its frame opens to the press on "Back to the town map"; prints its counts and the record
const ledger = (p) => p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('skyroutes.discovery.v1') || '{}').got) || {}));
const { driver, visit } = await import('../drone-playground/drive.mjs'), { DISCOVERIES: D } = await import('./rewards-data.js'), sumOf = (ids) => D.events.reduce((s, e) => s + (ids.includes(e.id) ? e.points : 0), 0);
// the ending (PART-2-PLAN.md section 7): from the night map with "Go on" to the three choices
async function ending(p) { const seg = async (name) => { await p.waitForFunction((q) => window.game.playing === 6 && window.game.frame && window.game.frame.src.includes('seg=' + q), name, { timeout: T }); return frameOf(p, 6); };
  await p.waitForFunction(() => window.game.playing < 0 && !window.game.arriving && !window.game.afterThirty && document.querySelector('#tray .btn'), null, { timeout: T }); await p.waitForTimeout(2500); await save(p, 'after-thirty'); shown++;
  fs.writeFileSync(path.resolve(here, out, 'state-after-5.json'), await p.evaluate(() => JSON.stringify(Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])))));   // the device's memory as the ending begins, for part2-check.mjs
  await p.click('#tray button:text-is("Go on")', { force: true });
  // the creative part (stage 2): the invitation, a tail and a top, one pad, a gift, a flight with a delivery, and the way out
  await p.waitForFunction(() => window.game.playing === window.game.PLAY, null, { timeout: T }); let g = null; await p.waitForFunction(() => { const q = document.querySelector('#hold iframe'); return q && q.contentWindow.playground && q.contentWindow.playground.first(); }, null, { timeout: T }); g = p.frames().find((q) => q.url().includes('/drone-playground/')); await p.waitForTimeout(2500); await save(p, 'playground-invitation'); shown++;
  const d = driver(p, g); await d.begin(); await d.pick('Ribbon'); await d.pick('Star'); await d.tab('pads'); await d.place(5); await d.tab('parcel'); await d.tool('Kite'); await p.waitForTimeout(1500); await save(p, 'playground-tools'); await visit(d, 5, { near: () => save(p, 'playground-flight') }); await p.waitForTimeout(3000); await save(p, 'playground-delivered'); const made = await d.world(); console.log('   the creative world: ' + JSON.stringify(made)); if (made.gifts.length !== 1) problems.push('no gift was delivered in the playground'); await d.leave();
  let c = await seg('debrief'); await LEVEL[6](p, c); await c.f.click('button:text-is("Go on")', { force: true, timeout: T });
  await p.waitForSelector('.ms-sheet', { timeout: T }); await p.waitForTimeout(3000); await save(p, 'reveal'); shown++;
  const stamp = sumOf(await ledger(p)) >= 75, tray = () => p.evaluate(() => [...document.querySelectorAll('#tray .btn')].map((b) => b.textContent.trim())); let words = await tray(); console.log('   reveal, buttons: ' + JSON.stringify(words));
  if (stamp !== words.includes('Go on')) problems.push('the reveal: stamp ' + stamp + ', buttons ' + words);
  if (stamp) { await p.click('#tray button:text-is("Go on")', { force: true }); await p.waitForTimeout(4000); await save(p, 'reveal-turned'); }
  await p.click('#tray button:text-is("Keep the postcard")', { force: true, timeout: T });
  c = await seg('farewell'); await LEVEL[6](p, c, 'farewell'); await c.f.click('button:text-is("Back to the town map")', { force: true, timeout: T });
  await p.waitForSelector('.ms-choices', { timeout: T }); await p.waitForTimeout(2500); await save(p, 'three-choices'); shown++; const ch = await p.evaluate(() => [...document.querySelectorAll('.ms-choices button')].filter((b) => b.offsetWidth).map((b) => b.textContent.trim())); console.log('   the three choices show: ' + JSON.stringify(ch)); if (!ch.includes('Continue Creating')) problems.push('"Continue Creating" is not offered');
  await p.click('.ms-choices button:text-is("My Discoveries")', { force: true }); await p.waitForTimeout(4000); await save(p, 'my-discoveries'); await p.keyboard.press('Escape'); const close = await p.evaluate(() => [...document.querySelectorAll('#tray .btn')].map((b) => b.textContent.trim())); console.log('   My Discoveries, buttons: ' + JSON.stringify(close)); for (let k = 0; k < 3 && !(await p.evaluate(() => { const s = document.querySelector('.ms-choices'); return s && s.style.visibility !== 'hidden'; })); k++) { await p.locator('#tray .btn').last().click({ force: true }); await p.waitForTimeout(2000); }
  await p.locator('.ms-choices button').last().click({ force: true }); await p.waitForTimeout(2500); await save(p, 'map-the-end');
  console.log('   the attempt and the rewards: ' + await p.evaluate(() => localStorage.getItem('skyroutes.attempt.v1') + ' ' + localStorage.getItem('skyroutes.rewards.v1')) + '; signs ' + JSON.stringify(await p.evaluate(() => window.game.why))); }

async function play(p, i, pos, run = LEVEL[i]) { const ctx = await frameOf(p, i); shotP = p; shotLevel = NAMES[pos - 1]; shotLast = ''; const t0 = Date.now(); await run(p, ctx);
  const c = await ctx.f.evaluate(() => window.sky.counts || null).catch(() => null); levelCounts.push([NAMES[pos - 1], c]);
  await save(p, `${NAMES[pos - 1]}-end`); console.log(`   ${NAMES[pos - 1]} took ${Math.round((Date.now() - t0) / 1000)} s on this machine; its counts ${JSON.stringify(c)}`);
  // the arrival of what the level added is held half-way for one picture (director's answer 6), then let go
  const k0 = await p.evaluate(() => { window.game.hold = true; window.game.halfway = false; return window.game.mapShown; });
  await ctx.f.click('button:text-is("Back to the town map")', { force: true, timeout: T }); console.log(`   record after ${NAMES[pos - 1]}: ${await record(p)}`); { const got = await ledger(p); console.log(`   discoveries of level ${i}: ${got.filter((d) => D.events.some((e) => e.id === d && e.level === i)).join(', ') || 'none'}; ${sumOf(got)} so far`); }
  const how = await p.waitForFunction((k) => (window.game.halfway ? 'held' : window.game.mapShown > k && !window.game.arriving ? 'none' : false), k0, { timeout: T }).then((h) => h.jsonValue());
  if (how === 'held') { await p.waitForTimeout(800); await save(p, `arrival-${NAMES[pos - 1]}`); } else console.log(`   no arrival after ${NAMES[pos - 1]} (nothing on the map changed)`);
  await p.evaluate(() => { window.game.hold = false; }); }

const t00 = Date.now();
const p = await openGame(from > 1 ? `map=${Math.max(...ORDER.slice(0, from - 1))}` : '');
if (from === 1) { await p.waitForSelector('.sh-offer, .world-title', { timeout: T }); if (await p.locator('.sh-offer').count()) { await p.waitForTimeout(1500); await p.locator('.sh-offer button').first().click(); } await p.waitForSelector('.world-title', { timeout: T }); await p.waitForTimeout(2500); await save(p, 'title'); shown = await p.evaluate(() => window.game.mapShown); await p.click('.world-start'); }
if (from === 7) await p.evaluate((ids) => localStorage.setItem('skyroutes.discovery.v1', JSON.stringify({ v: 1, got: Object.fromEntries(ids.map((d) => [d, 1])), card: 0, told: 0 })), D.events.map((e) => e.id).filter((d) => d !== 'pilot.adjust'));
if (from === 7) { await p.evaluate(() => { const r = JSON.parse(localStorage.getItem('skyroutes.rewards.v1')); r.stamp = true; localStorage.setItem('skyroutes.rewards.v1', JSON.stringify(r)); }); }
if (from > 1 && from < 7) { await mapShot(p, `before-${NAMES[from - 1]}`); }
for (let pos = from; pos <= to; pos++) { const i = ORDER[pos - 1]; if (pos === 7) { await ending(p); break; }
  if (pos > 1) await clickSign(p, i);
  await play(p, i, pos); if (pos < 6) await mapShot(p, `after-${NAMES[pos - 1]}`); }
const g = await p.evaluate(() => ({ counts: window.game.counts, played: window.game.played }));
// the whole game's four counts: presses that only move on and real decisions are added up over the map and every level; the longest wait and the
// time to the first possible action are the largest of any level and the map
const sum = (k) => levelCounts.reduce((s, [, c]) => s + ((c && c[k]) || 0), g.counts[k] || 0), most = (k) => Math.max(g.counts[k] || 0, ...levelCounts.map(([, c]) => (c && c[k]) || 0));
console.log(`whole game: moveOn ${sum('moveOn')}, decisions ${sum('decisions')}, longestWait ${most('longestWait')} s, firstAction ${most('firstAction')} s (map alone: ${JSON.stringify(g.counts)})`);
for (const [name, c] of levelCounts) console.log(`   ${name}: ${JSON.stringify(c)}`);
console.log(`levels played: ${JSON.stringify(g.played)}; the whole run took ${Math.round((Date.now() - t00) / 60000)} minutes on this machine`);

if (from === 8 || (from === 1 && to === 7)) { const all = sumOf(await ledger(p)); if (from === 1) { console.log(`   the whole play ends at ${all}`); if (all !== 90) problems.push(`the whole play ends at ${all} and not at 90`); }
  await p.waitForFunction(() => window.game.mapShown >= 1 && !window.game.arriving && window.game.playing < 0, null, { timeout: T }); shown = await p.evaluate(() => window.game.mapShown);   // the ending with the creative play shows the map a different number of times
  // Landing Pads again from the map: the pads go to 1, 3 and 7 and are kept; the map must show the pad moved
  await clickSign(p, 2); await play(p, 2, 2, (q, ctx) => LEVEL[2](q, ctx, [[1, 3, 7]])); await mapShot(p, 'after-landing-pads-again');
  const pads = await p.evaluate(() => JSON.parse(localStorage.getItem('skyroutes.v1')).pads); console.log(`   pads after playing again: ${JSON.stringify(pads)} ${JSON.stringify(pads) === '[1,3,7]' ? '(right)' : '(NOT 1, 3 and 7)'}`); const shownPads = await p.evaluate(() => window.game.padsShown()); console.log(`   pads on the map: ${JSON.stringify(shownPads)} ${JSON.stringify(shownPads) === '[1,3,7]' ? '(the newest choice)' : '(NOT the newest choice)'}`);
  for (const [i, pos, name, read] of [[3, 4, 'sky-rules', () => [JSON.stringify(window.game.newest()), localStorage.getItem('skyroutes.v1').match(/"rules":\{[^}]*\}[^}]*\}/)?.[0]]], [4, 5, 'make-way', () => [JSON.stringify(window.game.newest()), JSON.parse(localStorage.getItem('skyroutes.v1')).way.path, JSON.parse(localStorage.getItem('skyroutes.v1')).fleet.way]]]) {
    await clickSign(p, i); await play(p, i, pos, (q, ctx) => LEVEL[i](q, ctx, true)); await mapShot(p, `after-${name}-again`);
    console.log(`   after ${name} again, newest and record: ${JSON.stringify(await p.evaluate(read))}`); }
  await p.close();
  // a sign that is not open, clicked in a game where only the opening has been played
  const q = await openGame('map=0'); shown = 0; await mapShot(q, 'only-the-opening-played'); // the sign's words stay 3 seconds, and a picture can take longer than that on this machine, so for this picture only a wait of 3 seconds is made a minute
  await q.evaluate(() => { const st = window.setTimeout; window.setTimeout = (fn, ms, ...a) => st(fn, ms === 3000 ? 60000 : ms, ...a); });
  await clickSign(q, 4); await q.waitForTimeout(700);
  console.log('   Florence after the locked sign:', await q.evaluate(() => document.body.innerText.includes('First play Sky Rules.') ? 'First play Sky Rules.' : 'NOT SAID'));
  await save(q, 'map-locked-sign-clicked');
  await q.close();
  // the pointer rested on the nurse, in a fresh page so that the locked sign's words (kept a minute above) are not in the picture
  const n = await openGame('map=0'); await n.waitForFunction(() => window.game.mapShown >= 1 && !window.game.arriving && window.game.playing < 0, null, { timeout: T }); await n.waitForTimeout(1500);
  const [x, y] = await n.evaluate(() => window.game.personSpot('nurse')); await n.mouse.move(x, y, { steps: 6 }); await n.waitForTimeout(800); await save(n, 'map-pointer-on-the-nurse');
  console.log('   words of the nurse:', await n.evaluate(() => [...document.querySelectorAll('.plate.speech')].filter((e) => e.style.display !== 'none').map((e) => `${e.textContent} (${['under', 'right', 'left'].find((c) => e.classList.contains(c)) || 'above'})`).join(' | ')));
  await n.close();
} else await p.close();

// the contact sheet: every picture of this run, small, in order
const files = fs.readdirSync(path.resolve(here, out)).filter((f) => /^\d\d-.*\.jpg$/.test(f)).sort();
const sheet = await browser.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.resolve(here, out, f)).toString('base64')}"><figcaption style="padding:3px 2px">${f}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(500); await sheet.screenshot({ path: path.resolve(here, out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log(`${out}/sheet.jpg`);
console.log(`page errors: ${errors}`); console.log(problems.length ? `problems: ${problems.length}\n   ${problems.join('\n   ')}` : 'every word on the game\'s own page whole and 14 px or more, and no sign covers anything');
await browser.close(); srv.close(); process.exit(errors ? 1 : 0);
