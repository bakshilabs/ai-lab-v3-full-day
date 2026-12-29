// Plays the whole of Robot Farm, from a fresh start to the end, with the real mouse: it reads where things are on the screen (the game's
// window.game.targets() and each level's own window.farm targets) and then moves, presses and releases the mouse at those pixel positions.
// It never calls a function of the game or of a level to make anything happen.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --from 0 --to 1
//   ... --from 2 --to 3, then --from 4 --to 4, then --from 5 --to 6   (each part well under nine minutes; run them one after another)
//   --back            goes back into three finished levels from the farm map (run after --to 6)
//   --marks           pictures of each level's mark on the map before and after its field changes (pictures/marks/)
//   --sizes           the farm map and each level's first screen at 1280x720, 1024x768 and 1280x680 (pictures/sizes/)
//   --sheet           makes the contact sheet pictures/sheet.jpg from every picture of the parts (made after --to 6 anyway)
// The device memory (localStorage) is carried from one part to the next in pictures/state.json, with the counts so far.
// Port 8818, with its own web server that it stops at the end. Pictures go to pictures/play/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(here, '../../..');   // SITE_ROOT: serve the built site (games/ecotown/dist/eco-town) instead of docs/redesign
const PORT = +process.env.PORT || 8818, args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const FAST = !!process.env.FAST;   // FAST=1: the farm's big 3D picture is drawn only while a picture is being taken; everything else (time, words, buttons, the mouse) runs as always. For a machine without a graphics card
const SKIPDRAW = () => { if (!/\/robot-farm\//.test(location.pathname)) return; for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) { const P = WebGL2RenderingContext.prototype, was = P[k]; P[k] = function (...a) { const c = this.canvas; if (!window.__draw && c.isConnected && c.width * c.height > 200000) return; return was.apply(this, a); }; } };
const drawing = async (page, on) => { if (!FAST) return; for (const f of page.frames()) await f.evaluate((v) => { window.__draw = v; return v ? new Promise((res) => { let n = 3; const go = () => (--n ? requestAnimationFrame(go) : res()); requestAnimationFrame(go); setTimeout(res, 60000); }) : 0; }, on).catch(() => {}); };
const GAP = +process.env.GAP || 0;   // GAP: leaves that many milliseconds free between two drawings (for example GAP=600), so that presses are not held back on a slow machine (as in creative-play.mjs)
const SLOW = +process.env.SLOW || 1;   // SLOW: multiplies every waiting limit of this script, for a slow machine with software 3D (for example SLOW=20). QUERY: what the game's address ends with instead of fx=on (for example QUERY='plain&speed=3')
// an option this script does not know stops it before anything is opened or any picture or pictures/state.json is replaced (a run with an unknown
// "--careless" once played from a fresh start and replaced the saved state, 8 Dec 2026)
{ const KNOWN = ['--from', '--to', '--size-list', '--pics', '--extra-query', '--size'], FLAGS = ['--back', '--marks', '--sizes', '--sheet', '--extras', '--closing', '--alt', '--mistakes', '--questions', '--careless', '--lazy'];
  for (let i = 0; i < args.length; i++) { if (KNOWN.includes(args[i])) { i++; continue; } if (!FLAGS.includes(args[i])) { console.log(`play.mjs does not know the option "${args[i]}". Known: ${[...KNOWN, ...FLAGS].join(' ')}`); process.exit(2); } } }
// The routes of the release check (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md section 7) that the flags above did not cover, added 14 Dec 2026 (pictures go
// to <pics>/play/, so give each its own --pics; with SITE_ROOT the saved state is kept beside the pictures too):
//   --size 1366x768   (routes A and H) the size of the window for an ordinary run and for the routes below (1280 by 720 when not given)
//   --alt             (route D) with --from/--to: the bee badge is not chosen in the opening (the raindrop is), and Harvest Supper is answered with other answers
//                     first. With the levels in the other order: --from 0 --to 1 --alt, then 4, then 3, then 2, then 5, then 6, each with --alt
//   --lazy            with --from/--to: the careless path of PART-2-PLAN.md section 3. It clicks through every level without "try again", so it must end under 75 of
//                     the 100 and still get the whole postcard and the badge (discoveries-check.mjs --sums reads its saved state)
//   --mistakes        (route C) levels 1 to 5 each by itself from the ready-made record with no discoveries: the straight route's first try (the weaker
//                     plan), its "Try another" and the better plan; checks which discoveries were awarded and that none came twice
//   --questions       (route F) Harvest Supper's questions inside the game, four times: with the hint, another answer first, two other answers, and skipped
//   (route G, the end with few and with every discovery, "My discoveries" and "Start a new game", is in part2-check.mjs since 27 Dec 2026)
//   --careless        (route B) the farm map and Crop Doctor: clicks on nothing, a locked sign, double clicks, "Back" on every instruction page, the map
//                     button pressed twice at once, "Start a new game" answered no (Weed Hunt and Harvest Supper careless are in --back)
const SIZE = opt('--size', '1280x720').split('x').map(Number), ALT = args.includes('--alt'), LAZY = args.includes('--lazy'), MISTAKES = args.includes('--mistakes'), QUESTIONS = args.includes('--questions'), CARELESS = args.includes('--careless');
const FROM = +opt('--from', 0), TO = +opt('--to', 6), BACK = args.includes('--back'), MARKS = args.includes('--marks'), SIZES = args.includes('--sizes'), SHEET = args.includes('--sheet'), EXTRAS = args.includes('--extras') || args.includes('--closing'), CLOSING = args.includes('--closing');
//   --closing         (closing the open items, 9 December) the maps ?map=1, 4, 5 and 6 and the end of New Season Harvest at each size of --size-list
//                     (default 1366x768), with the measures of the plan's proof in the log; pictures go to <pics>/closing/
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (process.env.SITE_ROOT && !q.url.startsWith('/api/')) console.log('MISSING FILE', q.url); r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
{ const nc = browser.newContext.bind(browser); browser.newContext = async (o) => { const c = await nc(o); c.setDefaultNavigationTimeout(30000 * SLOW); return c; }; }   // a slow page takes SLOW times as long to load
// --pics <folder under pictures/>: where this run's pictures go (for example revision-dec8); the saved state stays pictures/state.json
const GAME = `http://localhost:${PORT}/concepts/robot-farm/game/index.html`, PICS = path.join(here, 'pictures', opt('--pics', '')), PLAY = path.join(PICS, 'play'), STATE = process.env.SITE_ROOT || ALT || LAZY ? path.join(PICS, 'state.json') : path.join(here, 'pictures', 'state.json');   // a built-site run keeps its own state beside its pictures
fs.mkdirSync(PLAY, { recursive: true });
const NEXT = 'Back to the farm map', NEXT0 = 'Go to the farm map';
const NAMES = ['0-opening', '1-training-table', '2-weed-hunt', '3-crop-doctor', '4-water-predictor', '5-new-season-harvest', '6-harvest-supper'];
const CHIP = ['A robot that has never seen a tomato', 'Training Table', 'Weed Hunt', 'Crop Doctor', 'Water Predictor', 'New Season Harvest', 'Harvest Supper'];
const problems = [], log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a), T0 = Date.now();
const fail = (m) => { problems.push(m); console.log('FAIL', m); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- the state carried between parts ----------------------------------------------------------------------------------------------------
let state = { storage: {}, levels: {}, signClicks: 0, arrivals: [] };
if ((FROM > 0 || BACK) && !MISTAKES && !QUESTIONS && !CARELESS) { try { state = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (e) { fail('no pictures/state.json: run the earlier parts first'); } }
else if (!MARKS && !SIZES && !SHEET && !EXTRAS && !(MISTAKES && FROM > 1)) { for (const f of fs.readdirSync(PLAY)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(PLAY, f)); fs.writeFileSync(path.join(PICS, 'next-log.jsonl'), ''); }
const saveState = async (page) => { state.storage = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; }); fs.writeFileSync(STATE, JSON.stringify(state, null, 1)); };
let shotN = fs.readdirSync(PLAY).filter((f) => /^\d{3}-/.test(f)).length;
let OUT = PLAY;   // (14 Dec 2026) the routes C, F and G set it; shot() keeps writing to PLAY, which is <pics>/play

// ---- words: none cut, none past the window, none smaller than 14 pixels (on the game's page and in the level's frame) -----------------------
const WORDS = () => { const bad = [], vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('.chip, .trial, .say, .step, .btn, button, .plate, .bookcard h2, .bookcard .line, .bookcard .pn')) { const st = getComputedStyle(el), r = el.getBoundingClientRect();
    if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity < 0.05 || !r.width || !el.textContent.trim() || el.closest('[hidden]')) continue;
    if (el.classList.contains('plate') && (r.right < 0 || r.left > vw || r.bottom < 0 || r.top > vh)) continue;
    const t = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), px = parseFloat(st.fontSize); if (px < 14) bad.push(`"${t}" is ${px} px`);
    if (r.left < -1 || r.right > vw + 1 || r.bottom > vh + 1 || r.top < -1) bad.push(`"${t}" goes past the window`);
    if (!el.classList.contains('plate') && el.scrollWidth > el.clientWidth + 2 && st.overflow !== 'visible') bad.push(`"${t}" is cut`); }
  return bad; };
async function checkWords(page, name) { const bad = await page.evaluate(WORDS).catch(() => []); const fr = frameOf(page); if (fr) bad.push(...(await fr.evaluate(WORDS).catch(() => [])).map((b) => `in the level: ${b}`));
  for (const b of new Set(bad)) fail(`${name}: ${b}`); }
// the owner's revision of 8 Dec 2026, on every picture: how many things are marked "next" (on the game's page and in the level), whether the
// turning outline of a "next" is clipped by the element or a parent, whether the placeholder note shows, and any glow left on a pressable thing
const PRESSCHECK = () => { const out = { next: [], clipped: [], note: false, glow: [] };
  for (const el of document.querySelectorAll('[data-press="next"]')) { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (!r.width || cs.visibility === 'hidden' || cs.display === 'none') continue;
    out.next.push(el.textContent.trim().replace(/\s+/g, ' ').slice(0, 30) || el.className.slice(0, 30)); if (el.dataset.pressRing === 'no') continue;
    for (let p = el; p && p !== document.body; p = p.parentElement) { const ps = getComputedStyle(p); if (/hidden|clip|auto|scroll/.test(ps.overflow + ps.overflowX + ps.overflowY)) { const q = p.getBoundingClientRect(), e = p === el ? 0 : 9;
      if (p === el || r.left - e < q.left || r.right + e > q.right || r.top - e < q.top || r.bottom + e > q.bottom) { out.clipped.push(`${out.next[out.next.length - 1]} by ${p.className || p.tagName}`); break; } } } }
  for (const el of document.querySelectorAll('.trial, #label')) { const cs = getComputedStyle(el); if (cs.display !== 'none' && cs.visibility !== 'hidden' && el.getBoundingClientRect().width && el.textContent.trim()) out.note = true; }
  for (const el of document.querySelectorAll('[data-press="wait"], [data-press="next"]')) { const cs = getComputedStyle(el); if (/drop-shadow/.test(cs.filter) || /rgba?\([^)]*\)\s+0px\s+0px\s+[1-9]/.test(cs.boxShadow) || (cs.animationName && cs.animationName !== 'none' && cs.animationName !== 'press-ring-plain')) out.glow.push(`${el.textContent.trim().slice(0, 24)}: ${cs.animationName} ${cs.filter} ${cs.boxShadow.slice(0, 60)}`); }
  return out; };
const pressLog = [];
async function pressCheck(page, name) { const a = await page.evaluate(PRESSCHECK).catch(() => null), fr = frameOf(page), b = fr ? await fr.evaluate(PRESSCHECK).catch(() => null) : null;
  const all = { next: [...(a ? a.next : []), ...(b ? b.next : [])], clipped: [...(a ? a.clipped : []), ...(b ? b.clipped : [])], note: !!((a && a.note) || (b && b.note)), glow: [...(a ? a.glow : []), ...(b ? b.glow : [])] };
  pressLog.push({ name, ...all }); log(`next on ${name}: ${all.next.length} [${all.next.join(' | ')}]${all.clipped.length ? ` CLIPPED ${all.clipped.join('; ')}` : ''}`);
  if (all.note) fail(`${name}: the placeholder note is shown`); for (const g of all.glow) fail(`${name}: a glow or animation on a pressable thing: ${g}`);
  try { fs.appendFileSync(path.join(PICS, 'next-log.jsonl'), JSON.stringify({ name, ...all }) + '\n'); } catch (e) { /* none */ } }
async function shot(page, name, words = true) { shotN++; const f = path.join(PLAY, `${String(shotN).padStart(3, '0')}-${name}.jpg`); await drawing(page, true); await page.screenshot({ path: f, type: 'jpeg', quality: 82, timeout: 30000 * SLOW }); await drawing(page, false); log('picture', path.basename(f)); await pressCheck(page, name); if (words) await checkWords(page, name); }

// ---- the frame of the level being played, and the mouse in it -----------------------------------------------------------------------------
const frameOf = (page) => page.frames().find((f) => f !== page.mainFrame() && /\/levels\//.test(f.url())) || null;
async function level(page, i) { const t0 = Date.now(); let made = false; for (;;) { if (i === 6 && !made && page.frames().some((q) => q.url().includes('/my-farm/'))) { made = true; await myRobotFarm(page); }   // the ending opens My Robot Farm before Harvest Supper
    const f = frameOf(page); if (f && f.url().includes(NAMES[i])) { try { if (await f.evaluate(() => !!document.querySelector('.sh-offer button') || !!(window.farm && (window.farm.ready !== false || document.querySelector('.world-start'))))) break; } catch (e) { /* loading */ } }
    if (Date.now() - t0 > 90000 * SLOW) throw new Error(`level ${i} did not open`); await sleep(200); }
  const f = frameOf(page), box = await (await page.$('#hold iframe')).boundingBox(); return { f, ox: box.x, oy: box.y }; }
function hand(page, L) {
  const H = {
    E: (fn, a) => L.f.evaluate(fn, a),
    T: () => L.f.evaluate(() => (typeof window.farm.targets === 'function' ? window.farm.targets() : window.farm.targets)),
    at: (xy) => (xy ? [xy[0] + L.ox, xy[1] + L.oy] : null),
    async move(xy, steps = 10) { await page.mouse.move(xy[0], xy[1], { steps }); },
    async press(xy, why, hover = 180) { if (!xy) throw new Error(`no place on the screen for ${why}`); await H.move(xy); await sleep(hover); await page.mouse.down(); await sleep(70); await page.mouse.up(); await sleep(260); },
    async click(xy, why, hover) { await H.press(H.at(xy), why, hover); },                                   // xy in the frame's own pixels
    async until(fn, what, sec = 60, a) { const t0 = Date.now(); for (;;) { try { if (await L.f.evaluate(fn, a)) return true; } catch (e) { /* the frame is busy */ } if (Date.now() - t0 > sec * 1000 * SLOW) throw new Error(`waited too long for ${what}`); await sleep(150); } },
    async where(name, sec = 30) { const t0 = Date.now(); for (;;) { const t = await H.T(); if (t && t[name]) return t[name]; if (Date.now() - t0 > sec * 1000 * SLOW) throw new Error(`no target ${name}`); await sleep(150); } },
    async sel(selector, why) { const loc = L.f.locator(selector).first(); await loc.waitFor({ state: 'visible', timeout: 30000 * SLOW }); const b = await loc.boundingBox(); await H.press([b.x + b.width / 2, b.y + b.height / 2], why || selector); },  // page pixels
    async text(words) { await H.sel(`button:visible:text-is("${words}")`, words); },
    // (backlog plan 10, 14 Dec 2026) the shared instruction pages (../../instruct/instruct.js): waits up to `appear` seconds for them; then presses
    // "Next" on each page and the last page's own button; on a try-it page it first does `tryIt` (what the child would do), and else presses "Show me".
    // A level that has no pages this time (none, or not yet shown) is passed by after `appear` seconds, with a line in the log
    async pages(why, { appear = 20, tryIt = null, picture = null } = {}) { const on = () => L.f.evaluate(() => !!document.body.dataset.instruct).catch(() => false), t0 = Date.now();
      while (!(await on())) { if (Date.now() - t0 > appear * 1000 * SLOW) { log(`no instruction pages in ${why}`); return false; } await sleep(200); }
      await sleep(900); if (picture) await shot(page, picture); let tried = false, n = 0; const t1 = Date.now();
      for (;;) { const q = await L.f.evaluate(() => { const c = (e) => { if (!e || !e.offsetWidth) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
          const b = document.querySelector('[data-instruct=next], [data-instruct=last]'); return { on: !!document.body.dataset.instruct, next: c(b), words: b ? b.textContent.trim() : '', showme: c(document.querySelector('[data-instruct=showme]')) }; }).catch(() => null);
        if (q && !q.on) { log(`instruction pages of ${why}: ${n} presses`); await sleep(500); return true; }
        if (Date.now() - t1 > 120000 * SLOW) throw new Error(`the instruction pages of ${why} did not end`);
        if (q && q.next) { await sleep(500); await H.click(q.next, `${why}: ${q.words}`); n++; await sleep(700); }
        else if (q && q.showme) { if (tryIt && !tried) { tried = true; await tryIt(); await sleep(800); continue; } await H.click(q.showme, `${why}: Show me`); n++; await sleep(4000); }
        else await sleep(300); } },
  };
  return H; }

// (28 Dec 2026) the leaves of Weed Hunt's row 1 hide the foot of a plant in row 2, so a press there reached row 1: the press goes a little higher, on the plant's own leaves
const leaves = (xy, key) => (xy && /^2:/.test(key) ? [xy[0], xy[1] - 24] : xy);

// ---- the farm map -------------------------------------------------------------------------------------------------------------------------
const G = (page) => page.evaluate(() => window.game.targets());
// (PART-2-PLAN.md section 8.3) a finished farm opens on the three choices: "Go to the map" is pressed with the mouse
async function mapReady(page) { await page.waitForFunction(() => window.game && window.game.playing < 0 && (document.querySelector('.ms-finished .ms-sheet') || (!window.game.busy && !window.game.arriving)), null, { timeout: 60000 * SLOW });
  if (await page.locator('.ms-finished').count()) { await sleep(1200); await shot(page, 'the-three-choices'); await centre(page, page, '.ms-finished button', 'Go to the map'); } await page.waitForFunction(() => window.game && window.game.playing < 0 && !window.game.busy && !window.game.arriving, null, { timeout: 60000 * SLOW }); await sleep(700); }
async function centre(page, where, sel, words) { const l = where.locator(sel, words ? { hasText: words } : {}).first(); await l.waitFor({ state: 'visible', timeout: 60000 * SLOW }); const r = await l.boundingBox(); await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 4 }); await sleep(150); await page.mouse.down(); await sleep(60); await page.mouse.up(); await sleep(500); }
// (PART-2-PLAN.md section 7) the creative play in the ending: the invitation, three plants, two tags, one run, and "I've finished for now". Every tool is in creative-play.mjs
async function myRobotFarm(page) { const at = () => page.frames().find((q) => q.url().includes('/my-farm/')), ready = async () => { for (let n = 0; n < 1200 * SLOW; n++) { const q = at(); if (q && await q.evaluate(() => !!(window.myFarm && window.myFarm.ready)).catch(() => false)) return q; await sleep(200); } throw new Error('My Robot Farm did not open'); }, F = await ready();
  await sleep(1800); await shot(page, 'my-robot-farm-invitation'); await centre(page, F, '#tray .btn'); const is = (w) => F.waitForFunction((x) => window.myFarm.phase === x, w, { timeout: 120000 * SLOW }); await is('build'); await sleep(900);
  const hit = async (i, h) => { const [x, y] = await F.evaluate(([k, up]) => window.myFarm.cell(k, up), [i, h]); await page.mouse.move(x - 4, y, { steps: 3 }); await page.mouse.move(x, y); await sleep(200); await page.mouse.down(); await sleep(60); await page.mouse.up(); await sleep(450); }, tool = (n) => centre(page, F, `.tools .mt:nth-child(${n})`);
  for (const i of [0, 4, 8]) await hit(i, 0.45); for (const [n, i] of [[1, 0], [5, 4], [4, 8]]) { await tool(n); await hit(i, 0.02); } await centre(page, F, '.tabs [data-tab="teach"]'); await tool(1); await hit(0, 0.45); await tool(2); await hit(4, 0.45); await shot(page, 'my-robot-farm-two-tags');
  const w = await F.evaluate(() => window.myFarm.read()); if (w.plants[0] !== 'carrot' || w.plants[4] !== 'thistle' || w.plants[8] !== 'pumpkin' || w.tags[0] !== 'Keep' || w.tags[4] !== 'Pull') fail(`My Robot Farm: ${JSON.stringify([w.plants, w.tags])}`);
  await centre(page, F, '.go .send'); await is('run'); await is('build'); await sleep(900); await shot(page, 'my-robot-farm-after-the-run'); const seen = await F.evaluate(() => window.myFarm.last().length); if (seen !== w.plants.filter((k, i) => k && !w.tags[i]).length) fail(`My Robot Farm: the robot saw ${seen} plants`); log('My Robot Farm:', seen, 'plants seen'); await centre(page, F, '.tray .leave'); }
async function clickSign(page, i, name) { await mapReady(page); const t = await G(page); const xy = t[`sign${i}`]; if (!xy) throw new Error(`no sign ${i} on the map`);
  await page.mouse.move(xy[0], xy[1], { steps: 12 }); await sleep(450); await shot(page, `map-${name}-sign-under-the-pointer`); await page.mouse.down(); await sleep(70); await page.mouse.up(); state.signClicks++;
  return level(page, i); }
// (closing the open items, 9 December, A) the measures the plan's proof needs, on a map: clash, the signs' foot distances, where each sign stands,
// the Harvest Supper sign's board on the screen, and each walker with the part of its path it may use and the signs it meets
async function measures(page, name) { const m = await page.evaluate(() => { const sg = (window.game.mapScene() && document.querySelectorAll('.plate.sign')) || [];
    const hs = [...sg].find((e) => e.dataset.two === '1'), q = hs && hs.getBoundingClientRect();
    return { clash: window.game.clash, feet: window.game.signFeet, spots: window.game.signSpots(), states: window.game.signState(), walkers: window.game.walkers(), vw: innerWidth, vh: innerHeight,
      supper: q ? { l: Math.round(q.left), t: Math.round(q.top), r: Math.round(q.right), b: Math.round(q.bottom), cls: hs.className, nameLines: (() => { const n = hs.querySelector('.nm'); if (!n) return null; const lh = parseFloat(getComputedStyle(n).lineHeight) || 1; return Math.round(n.getBoundingClientRect().height / lh); })() } : null }; });
  log(`MEASURE ${name} at ${m.vw}x${m.vh}: clash ${JSON.stringify(m.clash)} | signFeet ${JSON.stringify(m.feet)} | signSpots ${JSON.stringify(m.spots)} | states ${JSON.stringify(m.states)}`);
  log(`MEASURE ${name}: Harvest Supper board ${JSON.stringify(m.supper)}`);
  log(`MEASURE ${name}: walkers ${m.walkers.filter((w) => !w.name.startsWith('hen')).map((w) => `${w.name} ${w.on ? 'on' : 'off'} clip ${w.clip} from ${w.from} why "${w.why}" at [${w.at}]`).join('; ')}`);
  if (m.feet) m.feet.slice(0, 5).forEach((f, k) => { if (f > 90) log(`MEASURE ${name} at ${m.vw}x${m.vh}: CONDITION 6 NOT MET, sign ${k + 1} stands ${f} px from its place`); });
  if (m.clash && m.clash.length) fail(`${name} at ${m.vw}x${m.vh}: clash ${m.clash.join('; ')}`); if (m.feet && m.feet[5] > (/wraprung=2/.test(opt('--extra-query', '')) ? 110 : 90)) fail(`${name} at ${m.vw}x${m.vh}: the Harvest Supper sign's foot is ${m.feet[5]} px from its place`);
  return m; }
async function chip(L, i) { const c = await L.f.evaluate(() => ({ n: (document.getElementById('chipN') || {}).textContent, l: (document.getElementById('chipL') || {}).textContent }));
  if (String(c.n).trim() !== '4' || String(c.l).trim() !== CHIP[i]) fail(`level ${i}: the corner chip shows "${c.n}" and "${c.l}"`); else log(`chip: 4, ${c.l}`); }
const counts = async (L, i) => { const c = await L.f.evaluate(() => { const k = window.farm.counts || {}; const d = Array.isArray(window.farm.decisions) ? window.farm.decisions.length : null; return { ...k, decisionList: d }; });
  state.levels[i] = c; log(`counts ${NAMES[i]}`, JSON.stringify(c)); };
// back to the map by the level's own last button, then the arrival: a picture while the camera is at the level's place, and one when it is back
async function home(page, H, i) { const words = i === 0 ? NEXT0 : NEXT; const t0 = Date.now();
  try { await H.text(words); } catch (e) { if (i === 0) await H.click(await H.where('go'), 'go'); else throw e; }
  await page.waitForFunction(() => window.game.playing < 0, null, { timeout: 20000 * SLOW }); await sleep(2300); await shot(page, `map-after-${NAMES[i]}-arriving`, false);
  if (i === 6) await mapReady(page);   // after the farewell the three choices stand over the night map, in place of the arrival
  await page.waitForFunction((k) => !window.game.arriving && (k === 5 || !window.game.busy), i, { timeout: 30000 * SLOW }); const a = await page.evaluate(() => window.game.lastArrival || 0);
  state.arrivals.push([i, a]); log(`arrival took ${a.toFixed(1)} s (the whole return ${((Date.now() - t0) / 1000).toFixed(1)} s)`); await sleep(i === 5 ? 200 : 900); await shot(page, `map-after-${NAMES[i]}`);
  const say = await page.evaluate(() => window.game.say()); log('Florence on the map:', say);
  if ([1, 4, 5, 6].includes(i)) await measures(page, `map-after-${NAMES[i]}`);   // (closing the open items, A)
  // (proud plan M4) after Water Predictor (the last summer map, every robot at work) and on the finished night map: a second picture four seconds
  // later, with where each walker stood in both, so that the farm can be seen going about its work
  if (i === 4 || i === 6) { const w0 = await page.evaluate(() => window.game.walkers()), t0 = Date.now(); let w1; const went = (n) => { const a = w0.find((w) => w.name === n), b = w1.find((w) => w.name === n); return !a || !b || Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]) >= 3; }; do { await sleep(4000); w1 = await page.evaluate(() => window.game.walkers()); } while (!(went('fern') && went('nell')) && Date.now() - t0 < 4000 * SLOW);   /* the map moves its walkers by at most 0.1 s a frame, so a slow page may need SLOW times as long for 4 s of walking; they walk to and fro, so it looks every 4 s */ await shot(page, `map-after-${NAMES[i]}-4-seconds-later`);
    log('walkers (name, on, part of the path, screen place then and 4 s later):', w0.map((w, k) => `${w.name} ${w.on ? 'on' : 'off'} ${w.clip}${w.why ? ` (meets ${w.why})` : ''} [${w.at}] -> [${w1[k] ? w1[k].at : '?'}]`).join('; '));
    for (const [k, w] of w0.entries()) if (w.on && w.clip > 0 && !w.name.startsWith('hen') && w1[k] && Math.hypot(w.at[0] - w1[k].at[0], w.at[1] - w1[k].at[1]) < 1) log(`note: ${w.name} stood in the same place in both pictures`);
    // (closing the open items, A) on the map after Water Predictor: Fern clip 1 and Nell clip 0.9 or more, each with no sign named, each moved 3 pixels or more
    for (const nm of ['fern', 'nell']) { const a = w0.find((w) => w.name === nm), b = w1.find((w) => w.name === nm); if (!a || !b) continue; const mv = Math.round(Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]));
      log(`MEASURE ${nm} after ${NAMES[i]}: clip ${a.clip} why "${a.why}" moved ${mv} px in ${4 * SLOW} s`); if (i === 4 && (a.clip < (nm === 'fern' ? 1 : 0.9) || a.why || mv < 3)) fail(`${nm} on the map after ${NAMES[i]}: clip ${a.clip}, why "${a.why}", moved ${mv} px`); }
    await measures(page, `map-after-${NAMES[i]}-4-seconds-later`); }
  // (closing the open items, A) on the finished map, the pointer rests on the Harvest Supper tile so that its name opens
  if (i === 6) { const xy = (await G(page)).sign6; if (xy) { await page.mouse.move(xy[0], xy[1], { steps: 12 }); await sleep(700); await shot(page, 'map-finished-harvest-supper-tile-under-the-pointer', false); await page.mouse.move(40, 400, { steps: 8 }); await sleep(600); } }
  // (proud plan M3) on the finished map, the pointer rests on the Weed Hunt tile so that its name opens
  if (i === 6) { const xy = (await G(page)).sign2; if (xy) { await page.mouse.move(xy[0], xy[1], { steps: 12 }); await sleep(700); await shot(page, 'map-finished-weed-hunt-tile-under-the-pointer', false); await page.mouse.move(40, 400, { steps: 8 }); await sleep(600); } } }

// (backlog plan 6) Crop Doctor's two instruction pages: "Next" on page one; on page two the glass is moved over the leaf (what the child does), or "Show me"
const doctorPages = (H, why, picture) => H.pages(why, { appear: 10, picture, tryIt: async () => { const lf = await H.where('leaf'); await H.move(H.at(lf), 14); await sleep(400); await H.move(H.at([lf[0] + 40, lf[1] + 10]), 6); await sleep(800); } });

// ---- the seven levels, each on its brief's sample path (the same path as the level's own play.mjs) ----------------------------------------------
const PATH = {
  async 0(page, L, H, o = {}) { // the opening fills the whole page (o.alt: route D, the raindrop badge)
    // (PART-2-PLAN.md section 4) a new player is first offered the short introduction; this play goes straight to the farm
    if (!o.again) { await H.until(() => !!document.querySelector('.sh-offer button') || !!document.querySelector('.world-start'), 'the offer or the title', 60); if (await H.E(() => !!document.querySelector('.sh-offer button'))) { await sleep(900); await shot(page, 'opening-the-offer'); await H.sel('.sh-offer button', 'Go to Robot Farm'); await H.until(() => !!document.querySelector('.world-start'), 'the title', 60); await sleep(1200); } else fail('the opening of a new game did not offer the introduction'); }
    // (backlog plan 2.2) a new game opens with the shared title beat over the clouded world; one press on "Start" parts the clouds and the towns arrive
    if (await H.E(() => !!document.querySelector('.world-start'))) { await shot(page, 'opening-title'); await H.sel('.world-start', 'Start'); await sleep(1500); await shot(page, 'opening-clouds-part'); }
    await H.until(() => window.farm.ready && window.farm.step === 'map', 'the world map after the title', 90); await sleep(800);
    await shot(page, 'opening-world-map'); await H.click(await H.where('fly'), 'Fly to Robot Farm', 400);
    await H.until(() => window.farm.step === 'landing', 'the landing', 60); await sleep(800); await shot(page, 'opening-landing');
    // the mission briefing card, once in each attempt
    await H.until(() => !!document.querySelector('.brief-go'), 'the briefing card', 60); await sleep(1500); await shot(page, 'opening-the-briefing'); await H.sel('.brief-go', 'Begin the mission'); await H.until(() => !document.querySelector('.brief-card'), 'the briefing card to go', 30);
    await H.until(() => window.farm.step === 'tomato' && !window.farm.busy, 'the tomato'); await H.click(await H.where('basket-tomato'), 'tomato');
    await H.until(() => window.farm.step === 'label' && !window.farm.busy, 'the label'); await H.click(await H.where('yes'), 'This is a tomato');
    await H.until(() => window.farm.step === 'show' && !window.farm.busy, 'show'); await shot(page, 'opening-show-pip-things');
    for (const id of ['second-tomato', 'red-apple', 'ball', 'green-tomato']) { await H.click(await H.where(id), id); await H.until(() => window.farm.bubble, 'Pip answers'); await sleep(500); if (id === 'ball') await shot(page, 'opening-ball-pip-says-tomato'); await H.until(() => window.farm.step === 'show' && !window.farm.busy, 'show again'); }
    await H.click(await H.where('go'), 'go'); await H.until(() => window.farm.step === 'emblem' && !window.farm.busy, 'the badges'); await H.click(await H.where(o.alt ? 'badge-raindrop' : 'badge-bee'), o.alt ? 'raindrop' : 'bee');
    await H.until(() => window.farm.step === 'end' && !window.farm.busy, 'the end', 60); await sleep(1200); await shot(page, 'opening-end'); },
  async 1(page, L, H, o = {}) { const T = H.T; await H.until(() => window.farm.step === 'fill', 'the crate'); await H.pages('Training Table, part one', { picture: 'table-instructions' }); await sleep(600); await shot(page, 'table-opens');
    const drag = async (from, to, why) => { if (!from || !to) throw new Error(`no place for ${why}`); const a = H.at(from), b = H.at(to); await H.move(a); await sleep(150); await page.mouse.down(); await sleep(90); await H.move([(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 30], 10); await H.move(b, 10); await sleep(140); await page.mouse.up(); await sleep(420); };
    // a slow page answers a drag late: wait for the tomato in the crate or the page in the book before reaching for it
    const ready = (where, id) => H.until(([w, k]) => { const t = typeof window.farm.targets === 'function' ? window.farm.targets() : window.farm.targets; return !!(t && t[w] && t[w][k]); }, `${id} in the ${where === 'tray' ? 'crate' : 'book'}`, 30, [where, id]);
    const put = async (id, label, how) => { await ready('tray', id); const t = await T(); if (how === 'drag') await drag(t.tray[id], t.headings[label], id); else { await H.click(t.tray[id], id); await H.click(t.headings[label], label); } try { await ready('pages', id); } catch (e) { fail(`Training Table: ${id} did not reach the book`); } };
    const back = async (id, how) => { await ready('pages', id); const t = await T(); if (how === 'drag') await drag(t.pages[id], t.trayZone, id); else { await H.click(t.pages[id], id); await H.click(t.trayZone, 'crate'); } await ready('tray', id); };
    for (const [k, id] of ['ripe1', 'ripe2', 'ripe3', 'ripe4', 'ripe5', 'ripe6'].entries()) await put(id, 'Ripe', k % 2 ? 'click' : 'drag');
    await put('green-medium', 'Not ripe yet', 'click'); await put('brown-medium', 'Rotten', 'drag'); await shot(page, 'table-book-full');
    await H.click((await T()).act, 'Start the belt'); await H.until(() => window.farm.step === 'result' && window.farm.shown, 'the first result'); await sleep(600); await shot(page, 'table-first-result');
    if (!o.lazy) { await H.click((await T()).act, "Change Pip's examples"); await H.until(() => window.farm.step === 'fill', 'the book again');
    for (const [k, id] of ['ripe2', 'ripe3', 'ripe4', 'ripe5', 'ripe6'].entries()) await back(id, k % 2 ? 'click' : 'drag');
    await put('ripe-small', 'Ripe', 'drag'); await put('ripe-big', 'Ripe', 'click'); await put('half-medium', 'Not ripe yet', 'drag'); await put('mouldy-medium', 'Rotten', 'click'); await put('green-small', 'Not ripe yet', 'drag');
    await H.click((await T()).act, 'Start the belt'); await H.until(() => window.farm.step === 'result' && window.farm.shown, 'the second result'); await sleep(600); await shot(page, 'table-second-result'); }
    // (backlog plan 10) part two opens with two instruction pages; the last page's own button starts the belt
    await H.click((await T()).go, 'Go on to the new crate'); await H.until(() => window.farm.step === 'purple', 'the new crate'); await sleep(500);
    if (!(await H.pages('Training Table, part two', { picture: 'table-nell-brings-midnight' }))) await H.click((await T()).act, 'Start the belt'); await H.until(() => window.farm.step === 'purple-result' && window.farm.shown, 'the purple result'); await sleep(500); await shot(page, 'table-purple-result');
    { const pr = (await T()).results.find((r) => r.wrong && /^p[1-4]$/.test(r.id)); await H.click(pr && pr.xy, 'a purple tomato'); await sleep(500); }
    await H.until(() => window.farm.step === 'pages' && Object.keys(window.farm.targets().tray).length === 6, 'four more pages', 30); await sleep(1200);
    await put('m1', 'Ripe', 'drag'); await put('m5', 'Rotten', 'click');
    await H.click((await T()).act, 'Start the belt'); await H.until(() => window.farm.step === 'purple-result-2' && !document.getElementById('act').hidden, 'the last result'); await sleep(600); await shot(page, 'table-purple-result-again');
    // (backlog plan 3.2) part three, Kit's peppers: two pages, Kit's book, the belt, a wrong pepper's card, two swaps, the belt again (as the level's own play.mjs)
    await H.click((await T()).go, "Go on to Kit's peppers"); await H.until(() => !!document.body.dataset.instruct || window.farm.step === 'peppers', 'Kit and his pages', 60);
    await H.pages("Training Table, Kit's peppers", { picture: 'table-kit-brings-peppers' }); await H.until(() => window.farm.step === 'peppers', "Kit's book", 60); await sleep(800); await shot(page, 'table-kits-book');
    await H.click((await T()).act, 'Start the belt'); await H.until(() => window.farm.step === 'pepper-result' && window.farm.shown, 'the pepper result', 60); await sleep(600); await shot(page, 'table-pepper-result');
    if (!o.lazy) { { const pep = (await T()).results.find((r) => r.wrong); await H.click(pep && pep.xy, 'a wrong pepper'); await sleep(500); await shot(page, 'table-pepper-match-card'); }
    await H.click((await T()).act, "Change Pip's examples"); await H.until(() => window.farm.step === 'swap', 'the swapping');
    for (const [pg, sp] of [['k1', 's1'], ['k4', 's3']]) { await H.click((await T()).pages[pg], `page ${pg}`); await sleep(600); await H.click((await T()).tray[sp], `spare ${sp}`); await sleep(900); }
    await shot(page, 'table-two-swaps'); await H.click((await T()).act, 'Start the belt'); await H.until(() => window.farm.step === 'pepper-result' && window.farm.shown, 'the second pepper result', 60); await sleep(600); await shot(page, 'table-pepper-result-again'); }
    await H.click((await T()).go, 'Finish'); await H.until(() => window.farm.step === 'end', 'the end'); await sleep(4500); await shot(page, 'table-end');
    await sleep(4000); await shot(page, 'table-end-nell-has-let-go-of-pip'); },   // Nell stops looking at Pip 1.2 s after she stacks the crate
  async 2(page, L, H, o = {}) { await H.pages('Weed Hunt', { appear: 30, picture: 'weeds-instructions' }); await H.until(() => window.farm.mode() === 'tag' && !window.farm.busy(), 'the tag step', 30); await sleep(900); await shot(page, 'weeds-opens');
    // (proud plan H2, 9 Dec 2026) the pointer rests on plants so that the place labels are seen. (backlog plan 4.3, 4.5) in stage one only the sunny plants
    // and Mina's pumpkin take a press, so the plant in the sun is shown here and the muddy plant and the plant in the shade in stage two, below
    const rest = async (list) => { const t = await H.T(); for (const [k, where] of list) { if (!t[`plant:${k}`]) { fail(`Weed Hunt: no plant ${k} to rest the pointer on`); continue; }
      await H.move(H.at(t[`plant:${k}`]), 8); await sleep(900); await shot(page, where === 'muddy' ? 'weeds-pointer-on-a-muddy-plant' : `weeds-pointer-on-a-${where === 'shade' ? 'plant-in-the-shade' : 'sunny-plant'}`); } };
    await rest([['1:7', 'sunny']]);
    // one click on purpose on the sky, away from every plant: Florence says how to tag (the sentence must fit in her band)
    { const W = await H.E(() => innerWidth); await H.click([Math.round(W * 0.5), 70], 'a missed click'); await sleep(900); const s = await H.E(() => window.farm.say());
      log('after a missed click Florence says:', s); if (!/yellow ring/.test(s)) fail(`Weed Hunt: a missed click did not give the tagging sentence (it said "${s}")`); await shot(page, 'weeds-missed-click'); }
    const tag = async (key, label) => { let t = await H.T(); await H.click(leaves(t[`plant:${key}`], key), key); await sleep(250); t = await H.T(); await H.click(t[t.keep ? (label === 'Keep' ? 'keep' : 'pull') : 'changeTag'], label); await sleep(500); };
    // (backlog plan 4.3) one press on "Send Digby" sends Digby down both test rows: there is no fourth-row button
    const run = async (name) => { let t = await H.T(); await H.click(t.send3, 'send3'); await H.until(() => window.farm.step === 'row4', 'row 4', 40);
      await H.until(() => window.farm.mode() === 'result' && !window.farm.busy() && document.querySelector('[data-role=finish]'), 'the result', 60); await sleep(600); await shot(page, name); };
    for (const k of ['1:6', '1:7', '1:8']) await tag(k, 'Keep'); for (const k of ['2:6', '2:7', '2:8']) await tag(k, 'Pull'); await run('weeds-first-result');
    if (!o.lazy) { await H.click((await H.T()).change, 'change'); await H.until(() => window.farm.mode() === 'tag' && !window.farm.busy(), 'the tag step again', 30); await sleep(600);
    await rest([['1:1', 'shade'], ['1:4', 'muddy']]);
    await tag('3:9', 'Keep'); await tag('1:3', 'Keep'); await tag('1:4', 'Keep'); await tag('2:3', 'Pull'); await tag('2:0', 'Pull'); await tag('1:0', 'Keep'); await run('weeds-second-result'); }
    await H.click((await H.T()).finish, 'finish'); await H.until(() => window.farm.step === 'end' && !window.farm.busy(), 'the end', 30); await sleep(1500); await shot(page, 'weeds-end'); },
  async 3(page, L, H, o = {}) { await H.until(() => window.farm && window.farm.mode() === 'leaf' && !!window.farm.targets().leaf, 'the leaf', 40); await sleep(1500);
    await doctorPages(H, 'Crop Doctor', 'doctor-instructions'); await shot(page, 'doctor-opens');
    const c = async (name) => H.click(await H.where(name), name); const choose = async (P, act) => { if (P) { await c(`shelf:${P}`); await sleep(700); } await c(`act:${act}`); await sleep(500); };
    await choose(null, 'treat'); await choose('B', 'leave'); await choose('C', 'treat'); await c('shelf:D'); await sleep(3200); await c('act:leave'); await sleep(400); await choose('E', 'leave'); await choose('F', 'leave');
    await c('days'); await H.until(() => window.farm.mode() === 'result' && window.farm.marks().length === 2 && window.farm.marks().every(Boolean), 'the first result', 30); await sleep(600); await shot(page, 'doctor-first-result');
    if (!o.lazy) { await c('change'); await sleep(900); await c('shelf:C'); await sleep(800); await c('wipe'); await H.until(() => !!document.querySelector('.bub.fern.click'), 'Fern speaks', 10); await sleep(300); await c('bubble'); await sleep(500); await c('act:leave');
    await c('shelf:D'); await sleep(700); await c('act:watch'); await c('shelf:E'); await sleep(700); await c('turn'); await sleep(1100); await c('act:treat'); await sleep(400);
    await c('days'); await H.until(() => window.farm.mode() === 'result' && window.farm.marks().length === 2 && window.farm.marks().every(Boolean), 'the second result', 30); await sleep(600); await shot(page, 'doctor-second-result'); }
    await c('teach'); await sleep(1500); await c('plant:C'); await sleep(1300); await c('plant:E'); await sleep(1400);
    // a slow page: press "Send Fern" only once both plants are in and the level is ready for it, and press again if the first press came while it was still busy
    for (let k = 0; ; k++) { await H.until(() => window.farm.mode() === 'teach' && window.farm.added().length === 2 && !window.farm.busy(), 'Fern ready to go', 30); await c('send');
      try { await H.until(() => window.farm.mode() !== 'teach', 'Fern sent', 20); break; } catch (e) { if (k >= 2) throw e; log(`Send Fern: press ${k + 1} not taken, pressing again`); } }
    await H.until(() => ['ask', 'end'].includes(window.farm.mode()), 'Fern asks', 30); await sleep(500); await shot(page, 'doctor-fern-asks');
    const row2 = await H.E(() => window.farm.row2()); for (const o of row2.out.filter((x) => !x.sure)) { await c(`row2:${o.letter}`); await sleep(700); await c('act:leave'); await sleep(600); }
    await H.until(() => window.farm.mode() === 'end', 'the end', 15); await sleep(2200); await shot(page, 'doctor-end'); },
  async 4(page, L, H, o = {}) { await H.until(() => !!(window.farm && window.farm.state), 'the beds', 40); await sleep(1500);
    // (backlog plan 5.1, 5.3) the level opens in the low view, moves to the working view, and then shows three instruction pages; the third is a try-it page
    await H.pages('Water Predictor', { appear: 60, picture: 'water-instructions' }); await H.until(() => !window.farm.state().busy, 'the beds after the pages', 30); await sleep(600); await shot(page, 'water-opens');
    const st = () => H.E(() => window.farm.state());
    const bed = async (k) => H.click((await H.T())[`bed${k}`], `bed ${k}`);
    const probe = async (k) => { await bed(k); await H.until(() => { const s = window.farm.state(); return !s.busy && !s.close && s.open >= 0; }, 'the choices', 20); };
    const empty = async () => H.click((await H.T()).empty, 'the grass');
    const away = async () => { await H.move(H.at((await H.T()).empty), 8); await sleep(150); };
    const tray = async (w) => { const t = await H.T(); const i = t.trayWords.findIndex((x) => x.includes(w)); if (i < 0) throw new Error(`no button ${w}`); await H.click(t.tray[i], w); };
    const choose = async (w) => H.click(await tgt(w), w);
    // (backlog plan 5.4) "Next" in the band: after choosing what Drip learns from, and Florence's sentences that wait for it (hold); then the beds take presses again
    const next = async (why, sec = 20) => { const t0 = Date.now(); for (;;) { const t = await H.T(), i = (t.trayWords || []).findIndex((x) => x === 'Next'); if (i >= 0) { await H.click(t.tray[i], `${why}: Next`); await sleep(600); return true; }
      if (Date.now() - t0 > sec * 1000 * SLOW) { log(`no "Next" for ${why}`); return false; } await sleep(200); } };
    const unheld = () => H.until(() => { const s = window.farm.state(); return !s.holding && !s.busy; }, 'the beds to take presses again', 30);
    // (14 Dec 2026) a flag, a hook or a choice is missing from the targets while the camera glides back from a bed (the tags are hidden then): wait for it
    const tgt = async (name, sec = 20) => { const t0 = Date.now(); for (;;) { const xy = (await H.T())[name], s = await st(); if (xy && !s.busy) return xy; if (Date.now() - t0 > sec * 1000 * SLOW) return xy; await sleep(200); } };
    const hang = async (k) => { await H.click(await tgt(`hang-${k}`), `hang ${k}`); await sleep(500); };
    // (14 Dec 2026) backlog plan 5.1 and 5.5 took the flag buttons over the beds away: what Drip saw and its closest example (the match card of before)
    // are now in the bed's panel, which opens when the bed is clicked. A flag can no longer be clicked, so the script no longer presses one
    const card = async (k) => { log(`  (the flag of bed ${k} is no longer a button; its match card is in the bed's panel)`); };
    const goOn = async () => { const b = await st(); await H.click(await tgt('go'), 'Let tomorrow come'); await sleep(400); const s = await st(); if (/not checked every bed/.test(s.say)) await H.click((await H.T()).go, 'Let tomorrow come'); return b.tries.sat + b.tries.sun; };
    const result = async (name, had) => { await H.until((h) => { const s = window.farm.state(); return s.tries.sat + s.tries.sun > h && s.result && !s.busy && s.signs.length >= 5; }, 'the result', 60, had); await sleep(500); await shot(page, name); };
    await probe(1); await empty(); await probe(3); await empty(); await card(5); await result('water-first-result', await goOn());
    if (!o.lazy) { await tray('Change the flags'); await sleep(600);
    for (const k of [2, 4, 5, 6]) { await probe(k); await sleep(300); if (k === 2 || k === 5) await choose('dont'); else if (k === 6) await choose('water'); else await empty(); }
    await away(); await result('water-second-result', await goOn()); }
    await tray('Help Drip learn'); await sleep(400); await H.until(() => !window.farm.state().busy, 'the diary', 30); await sleep(500);
    await hang('colour'); await hang('weather'); await card(2); await hang('probe'); await hang('weather'); await hang('colour'); await shot(page, 'water-probe-and-weather');
    // (proud plan W4) the pointer rests on Drip's diary: it grows to one and a half times its size from its bottom right corner and stays inside the window
    { const dxy = (await H.T()).diary; if (!dxy) fail('Water Predictor: no diary in the band'); else { await H.move(H.at(dxy), 8); await sleep(800);
      const g = await H.E(() => { const d = document.querySelector('.tray .diary'); if (!d) return null; const r = d.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), vw: innerWidth, vh: innerHeight, scale: getComputedStyle(d).scale }; });
      log('the diary under the pointer:', JSON.stringify(g)); if (!g || g.scale !== '1.5') fail(`Water Predictor: the diary did not grow under the pointer (${g && g.scale})`); else if (g.l < 0 || g.t < 0 || g.r > g.vw || g.b > g.vh) fail('Water Predictor: the grown diary leaves the window');
      await shot(page, 'water-diary-under-the-pointer'); await away(); await sleep(700); } }
    await next('what Drip learns from'); await sleep(400); await shot(page, 'water-sunday-begins'); await next("Florence's sentence on Sunday", 10); await unheld();
    await probe(1); await empty(); await probe(4); await empty(); await away(); await H.until(() => window.farm.state().rain, 'the rain forecast', 20); await sleep(800);
    await shot(page, 'water-the-forecast-changes'); await next('the rain forecast', 15); await unheld(); await sleep(300);
    for (const k of [5, 6]) { await probe(k); const s = await st(); if (s.plan[k - 1] !== 'none') await choose('dont'); else await empty(); }
    await away(); await result('water-monday-result', await goOn());
    await tray('Finish'); await sleep(5500); await H.until(() => !window.farm.state().busy, 'the end', 30); await sleep(600); await shot(page, 'water-end'); },
  async 5(page, L, H, o = {}) { await sleep(1500); await shot(page, 'harvest-opens'); const step = (s) => H.until((x) => window.farm.step === x && !(window.farm.busy && window.farm.busy()), s, 60, s);
    const role = (r) => H.sel(`[data-role="${r}"]`, r);
    await H.pages('New Season Harvest', { appear: 15, picture: 'harvest-instructions' });   // (backlog plan 10) the opening's first page is a shared instruction page
    await H.sel('button:has-text("Start the harvest")'); await sleep(4500); await shot(page, 'harvest-during-the-run'); await step('result'); /* (proud plan N2) Pip's eye during the run */ await sleep(1800); await shot(page, 'harvest-first-result');
    const close = async () => { const W = await H.E(() => innerWidth), Hh = await H.E(() => innerHeight); await H.click([Math.round(W * 0.55), Math.round(Hh * 0.68)], 'close the card'); };
    for (const id of ['r6', 'r4', 'r8']) { await role(`ring:${id}`); await sleep(900); await close(); } await sleep(3000);
    if (!o.lazy) { await role('idea:crate'); await sleep(700); await H.sel('button:has-text("Try the next row")'); await step('ideas'); await sleep(1200); await shot(page, 'harvest-crate-result');
    await role('idea:rule'); await sleep(900); await H.sel('button:has-text("Try the next row")'); await step('ideas'); await sleep(1200); }
    await role('idea:camera'); await step('camera'); await sleep(500);
    const photo = async (id) => { const t = await H.T(); const xy = t[`photo:${id}`]; if (!xy) throw new Error(`no apple ${id} in the photo view`); await H.click(xy, id); await sleep(700); await role('label:Ripe'); await sleep(800); };
    for (const id of ['russet1', 'russet2', 'russet3']) await photo(id); await shot(page, 'harvest-three-russets');
    await role('run'); await step('result'); await sleep(1800); await shot(page, 'harvest-result-8');
    if (!o.lazy) { await role('change'); await step('camera'); for (let k = 0; k < 2; k++) { await role('page1'); await sleep(300); await role('takeout'); await sleep(400); }
    for (const id of ['red-shade1', 'greening1']) await photo(id);
    await role('run'); await step('result'); await sleep(1800); await shot(page, 'harvest-result-12'); }
    await role('send'); await sleep(3800); await shot(page, 'harvest-send-off-3-seconds'); await step('end'); /* (proud plan N3) three seconds into the truck's leaving */ await sleep(600); await shot(page, 'harvest-end'); },
  async 6(page, L, H, mode = 'meant') { const tag = mode === 'careless' ? '-careless' : '';   // mode 'ending': the supper as the game page plays it after the harvest, with the reveal (?seg=ending)
    await H.until(() => window.farm && window.farm.ready, 'the supper', 40); await sleep(1200); await shot(page, `supper-opens${tag}`);
    const pick = async (name, k = 0) => { const t0 = Date.now(); for (;;) { const t = await H.T(); const a = t[name] && t[name][k]; if (a) return [a.x, a.y]; if (Date.now() - t0 > 30000 * SLOW) throw new Error(`no ${name}`); await sleep(150); } };
    const c = async (name, k) => H.click(await pick(name, k), name);
    await c('book'); await H.until(() => window.farm.step === 'book', 'the book'); await sleep(900); await shot(page, 'supper-book-pip');
    for (let k = 0; k < 3; k++) { await c('next'); await sleep(900); } await shot(page, 'supper-book-drip'); for (let k = 0; k < 3; k++) { await c('prev'); await sleep(800); }
    // the Mission Debrief (7 Dec): the first day and the last, with the trade-off cards; one card is enlarged and closed again
    await c('go'); await H.until(() => window.farm.step === 'firstlast', 'the debrief'); await sleep(1200); await shot(page, `supper-debrief${tag}`);
    await c('tcard'); await sleep(700); await shot(page, `supper-debrief-card-enlarged${tag}`); await H.click([40, 300], 'close the card'); await sleep(600);
    if (await H.E(() => !!document.querySelector('.big.on'))) fail('Harvest Supper: the enlarged debrief card did not close');
    // Florence's questions (backlog plan 9.2, 14 Dec 2026): each is made from the child's own record, and a question that fits nothing is left out, so a
    // child may be asked three, two, one or none. The level's quiz.js gives the list of the last ask() (slot, form, answer ids and the answer marked right),
    // which this script only reads. The answer cards can be pressed once they have been dealt
    const dealt = () => H.until(() => { const q = [...document.querySelectorAll('.dq-q')].pop(), a = q ? [...q.querySelectorAll('.dq-ans')] : []; return a.length === 3 && a.every((x) => !x.classList.contains('rf-deal') || x.classList.contains('ready')); }, 'the answers dealt', 20).then(() => sleep(500));
    const answer = async (i, why) => { const t0 = Date.now(); for (;;) { const xy = await H.E((k) => { const q = [...document.querySelectorAll('.dq-q')].pop(), a = q && q.querySelectorAll('.dq-ans')[k]; if (!a || !a.offsetWidth) return null; const r = a.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, i);
      if (xy) return H.click(xy, why); if (Date.now() - t0 > 20000 * SLOW) throw new Error(`no answer ${i + 1} for ${why}`); await sleep(100); } };
    // (9 Dec 2026, QUESTIONS.md 35) the child's first answers are kept: the record's answers from an earlier play, read before this play answers anything
    const before = await H.E(() => { let r = window.farm.record(); if (typeof r === 'string') { try { r = JSON.parse(r); } catch (e) { r = null; } } return r && r.supper && Array.isArray(r.supper.quiz) && r.supper.quiz.length ? r.supper.quiz : null; });
    log('the record holds these answers before this play:', JSON.stringify(before));
    await c('go'); await H.until(() => /^q[123]$/.test(window.farm.step) || window.farm.step === 'question', 'the questions', 20);
    // (14 Dec 2026) the level sets its step to q1 a moment before quiz.js has made the list, so the list is read once the first question stands on the
    // screen (or once the level has gone on to the teacher's question, when Florence has nothing to ask)
    const QL = await (async () => { const t0 = Date.now(); for (;;) { const r = await H.E(async () => { const m = await import('./quiz.js'); return { cur: m.current, q: !!document.querySelector('.dq-q'), step: window.farm.step }; });
      if (r.cur.length && r.q) return r.cur; if (r.step === 'question') return []; if (Date.now() - t0 > 30000 * SLOW) { fail(`Harvest Supper: no list of questions (step ${r.step})`); return r.cur; } await sleep(300); } })(); log(`Florence asks ${QL.length} question${QL.length === 1 ? '' : 's'}:`, QL.map((q) => `slot ${q.slot + 1} form ${q.form} [${q.ids.join(', ')}] meant ${q.ids[q.right]}`).join('; '));
    const want = ['skipped', 'skipped', 'skipped'];
    for (let k = 0; k < QL.length; k++) { const q = QL[k], other = q.right === 0 ? 1 : 0, last = k === QL.length - 1;
      await H.until((n) => window.farm.step === `q${n}`, `question ${k + 1}`, 15, q.slot + 1); await dealt(); await shot(page, `supper-q${q.slot + 1}${tag}`);
      if (mode === 'careless') { // another answer and the quiet "Go on" on the first question, then "Skip the questions" on the next
        if (k === 0) { await answer(other, `another answer (${q.ids[other]})`); await sleep(900); await shot(page, 'supper-q1-another-answer-careless'); want[q.slot] = q.ids[other]; await c('qquiet'); }   // after another answer the way on is the quiet "Go on"
        else { await c('qskip'); break; }
      } else { // the answers Florence means
        await answer(q.right, `the answer meant (${q.ids[q.right]})`); await sleep(1400); await shot(page, `supper-q${q.slot + 1}-the-answer-meant`); want[q.slot] = q.ids[q.right]; await c('qsun'); }
      if (!last) await sleep(300); }
    // (PART-2-PLAN.md section 6) in the ending, Florence's thanks and one button, then the postcard, the badge and perhaps the stamp over the supper table
    if (mode === 'ending') { await H.until(() => window.farm.step === 'asked', 'the thanks after the questions', 30); await sleep(1200); await shot(page, 'supper-after-the-questions'); await H.sel('#tray .btn', 'Go on');
      await L.f.waitForSelector('.ms-reveal', { timeout: 60000 * SLOW }); await sleep(2600); await shot(page, 'supper-the-reveal'); const stamp = await H.E(() => !!document.querySelector('.ms-stamp')); log(stamp ? 'the reveal shows the stamp' : 'the reveal shows no stamp');
      if (stamp) { await H.sel('#tray .btn', 'Go on'); await sleep(4500); await shot(page, 'supper-the-postcard-turned'); } await H.text('Keep the postcard'); }
    else if (await H.E(() => !!document.querySelector('.ms-reveal, .disc-shade-card, .jobs'))) fail('Harvest Supper from its sign shows the reveal, a fact card or the jobs');
    await H.until(() => window.farm.step === 'question', "the teacher's question", 20); await sleep(2600); await shot(page, `supper-question${tag}`);
    const sup = await H.E(() => { let r = window.farm.record(); if (typeof r === 'string') { try { r = JSON.parse(r); } catch (e) { r = null; } } return r && r.supper; });
    const clicked = await H.E(() => window.farm.quiz); if (JSON.stringify(clicked) !== JSON.stringify(want)) fail(`Harvest Supper: this play's answers are ${JSON.stringify(clicked)}, not ${JSON.stringify(want)}`);
    const keep = before || want; log('the record keeps supper:', JSON.stringify(sup), before ? '(the first answers, kept from the earlier play)' : '(this play is the first)');
    if (!sup || JSON.stringify(sup.quiz) !== JSON.stringify(keep)) fail(`Harvest Supper: the record's supper.quiz is ${JSON.stringify(sup && sup.quiz)}, not ${JSON.stringify(keep)}`);
    // (proud plan U1, and round 2 item 1) 2.5 s glide, Rosa 3.2 s, then 3 s and 6 s of the truck's drive; the last picture after Joe and Mina have turned
    await c('go'); const tGo = Date.now() - 260;
    if (!tag) { await sleep(Math.max(0, 8700 - (Date.now() - tGo))); await shot(page, 'supper-truck-3-seconds-into-its-drive'); await sleep(Math.max(0, 11700 - (Date.now() - tGo))); await shot(page, 'supper-truck-6-seconds-into-its-drive'); }
    await H.until(() => window.farm.done === true && window.farm.settled === true, 'the good night', 40); await sleep(900); await shot(page, `supper-good-night${tag}`);
    const end = await H.E(() => ({ say: document.getElementById('say').innerText, btn: [...document.querySelectorAll('button')].filter((b) => b.offsetParent).map((b) => b.textContent.trim()) })); log('closing words:', end.say.replace(/\s+/g, ' '), '| buttons:', end.btn.join(' / '));
    if (/trial level/i.test(end.say)) fail('Harvest Supper: the closing words still speak of a trial level'); if (!end.btn.includes(NEXT)) fail(`Harvest Supper: no "${NEXT}" button at the end`); },
};

// ---- a part of the game: open the page, play levels FROM to TO, keep the state ------------------------------------------------------------------
async function openGame(query = '', storage = null) { const ctx = await browser.newContext({ viewport: { width: SIZE[0], height: SIZE[1] } }), page = await ctx.newPage();
  page.on('pageerror', (e) => fail(`page error: ${e.message}`)); page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) fail(`console error: ${m.text().slice(0, 200)}`); });
  if (FAST) await ctx.addInitScript(SKIPDRAW);
  if (GAP) await ctx.addInitScript((gap) => { const raf = window.requestAnimationFrame.bind(window); let list = [], on = false, n = 0; const run = (t) => { const l = list; list = []; on = false; for (const [, cb] of l) cb(t); if (list.length) go(); }, go = () => { if (on) return; on = true; setTimeout(() => raf(run), gap); }; window.requestAnimationFrame = (cb) => { list.push([++n, cb]); go(); return n; }; window.cancelAnimationFrame = (id) => { list = list.filter((q) => q[0] !== id); }; }, GAP);
  await page.addInitScript((s) => { try { if (!sessionStorage.getItem('rf-loaded') && window.top === window) { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); sessionStorage.setItem('rf-loaded', '1'); } } catch (e) { /* none */ } }, storage || (FROM === 0 && !BACK ? {} : state.storage));
  await page.goto(`${GAME}?${process.env.QUERY || 'fx=on'}${query}`); await page.waitForFunction(() => window.game, null, { timeout: 60000 * SLOW }); return { ctx, page }; }

async function sheetOf(files, to, cols) { const pg = await browser.newPage({ viewport: { width: 1600, height: 400 } });
  await pg.setContent(`<body style="margin:0;background:#1f2a44;font:600 13px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:5px;padding:5px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(f, '.jpg')}</figcaption></figure>`).join('')}</div></body>`);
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

if (MARKS) { // each level's mark before and after a change of its field, seen close up
  const out = path.join(PICS, 'marks'); fs.mkdirSync(out, { recursive: true });
  const READY = await (async () => { const { ctx, page } = await openGame('&map=6'); await sleep(3000); const r = await page.evaluate(() => window.game.READY); await ctx.close(); return r; })();
  const change = { table: (r) => { r.table.last = { ...r.table.last, right: 10, wrong: 4, asked: 2 }; }, weeds: (r) => { r.weeds.last = { ...r.weeds.last, cropsPulled: 3, weedsLeft: 4 }; },
    doctor: (r) => { r.doctor.last = { spread: 2, wasted: 1 }; r.doctor.acts = { ...r.doctor.acts, B: 'watch', F: 'watch' }; }, water: (r) => { r.water.sunday = [1, 2, 3, 4, 5, 6]; }, harvest: (r) => { r.harvest.last = { ...r.harvest.last, right: 8, thrown: 3 }; r.harvest.crates = 4; } };
  const LV = { table: 1, weeds: 2, doctor: 3, water: 4, harvest: 5 };
  for (const [fld, fn] of Object.entries(change)) for (const which of ['ready', 'changed']) { const rec = JSON.parse(JSON.stringify(READY)); delete rec.supper; if (which === 'changed') fn(rec);
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(); page.on('pageerror', (e) => fail(`page error: ${e.message}`));
    await page.addInitScript((r) => { try { if (window.top === window) localStorage.setItem('robotfarm.v1', JSON.stringify(r)); } catch (e) { /* none */ } }, rec);
    await page.goto(`${GAME}?fx=on&map=${fld === 'harvest' ? 5 : 4}&keep&look=${LV[fld]}`); await sleep(6000); const f = path.join(out, `${fld}-${which}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); log('picture', path.relative(here, f)); await ctx.close(); }
  await sheetOf(fs.readdirSync(out).filter((f) => /-(ready|changed)\.jpg$/.test(f)).sort((a, b) => a.split('-')[0].localeCompare(b.split('-')[0]) || (a.includes('ready') ? -1 : 1)).map((f) => path.join(out, f)), path.join(out, 'sheet.jpg'), 2);
} else if (SIZES) { // the map and the first screen of every level at three sizes
  const out = path.join(PICS, 'sizes'); fs.mkdirSync(out, { recursive: true });
  for (const [w, h] of String(opt('--size-list', '1280x720,1366x768,1920x1080,1024x768')).split(',').map((s) => s.split('x').map(Number))) { const ctx = await browser.newContext({ viewport: { width: w, height: h } }), page = await ctx.newPage(); page.on('pageerror', (e) => fail(`page error at ${w}x${h}: ${e.message}`));
    for (const m of [0, 1, 4, 5, 6]) { await page.goto(`${GAME}?fx=on&map=${m}`); await page.waitForFunction(() => window.game, null, { timeout: 60000 * SLOW }); await sleep(5000);
      const c = await page.evaluate(() => window.game.clash); for (const x of c) fail(`${w}x${h} map ${m}: a sign touches ${x}`);
      const t = await G(page); for (const [k, xy] of Object.entries(t)) { if (k === 'alive' || !xy) continue; if (xy[0] < 0 || xy[0] > w || xy[1] < 0 || xy[1] > h) fail(`${w}x${h} map ${m}: ${k} is off the screen`); }
      for (const b of await page.evaluate(WORDS)) fail(`${w}x${h} map ${m}: ${b}`); await page.screenshot({ path: path.join(out, `map${m}-${w}x${h}.jpg`), type: 'jpeg', quality: 80 }); }
    for (let i = 1; i <= 6; i++) { await page.goto(`${GAME}?fx=on&step=${i}`); const L = await level(page, i); await sleep(4000); await chip(L, i);
      for (const b of await L.f.evaluate(WORDS)) fail(`${w}x${h} level ${i}: ${b}`); const menu = (await G(page)).mapButton;
      if (!menu || menu[0] < 0 || menu[0] > w || menu[1] < 0 || menu[1] > h) fail(`${w}x${h} level ${i}: the map button is not on the screen`); await page.screenshot({ path: path.join(out, `level${i}-${w}x${h}.jpg`), type: 'jpeg', quality: 80 }); }
    // the Mission Debrief inside the game, with the record of the whole run (pictures/state.json): the debrief, one card enlarged, and question 1
    { let st = null; try { st = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (e) { fail('the debrief at sizes needs pictures/state.json from a whole run'); }
      if (st) { const c2 = await browser.newContext({ viewport: { width: w, height: h } }), p2 = await c2.newPage(); p2.on('pageerror', (e) => fail(`page error at ${w}x${h}: ${e.message}`));
        await p2.addInitScript((s) => { try { if (window.top === window && !sessionStorage.getItem('rf-loaded')) { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); sessionStorage.setItem('rf-loaded', '1'); } } catch (e) { /* none */ } }, st.storage);
        await p2.goto(`${GAME}?fx=on&step=6`); const L = await level(p2, 6), H = hand(p2, L); await H.until(() => window.farm && window.farm.ready, 'the supper', 40); await sleep(1500);
        const pick = async (name) => { const t0 = Date.now(); for (;;) { const t = await H.T(); const a = t[name] && t[name][0]; if (a) return [a.x, a.y]; if (Date.now() - t0 > 30000 * SLOW) throw new Error(`no ${name} at ${w}x${h}`); await sleep(150); } };
        await H.click(await pick('book'), 'book'); await H.until(() => window.farm.step === 'book', 'the book'); await sleep(900); 
        // a slow page can let the first turn of the page go by while the book is still opening: turn again until the button to go on comes (it comes after the first turn)
        for (let k = 0; ; k++) { await H.click(await pick('next'), 'next page'); try { await H.until(() => { const t = typeof window.farm.targets === 'function' ? window.farm.targets() : window.farm.targets; return !!(t && t.go && t.go[0]); }, 'the button after the first turn', 20); break; } catch (e) { if (k >= 2) throw e; log(`${w}x${h}: the page did not turn, turning again`); } }
        await H.click(await pick('go'), 'go');
        await H.until(() => window.farm.step === 'firstlast', 'the debrief'); await sleep(1500); for (const b of await L.f.evaluate(WORDS)) fail(`${w}x${h} debrief: ${b}`);
        const cut = await L.f.evaluate(() => [...document.querySelectorAll('.dq-ans, .big, [class*=debrief] *')].filter((e) => e.offsetParent && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2) && getComputedStyle(e).overflow !== 'visible').map((e) => (e.className || e.tagName) + ': ' + e.textContent.trim().slice(0, 40)));
        for (const x of cut) fail(`${w}x${h} debrief: words cut in ${x}`); await p2.screenshot({ path: path.join(out, `debrief-${w}x${h}.jpg`), type: 'jpeg', quality: 80 });
        await H.click(await pick('tcard'), 'a card'); await sleep(800); await p2.screenshot({ path: path.join(out, `debrief-card-${w}x${h}.jpg`), type: 'jpeg', quality: 80 }); await H.click([40, 300], 'close'); await sleep(600);
        if (await H.E(() => !!document.querySelector('.big.on'))) fail(`${w}x${h} debrief: the enlarged card did not close`);
        await H.click(await pick('go'), 'go'); await H.until(() => window.farm.step === 'q1', 'question 1'); await H.until(() => { const a = [...document.querySelectorAll('.dq-ans')]; return a.length === 3 && a.every((x) => !x.classList.contains('rf-deal') || x.classList.contains('ready')); }, 'the answers', 20); await sleep(600);
        for (const b of await L.f.evaluate(WORDS)) fail(`${w}x${h} question 1: ${b}`); await p2.screenshot({ path: path.join(out, `debrief-q1-${w}x${h}.jpg`), type: 'jpeg', quality: 80 }); await c2.close(); } }
    log(`${w}x${h} checked`); await ctx.close(); }
} else if (CLOSING) { // (closing the open items, 9 December) single maps by address and the end of New Season Harvest, at each size, with the plan's measures
  const out = path.join(PICS, 'closing'); fs.mkdirSync(out, { recursive: true });
  // --extra-query (for example wraprung=2): added to every address of this check and to the pictures' names, so that a second run does not replace the first
  const XQ = opt('--extra-query', ''), xq = XQ ? `&${XQ}` : '', xn = XQ ? `-${XQ.replace(/[^a-z0-9]+/gi, '')}` : '';
  for (const [w, h] of String(opt('--size-list', '1366x768')).split(',').map((s) => s.split('x').map(Number))) {
    const pic = async (page, name) => { await page.screenshot({ path: path.join(out, `${name}-${w}x${h}${xn}.jpg`), type: 'jpeg', quality: 82 }); log('picture', `closing/${name}-${w}x${h}${xn}.jpg`); await pressCheck(page, `${name}-${w}x${h}`); for (const b of await page.evaluate(WORDS)) fail(`${name} ${w}x${h}: ${b}`); };
    for (const m of [1, 4, 5, 6]) { const ctx = await browser.newContext({ viewport: { width: w, height: h } }), page = await ctx.newPage(); page.on('pageerror', (e) => fail(`page error at ${w}x${h} map ${m}: ${e.message}`));
      await page.goto(`${GAME}?fx=on&map=${m}${xq}`); await page.waitForFunction(() => window.game, null, { timeout: 60000 * SLOW }); await mapReady(page); await page.mouse.move(Math.round(w / 2), h - 20); await sleep(5000);
      await pic(page, `map${m}`); await measures(page, `map${m}`);
      if (m === 4) { const w0 = await page.evaluate(() => window.game.walkers()); await sleep(4000 * SLOW);   /* at most 0.1 s of walking a frame: a slow page needs SLOW times as long */ const w1 = await page.evaluate(() => window.game.walkers()); await pic(page, `map${m}-4-seconds-later`); await measures(page, `map${m}-4-seconds-later`);
        for (const nm of ['fern', 'nell']) { const a = w0.find((x) => x.name === nm), b = w1.find((x) => x.name === nm); if (!a || !b) continue; const mv = Math.round(Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]));
          log(`MEASURE ${nm} map4 ${w}x${h}: clip ${a.clip} why "${a.why}" moved ${mv} px in ${4 * SLOW} s`); if (a.clip < (nm === 'fern' ? 1 : 0.9) || a.why || mv < 3) fail(`${nm} on map 4 at ${w}x${h}: clip ${a.clip}, why "${a.why}", moved ${mv} px`); } }
      if (m === 6) { const xy = (await G(page)).sign6; if (xy) { await page.mouse.move(xy[0], xy[1], { steps: 12 }); await sleep(700); await pic(page, 'map6-harvest-supper-tile-under-the-pointer'); } }
      await ctx.close(); }
    // the end of New Season Harvest, opened by address at its send-off (the level's own ?at=truck), and the turning outline of its last button
    { const ctx = await browser.newContext({ viewport: { width: w, height: h } }), page = await ctx.newPage(); page.on('pageerror', (e) => fail(`page error at ${w}x${h} harvest end: ${e.message}`));
      await page.goto(`${GAME}?fx=on&step=5&part=at%3Dtruck`); const L = await level(page, 5), H = hand(page, L);
      try { await H.until(() => window.farm.step === 'end' && !(window.farm.busy && window.farm.busy()), 'the end of New Season Harvest', 90); await sleep(1500);
        const b = await L.f.evaluate((words) => { const el = [...document.querySelectorAll('button')].find((x) => x.offsetParent && x.textContent.trim() === words); if (!el) return null; const r = el.getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom), next: el.dataset.press, vw: innerWidth }; }, NEXT);
        if (!b) fail(`harvest end ${w}x${h}: no "${NEXT}" button`); else { const room = b.vw - (b.r + 9); log(`MEASURE harvest end ${w}x${h}: button ${JSON.stringify(b)}; the outline's right edge ${b.r + 9}, ${room} px inside the window`); if (room < 4) fail(`harvest end ${w}x${h}: the outline is ${room} px inside the window`); }
        await pic(page, 'harvest-end'); } catch (e) { fail(`harvest end ${w}x${h}: ${e.message.split('\n')[0]}`); await pic(page, 'harvest-end-stopped'); }
      await ctx.close(); }
    log(`${w}x${h} checked`); }
} else if (EXTRAS) { // the rest of the map: a locked sign, the picture books, the new-game question, things that answer the mouse
  const out = path.join(PICS, 'extras'); fs.mkdirSync(out, { recursive: true }); const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage();
  page.on('pageerror', (e) => fail(`page error: ${e.message}`)); await page.goto(`${GAME}?fx=on&map=3`); await page.waitForFunction(() => window.game, null, { timeout: 60000 * SLOW }); await mapReady(page);
  const press = async (xy, why) => { if (!xy) throw new Error(`no place for ${why}`); await page.mouse.move(xy[0], xy[1], { steps: 10 }); await sleep(250); await page.mouse.down(); await sleep(70); await page.mouse.up(); await sleep(500); };
  const pic = async (name) => { await page.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 82 }); log('picture', `extras/${name}.jpg`); for (const b of await page.evaluate(WORDS)) fail(`${name}: ${b}`); };
  await press((await G(page)).sign5, 'the locked harvest sign'); await sleep(200); await pic('locked-sign-clicked'); const why = await page.evaluate(() => window.game.say()); log('Florence:', why); if (!/opens when/.test(why)) fail('a locked sign did not say what to play first');
  await press((await G(page)).books, 'the picture books'); await sleep(400); await pic('books-pip');
  for (let k = 0; k < 3; k++) { const t = await G(page); if (!t['Turn the page']) break; await press(t['Turn the page'], 'turn the page'); } await pic('books-last-page');
  await press((await G(page))['Close the book'], 'close the book');
  for (const who of ['joe', 'biscuit', 'pip']) { const a = (await G(page)).alive[who]; if (a) { await page.mouse.move(a[0], a[1], { steps: 8 }); await sleep(500); await press(a, who); } } await pic('things-clicked');
  { const a = (await G(page)).alive.biscuit; await page.mouse.move(a[0] + 60, a[1] + 60, { steps: 4 }); await sleep(300); await page.mouse.move(a[0], a[1], { steps: 6 }); await sleep(180); await pic('biscuit-hops-under-the-pointer'); }
  const hops = await page.evaluate(() => window.game.hops); log(`figures that hopped under the pointer: ${hops}`); if (hops < 3) fail('the figures on the map did not answer the pointer');
  // the map's own small buttons (owner, 8 Dec 2026: no drop-down list): the music button changes its words, and "Start a new game" asks first
  { const t = await G(page), m = t['Music on'] || t['Music off']; if (!m) fail('no music button on the map'); else { const was = t['Music on'] ? 'Music on' : 'Music off'; await press(m, 'the music button'); const t2 = await G(page); if (t2[was]) fail(`the music button still says "${was}"`); else log('the music button now says', t2['Music on'] ? 'Music on' : 'Music off'); await press(t2['Music on'] || t2['Music off'], 'the music button again'); } }
  // (backlog plan 3.3, 12 Dec 2026) "AI Lab start page" is on the world map now: the farm map has the round globe button instead, and no start page button
  { const gl = await page.evaluate(() => [...document.querySelectorAll('.press-corner-btn')].filter((b) => b.offsetParent && !b.closest('#play')).map((b) => b.getAttribute('aria-label'))); log('round buttons on the map:', JSON.stringify(gl)); if (gl.length !== 1) fail(`the map has ${gl.length} round buttons, not the one globe`); if ((await G(page))['AI Lab start page']) fail('"AI Lab start page" is still on the farm map'); }
  await pic('map-small-buttons'); await press((await G(page))['Start a new game'], 'start a new game'); await pic('new-game-question'); await press((await G(page))['No, keep my game'], 'no');
  const st = await page.evaluate(() => window.game.played); if (st.length !== 4) fail(`"No, keep my game" changed the game: ${st}`); else log('the game was kept');
  await ctx.close();
} else if (BACK) { // back into three finished levels from the farm map
  const { ctx, page } = await openGame(); await mapReady(page); await shot(page, 'back-map-at-the-start');
  // Weed Hunt again, careless this time: the first six tags only, then Finish; the map must show the weeds that were left
  { const L = await clickSign(page, 2, 'back-weed-hunt'); const H = hand(page, L); await chip(L, 2); await H.pages('Weed Hunt again', { appear: 30, picture: 'back-weeds-instructions' }); await H.until(() => window.farm.mode() === 'tag' && !window.farm.busy(), 'tags', 30); await sleep(800);
    const tag = async (key, label) => { let t = await H.T(); await H.click(leaves(t[`plant:${key}`], key), key); await sleep(250); t = await H.T(); await H.click(t[t.keep ? (label === 'Keep' ? 'keep' : 'pull') : 'changeTag'], label); await sleep(500); };
    const say0 = await H.E(() => window.farm.say()); log('Weed Hunt on a replay opens with:', say0);
    // a replay starts with the tags of the last game kept; the careless child sends Digby at once
    // the careless child tags as few plants as Digby will take, all in the sunny end, and sends him at once
    let t = await H.T(); for (const [k, w] of [['1:6', 'Keep'], ['2:6', 'Pull'], ['1:7', 'Keep'], ['2:7', 'Pull'], ['1:8', 'Keep'], ['2:8', 'Pull']]) { if (t.send3) break; await tag(k, w); t = await H.T(); }
    // (backlog plan 4.3) one press sends Digby down both test rows
    await H.click(t.send3, 'send3'); await H.until(() => window.farm.step === 'row4', 'row 4', 40);
    try { await H.until(() => window.farm.mode() === 'result' && !window.farm.busy() && document.querySelector('[data-role=finish]'), 'the result', 60); }
    catch (e) { log('stuck at:', JSON.stringify(await H.E(() => ({ mode: window.farm.mode(), step: window.farm.step, busy: window.farm.busy(), say: window.farm.say(), t: Object.keys(window.farm.targets() || {}) })))); await shot(page, 'back-weeds-stuck', false); throw e; }
    await sleep(500); await shot(page, 'back-weeds-result');
    await H.click((await H.T()).finish, 'finish'); await H.until(() => window.farm.step === 'end' && !window.farm.busy(), 'the end', 30); await sleep(1500); await home(page, H, 2); }
  // Crop Doctor again, left half-way through by the "Farm map" button
  { const L = await clickSign(page, 3, 'back-crop-doctor'); const H = hand(page, L); await chip(L, 3); await H.until(() => window.farm.mode() === 'leaf' && !!window.farm.targets().leaf, 'the leaf', 40); await sleep(1200); await doctorPages(H, 'Crop Doctor again', 'back-doctor-instructions');
    await H.click(await H.where('act:treat'), 'treat'); await sleep(500); await shot(page, 'back-doctor-half-way');
    // one press on the round map button over the level goes back to the farm map (owner, 8 Dec 2026: no drop-down list)
    { const m = (await G(page)).mapButton; if (!m) throw new Error('no map button over the level'); await page.mouse.move(m[0], m[1], { steps: 10 }); await sleep(400); await shot(page, 'back-doctor-map-button-under-the-pointer', false); await page.mouse.down(); await sleep(70); await page.mouse.up(); }
    await page.waitForFunction(() => window.game.playing < 0, null, { timeout: 20000 * SLOW }); await mapReady(page); await shot(page, 'back-map-after-leaving-crop-doctor'); }
  // Harvest Supper again, all the way through
  { const L = await clickSign(page, 6, 'back-harvest-supper'); const H = hand(page, L); await chip(L, 6); await PATH[6](page, L, H, 'careless'); await home(page, H, 6); }
  await saveState(page); await ctx.close();
} else if (QUESTIONS) { // route F: Harvest Supper's questions inside the game, from the map's ready-made record
  await questionsRoute({
    open: async (size) => { const { ctx, page } = await openGame('&step=6&part=at%3Dq1', {}); const L = await level(page, 6); return { ctx, page, L }; },
    farewell: () => !!window.farm && (['question', 'night', 'end'].includes(window.farm.step) || window.farm.done === true),
    quizOf: (page, L) => L.f.evaluate(() => { try { const r = window.farm.record(); return (typeof r === 'string' ? JSON.parse(r) : r).supper.quiz; } catch (e) { return null; } }) });
} else if (MISTAKES) { // route C: each level by itself, its first try (the weaker plan), "Try another" and the better plan, with the discoveries counted
  OUT = path.join(PICS, 'mistakes'); shotN = 0; const DKEY = 'robotfarm.discovery.v1';
  for (let i = Math.max(1, +opt('--from', 1)); i <= Math.min(5, +opt('--to', 5)); i++) { const { ctx, page } = await openGame(`&step=${i}`, {});
    try { const D = await page.evaluate(async () => (await import('../farm/discoveries.js')).DISCOVERIES.events.map((e) => ({ id: e.id, level: e.level, kind: e.kind, why: e.why })));
      const L = await level(page, i); const H = hand(page, L); await chip(L, i);
      await L.f.evaluate(() => { window.__slips = []; new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList.contains('disc-slip')) window.__slips.push(n.textContent.replace(/\s+/g, ' ').trim()); }).observe(document.body, { childList: true, subtree: true }); });
      await PATH[i](page, L, H, {});
      const slips = await L.f.evaluate(() => window.__slips), got = await page.evaluate((k) => { try { return Object.keys(JSON.parse(localStorage.getItem(k)).got || {}); } catch (e) { return []; } }, DKEY);
      log(`${NAMES[i]}: discoveries on the device ${JSON.stringify(got)}; notices ${slips.length}`);
      for (const e of D.filter((x) => x.level === i)) { const n = slips.filter((t) => t.includes(e.why.slice(0, 30))).length; log(`  ${e.kind} ${e.id}: ${got.includes(e.id) ? 'found' : 'not found'}, its notice rose ${n} time(s)`); if (n > 1) fail(`${NAMES[i]}: the discovery ${e.id} was awarded ${n} times`); if (e.kind === 'improve' && !got.includes(e.id)) fail(`${NAMES[i]}: the better plan did not award ${e.id}`); } }
    catch (e) { fail(`mistakes ${NAMES[i]}: ${e.message.split('\n')[0]}`); await shot(page, `${NAMES[i]}-stopped`, false); }
    await ctx.close(); }
} else if (CARELESS) { // route B: a careless child on the farm map and in Crop Doctor, whose two instruction pages have a "Back" (Weed Hunt and Harvest Supper careless are in --back)
  OUT = path.join(PICS, 'careless'); shotN = 0; const { ctx, page } = await openGame('&map=1', {});
  try { await mapReady(page); const press = async (xy, why) => { if (!xy) throw new Error(`no place for ${why}`); await page.mouse.move(xy[0], xy[1], { steps: 4 }); await page.mouse.down(); await sleep(50); await page.mouse.up(); };
    // clicks on the farm itself, away from the signs and buttons
    for (const xy of [[200, 200], [640, 300], [1000, 420], [80, 460], [420, 480], [900, 120]]) { if ((await page.evaluate(([x, y]) => (document.elementFromPoint(x, y) || {}).tagName, xy)) !== 'CANVAS') continue; await press(xy, 'the farm'); await sleep(250); }
    await sleep(500); await shot(page, 'careless-clicked-the-farm'); if ((await page.evaluate(() => window.game.playing)) >= 0) fail('a click on the farm opened a level');
    // a locked sign: it says what to play first
    { const t = await G(page); if (t.sign5) { await press(t.sign5, 'the locked harvest sign'); await sleep(600); const s = await page.evaluate(() => window.game.say()); log('a locked sign: Florence says', s); if (!/opens when/.test(s)) fail('a locked sign did not say what to play first'); await shot(page, 'careless-a-locked-sign'); } else log('no locked sign is drawn at ?map=1'); }
    // a double click on the open sign opens one level, once
    { const t = await G(page); await page.mouse.move(t.sign3[0], t.sign3[1], { steps: 8 }); await page.mouse.dblclick(t.sign3[0], t.sign3[1]); }
    let L = await level(page, 3); await sleep(800); { const n = await page.evaluate(() => document.querySelectorAll('#hold iframe').length); if (n !== 1) fail(`a double click opened ${n} frames`); }
    // "Back" on every instruction page, then clicks on nothing in the level
    await pagesWithBack(page, L, 'Crop Doctor'); for (const xy of [[300, 200], [900, 300], [640, 650]]) await press(xy, 'nothing'); await sleep(500); await shot(page, 'careless-crop-doctor-clicked-about');
    // the round map button pressed twice at once: the farm map, and not the world map behind it (the globe stands in the same corner)
    { const m = (await G(page)).mapButton; if (!m) throw new Error('no map button over the level'); await page.mouse.move(m[0], m[1], { steps: 8 }); await page.mouse.dblclick(m[0], m[1]); await sleep(1500); }
    if (!/robot-farm\/game\//.test(page.url())) fail(`a double click on the map button left the game for ${page.url()}`); await mapReady(page); await shot(page, 'careless-back-from-crop-doctor-at-once');
    if ((await page.evaluate(() => window.game.played)).includes(3)) fail('leaving Crop Doctor at once marked it as played');
    // the music button twice at once, and "Start a new game" answered no
    { const t = await G(page), m = t['Music on'] || t['Music off']; if (m) { await page.mouse.move(m[0], m[1], { steps: 6 }); await page.mouse.dblclick(m[0], m[1]); await sleep(500); } }
    await press((await G(page))['Start a new game'], 'Start a new game'); await sleep(900); await shot(page, 'careless-new-game-question'); await press((await G(page))['No, go back'], 'No'); await sleep(500);
    if (!(await page.evaluate(() => window.game.played)).includes(0)) fail('"No, go back" changed the game'); else log('"No, go back" kept the game'); }
  catch (e) { fail(`careless: ${e.message.split('\n')[0]}`); await shot(page, 'careless-stopped', false); }
  await ctx.close();
} else if (!SHEET) {
  const { ctx, page } = await openGame(); log(`part: levels ${FROM} to ${TO}`);
  for (let i = FROM; i <= TO; i++) { const t0 = Date.now();
    let L; if (i === 0) { L = await level(page, 0); await sleep(1500); } else if (i === 6 && await page.waitForFunction(() => window.game.ending, null, { timeout: 15000 * SLOW }).then(() => true, () => false)) { L = await level(page, 6); await sleep(1500); }   // the ending begins by itself after the harvest
    else { if (i === FROM) { await mapReady(page); await shot(page, `map-before-${NAMES[i]}`); } L = await clickSign(page, i, NAMES[i]); }
    const H = hand(page, L); await chip(L, i);
    try { await PATH[i](page, L, H, i === 6 ? (ALT ? 'careless' : 'ending') : { alt: ALT, lazy: LAZY }); } catch (e) { fail(`${NAMES[i]}: ${e.message.split('\n')[0]}`); await shot(page, `${NAMES[i]}-stopped`, false); break; }
    await counts(L, i); await home(page, H, i); state.levels[i].seconds = Math.round((Date.now() - t0) / 1000); log(`${NAMES[i]} took ${state.levels[i].seconds} s with the map`); await saveState(page); }
  log('played:', JSON.stringify(await page.evaluate(() => window.game.played)), 'signs', JSON.stringify(await page.evaluate(() => window.game.signState())));
  await ctx.close();
}

// ---- the totals and the contact sheet ------------------------------------------------------------------------------------------------------------
if (!MARKS && !SIZES && !EXTRAS && !MISTAKES && !QUESTIONS && !CARELESS) {
  const lv = Object.values(state.levels), sum = (k) => lv.reduce((n, c) => n + (+c[k] || 0), 0);
  log(`totals over ${lv.length} levels: presses that only move on ${sum('moveOn')} (+ ${lv.length} last buttons back to the map), decisions ${sum('decisions')} + ${state.signClicks} signs chosen on the map,`
    + ` longest wait ${Math.max(0, ...lv.map((c) => +c.longestWait || 0))} s, script time ${sum('seconds')} s; arrivals ${state.arrivals.map((a) => a[1].toFixed(1)).join(', ')} s`);
  if (TO === 6 || SHEET || BACK) { const files = fs.readdirSync(PLAY).filter((f) => /^\d{3}-.*\.jpg$/.test(f)).sort(); const pg = await browser.newPage({ viewport: { width: 1600, height: 400 } });
    await pg.setContent(`<body style="margin:0;background:#1f2a44;font:600 13px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:5px;padding:5px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(PLAY, f)).toString('base64')}"><figcaption style="padding:2px">${f.replace('.jpg', '')}</figcaption></figure>`).join('')}</div></body>`);
    await sleep(800); await pg.screenshot({ path: path.join(PICS, 'sheet.jpg'), type: 'jpeg', quality: 78, fullPage: true }); log(`sheet: pictures/sheet.jpg with ${files.length} pictures`); }
}
if (MISTAKES || QUESTIONS || CARELESS) { const files = fs.readdirSync(PLAY).filter((f) => /^\d{3}-.*\.jpg$/.test(f)).sort().map((f) => path.join(PLAY, f)); if (files.length) await sheetOf(files, path.join(PICS, 'sheet.jpg'), 4); }
console.log(`\nproblems: ${problems.length}`); for (const q of [...new Set(problems)]) console.log('  ' + q);
await browser.close(); srv.close(); process.exitCode = problems.length ? 1 : 0;
