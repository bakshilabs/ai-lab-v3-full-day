// Plays the whole of Power City with the real mouse: it reads where things are on the screen (the game's window.game.targets(), each level's own
// window.pc and the elements of the level's page) and then moves, presses and releases the mouse at those pixel positions. It never calls a
// function of the game or of a level to make anything happen.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --from 0 --to 0      the opening, from a fresh start
//   ... --from 1 --to 1, --from 2 --to 2, ... --from 6 --to 6     (one level a run, each well under nine minutes; run them one after another)
//   --back            goes back into finished levels from the map (the opening with a new colour, Battery Boss left half-way, Demand Detective again)
//   --careless        a careless child on the map and in the levels' frames (pictures/careless/)
//   --records         the map with a full record, an empty record and one with a level skipped, at four sizes (pictures/records/)
//   --sizes           the first screen of every level inside the game at four sizes (pictures/sizes/)
//   --speed 2         passes ?speed=2 to the levels (for the live evenings of Grid Balancer)
//   --plain           leaves the glow out, which is quicker on a machine without a graphics card
//   --gap 600         leaves that many milliseconds free between two drawings, so that presses are not held back on a slow machine (as in creative-play.mjs);
//                     the long drags then also take fewer steps
//   --sheet           makes the contact sheets again from the pictures already saved
// The device memory (localStorage) is carried from one run to the next in pictures/state.json, with the counts so far.
// Port 8838, with its own web server that it stops at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(here, '../../..');   // SITE_ROOT: serve the built site (games/ecotown/dist/eco-town) instead of docs/redesign
const PORT = +process.env.PORT || 8838, args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; }, has = (k) => args.includes(k);
const SLOW = +process.env.SLOW || 1;   // SLOW: multiplies every waiting limit of this script, for a slow machine with software 3D (for example SLOW=20)
const FROM = +opt('--from', 0), TO = +opt('--to', FROM), SPEEDQ = opt('--speed', ''), BACK = has('--back'), CARELESS = has('--careless'), RECORDS = has('--records'), SIZES = has('--sizes'), SHEET = has('--sheet'), GAP = +opt('--gap', 0);
// --size 1024x768: the size of the window for an ordinary run (1280 by 720 when not given). --proof: a few extra pictures that PROUD-PLAN.md's
// round 1 asks for (the last second of the ride, the day cards while they can be chosen, Battery Boss as Florence's second sentence arrives, a
// lightning strike in each window of Blackout Challenge, the close view of the jars, the debrief board two seconds after it settles)
const SIZE = opt('--size', '1280x720').split('x').map(Number), PROOF = has('--proof');
// The routes of the release check (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md section 7) that the flags above do not cover, added 14 Dec 2026:
//   --alt             (route D) with --from/--to, plays the other choices: mint and the signs in the other order in the opening, and the first days, the first
//                     day and the first plan kept in levels 1 to 3. Run it in its own pictures folder (PICS_SUB=alternates), with the levels in the other
//                     order: --from 0 --to 0 --alt, then 2, then 1, then 3 to 6 one at a time
//   --mistakes        (route C) levels 1 to 5, each opened by itself from the map's ready-made record with no discoveries yet, on the straight route's own
//                     first try (the weaker plan), its "Try another" and the better plan; checks which discoveries were awarded and that none came twice
//   --questions       (route F) the three questions inside the game, four times: with the hint, with another answer first, with two other answers (Florence
//                     shows the answer she meant), and skipped (to the farewell); every state measured by ../../debrief/one-sheet-check.mjs (pictures/questions/)
// (27 Dec 2026, PART-2-PLAN.md stage 1) Blackout Challenge now leads into the ending: --from 6 --to 6 goes on from there through the Mission Debrief, the three
// questions, the reveal with the stamp and the turned postcard, and the lantern and the five towns, to the city map. The older route --closings is gone, because
// the fact card it checked is gone; part2-check.mjs checks the endings.
//   --careless-whole  (careless.mjs) with --from/--to: the whole game by a child who only clicks through: the first days, day and plan are kept, the evenings are
//                     left alone once they have begun, nobody is asked to wait in the storm, and the questions are skipped. It must end with a whole reveal without a stamp
const CWHOLE = has('--careless-whole'), ALT = CWHOLE || has('--alt'), MISTAKES = has('--mistakes'), QUESTIONS = has('--questions');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (process.env.SITE_ROOT && !q.url.startsWith('/api/')) console.log('MISSING FILE', q.url); r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = SHEET ? null : await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const GAME = `http://localhost:${PORT}/concepts/power-city/game/index.html`, PICS = path.join(here, 'pictures', process.env.PICS_SUB || ''), PLAY = path.join(PICS, 'play'), STATE = path.join(PICS, 'state.json');   // PICS_SUB: a folder under pictures/ for this run's pictures and state (for example built-site)
fs.mkdirSync(PLAY, { recursive: true });
const NAMES = ['0-opening', '1-demand-detective', '2-weather-watch', '3-battery-boss', '4-grid-balancer', '5-blackout-challenge', '6-closing'];
const problems = [], T0 = Date.now(), log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a);
const fail = (m) => { problems.push(m); console.log('FAIL', m); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- the state carried between runs --------------------------------------------------------------------------------------------------------
let state = { storage: {}, levels: {}, plateClicks: 0, arrivals: [] };
const fresh = FROM === 0 && !BACK && !CARELESS && !RECORDS && !SIZES && !SHEET && !MISTAKES && !QUESTIONS;
if (!fresh && !RECORDS && !SIZES && !SHEET && !CARELESS && !MISTAKES && !QUESTIONS) { try { state = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (e) { fail('no pictures/state.json: run the earlier parts first'); } }
if (fresh) for (const f of fs.readdirSync(PLAY)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(PLAY, f));
const saveState = async (page) => { state.storage = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; }); fs.writeFileSync(STATE, JSON.stringify(state, null, 1)); };
let OUT = PLAY, shotN = fs.readdirSync(PLAY).filter((f) => /^\d{3}-/.test(f)).length;

// ---- words: none cut, none past the window, none smaller than 14 pixels; and nothing yellow that cannot be clicked ---------------------------------
const WORDS = () => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.chip, .trial, .say, .step, .btn, button, .plate')) { const st = getComputedStyle(el), r = el.getBoundingClientRect();
    if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity < 0.05 || !r.width || !el.textContent.trim() || el.closest('[hidden]') || el.closest('.away')) continue;
    if (el.classList.contains('plate') && (r.right < 0 || r.left > vw || r.bottom < 0 || r.top > vh)) continue;
    const t = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), px = parseFloat(st.fontSize); if (px < 14) bad.push(`"${t}" is ${px} px`);
    if (r.left < -1 || r.right > vw + 1 || r.bottom > vh + 1 || r.top < -1) bad.push(`"${t}" goes past the window`);
    if (!el.classList.contains('plate') && el.scrollWidth > el.clientWidth + 2 && st.overflow !== 'visible') bad.push(`"${t}" is cut`);
    const m = st.backgroundColor.match(/\d+/g); if (m) { const [R, G, B] = m.map(Number); if (R > 220 && G > 190 && B < 120 && !(el.tagName === 'BUTTON' || st.cursor === 'pointer')) bad.push(`"${t}" is yellow but cannot be clicked`); } }
  const sy = document.querySelector('.say'); if (sy && sy.getBoundingClientRect().width && getComputedStyle(sy).visibility !== 'hidden' && !sy.closest('.asleep') && !(window.game && window.game.playing >= 0) && !sy.textContent.trim()) bad.push("Florence's box is empty");
  return bad; };
const frameOf = (page) => page.frames().find((f) => f !== page.mainFrame() && /\/levels\//.test(f.url())) || null;
async function checkWords(page, name) { const bad = await page.evaluate(WORDS).catch(() => []); const fr = frameOf(page); if (fr && (await page.evaluate(() => window.game && window.game.playing >= 0))) bad.push(...(await fr.evaluate(WORDS).catch(() => [])).map((b) => `in the level: ${b}`));
  for (const b of new Set(bad)) fail(`${name}: ${b}`);
  // owner, 8 Dec 2026: at most one thing on a screen has the turning outline, and the placeholder note is shown nowhere
  const NEXT = () => ({ next: [...document.querySelectorAll('[data-press="next"]')].filter((e) => { const r = e.getBoundingClientRect(), st = getComputedStyle(e); return r.width > 2 && st.visibility !== 'hidden' && +st.opacity > 0.05; }).map((e) => (e.textContent.trim() || e.getAttribute('aria-label') || e.className).replace(/\s+/g, ' ').slice(0, 30)),
    note: [...document.querySelectorAll('.trial, #label')].some((e) => e.getBoundingClientRect().width > 0 && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden') });
  const a = await page.evaluate(NEXT).catch(() => ({ next: [], note: false })), b = fr ? await fr.evaluate(NEXT).catch(() => ({ next: [], note: false })) : { next: [], note: false };
  const all = [...a.next, ...b.next]; nextLog.push(`${name}: ${all.length ? all.join(' / ') : 'none'}`); if (all.length > 1) fail(`${name}: ${all.length} things are "next": ${all.join(' / ')}`); if (a.note || b.note) fail(`${name}: the placeholder note shows`); }
const nextLog = [];
async function shot(page, name, words = true) { shotN++; const f = path.join(OUT, `${String(shotN).padStart(3, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); log('picture', path.relative(here, f)); if (words) await checkWords(page, name); }

// ---- the frame of the level being played, and the mouse in it -----------------------------------------------------------------------------
async function level(page, i) { const t0 = Date.now(); for (;;) { const f = frameOf(page); if (f && f.url().includes(NAMES[i])) { try { if (await f.evaluate(() => !!(window.pc && window.pc.ready))) break; } catch (e) { /* loading */ } }
    if (Date.now() - t0 > 120000 * SLOW) throw new Error(`level ${i} did not open`); await sleep(250); }
  const f = frameOf(page), box = await (await page.$('#hold iframe')).boundingBox(); return { f, ox: box.x, oy: box.y }; }
function hand(page, L) {
  const H = {
    f: L.f, mouse: page.mouse,
    E: (fn, a) => L.f.evaluate(fn, a),
    at: (xy) => (xy ? [xy[0] + L.ox, xy[1] + L.oy] : null),                    // a point in the level's own pixels, on the page
    pc: async (fn, a) => H.at(await L.f.evaluate(fn, a)),                       // a point that the level's window.pc gives, on the page
    async box(sel) { const l = L.f.locator(sel).first(); if (!(await l.count())) return null; if (!(await l.isVisible().catch(() => false))) return null; const b = await l.boundingBox({ timeout: 3000 * SLOW }).catch(() => null); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; },
    async move(xy, steps = 8) { await page.mouse.move(xy[0], xy[1], { steps }); },
    async click(xy, why = 'a place') { if (!xy) throw new Error(`no place on the screen for ${why}`); await page.mouse.move(xy[0] - 24, xy[1] - 10, { steps: 3 }); await page.mouse.move(xy[0], xy[1], { steps: 6 }); await sleep(90); await page.mouse.down(); await sleep(70); await page.mouse.up(); },
    // (15 Dec 2026) on a slow machine the box can be missed while the page is busy drawing: looked for again for up to 15 seconds (times SLOW)
    async wbox(sel, ms = 15000) { let xy = await H.box(sel); for (const t0 = Date.now(); !xy && Date.now() - t0 < ms * SLOW;) { await sleep(250); xy = await H.box(sel); } return xy; },
    async sel(sel, why) { const xy = await H.wbox(sel); if (!xy) throw new Error(`nothing visible for ${why || sel}`); await H.click(xy, why || sel); },
    async press(words) { const loc = L.f.locator(`button:visible:text-is("${words}")`).first(); await loc.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(550); const b = await loc.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], words); },
    async drag(from, to, steps = 26, pause = 16) { await page.mouse.move(from[0], from[1], { steps: 4 }); await sleep(60); await page.mouse.down(); for (let k = 1; k <= steps; k++) { await page.mouse.move(from[0] + (to[0] - from[0]) * k / steps, from[1] + (to[1] - from[1]) * k / steps); await sleep(pause); } await sleep(140); await page.mouse.up(); await sleep(450); },
    until: (fn, a, ms = 90000) => L.f.waitForFunction(fn, a, { timeout: ms * SLOW }),
    // (backlog plan, 14 Dec 2026) the shared instruction pages (../../instruct/instruct.js), a held sentence's one "Next" (hold), and a level's own "Next":
    // presses the first one that is in sight, as a child would, and gives true; on a try-it page with nothing else to press it presses "Show me"
    async insOnce(why = 'the pages') { const xy = await H.box(INS); if (xy) { const w = await L.f.locator(INS).first().textContent().catch(() => ''); await sleep(450); await H.click(xy, `${why}: ${(w || '').trim()}`); log(`  pressed "${(w || '').trim()}" (${why})`); await sleep(650); return true; }
      const sm = await H.box('[data-instruct="showme"]:visible'); if (sm) { await H.click(sm, `${why}: Show me`); log(`  pressed "Show me" (${why})`); await sleep(4000); return true; } return false; },
    // waits up to `appear` seconds for such a button, then presses through until none is left
    async insAll(why, appear = 20) { const t0 = Date.now(); while (!(await H.box(INS)) && !(await H.box('[data-instruct="showme"]:visible'))) { if (Date.now() - t0 > appear * 1000 * SLOW) return false; await sleep(250); }
      for (let k = 0; k < 12; k++) { if (!(await H.insOnce(why))) return true; await sleep(300); } return true; },
    // waits for a step of the level; while it waits it presses through any instruction page, held sentence or the level's own "Next". A step counts
    // as reached only when no run of pages is showing over it
    async step(st, ms = 90000) { const want = [].concat(st), end = Date.now() + ms * SLOW; let now = '';
      for (;;) { const s = await L.f.evaluate((w) => ({ at: w.includes(window.pc.step), step: String(window.pc.step), ins: !!document.body.dataset.instruct }), want).catch(() => null);
        if (s) { now = s.step; if (s.at && !s.ins) return; } if (Date.now() > end) throw new Error(`the level did not reach the step ${want.join(' or ')} (it is at ${now})`);
        if (!(await H.insOnce(`on the way to ${want.join(' or ')}`))) await sleep(300); } },
  };
  return H; }

// the buttons of the shared instruction pages, of a held sentence (hold) and a level's own "Next"
const INS = '[data-instruct="next"]:visible, [data-instruct="last"]:visible, [data-instruct="hold"]:visible, button:visible:text-is("Next")';

// ---- the city map ---------------------------------------------------------------------------------------------------------------------------
const G = (page) => page.evaluate(() => window.game.targets());
// Owner, 8 Dec 2026: no drop-down list. Over a level the round map button is given by the game as "City map"; on the map, "Music on", "Start a new
// game" and "AI Lab start page" are small buttons. Gives the control's place by its words, or null
async function cornerAt(page, words) { const t = await G(page); return t[words] || null; }
async function mapReady(page) { await page.waitForFunction(() => window.game && window.game.playing < 0 && !window.game.busy && !window.game.arriving, null, { timeout: 60000 * SLOW }); await sleep(800); }
async function clickPlate(page, i, name) { await mapReady(page); const t = await G(page); const xy = t[`plate${i}`]; if (!xy) throw new Error(`no plate ${i} on the map`);
  await page.mouse.move(xy[0], xy[1], { steps: 12 }); await sleep(450); await shot(page, `map-${name}-plate-under-the-pointer`); await page.mouse.down(); await sleep(70); await page.mouse.up(); state.plateClicks++;
  return level(page, i); }
async function chip(L, i) { const c = await L.f.evaluate(() => ({ n: (document.getElementById('chipN') || {}).textContent, t: (document.getElementById('chipT') || {}).textContent, l: (document.getElementById('chipL') || {}).textContent }));
  if (String(c.n).trim() !== '6') fail(`level ${i}: the corner chip shows "${c.n}" "${c.t}" "${c.l}"`); else log(`chip: ${c.n} ${c.t} ${c.l}`); }
const counts = async (L, i) => { const c = await L.f.evaluate(() => ({ ...(window.pc.counts || {}) })); state.levels[i] = { ...c }; log(`counts ${NAMES[i]}`, JSON.stringify(c)); };
// back to the map by the level's own last button, then the arrival: a picture while the new light arrives, and one when it has come
async function home(page, H, i) { if (i === 5) { // "Keep this night" leads into the ending: the light arrives with no plates, and then the closing's first half opens
    await page.evaluate(() => { window.game.hold = true; }); await H.press('Back to the city map'); await page.waitForFunction(() => window.game.halfway, null, { timeout: 30000 * SLOW }); await shot(page, 'map-after-5-blackout-challenge-before-the-ending', false);
    if (await page.evaluate(() => [...document.querySelectorAll('.plate.pcp')].some((p) => getComputedStyle(p).visibility !== 'hidden' && p.getBoundingClientRect().width))) fail('a plate shows while the ending runs'); await page.evaluate(() => { window.game.hold = false; }); await islandPart(page); await level(page, 6); await sleep(1500); return; }
  const words = i === 0 ? 'Go to the city map' : 'Back to the city map'; const t0 = Date.now();
  if (i === 6) { const b = await H.box('button[data-go="back"]'); await H.click(b, words); } else await H.press(words);
  await page.waitForFunction(() => window.game.playing < 0, null, { timeout: 20000 * SLOW }); await sleep(1500); await shot(page, `map-after-${NAMES[i]}-the-light-arrives`, false);
  // (28 Dec 2026) a finished city shows the three choices over the map, and "Go to the map" gives the map back
  if (i === 6) { const go = page.locator('.ms-finished button', { hasText: 'Go to the map' }).first(); await go.waitFor({ state: 'visible', timeout: 30000 * SLOW }).catch(() => fail('the finished game has no three choices')); await sleep(2500); await shot(page, 'the-three-choices', false); await go.click(); }
  await page.waitForFunction(() => !window.game.arriving && !window.game.busy, null, { timeout: 30000 * SLOW }); const a = await page.evaluate(() => window.game.lastArrival);
  state.arrivals.push([i, a]); log(`arrival took ${(+a).toFixed(1)} s (the whole return ${((Date.now() - t0) / 1000).toFixed(1)} s)`); await sleep(900); await shot(page, `map-after-${NAMES[i]}`);
  log('Florence on the map:', await page.evaluate(() => window.game.say())); log('plates:', JSON.stringify(await page.evaluate(() => window.game.plateState()))); }

// (28 Dec 2026, PART-2-PLAN.md stage 2) the ending begins with the island: the invitation, six things put down, night, a storm, the jetty and the leave button.
// A child who only clicks through leaves it at once. An ending that was left before goes on without it
async function islandPart(page) { const at = () => page.frames().find((f) => /power-city\/island\/|6-closing/.test(f.url())); for (const t = Date.now(); !at() && Date.now() - t < 60000 * SLOW;) await sleep(200); const f = at(); if (!f) { fail('nothing opened in the ending'); return; } if (!f.url().includes('/island/')) return;
  await f.waitForFunction(() => window.island && window.island.ready, null, { timeout: 120000 * SLOW }); const press = async (s) => { const l = f.locator(s).first(); await l.waitFor({ state: 'visible', timeout: 60000 * SLOW }); const b = await l.boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await sleep(60); await page.mouse.up(); await sleep(400); };
  await sleep(1500); await shot(page, 'the-island-invitation', false); await press('#tray .btn'); await f.waitForFunction(() => window.island.phase === 'build', null, { timeout: 60000 * SLOW }); await sleep(800);
  if (!CWHOLE) { for (const [tab, tool, c, r] of [['places', 'house', 5, 6], ['places', 'park', 7, 6], ['places', 'wheel', 9, 6], ['lights', 'lanterns', 7, 7], ['power', 'turbine', 2, 3], ['power', 'hotrock', 9, 5]]) { await press(`.tabs [data-tab="${tab}"]`); await press(`.tools [data-tool="${tool}"]`); const [x, y] = await f.evaluate(([a, b]) => window.island.square(a, b, 0), [c, r]); await page.mouse.move(x, y); await page.mouse.down(); await sleep(60); await page.mouse.up(); await sleep(400); await press(`.tools [data-tool="${tool}"]`).catch(() => {}); }
    const n = await f.evaluate(() => window.island.read().things.length); if (n !== 17) fail(`the island holds ${n} things, not 17`); await shot(page, 'the-island-six-things', false); await press('.tabs [data-tab="sky"]'); await press('.skies [data-sky="night"]'); await sleep(2500); await shot(page, 'the-island-at-night', false); await press('.skies [data-sky="wind3"]'); await sleep(1200); await shot(page, 'the-island-in-a-storm', false); await press('.skies [data-sky="wind1"]');
    await press('.visit'); await f.waitForFunction(() => window.island.view === 'jetty' && !window.island.moving, null, { timeout: 60000 * SLOW }); await sleep(3000); await shot(page, 'the-island-from-the-jetty', false); }
  await press('.leave'); }

// ---- the seven levels, each on its brief's sample path (the same path as the level's own play.mjs) ----------------------------------------------
const PATH = {
  async 0(page, L, H, o = {}) { // the opening fills the whole page (o.alt: route D, mint and the signs in the other order)
    const where = (n) => H.pc((q) => window.pc.where(q), n);
    // (backlog plan section 3) a new game opens on the title beat: press its Start, then the arrival over the world map plays to its end
    const start = await H.wbox('.world-start', 60000); if (start)   // (15 Dec 2026) waited for: a slow page draws it late
      { await shot(page, 'opening-title-beat'); await H.click(start, 'Start'); }
    await H.until(() => !window.pc.arrive() || window.pc.arrive().over, null, 120000); await sleep(800);
    await shot(page, 'opening-world-map');
    await H.click(await where('tram'), 'the tram'); await H.until(() => window.pc.T >= 12); await shot(page, 'opening-the-ride');
    if (PROOF) { await H.until(() => window.pc.T >= 25.9); await shot(page, 'proof-the-last-second-of-the-ride'); }
    { const go = await H.wbox('.brief-go', 120000); if (!go) fail('the mission briefing did not show'); else { await sleep(900); await shot(page, 'opening-the-mission-briefing'); await H.click(go, 'the briefing card'); } }
    await H.until(() => window.pc.step === 'welcome' && window.pc.ready && !document.querySelector('.brief-go'), null, 120000); await sleep(1500); await shot(page, 'opening-amara-and-the-lanterns');
    if (o.alt) { await H.click(await where('lantern-mint'), 'Mint'); await H.step('switch'); await sleep(1500); await shot(page, 'opening-mint-chosen'); }
    else { await H.click(await where('lantern-sky'), 'Sky blue'); await H.step('switch'); await sleep(1500); await shot(page, 'opening-sky-blue-chosen'); }
    for (const k of o.alt ? ['wheel', 'stadium', 'glasshouses', 'shops', 'trams', 'homes'] : ['homes', 'trams', 'shops', 'glasshouses', 'stadium', 'wheel']) { await H.click(await where(`sign-${k}`), k); await sleep(2200); }
    await shot(page, 'opening-everything-on');
    if (PROOF) { await sleep(5200); await shot(page, 'proof-opening-the-lit-city-from-above'); }   // PROUD-PLAN round 2, item 2: in the camera's 4-second hold over the city
    // (backlog plan section 9.6) the job comes as two pages: after the camera's hold over the city and the Forecaster's unveiling, the first page waits
    // for "Next" (the level stands at the step "job" until then), and the second page has "Go to the city map"
    await H.until(() => { const b = document.querySelector('[data-instruct="last"], [data-instruct="next"]'); return !!(b && b.offsetWidth); }, null, 60000); await sleep(1500); await shot(page, 'opening-the-forecaster');
    await H.sel('[data-instruct="last"], [data-instruct="next"]', 'Next on the job page'); await H.step('end', 60000); await sleep(1500); await shot(page, 'opening-the-job-page-two'); },
  async 1(page, L, H, o = {}) { await sleep(1200); await shot(page, 'demand-opens');
    // (backlog plan section 9) the street's page waits for "Next" before the bead can be dragged; after all 24 lanterns are lit the level shows its own
    // "Next", and after the third flag Florence's sentence waits for one "Next" (both are pressed by H.step)
    await H.insAll('Demand Detective, the first page', 20); await sleep(600);
    const bead = async (toHour, steps = 120) => { if (GAP) steps = Math.ceil(steps / 4); const b = await H.box('#bead'), rr = await L.f.locator('#rail').boundingBox(); const tx = rr.x + rr.width * toHour / 24; await page.mouse.move(b[0], b[1], { steps: 4 }); await page.mouse.down(); for (let k = 1; k <= steps; k++) { await page.mouse.move(b[0] + (tx - b[0]) * k / steps, b[1]); await sleep(16); } await page.mouse.up(); await sleep(400); };
    const lantern = (i) => H.pc((k) => window.pc.lantern(k), i), place = (n) => H.box(`.pring[aria-label="${n}"]`);
    if (PROOF) { await bead(7.0, 40); await sleep(900); await shot(page, 'proof-demand-7am-people-in-windows'); }   // PROUD-PLAN round 2, item 6
    await bead(19.2, 160); await sleep(600); await shot(page, 'demand-dragged-to-the-evening'); await bead(23.9, 40); await bead(0.5, 60); await sleep(500); await shot(page, 'demand-all-lanterns-lit'); await H.step('flags'); await sleep(700);
    await H.click(await lantern(7), 'lantern 7'); await H.step('ask'); await sleep(1200); await H.click(await place('The homes'), 'the homes'); await sleep(900);
    await H.click(await lantern(16), 'lantern 16'); await H.step('ask'); await sleep(1200); await H.click(await place('The tram stop'), 'the tram stop'); await sleep(900);
    await H.click(await lantern(19), 'lantern 19'); await H.step('ask'); await sleep(1200); await H.click(await place('The homes'), 'the homes'); await sleep(900); await shot(page, 'demand-three-flags');
    await H.step('cards'); await sleep(1800); if (PROOF) await shot(page, 'proof-demand-choosing-days'); const card = async (k) => { await H.click(await H.box(`.day[data-day="${k}"]`), k); await sleep(300); await H.click(await H.box('.trayplate'), 'the tray'); await sleep(500); };
    await H.drag(await H.box('.day[data-day="thursday"]'), await H.box('.trayplate'), 24); await card('sunday'); await H.step('guess'); await sleep(2600); await shot(page, 'demand-the-pale-guess');
    await H.press('Test the guess on a real Friday'); await H.step('keep', 60000); await sleep(800); await shot(page, 'demand-first-result');
    // (route D, --alt) the first days are kept, without a second try
    if (o.alt) { await H.press('Keep these days'); await sleep(1500); await shot(page, 'demand-kept-the-first-days'); return; }
    await H.press('Try other days'); await H.step('cards'); await sleep(900); await card('monday'); await card('thursday'); await H.step('guess'); await sleep(2600);
    await H.press('Test the guess on a real Friday'); await H.step('keep', 60000); await sleep(800); await shot(page, 'demand-second-result');
    await H.press('Keep these days'); await sleep(1500); await shot(page, 'demand-kept'); },
  async 2(page, L, H, o = {}) { await sleep(1200); await shot(page, 'weather-opens');
    const sayIs = (w) => L.f.waitForFunction((x) => document.getElementById('say').innerText.includes(x), w, { timeout: 60000 * SLOW });
    const cloudTo = async (n, steps = 30) => H.drag(await H.pc(() => window.pc.cloudRing()), await H.pc((x) => window.pc.cloudRingFor(x), n), steps);
    const windTo = async (i, steps = 24) => H.drag(await H.pc(() => window.pc.windRing()), await H.pc((k) => window.pc.stop(k), i), steps);
    const dayNight = async () => { await H.click(await H.pc(() => window.pc.dayNight()), 'day and night'); await sleep(1400); };
    // (backlog plan section 9.2) page 1 waits for "Next"; page 2 turns into the list of three things at the first change of the sky. The list's own
    // "Next" comes when all three are ticked, and the first sky-cards page waits for "Next" (H.step presses both)
    await H.insAll('Weather Watch, the first page', 20); await H.until(() => window.pc.step === 'play0' || window.pc.step === 'play', null, 30000); await sleep(600);
    await cloudTo('over', 40); await sleep(700); await sayIs('Find a sky that fills all ten jars.'); await shot(page, 'weather-the-list-of-three-things'); await cloudTo('clear', 30); await windTo(2); await sleep(900); await shot(page, 'weather-ten-jars');
    await dayNight(); await windTo(0); await sleep(900); await shot(page, 'weather-no-jars-at-night');
    await dayNight(); await windTo(3, 30); await sleep(2600); await shot(page, 'weather-storm-by-day-all-ticked');
    await H.step('cards', 60000); await sleep(2600); await shot(page, 'weather-four-sky-cards');
    const rack = async (card, n) => H.click(await H.box(n === 0 ? `.rack[data-card="${card}"] .base` : `.rack[data-card="${card}"] .j[data-n="${n}"]`), `rack ${card}`);
    for (const [k, n] of [8, 6, 5, 4].entries()) { await rack(k, n); await sleep(250); } await sleep(700); await H.press('Let tomorrow come');
    await H.step('keep', 60000); await sleep(900); await shot(page, 'weather-first-result');
    if (o.alt) { await H.press('Keep this day'); await sleep(1500); await shot(page, 'weather-kept-the-first-day'); return; }   // (route D, --alt)
    await H.press('Try another day'); await H.step('cards'); await sleep(2600); for (const [k, n] of [7, 5, 8, 1].entries()) { await rack(k, n); await sleep(250); } await sleep(700); await H.press('Let tomorrow come');
    await H.step('keep', 60000); await sleep(900); await shot(page, 'weather-second-result'); await H.press('Keep this day'); await sleep(1500); await shot(page, 'weather-kept'); },
  async 3(page, L, H, o = {}) {
    if (PROOF) { await L.f.waitForFunction(() => document.querySelectorAll('#say p').length >= 2, null, { timeout: 20000, polling: 'raf' }).catch(() => log('  the second sentence did not come in 20 s'));
      await shot(page, 'proof-battery-second-sentence-arrives'); }
    await sleep(2600); await shot(page, 'battery-the-jar-hall');
    // (backlog plan section 6.2) the practice "Try the jars first" and the plan's pages, played as the level's own play.mjs does: "Next" on every page,
    // the window with the yellow ring when a page asks for it, and "Show me" on the page that asks for a plate to be moved, until the hanging step stands
    { let shown = false; for (let k = 0; ; k++) { if (await H.E(() => window.pc.step === 'hang' && !document.body.dataset.instruct)) break; if (k > 80) throw new Error('the practice did not end');
        if (!shown && (await H.E(() => window.pc.step === 'practice'))) { await sleep(600); await shot(page, 'battery-the-practice'); shown = true; }
        const nx = await H.box('[data-instruct="next"]:visible, [data-instruct="last"]:visible'), pt = nx ? null : await H.box('.panel.ptry'), sm = nx || pt ? null : await H.box('[data-instruct="showme"]:visible'), b = nx || pt || sm;
        log(`  practice ${k}: step ${await H.E(() => `${window.pc.step} ${document.body.dataset.instruct || ''} "${(document.getElementById('say') || {}).innerText || ''}"`.replace(/\s+/g, ' ').slice(0, 90))}; pressing ${nx ? 'Next' : pt ? 'the window' : sm ? 'Show me' : 'nothing'}`);
        if (b) await H.click(b, 'the practice'); await sleep(900); } }
    await sleep(800); await shot(page, 'battery-ready-to-hang-the-jobs');
    // (15 Dec 2026) on a slow page the plates and hooks are still gliding to their places when the pages end: a place is read only once it has stood still
    const still = async (sel) => { let a = await H.wbox(sel); for (let k = 0; k < 40; k++) { await sleep(400); const b = await H.wbox(sel); if (a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) return b; a = b; } return a; };
    const plate = (j) => still(`.job[data-job="${j}"]`), hook = (i) => still(`.hook[data-i="${i}"]`);
    // a drag is tried again (up to three times, as a child would) only when the plate did not land on its hook; the level's window.pc.hooks() is read, never changed
    const hang = async (j, i, how = 'drag') => { for (let n = 0; n < 3; n++) { if (how === 'click') { await H.click(await plate(j), j); await sleep(500); await H.click(await hook(i), `hook ${i}`); } else await H.drag(await plate(j), await hook(i), 30);
        if (await H.until((x) => window.pc.hooks()[x[0]] === x[1], [j, i], 8000).then(() => true, () => false)) return; log(`  ${j} did not land on hook ${i}; again`); } throw new Error(`${j} could not be hung on hook ${i}`); };
    // (15 Dec 2026) the water tower goes first: "Show me" on the plan's first page hangs it on hook 3 (9:00 to 12:00), the trams' hook in the sample plan
    await hang('water', 5); await sleep(400); await hang('trams', 3); await hang('glasshouses', 4, 'click'); await sleep(700); await shot(page, 'battery-three-jobs-hung');
    await H.press('Run the day'); await sleep(7000); await shot(page, 'battery-the-day-runs'); await H.step('choose', 60000); await sleep(800); await shot(page, 'battery-first-result');
    if (o.alt) { await H.press('Keep this plan'); await sleep(1500); await shot(page, 'battery-kept-the-first-plan'); return; }   // (route D, --alt)
    await H.press('Change the plan'); await H.step('hang'); await sleep(900); await hang('water', 7); await sleep(500);
    await H.press('Run the day'); await H.step('choose', 60000); await sleep(800); await shot(page, 'battery-second-result'); await H.press('Keep this plan'); await sleep(1500); await shot(page, 'battery-kept'); },
  async 4(page, L, H, o = {}) { await sleep(3600); await shot(page, 'balance-opens');
    const ring = (n) => H.sel(`.ring[data-thing="${n}"]`, n), tap = (t) => H.sel(`.tapb[data-tap="${t}"]`, t), act = (a) => (['lamps', 'wheel', 'signs'].includes(a) ? ring(a) : tap(a));
    const waitT = (t) => H.until((x) => (pc.step === 'run' && pc.state().t >= x) || !['hold', 'starting', 'run'].includes(pc.step) || (x <= 0 && pc.step !== 'starting'), t, 300000);
    const WAY = [[0, 'lamps'], [0, 'fill'], [12, 'rest'], [24, 'lamps'], [24, 'pour'], [48, 'rest'], [60, 'lamps'], [60, 'signs']];
    // (backlog plan section 7.2) the worked example, done as its pages ask, as the level's own play.mjs does: "Next", the lamps on, "Next", the tap to
    // "Fill the jars", "Next", and after the sun goes down pour from the jars; then the aim's pages and "Start the evening"
    const insNext = async (why) => { await H.until(() => [...document.querySelectorAll('[data-instruct="next"], [data-instruct="last"]')].some((b) => b.offsetWidth), null, 120000); await sleep(500); await H.sel('[data-instruct="next"]:visible, [data-instruct="last"]:visible', why); await sleep(500); };
    const sayIs = (w, ms = 120000) => H.until((x) => (typeof pc.say === 'function' ? pc.say() : document.getElementById('say').innerText).startsWith(x), w, ms);
    await insNext('the example, page 1'); await ring('lamps'); await sleep(900); await shot(page, 'balance-example-lamps-on');
    await insNext('the example, page 2'); await tap('fill'); await sleep(1200);
    await insNext('the example, page 3'); await sayIs('More is being used'); await shot(page, 'balance-example-the-sun-goes-down');
    await tap('pour'); await sayIs('The balance is level again.', 60000);
    await insNext('the example, page 4'); await insNext('the example, page 5'); await sleep(400); await shot(page, 'balance-the-aim'); await insNext('Start the evening'); await H.step(['run', 'hold', 'starting'], 60000);
    await ring('lamps'); await sleep(700); await tap('fill'); await sleep(1400);
    if (o.careless) { const say = async (w) => { const l = L.f.locator('button', { hasText: w }).first(); await l.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(500); const b = await l.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], w); };
      for (const w of ['Play the evening with the forecast', 'Try the parade evening', 'Keep my steadiest evening']) { await H.step('choose', 300000); await sleep(600); await shot(page, 'balance-an-evening-left-alone'); await say(w); if (w.startsWith('Keep')) break; await H.insAll('the pages', 20); await H.step(['run', 'hold', 'starting'], 60000); await sleep(300); await ring('lamps'); await sleep(700); if ((await L.f.evaluate(() => pc.step)) === 'hold') await tap('fill'); }
      await sleep(1500); await shot(page, 'balance-kept'); return; }
    for (const [t, a] of WAY.slice(2)) { await waitT(t + 3); await act(a); await sleep(120); if (t === 24 && a === 'pour') { await sleep(900); await shot(page, 'balance-pouring-from-the-jars'); } }
    await H.step('choose', 300000); await sleep(600); await shot(page, 'balance-first-result');
    const pressText = async (w) => { const loc = L.f.locator('button', { hasText: w }).first(); await loc.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(500); const b = await loc.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], w); };
    // (backlog plan section 9.4) the forecast's pages come first; their last button starts the evening
    await pressText('Play the evening with the forecast'); await H.insAll('the forecast pages', 20); await H.step(['run', 'hold', 'starting'], 60000); await sleep(300);
    for (const [t, a] of WAY) { if (t === 48) { await waitT(37); await shot(page, 'balance-with-the-ribbon'); } await waitT(t); await act(a); await sleep(120); }
    await H.step('choose', 300000); await sleep(600); await shot(page, 'balance-second-result');
    // the parade evening is part of the level's path (director, 7 Dec 2026): "Keep my steadiest evening" appears only after it
    const PARADE = [[0, 'lamps'], [24, 'lamps'], [48, 'pour'], [60, 'rest'], [60, 'lamps']];
    await pressText('Try the parade evening'); await H.insAll('the parade page', 20); await H.step(['run', 'hold', 'starting'], 60000); await sleep(300);
    for (const [t, a] of PARADE) { if (t === 48) { await waitT(40); await shot(page, 'balance-the-parade-evening'); } await waitT(t); await act(a); await sleep(120); }
    await H.step('choose', 300000); await sleep(600); await shot(page, 'balance-parade-result'); await pressText('Keep my steadiest evening'); await sleep(1500); await shot(page, 'balance-kept'); },
  async 5(page, L, H, o = {}) { await sleep(1500); await shot(page, 'blackout-the-watch-room');
    const ring = async (p, ms = 10000) => { const b = await H.wbox(`.ring[data-place="${p}"]`, ms); if (!b) { log('  no ring', p); return false; } await H.click(b, p); await sleep(500); return true; };
    const turnTo = async (side) => { await H.press(side === 'west' ? 'Look out of the west window' : 'Look out of the east window'); await H.until((s) => window.pc.view === s && window.pc.cam === 'window', side, 30000); await sleep(500); };
    // (backlog plan sections 8.2 and 8.3) two pages with "Next"; the third page asks the places (a try-it page). After it come the practice ("Try this
    // part", then "Next"), the aim's two pages and "Begin the night": H.step('differences') below presses through them, as the level's own play.mjs does
    for (let k = 0; k < 2; k++) { await H.until(() => [...document.querySelectorAll('[data-instruct="next"], [data-instruct="last"]')].some((b) => b.offsetWidth), null, 60000); await sleep(500); await H.sel('[data-instruct="next"]:visible, [data-instruct="last"]:visible', `Next on page ${k + 1}`); await sleep(700); }
    await H.until(() => document.body.dataset.instruct === 'try', null, 30000); await sleep(800); await shot(page, 'blackout-which-places-could-wait');
    await ring('trams'); await ring('glasshouses'); await ring('water'); await turnTo('west'); await ring('hospital'); await ring('homes'); await turnTo('east'); await ring('wheel'); await sleep(800); await shot(page, 'blackout-asked-the-places');
    await H.step(['practice', 'prdone', 'aim', 'part0', 'flicker', 'differences'], 60000);
    // (--proof) a picture during a lightning strike: the wall of the Watch Room carries the class "strike" for the length of each flash
    const strike = async (name) => { if (!PROOF) return; try { await L.f.waitForFunction(() => !!document.querySelector('.wall.strike'), null, { timeout: 30000, polling: 'raf' }); await shot(page, name, false); } catch (e) { log(`  no strike seen in 30 s for ${name}`); } };
    await H.step('differences', 120000); await sleep(900); await strike('proof-blackout-strike-east'); await H.press('Show the guess'); await sleep(900); await shot(page, 'blackout-the-pale-guess');
    await ring('glasshouses'); await ring('stadium'); await sleep(600); await turnTo('west'); if (PROOF) await shot(page, 'proof-blackout-west-with-the-guess'); await strike('proof-blackout-strike-west'); await ring('turbines'); await sleep(500);
    await H.step('newguess'); await sleep(600); await turnTo('east'); const fb = await H.box('.fcb'); await H.click(fb, 'Ask the Forecaster again');
    await H.step('decide', 60000); await sleep(700); if (!o.careless) for (const k of ['trams', 'glasshouses', 'wheel', 'stadium']) await ring(k); await shot(page, o.careless ? 'blackout-nobody-waits' : 'blackout-four-places-wait');
    await H.press('Let the night go on'); await H.step('gauge', 120000); await sleep(900); await shot(page, 'blackout-the-gauge-says-10');
    await H.click(await H.wbox('.gring'), 'the gauge'); await H.step('jars'); await sleep(800); if (PROOF) { await sleep(700); await shot(page, 'proof-blackout-the-jars-close'); } const J = await L.f.evaluate(() => window.pc.jars);
    if (J > 0) await H.click(await H.wbox(`.ring[data-jar="${J - 1}"]`), 'the last jar that glows'); else await H.click(await H.wbox('.noneplate'), 'no jars'); await sleep(600);
    await H.step('decide', 60000); await sleep(900); await H.press('Let the night go on'); await H.step('decide', 120000); await sleep(800);
    if (!o.careless) await ring('trams'); await H.press('Let the night go on'); await H.step('dawn', 120000); await sleep(600); await shot(page, 'blackout-first-light');
    // as the level's own sample path: the glasshouses and the Big Wheel, and then the level cuts to the tram stop and shows its result by itself.
    // Rings are looked for again only while the level is still at first light, because once the result opens they go away mid-click.
    const atDawn = () => L.f.evaluate(() => window.pc.step === 'dawn');
    await ring('glasshouses'); await sleep(500); if (await atDawn()) await ring('wheel', 2000);
    for (let n = 0; n < 2 && (await H.until(() => window.pc.step !== 'dawn', null, 25000).then(() => false, () => true)); n++)
      for (const side of ['east', 'west']) { if (!(await atDawn())) break; if ((await L.f.evaluate(() => window.pc.view)) !== side) await turnTo(side);
        for (const k of ['glasshouses', 'wheel', 'trams', 'hospital', 'homes', 'stadium', 'water']) if ((await atDawn()) && (await H.box(`.ring[data-place="${k}"]`))) await ring(k, 2000); }
    await H.step('choose', 120000); await sleep(800); await shot(page, 'blackout-the-strip-of-the-night'); await H.press('Keep this night'); await sleep(1500); await shot(page, 'blackout-kept'); },
  // the ending (PART-2-PLAN.md section 7.2): the closing's first half, the rewards over the lit city, and its second half
  async 6(page, L, H, o = {}) { await H.step('reasons'); await sleep(600); await shot(page, 'closing-the-ribbon');
    const sel = async (s) => { const loc = L.f.locator(s.startsWith('.ring') ? `${s}:not(.gone)` : s).first(); await loc.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(200); const b = await loc.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], s); };
    await sleep(3000); for (const id of ['evening', 'stadium', 'gauge']) { await sel(`.ring[data-reason="${id}"]`); await sleep(3700); } await shot(page, 'closing-three-places-opened');
    // the Mission Debrief: a card enlarged and closed, then Florence's three questions (the first answered as she meant, the second with another answer first)
    // (backlog plan section 9) Florence's sentence before the Mission Debrief now waits on one "Next"
    await H.until(() => document.querySelector('[data-instruct="hold"]'), null, 60000); await sleep(600); await shot(page, 'closing-the-hold-before-the-debrief'); await sel('[data-instruct="hold"]');
    await H.step('debrief', 60000); await sleep(1200); await shot(page, 'closing-mission-debrief');
    if (PROOF) { await page.mouse.move(6, SIZE[1] - 6, { steps: 4 }); await sleep(2000); await shot(page, 'proof-debrief-board-settled'); }
    await sel('.dq-card[data-card="battery"], .dq-card:not(.is-empty)'); await sleep(700); await shot(page, 'closing-debrief-card-enlarged'); await H.click(await H.box('.dq-big'), 'the enlarged card'); await sleep(500);
    await H.press("Florence's three questions"); await H.step('q1'); await sleep(900); await shot(page, 'closing-question-1');
    if (o.careless) await H.press('Skip the questions'); else {
    const ans = async (k) => { await sel(`.dq-answers .dq-ans:nth-child(${k + 1})`); await sleep(900); };
    // (14 Dec 2026) question 2 has two forms, chosen from the child's night, and the answer meant differs between them; since 12 Dec there is no
    // "Try again": after another answer the other answers stay pressable. So each question is answered in the order given, one answer after another,
    // until Florence shows the answer she meant (after two other answers she shows it herself). The first answers are the ones the record keeps
    const meantShown = () => H.E(() => { const q = [...document.querySelectorAll('.dq-q')].pop(); return !!(q && q.querySelector('.dq-ans.is-meant')); });
    const answerUntilMeant = async (order, name) => { const first = order[0]; for (const [n, k] of order.entries()) { if (await meantShown()) break;
        const ok = await H.E((i) => { const q = [...document.querySelectorAll('.dq-q')].pop(), b = q && q.querySelectorAll('.dq-answers .dq-ans')[i]; return !!(b && !b.disabled && b.offsetWidth); }, k); if (!ok) continue;
        await ans(k); if (n === 0 && !(await meantShown())) { await sleep(600); await shot(page, `${name}-another-answer`); } }
      await sleep(1500); if (!(await meantShown())) fail(`${name}: Florence did not show the answer she meant`); await shot(page, `${name}-answered`); return first; };
    const firsts = [];
    // (10 Dec 2026, QUIZ-RETHINK.md) question 1: the third answer is the one meant; question 2: another answer first (the third is never the one meant)
    firsts.push(await answerUntilMeant([2, 0, 1], 'closing-question-1')); await H.press('Next question'); await H.step('q2'); await sleep(900); await shot(page, 'closing-question-2');
    firsts.push(await answerUntilMeant([2, 0, 1], 'closing-question-2')); await H.press('Next question');
    await H.step('q3'); await sleep(900); await shot(page, 'closing-question-3'); firsts.push(await answerUntilMeant([1, 0, 2], 'closing-question-3')); await H.press('Go on');
    const quiz = await L.f.evaluate(() => { try { return JSON.parse(localStorage.getItem('powercity.v1')).quiz; } catch (e) { return null; } }); log('quiz kept:', JSON.stringify(quiz)); if (JSON.stringify(quiz) !== JSON.stringify(firsts)) fail(`the first answers kept are ${JSON.stringify(quiz)}, not ${JSON.stringify(firsts)}`); }
    await reveals(page); L = await level(page, 6); H = hand(page, L);
    await H.step('lantern', 60000); await sleep(1500); await shot(page, 'closing-the-lantern'); await sel('.ring[data-thing="lantern"]'); await H.step('towns', 60000); await sleep(1200); await shot(page, 'closing-five-towns');
    for (const id of ['ecoTown', 'clockTower', 'skyTower', 'redBarn', 'rangerStation']) { await sel(`.ring[data-town="${id}"]`); await sleep(4400); }
    await H.step('sixDone', 60000); await L.f.locator('button[data-go="map"]').waitFor({ state: 'visible' }); await sleep(800); await shot(page, 'closing-six-towns-alight');
    await sleep(2000); await sel('button[data-go="map"]'); await H.step('map', 60000); await L.f.locator('button[data-go="back"]').waitFor({ state: 'visible' }); await sleep(1500); await shot(page, 'closing-the-world-map'); return { L, H }; },
};
// the reveal over the lit city map: the postcard, the badge, and the stamp when 75 or more of the ledger was found; it is left with "Keep the postcard"
async function reveals(page) { await page.waitForSelector('.ms-sheet', { timeout: 120000 * SLOW }); await sleep(3500); const got = await page.evaluate(async () => { const { DISCOVERIES } = await import('../city/discoveries.js'), g = JSON.parse(localStorage.getItem('powercity.discovery.v1') || '{"got":{}}').got; return DISCOVERIES.events.reduce((n, e) => n + (g[e.id] ? e.points : 0), 0); });
  const look = () => page.evaluate(() => { const vis = (e) => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return r.width > 1 && s.visibility !== 'hidden' && +s.opacity > 0.05; }, sh = document.querySelector('.ms-sheet').getBoundingClientRect();
    return { over: [...document.querySelectorAll('.plate.pcp, #corner .btn, .view .press-corner-btn')].filter(vis).length, out: sh.left < 0 || sh.top < 0 || sh.right > innerWidth || sh.bottom > innerHeight, pics: [...document.querySelectorAll('.ms-sheet img')].filter((i) => !i.complete || !i.naturalWidth).length, say: document.getElementById('say').innerText.trim(), tray: [...document.querySelectorAll('#tray .btn')].map((e) => e.textContent.trim()), words: document.querySelector('.ms-sheet').innerText.replace(/\s+/g, ' ') }; });
  const good = (v, w) => { if (v.over) fail(`${w}: ${v.over} of the map's own things show over the sheet`); if (v.out) fail(`${w}: the sheet goes past the window`); if (v.pics) fail(`${w}: a picture is missing`); };
  const press = async (w) => { const l = page.locator('#tray .btn', { hasText: w }).first(); await l.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(400); const b = await l.boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 }); await page.mouse.down(); await sleep(60); await page.mouse.up(); };
  if (CWHOLE && got > 35) fail(`the careless path earned ${got} of 100, more than 35`); if (!CWHOLE && !ALT && FROM < 6 && got < 85) fail(`the sample path earned ${got} of 100, less than 85`);
  let v = await look(); good(v, 'the reveal'); await shot(page, 'the-reveal', false); log(`the reveal with ${got} of 100 found: ${v.tray.join(' / ')} | ${v.words}`);
  if (got >= 75) { if (!v.tray.includes('Go on')) fail('the stamp was earned and the reveal has no "Go on"'); else { await press('Go on'); await sleep(6000); v = await look(); good(v, 'the turned postcard'); await shot(page, 'the-reveal-turned', false); log(`turned: ${v.words}`); if (!/The Power Beneath Your Feet/.test(v.words)) fail('the turned postcard does not show the fact'); } }
  else if (/stamp/i.test(v.words) || v.tray.includes('Go on')) fail('a stamp is named although it was not earned');
  await press('Keep the postcard'); }

// ---- a run of the game: open the page, play levels FROM to TO, keep the state ------------------------------------------------------------------
// --voice: the page is given the pretend voice of the read-aloud checks, so that the speaker buttons show in the pictures
async function openGame(query = '', storage = null, size = [1280, 720]) { const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] } });
  if (GAP) await ctx.addInitScript((gap) => { const raf = window.requestAnimationFrame.bind(window); let list = [], on = false, n = 0; const run = (t) => { const l = list; list = []; on = false; for (const [, cb] of l) cb(t); if (list.length) go(); }, go = () => { if (on) return; on = true; setTimeout(() => raf(run), gap); }; window.requestAnimationFrame = (cb) => { list.push([++n, cb]); go(); return n; }; window.cancelAnimationFrame = (id) => { list = list.filter((q) => q[0] !== id); }; }, GAP);
  if (has('--voice')) { const v = await import('../../explorer/speak/serve.mjs'); await ctx.addInitScript(v.pretend, { voices: v.VOICES, ms: 600, late: 0 }); } const page = await ctx.newPage(); page.setDefaultTimeout(30000 * SLOW);
  page.on('pageerror', (e) => fail(`page error: ${e.message} ${(e.stack || '').split('\n').slice(1, 4).join(' | ')}`)); page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) fail(`console error: ${m.text().slice(0, 200)}`); });
  await page.addInitScript((s) => { try { if (!sessionStorage.getItem('pc-loaded') && window.top === window) { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); sessionStorage.setItem('pc-loaded', '1'); } } catch (e) { /* none */ } }, storage || {});
  await page.goto(`${GAME}?${has('--plain') ? 'plain=1' : 'fx=on'}${SPEEDQ ? `&speed=${SPEEDQ}` : ''}${query}`); await page.waitForFunction(() => window.game, null, { timeout: 60000 * SLOW }); return { ctx, page }; }
async function sheetOf(dir, to, cols = 6) { const files = fs.readdirSync(dir).filter((f) => /\.jpg$/.test(f) && !/sheet/.test(f)).sort(); if (!files.length) return; const W = 376;
  const pg = await (browser || await chromium.launch()).newPage({ viewport: { width: cols * (W + 6) + 6, height: 400 } });
  await pg.setContent(`<body style="margin:0;background:#1f2a44;font:600 13px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(${cols},${W}px);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:${W}px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption style="padding:2px">${f.replace('.jpg', '')}</figcaption></figure>`).join('')}</div></body>`);
  await sleep(800); await pg.screenshot({ path: to, type: 'jpeg', quality: 78, fullPage: true }); await pg.close(); log(`sheet: ${path.relative(here, to)} with ${files.length} pictures`); }

// ---- the routes C, F and G of the release check (BACKLOG-4-6-SHARED-PLAN.md section 7), 14 Dec 2026 ------------------------------------------------
// the question sheet of the shared debrief code (../../debrief/debrief.js): the last .dq-q is the question on show; its answers are .dq-ans; "Give me a hint" is
// .dq-hint and "Skip the questions" .dq-skip in the band; the way on is .dq-on ("Next question" or "Go on"); Florence's words stand on the sheet in .dq-fb.is-on;
// the answer she meant carries .is-meant once it is shown (after it is pressed, or after two other answers)
const QSTATE = () => { const q = [...document.querySelectorAll('.dq-q')].pop(); if (!q) return null; const a = [...q.querySelectorAll('.dq-answers .dq-ans')];
  const fb = q.querySelector('.dq-fb.is-on'), vis = (b) => b.offsetWidth > 0 && getComputedStyle(b).visibility !== 'hidden';
  return { ask: ((q.querySelector('.dq-ask') || {}).innerText || '').replace(/\s+/g, ' ').trim(), n: a.length, meant: a.findIndex((b) => b.classList.contains('is-meant')), open: a.map((b) => !b.disabled && vis(b)),
    said: fb ? fb.innerText.replace(/\s+/g, ' ').trim() : '', on: [...document.querySelectorAll('.dq-on')].filter(vis).map((b) => b.textContent.trim()), skip: [...document.querySelectorAll('.dq-skip')].some(vis), hint: [...document.querySelectorAll('.dq-hint')].some(vis) }; };
// the mouse in the level's frame, by selector, with no help from the game's own hand() (the three games' hands differ)
const qbox = async (L, sel) => { const l = L.f.locator(sel).first(); if (!(await l.count().catch(() => 0))) return null; if (!(await l.isVisible().catch(() => false))) return null; const b = await l.boundingBox().catch(() => null); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; };
const qclick = async (page, xy, why) => { if (!xy) throw new Error(`no place on the screen for ${why}`); await page.mouse.move(xy[0] - 20, xy[1] - 8, { steps: 3 }); await page.mouse.move(xy[0], xy[1], { steps: 6 }); await sleep(120); await page.mouse.down(); await sleep(70); await page.mouse.up(); };
const qsel = async (page, L, sel, why) => { const l = L.f.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(300); await qclick(page, await qbox(L, sel), why || sel); };
const qwait = (L, fn, ms = 60000) => L.f.waitForFunction(fn, null, { timeout: ms * SLOW });
async function sheetMeasure(L, name) { try { const { measureSheet } = await import('../../debrief/one-sheet-check.mjs'); const m = await measureSheet(L.f); for (const b of m.bad) fail(`${name}: ${b}`); } catch (e) { fail(`${name}: the sheet could not be measured (${e.message.split('\n')[0]})`); } }
// one question in one of the four states; meant is the number of the answer Florence means when it is known (learnt in the first pass), or -1
async function oneQuestion(page, L, mode, meant, name) {
  const Q = () => L.f.evaluate(QSTATE), ansSel = (k) => `.dq-q >> nth=-1 >> .dq-answers .dq-ans >> nth=${k}`;
  const press = async (k) => { const xy = await qbox(L, ansSel(k)); if (!xy) throw new Error(`${name}: answer ${k + 1} is not on the screen`); await qclick(page, xy, `answer ${k + 1}`); await sleep(1100); };
  await qwait(L, () => { const q = [...document.querySelectorAll('.dq-q')].pop(); return !!(q && q.querySelectorAll('.dq-ans').length && [...document.querySelectorAll('.dq-skip')].some((b) => b.offsetWidth)); }); await sleep(1200);
  let q = await Q(); log(`${name}: "${q.ask}"`); await shot(page, `${name}-asked`); await sheetMeasure(L, `${name} asked`); if (!q.skip || !q.hint) fail(`${name}: the band does not hold "Skip the questions" and "Give me a hint"`);
  const others = [...Array(q.n).keys()].filter((k) => k !== meant);
  if (mode === 'hint') { await qsel(page, L, '.dq-hint', 'Give me a hint'); await sleep(1200); q = await Q(); log(`  the hint: ${q.said}`); if (!q.said) fail(`${name}: "Give me a hint" showed no words on the sheet`); await shot(page, `${name}-the-hint`); await sheetMeasure(L, `${name} hint`);
    for (let k = 0; k < q.n && (await Q()).meant < 0; k++) await press(meant >= 0 ? meant : k); }
  else if (mode === 'other') { if (meant < 0) throw new Error(`${name}: the answer meant is not known (run the hint pass first)`); await press(others[0]); q = await Q(); log(`  after another answer: ${q.said}`);
    if (q.meant >= 0) fail(`${name}: after one other answer the answer meant is already shown`); if (!q.said) fail(`${name}: no hint on the sheet after another answer`); if (!q.open[meant]) fail(`${name}: after another answer the answer meant cannot be pressed`);
    await shot(page, `${name}-another-answer`); await sheetMeasure(L, `${name} another answer`); await press(meant); }
  else if (mode === 'two') { if (meant < 0) throw new Error(`${name}: the answer meant is not known (run the hint pass first)`); await press(others[0]); await press(others[1]); await sleep(1500); q = await Q();
    if (q.meant !== meant) fail(`${name}: after two other answers Florence did not show answer ${meant + 1} (it shows ${q.meant + 1})`); log(`  after two other answers: ${q.said}`); }
  await sleep(1200); q = await Q(); if (q.meant < 0) fail(`${name}: the answer meant was never shown`); await shot(page, `${name}-the-answer-meant`); await sheetMeasure(L, `${name} answer meant`);
  if (!q.on.length) fail(`${name}: no way on after the answer meant`); log(`  the way on: ${q.on.join(' / ')}`);
  const learnt = q.meant; await qsel(page, L, '.dq-on:visible', q.on[0] || 'the way on'); await sleep(900); return learnt; }

// (route B) a careless child on the shared instruction pages (../../instruct/instruct.js): "Back" is pressed once on every page that has it, then "Next"
// again, so that every page is seen twice; a try-it page is passed with "Show me". Gives the number of presses of "Back"
async function pagesWithBack(page, L, why, appear = 30) { const on = () => L.f.evaluate(() => !!document.body.dataset.instruct).catch(() => false), t0 = Date.now();
  while (!(await on())) { if (Date.now() - t0 > appear * 1000 * SLOW) { log(`no instruction pages in ${why}`); return 0; } await sleep(250); }
  let at = 0, backs = 0; const backed = new Set(), t1 = Date.now();
  for (;;) { if (!(await on())) break; if (Date.now() - t1 > 180000 * SLOW) throw new Error(`the instruction pages of ${why} did not end`);
    const back = await qbox(L, '[data-instruct="back"]:visible'), next = await qbox(L, '[data-instruct="next"]:visible, [data-instruct="last"]:visible'), show = await qbox(L, '[data-instruct="showme"]:visible');
    if (back && !backed.has(at)) { backed.add(at); await qclick(page, back, `${why}: Back`); backs++; at--; await sleep(900); if (backs === 1) await shot(page, `${why.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-a-page-back`); continue; }
    if (next) { await qclick(page, next, `${why}: Next`); at++; await sleep(900); continue; }
    if (show) { await qclick(page, show, `${why}: Show me`); await sleep(4500); continue; }
    await sleep(300); }
  log(`${why}: "Back" pressed ${backs} times on the instruction pages`); if (!backs) log(`  (no page of ${why} offered "Back")`); return backs; }
// route F: the four passes. open(size) gives { ctx, page, L } with the first question on its way; farewell(L) gives true once the level has gone on to its
// farewell after "Skip the questions"; quizOf(page, L) reads the answers kept in the record
async function questionsRoute({ open, farewell, quizOf }) {
  OUT = path.join(PICS, 'questions'); fs.mkdirSync(OUT, { recursive: true }); shotN = 0; let meant = [];
  for (const mode of ['hint', 'other', 'two', 'skip']) { const { ctx, page, L } = await open(SIZE); log(`questions, the pass "${mode}" at ${SIZE.join('x')}`);
    try { if (mode === 'skip') { await qwait(L, () => [...document.querySelectorAll('.dq-skip')].some((b) => b.offsetWidth)); await sleep(1200); await shot(page, 'skip-question-1-asked');
        await qsel(page, L, '.dq-skip', 'Skip the questions'); await qwait(L, farewell, 120000).catch(() => fail('"Skip the questions" did not lead to the farewell')); await sleep(1500); await shot(page, 'skip-the-farewell');
        if (await L.f.evaluate(() => !!document.querySelector('.dq-q:not([hidden])') && [...document.querySelectorAll('.dq-ans')].some((b) => b.offsetWidth))) fail('after "Skip the questions" a question still shows');
        log('the record keeps after skipping:', JSON.stringify(await quizOf(page, L))); }
      else { const got = []; for (let k = 0; k < 3; k++) { if (!(await L.f.evaluate(() => [...document.querySelectorAll('.dq-q')].length > 0))) break;
          const before = await L.f.evaluate(() => document.querySelectorAll('.dq-q').length);
          got[k] = await oneQuestion(page, L, mode, mode === 'hint' ? -1 : (meant[k] ?? -1), `${mode}-q${k + 1}`);
          // the next question, or the end of the questions
          const t0 = Date.now(); while (Date.now() - t0 < 20000 * SLOW) { const s = await L.f.evaluate((b) => { const q = [...document.querySelectorAll('.dq-q')].pop(); return { more: document.querySelectorAll('.dq-q').length > b || (q && q.querySelector('.dq-ans:not([disabled])') && !q.querySelector('.is-meant')), gone: !q || !q.offsetWidth }; }, before); if (s.more || s.gone) break; await sleep(300); }
          if (await L.f.evaluate(() => { const q = [...document.querySelectorAll('.dq-q')].pop(); return !q || !q.offsetWidth; })) break; }
        if (mode === 'hint') { meant = got; log('the answers Florence means:', meant.map((m) => m + 1).join(', ')); }
        await sleep(2500); await shot(page, `${mode}-after-the-questions`); log(`the record keeps after the pass "${mode}":`, JSON.stringify(await quizOf(page, L))); } }
    catch (e) { fail(`questions "${mode}": ${e.message.split('\n')[0]}`); await shot(page, `${mode}-stopped`, false); }
    await ctx.close(); } }

const SIZESET = [[1280, 720], [1366, 768], [1920, 1080], [1024, 768]];
try {
  if (SHEET) { /* only the sheets, below */ }
  else if (RECORDS) { // the map with a full record, an empty record and one with a level skipped, at four sizes
    OUT = path.join(PICS, 'records'); fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) fs.unlinkSync(path.join(OUT, f)); shotN = 0;
    const FULL = { colour: 'violet', done: [0, 1, 2, 3, 4, 5, 6], demand: { flags: [8, 12, 18], days: ['Monday', 'Thursday'], fit: 'loose' }, weather: { days: [{ day: 1, said: [9, 7, 2, 1], real: [8, 6, 3, 2] }], kept: 0 },
      battery: { jobs: { trams: 2, glasshouses: 3, water: 6 }, wasted: 2, engine: 1, end: 7 }, balance: { runs: [{ level: 2 }, { level: 6 }], kept: 1 }, night: { waits: [{ trams: true, stadium: true }], engineUsed: true } };
    const SKIPPED = { colour: 'mint', done: [0, 1, 3] }, EMPTYISH = { done: [0] };
    for (const [w, h] of SIZESET) for (const [name, rec] of [['full', FULL], ['skipped', SKIPPED], ['opening-only-no-colour', EMPTYISH]]) {
      const { ctx, page } = await openGame('', { 'powercity.v1': JSON.stringify(rec) }, [w, h]); await mapReady(page); await sleep(1500);
      const c = await page.evaluate(() => window.game.clash); for (const x of c) fail(`${w}x${h} ${name}: a plate touches ${x}`);
      const t = await G(page); for (const [k, xy] of Object.entries(t)) { if (k === 'alive' || !xy) continue; if (xy[0] < 0 || xy[0] > w || xy[1] < 0 || xy[1] > h) fail(`${w}x${h} ${name}: ${k} is off the screen`); }
      await shot(page, `${name}-${w}x${h}`); log(name, w, h, JSON.stringify(await page.evaluate(() => window.game.plateState())), await page.evaluate(() => window.game.say()));
      if (name === 'skipped' && w === 1280) { // a locked plate, clicked: it rocks and Florence says why for three seconds
        // with Demand Detective and Battery Boss played but not Weather Watch, the locked plates are Blackout Challenge (5) and Lights On (6); plates 2 and 4 are open
        const xy = (await G(page)).plate5; await page.mouse.move(xy[0], xy[1], { steps: 8 }); await sleep(300); await page.mouse.down(); await sleep(60); await page.mouse.up(); await sleep(400);
        const xy4 = (await G(page)).plate6; await page.mouse.move(xy4[0], xy4[1], { steps: 8 }); await page.mouse.down(); await sleep(60); await page.mouse.up(); await sleep(300); await shot(page, 'skipped-a-locked-plate-clicked'); log('Florence:', await page.evaluate(() => window.game.say())); }
      await ctx.close(); }
    // a truly empty record: a new game opens the opening, whole page, with no bar
    { const { ctx, page } = await openGame('', {}, [1280, 720]); const L = await level(page, 0); await sleep(1500); await shot(page, 'empty-record-opens-the-opening'); log('bar shown:', await page.evaluate(() => !document.querySelector('#play').classList.contains('whole'))); await ctx.close(); }
  } else if (SIZES) { // the first screen of every level inside the game at four sizes
    OUT = path.join(PICS, 'sizes'); fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) fs.unlinkSync(path.join(OUT, f)); shotN = 0;
    for (const [w, h] of SIZESET) { for (let i = 1; i <= 6; i++) { const { ctx, page } = await openGame(`&step=${i}`, {}, [w, h]); const L = await level(page, i); await sleep(i === 6 ? 5000 : 3000); await chip(L, i);
        const bar = await page.evaluate(() => [...document.querySelectorAll('#play .press-corner-btn')].map((b) => { const r = b.getBoundingClientRect(); return r.right <= innerWidth && r.bottom <= innerHeight && r.width > 0; }));
        if (!bar.length || bar.some((x) => !x)) fail(`${w}x${h} level ${i}: the corner button is missing or off the screen`); await shot(page, `level${i}-${w}x${h}`); await ctx.close(); } log(`${w}x${h} checked`); }
  } else if (BACK) { // back into finished levels from the map
    const { ctx, page } = await openGame('', state.storage); await mapReady(page); await shot(page, 'back-the-map-at-the-start');
    // the opening again: the ride is skipped, and violet is chosen; the map must show violet at once
    { const L = await clickPlate(page, 0, 'back-opening'); const H = hand(page, L); await chip(L, 0); await shot(page, 'back-opening-second-time');
      const skip = await H.box('button:text-is("Skip the ride")'); if (skip) await H.click(skip, 'Skip the ride'); else fail('the second opening did not offer "Skip the ride"');
      await H.until(() => window.pc.step === 'welcome' && window.pc.ready, null, 120000); await sleep(1200); await H.click(await H.pc((q) => window.pc.where(q), 'lantern-violet'), 'violet'); await H.step('switch'); await sleep(1200);
      for (const k of ['wheel', 'stadium', 'glasshouses', 'shops', 'trams', 'homes']) { await H.click(await H.pc((q) => window.pc.where(q), `sign-${k}`), k); await sleep(1500); }
      await H.step('end', 60000); await sleep(1200); await home(page, H, 0); const col = JSON.parse(await page.evaluate(() => window.game.record())).colour; if (col !== 'violet') fail(`the map's record shows ${col}, not violet`); }
    // Battery Boss again, left half-way through by the "City map" button: the record and the map must not change
    { const before = await page.evaluate(() => window.game.record()); const L = await clickPlate(page, 3, 'back-battery'); const H = hand(page, L); await chip(L, 3); await sleep(2500);
      // (14 Dec 2026) the level now begins in the jar hall with the practice and the plan's pages (the skip when it is offered): pressed through, as in
      // PATH[3], until the jobs can be hung
      for (let k = 0; ; k++) { if (await H.E(() => window.pc.step === 'hang' && !document.body.dataset.instruct)) break; if (k > 80) throw new Error('Battery Boss again: the practice did not end');
        const b = (await H.box('[data-instruct="skip"]:visible')) || (await H.box('[data-instruct="next"]:visible, [data-instruct="last"]:visible')) || (await H.box('.panel.ptry')) || (await H.box('[data-instruct="showme"]:visible'));
        if (b) await H.click(b, 'the practice, again'); await sleep(900); }
      await sleep(800);
      await H.drag(await H.box('.job[data-job="trams"]'), await H.box('.hook[data-i="0"]')); await sleep(500); await shot(page, 'back-battery-half-way');
      const cm = await cornerAt(page, 'City map'); if (!cm) throw new Error('no "City map" in the corner button'); await page.mouse.move(cm[0], cm[1], { steps: 10 }); await sleep(200); await page.mouse.down(); await sleep(70); await page.mouse.up();
      await mapReady(page); await shot(page, 'back-map-after-leaving-battery-half-way'); const after = await page.evaluate(() => window.game.record()); if (JSON.parse(before).battery && JSON.stringify(JSON.parse(before).battery.jobs) !== JSON.stringify(JSON.parse(after).battery.jobs)) fail('leaving Battery Boss half-way changed the kept plan'); }
    // Demand Detective again, all the way through
    { const L = await clickPlate(page, 1, 'back-demand'); const H = hand(page, L); await chip(L, 1); await PATH[1](page, L, H); await home(page, H, 1); }
    await saveState(page); await ctx.close();
  } else if (QUESTIONS) { // route F: the three questions inside the game, from the Mission Debrief of the map's ready-made record
    await questionsRoute({
      open: async (size) => { const { ctx, page } = await openGame('&step=6&part=at%3Ddebrief', {}, size); const L = await level(page, 6); const H = hand(page, L);
        await H.step('debrief', 120000); await sleep(1200); await H.press("Florence's three questions"); return { ctx, page, L }; },
      farewell: () => window.pc && ['lantern', 'towns', 'sixDone', 'map'].includes(window.pc.step) && !document.querySelector('.dq-q:not([hidden]) .dq-ans:not([disabled])'),
      quizOf: (page, L) => L.f.evaluate(() => { try { return JSON.parse(localStorage.getItem('powercity.v1')).quiz; } catch (e) { return null; } }) });
  } else if (MISTAKES) { // route C: each level by itself, its first try (the weaker plan), "Try another" and the better plan, with the discoveries counted
    OUT = path.join(PICS, 'mistakes'); fs.mkdirSync(OUT, { recursive: true }); shotN = 0; const DKEY = 'powercity.discovery.v1';
    for (let i = +opt('--from', 1) || 1; i <= Math.min(5, +opt('--to', 5)); i++) { const { ctx, page } = await openGame(`&step=${i}`, {}, SIZE);
      try { const D = await page.evaluate(async () => (await import('../city/discoveries.js')).DISCOVERIES.events.map((e) => ({ id: e.id, level: e.level, kind: e.kind, why: e.why })));
        const L = await level(page, i); const H = hand(page, L); await chip(L, i);
        // every notice of an award that rises in the frame, by its words (the shared module's .disc-slip)
        await L.f.evaluate(() => { window.__slips = []; new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList.contains('disc-slip')) window.__slips.push(n.textContent.replace(/\s+/g, ' ').trim()); }).observe(document.body, { childList: true, subtree: true }); });
        await PATH[i](page, L, H, {});
        const slips = await L.f.evaluate(() => window.__slips), got = await page.evaluate((k) => { try { return Object.keys(JSON.parse(localStorage.getItem(k)).got || {}); } catch (e) { return []; } }, DKEY);
        log(`${NAMES[i]}: discoveries on the device ${JSON.stringify(got)}; notices ${slips.length}`);
        for (const e of D.filter((x) => x.level === i)) { const n = slips.filter((t) => t.includes(e.why.slice(0, 30))).length; log(`  ${e.kind} ${e.id}: ${got.includes(e.id) ? 'found' : 'not found'}, its notice rose ${n} time(s)`); if (n > 1) fail(`${NAMES[i]}: the discovery ${e.id} was awarded ${n} times`); if (e.kind === 'improve' && !got.includes(e.id)) fail(`${NAMES[i]}: the better plan did not award ${e.id}`); } }
      catch (e) { fail(`mistakes ${NAMES[i]}: ${e.message.split('\n')[0]}`); await shot(page, `${NAMES[i]}-stopped`, false); }
      await ctx.close(); }
  } else if (CARELESS) { // a careless child on the map and in the frames
    OUT = path.join(PICS, 'careless'); fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) fs.unlinkSync(path.join(OUT, f)); shotN = 0;
    const rec = { colour: 'mint', done: [0] }; const { ctx, page } = await openGame('', { 'powercity.v1': JSON.stringify(rec) }); await mapReady(page);
    const press = async (xy) => { await page.mouse.move(xy[0], xy[1], { steps: 4 }); await page.mouse.down(); await sleep(50); await page.mouse.up(); };
    for (const xy of [[200, 200], [640, 300], [1000, 420], [80, 460]]) await press(xy); await sleep(400); await shot(page, 'careless-clicked-the-city');
    let t = await G(page); await press(t.plate5); await press(t.plate6); await press(t.plate3); await sleep(300); await shot(page, 'careless-three-locked-plates'); log('Florence:', await page.evaluate(() => window.game.say()));
    // a double click on an open plate opens one level, once
    t = await G(page); await page.mouse.dblclick(t.plate2[0], t.plate2[1]); let L = await level(page, 2); await sleep(800); const frames = await page.evaluate(() => document.querySelectorAll('#hold iframe').length); if (frames !== 1) fail(`a double click opened ${frames} frames`);
    // the "City map" button pressed twice at once, half-way through Weather Watch
    let b = await cornerAt(page, 'City map'); if (!b) throw new Error('no "City map" in the corner button'); await page.mouse.dblclick(b[0], b[1]); await mapReady(page); await shot(page, 'careless-back-from-weather-at-once');
    if ((await page.evaluate(() => window.game.played)).includes(2)) fail('leaving Weather Watch at once marked it as played');
    // Demand Detective, careless: clicks everywhere, then plays it quickly to the end; then the last button pressed twice, and the map clicked during the arrival
    t = await G(page); await press(t.plate1); L = await level(page, 1); let H = hand(page, L); await pagesWithBack(page, L, 'Demand Detective'); for (const xy of [[300, 200], [900, 300], [640, 650]]) await press(xy); await sleep(400);
    await PATH[1](page, L, H); const lb = await L.f.locator('button:visible:text-is("Back to the city map")').first().boundingBox(); await page.mouse.dblclick(lb.x + lb.width / 2, lb.y + lb.height / 2);
    await page.waitForFunction(() => window.game.playing < 0, null, { timeout: 20000 * SLOW }); for (const xy of [[640, 300], [700, 250]]) await press(xy); await sleep(300); await shot(page, 'careless-clicked-during-the-arrival', false);
    await mapReady(page); await shot(page, 'careless-map-after-demand'); log('plates:', JSON.stringify(await page.evaluate(() => window.game.plateState())));
    // music off and on from the map, and "Start a new game" answered no
    b = await cornerAt(page, 'Music on'); if (!b) throw new Error('no "Music on" in the corner button'); await press(b); await sleep(300); b = await cornerAt(page, 'Music off'); if (!b) fail('the music button did not change'); else await press(b); await sleep(300);
    b = await cornerAt(page, 'Start a new game'); if (!b) throw new Error('no "Start a new game" in the corner button'); await press(b); await sleep(400); await shot(page, 'careless-new-game-question'); b = await G(page); await press(b['No, go back']); await sleep(400);
    if (!(await page.evaluate(() => window.game.played)).includes(1)) fail('"No, go back" changed the game');
    // "Start a new game" answered yes: the opening fills the page again and the record is empty
    b = await cornerAt(page, 'Start a new game'); await press(b); await sleep(400); b = await G(page); await press(b['Yes, play it again']); await level(page, 0); await sleep(1500); await shot(page, 'careless-new-game-started');
    if ((await page.evaluate(() => window.game.played)).length) fail('"Yes, play it again" kept the old game'); await ctx.close();
  } else {
    const { ctx, page } = await openGame('', fresh ? {} : state.storage, SIZE); log(`run: levels ${FROM} to ${TO} at ${SIZE.join(' by ')}`);
    for (let i = FROM; i <= TO; i++) { const t0 = Date.now();
      let L; if (i === 0) { const no = page.locator('.sh-offer button', { hasText: 'Power City' }).first(); await no.waitFor({ state: 'visible', timeout: 90000 * SLOW }); await sleep(800); await shot(page, 'the-offer-of-the-introduction', false); await no.click(); L = await level(page, 0); await sleep(1500); }
      else if (i === 6 && !(await page.evaluate(() => window.game.played.includes(6)))) { await islandPart(page); L = await level(page, 6); }   // the ending is running already, or goes on from where the last run left it
      else { await mapReady(page); await shot(page, `map-before-${NAMES[i]}`); L = await clickPlate(page, i, NAMES[i]); }
      let H = hand(page, L); await chip(L, i);
      try { const r = await PATH[i](page, L, H, { alt: ALT, careless: CWHOLE }); if (r && r.H) { L = r.L; H = r.H; } } catch (e) { fail(`${NAMES[i]}: ${e.message.split('\n')[0]}`); await shot(page, `${NAMES[i]}-stopped`, false); break; }
      await counts(L, i); await home(page, H, i); state.levels[i].seconds = Math.round((Date.now() - t0) / 1000); log(`${NAMES[i]} took ${state.levels[i].seconds} s with the map`);
      log('music:', JSON.stringify(await page.evaluate(() => window.game.music()))); await saveState(page); }
    log('record:', (await page.evaluate(() => window.game.record()) || '').replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+/g, '<picture>').slice(0, 900));
    await ctx.close(); }
} catch (e) { fail(`stopped: ${e.message.split('\n')[0]}`); }

// ---- the totals and the contact sheets ------------------------------------------------------------------------------------------------------------
if (!RECORDS && !SIZES && !CARELESS && !SHEET && !MISTAKES && !QUESTIONS) { const lv = Object.values(state.levels), sum = (k) => lv.reduce((n, c) => n + (+c[k] || 0), 0);
  log(`totals over ${lv.length} levels: presses that only move on ${sum('moveOn')}, decisions ${sum('decisions')} + ${state.plateClicks} plates chosen, longest wait ${Math.max(0, ...lv.map((c) => +c.longestWait || 0))} s, script time ${sum('seconds')} s; arrivals ${state.arrivals.map((a) => (+a[1]).toFixed(1)).join(', ')} s`); }
if (SHEET || TO === 6 || BACK) await sheetOf(PLAY, path.join(PICS, 'sheet.jpg'), 6);
if (SHEET || RECORDS) await sheetOf(path.join(PICS, 'records'), path.join(PICS, 'records-sheet.jpg'), 4);
if (SHEET || SIZES) await sheetOf(path.join(PICS, 'sizes'), path.join(PICS, 'sizes-sheet.jpg'), 6);
if (SHEET || CARELESS) await sheetOf(path.join(PICS, 'careless'), path.join(PICS, 'careless-sheet.jpg'), 4);
for (const [on, dir, cols] of [[MISTAKES, 'mistakes', 6], [QUESTIONS, 'questions', 4]]) if ((SHEET || on) && fs.existsSync(path.join(PICS, dir))) await sheetOf(path.join(PICS, dir), path.join(PICS, `${dir}-sheet.jpg`), cols);
console.log('\nwhat is "next" on each picture:'); for (const n of nextLog) console.log('  ' + n);
console.log(`\nproblems: ${problems.length}`); for (const q of [...new Set(problems)]) console.log('  ' + q);
if (browser) await browser.close(); srv.close(); process.exitCode = problems.length ? 1 : 0;
