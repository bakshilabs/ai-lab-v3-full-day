// Plays the whole of Wildlife Detective with the real mouse: it reads where things are on the screen (the game's window.game.targets(), each level's
// own window.wild and the elements of the level's page) and then moves, presses and releases the mouse at those pixel positions. It never calls a
// function of the game or of a level to make anything happen.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --from 0 --to 0      the opening, from a fresh start
//   ... --from 1 --to 1, ... --from 7 --to 7       one level a run, each well under nine minutes; run them one after another
//   --back            back into finished levels: the opening again from the landing with coral, Night Cameras left half-way, Follow Ripple the other way
//   --rescue-again    The Rescue Plan again with the barrier moved (run after level 6)
//   --careless        a careless child on the map and in the levels' frames (pictures/careless/)
//   --records X       the closing with the record X: full, nowater, norescue or empty, through the debrief and the three questions (pictures/records/)
//   --sizes           the map and the debrief at four laptop sizes (pictures/sizes/)
//   --sheet           makes the contact sheets again from the pictures already saved
// The device memory (localStorage) is carried from one run to the next in pictures/state.json. Port 8829, with its own web server.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(here, '../../..');   // SITE_ROOT: serve the built site (games/ecotown/dist/eco-town) instead of docs/redesign
const PORT = +(process.env.PORT || 8829), args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; }, has = (k) => args.includes(k);
// LOOK=plain: without the glow and the softer lighting, for a machine with software 3D that several builders share
const SLOW = +process.env.SLOW || 1;   // SLOW: multiplies every waiting limit of this script, for a slow machine with software 3D (for example SLOW=20)
// The routes of the release check (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md section 7) that the flags above did not cover, added 14 Dec 2026:
//   --size 1366x768   (routes A and H) the size of the window for an ordinary run and for the routes below (1280 by 720 when not given)
//   --alt             (route D) with --from/--to: Coral in the opening, the ripples and the waiting in Follow Ripple, and The Rescue Plan tried again with the
//                     barrier in the brook. Run it in its own pictures folder (PICS_SUB=alternates), --from 0 --to 0 --alt, then each level to 7 with --alt
//   --mistakes        (route C) levels 1 to 6 each by itself from the ready-made record with no discoveries: the straight route's first try (the weaker
//                     plan), its "Try another" and the better plan; checks which discoveries were awarded and that none came twice (pictures/mistakes/)
//   --questions       (route F) the questions inside the game, four times: with the hint, another answer first, two other answers, and skipped (pictures/questions/)
//   --least           with --from/--to: the least that each level allows (careless.mjs starts it): the reveal must have no stamp and no word about one
//   --closings        (route G) the ending with the glass under three quarters and with every discovery, back to the map, "My discoveries", "Start a new game"
// (27 Dec 2026, PART-2-PLAN.md) after level 6 the game goes on by itself: the walk at dawn and its debrief, the three questions, the postcard and the badge, and the
// farewell. Since stage 2 it begins with My Nature Reserve and ends on the three choices. --from 7 --to 7 plays that ending from pictures/state.json, and each level prints the discoveries on the device at its end
const SIZE = opt('--size', '1280x720').split('x').map(Number), ALT = has('--alt'), MISTAKES = has('--mistakes'), LEAST = has('--least'), QUESTIONS = has('--questions'), CLOSINGS = has('--closings');
const FROM = +opt('--from', 0), TO = +opt('--to', FROM), BACK = has('--back'), AGAIN6 = has('--rescue-again'), CARELESS = has('--careless'), RECORDS = opt('--records', ''), SIZES = has('--sizes'), SHEET = has('--sheet');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (process.env.SITE_ROOT && !q.url.startsWith('/api/')) console.log('MISSING FILE', q.url); r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const GAME = `http://localhost:${PORT}/concepts/wildlife-detective/game/index.html`, PICS = path.join(here, 'pictures', process.env.PICS_SUB || ''), PLAY = path.join(PICS, 'play'), STATE = path.join(PICS, 'state.json');   // PICS_SUB: a folder under pictures/ for this run's pictures and state (for example built-site)
fs.mkdirSync(PLAY, { recursive: true });
const NAMES = ['0-the-quiet-river', '1-night-cameras', '2-follow-ripple', '3-rain-on-the-river', '4-the-whole-picture', '5-the-case-board', '6-the-rescue-plan', '7-the-river-at-dawn'];
const LSPEED = { 2: 2, 4: 2 };
const problems = [], T0 = Date.now(), log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a);
const fail = (m) => { problems.push(m); console.log('FAIL', m); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- the state carried between runs --------------------------------------------------------------------------------------------------------
let state = { storage: {}, levels: {}, plateClicks: 0, arrivals: [], florence: [] };
const fresh = FROM === 0 && !BACK && !AGAIN6 && !CARELESS && !RECORDS && !SIZES && !SHEET && !MISTAKES && !QUESTIONS && !CLOSINGS;
if (!fresh && !RECORDS && !SIZES && !SHEET && !CARELESS && !MISTAKES && !QUESTIONS && !CLOSINGS) { try { state = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (e) { fail('no pictures/state.json: run the earlier parts first'); } }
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
  // the level's title shows only for its first few seconds: after ten seconds of the level's page, it must never be on show again
  const tt = location.pathname.includes('/levels/') && document.querySelector('.press-title'); if (tt && !tt.dataset.seenAt) tt.dataset.seenAt = performance.now(); /* the title's own time is counted from when it was first seen on show, not from the page's load: a slow load is not a title that stays (11 Dec 2026) */ if (tt && performance.now() - tt.dataset.seenAt > 7000 && !tt.classList.contains('gone') && +getComputedStyle(tt).opacity > 0.05) bad.push(`the title "${tt.textContent.trim().slice(0, 40)}" is still on show`);
  return bad; };
const frameOf = (page) => page.frames().find((f) => f !== page.mainFrame() && /\/levels\//.test(f.url())) || null;
async function checkWords(page, name) { const bad = await page.evaluate(WORDS).catch(() => []); const fr = frameOf(page); if (fr && (await page.evaluate(() => window.game && window.game.playing >= 0))) bad.push(...(await fr.evaluate(WORDS).catch(() => [])).map((b) => `in the level: ${b}`));
  for (const b of new Set(bad)) fail(`${name}: ${b}`); }
// ---- the owner's revision of 8 Dec 2026: at most one "next" press on the screen, no yellow glow anywhere, the placeholder note nowhere -----------------
const PROBE = () => { const vis = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && !el.closest('[hidden]'); };
  const name = (e) => (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30) || e.getAttribute('aria-label') || e.getAttribute('data-name') || (e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className) || e.tagName;
  const nexts = [...document.querySelectorAll('[data-press="next"]')].filter(vis).map(name);
  const yellow = (c) => { const m = (c || '').match(/[\d.]+/g); if (!m) return false; const [r, g, b, a = 1] = m.map(Number); return r > 200 && g > 150 && b < 140 && a > 0.15; };
  const glow = new Set();
  for (const el of document.querySelectorAll('body *')) { const s = getComputedStyle(el); if (s.boxShadow === 'none' && !s.filter.includes('drop-shadow')) continue; if (!vis(el)) continue;
    if (s.boxShadow !== 'none') for (const part of s.boxShadow.split(/,(?![^(]*\))/)) { if (part.includes('inset')) continue; const col = (part.match(/rgba?\([^)]*\)/) || [''])[0], px = part.replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g) || []; if (px.length >= 3 && parseFloat(px[2]) > 2 && yellow(col)) glow.add(`${name(el)} (box-shadow ${part.trim()})`); }
    for (const m of s.filter.matchAll(/drop-shadow\((rgba?\([^)]*\)) (-?[\d.]+px) (-?[\d.]+px) (-?[\d.]+px)\)/g)) if (parseFloat(m[4]) > 2 && yellow(m[1])) glow.add(`${name(el)} (drop-shadow ${m[1]} ${m[4]})`); }
  const trial = [...document.querySelectorAll('.trial')].some(vis);
  return { nexts, glow: [...glow].slice(0, 6), trial }; };
const nextLog = [];
async function probe(page, name) { const out = [await page.evaluate(PROBE).catch(() => null)]; const fr = frameOf(page); if (fr && (await page.evaluate(() => window.game && window.game.playing >= 0).catch(() => false))) out.push(await fr.evaluate(PROBE).catch(() => null));
  const nexts = out.filter(Boolean).flatMap((o) => o.nexts); nextLog.push([name, nexts]); log(`  next on this screen: ${nexts.length} ${JSON.stringify(nexts)}`);
  for (const o of out.filter(Boolean)) { for (const g of o.glow) fail(`${name}: a yellow glow on ${g}`); if (o.trial) fail(`${name}: the placeholder note is on show`); } }
const KEEP = process.env.KEEP ? new RegExp(process.env.KEEP) : null;   // KEEP: only the pictures whose names match are painted and saved; the words and the presses are checked at every one all the same
async function shot(page, name, words = true) { if (KEEP && !KEEP.test(name)) { log(`no picture kept of ${name}`); await probe(page, name); if (words) await checkWords(page, name); return; } shotN++; const f = path.join(OUT, `${String(shotN).padStart(3, '0')}-${name}.jpg`); await paint(page, true); await page.screenshot({ path: f, type: 'jpeg', quality: 82, timeout: 240000 }); await paint(page, false); log('picture', path.relative(here, f)); await probe(page, name); if (words) await checkWords(page, name); }

// ---- the frame of the level being played, and the mouse in it -----------------------------------------------------------------------------
async function level(page, i) { const t0 = Date.now(); for (;;) { const f = frameOf(page); if (f && f.url().includes(NAMES[i])) { // (14 Dec 2026) The Case Board is open while its cards arrive and through its three instruction pages, but sets ready only after them: the level is
      // open there once its step is 'arriving', 'told' or 'pin' (PATH[5] ends the arrival with a click and presses the pages)
      try { if (await f.evaluate((five) => !!(window.wild && (window.wild.ready || (five && ['arriving', 'told', 'pin'].includes(window.wild.step)))), i === 5)) break; } catch (e) { /* loading */ } }
    if (Date.now() - t0 > 150000 * SLOW) throw new Error(`level ${i} did not open`); await sleep(250); }
  const f = frameOf(page), box = await (await page.$('#hold iframe')).boundingBox(); return { f, ox: box.x, oy: box.y }; }
function hand(page, L) {
  const f = L.f, H = {
    f, page,
    at: (xy) => (xy ? [xy[0] + L.ox, xy[1] + L.oy] : null),                    // a point in the level's own pixels, on the page
    W: (fn, a) => f.evaluate(fn, a),
    async box(sel) { const l = f.locator(sel).first(); if (!(await l.count())) return null; if (!(await l.isVisible().catch(() => false))) return null; const b = await l.boundingBox({ timeout: 3000 * SLOW }).catch(() => null); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; },
    async click(xy, why = 'a place') { if (!xy) throw new Error(`no place on the screen for ${why}`); await page.mouse.move(xy[0] - 24, xy[1] - 10, { steps: 3 }); await page.mouse.move(xy[0], xy[1], { steps: 8 }); await sleep(110); await page.mouse.down(); await sleep(70); await page.mouse.up(); await sleep(150); },
    // (15 Dec 2026) on a slow machine a box can be missed while the page is busy drawing: looked for again for up to 15 seconds (times SLOW)
    async wbox(sel, ms = 15000) { let xy = await H.box(sel); for (const t0 = Date.now(); !xy && Date.now() - t0 < ms * SLOW;) { await sleep(250); xy = await H.box(sel); } return xy; },
    async sel(sel, why) { const l = f.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(250); const b = await l.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], why || sel); },
    async press(words, exact = true) { const find = async () => { let l = f.getByRole('button', { name: words, exact }).filter({ visible: true }).first();
        if (!(await l.count())) l = f.locator('button, .btn', { hasText: words }).filter({ visible: true }).first(); return l; };
      // (14 Dec 2026) while the button is not in sight, the instruction pages and held sentences in its way are pressed through
      let l = await find(); { const end = Date.now() + 90000 * SLOW; while (!(await l.count()) && Date.now() < end) { if (!(await H.insOnce(`on the way to "${words}"`))) await sleep(300); l = await find(); } }
      await l.waitFor({ state: 'visible', timeout: 5000 * SLOW }); await f.waitForFunction(() => !window.wild || window.wild.ready !== false, null, { timeout: 60000 * SLOW }).catch(() => {}); await sleep(450); const b = await l.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], words); log('  pressed', JSON.stringify(words)); },
    async pressText(sel, text) { const l = f.locator(sel, { hasText: text }).filter({ visible: true }).first(); await l.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(300); const b = await l.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], text); log('  pressed', JSON.stringify(text)); },
    async drag(from, to, steps = 22, pause = 18) { if (!from || !to) throw new Error('nothing to drag'); await page.mouse.move(from[0], from[1], { steps: 5 }); await sleep(100); await page.mouse.down(); await sleep(80); for (let k = 1; k <= steps; k++) { await page.mouse.move(from[0] + (to[0] - from[0]) * k / steps, from[1] + (to[1] - from[1]) * k / steps); await sleep(pause); } await sleep(150); await page.mouse.up(); await sleep(450); },
    // (14 Dec 2026) the backlog build put instruction pages (Next, Back, Show me; "Skip the instructions" only when read before, and "Start a new game"
    // forgets that) and held sentences (one "Next") into levels 1 to 5. insOnce presses the one in sight: the skip, else Next or the held Next, else Show me
    async insOnce(why) { for (const k of ['skip', 'last', 'next', 'hold', 'showme']) { const l = f.locator(`[data-instruct="${k}"]`).filter({ visible: true }).first();
        if (!(await l.count().catch(() => 0))) continue; const b = await l.boundingBox().catch(() => null); if (!b) continue; const t = (await l.textContent().catch(() => '')).replace(/\s+/g, ' ').trim();
        await sleep(350); await H.click([b.x + b.width / 2, b.y + b.height / 2], `the instructions' "${t}"`); log(`  pressed the instructions' "${t}" (${why})`); await sleep(k === 'showme' ? 2500 : 700); return true; }
      return false; },
    pending: () => f.evaluate(() => !!document.body.dataset.instruct || [...document.querySelectorAll('[data-instruct="hold"]')].some((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; })).catch(() => false),
    // a step counts as reached only when no instruction page or held sentence is showing; until then they are pressed through
    async through(fn, a, ms, why) { const end = Date.now() + ms * SLOW; let n = 0;
      for (;;) { if ((await f.evaluate(fn, a).catch(() => false)) && !(await H.pending())) return; if (Date.now() > end) throw new Error(`${why}: not reached in ${Math.round(ms * SLOW / 1000)} s (step ${await f.evaluate(() => window.wild && window.wild.step).catch(() => '?')})`);
        if (await H.insOnce(why)) { if (++n > 60) throw new Error(`${why}: more than 60 instruction presses`); } else await sleep(250); } },
    ready: (st, ms = 120000) => H.through((s) => window.wild && window.wild.ready && (!s || [].concat(s).includes(window.wild.step)), st || null, ms, `ready${st ? ` at ${[].concat(st).join(' or ')}` : ''}`),
    step: (st, ms = 120000) => H.through((s) => window.wild && [].concat(s).includes(window.wild.step), st, ms, `step ${[].concat(st).join(' or ')}`),
    until: (fn, a, ms = 90000) => f.waitForFunction(fn, a, { timeout: ms }),
  };
  return H; }
// (backlog plan, 12 Dec 2026) the instruction pages of each level are checked page by page by game/backlog-shots.mjs; this script marks them read in the
// device memory (SEEN below), so that their first page offers "Skip the instructions", and presses it when it comes
// (14 Dec 2026) "Start a new game" forgets that the pages were read, so a fresh run has no skip: the pages are then pressed through one by one
// (Show me on a page that asks the child to try). Level 1's pages come only when photograph 1 is opened; H.step and H.press press them there
async function skipPages(H, ms = 15000) { try { await H.f.waitForFunction(() => !!document.body.dataset.instruct, null, { timeout: ms * SLOW }); } catch (e) { return false; }
  await sleep(600); const end = Date.now() + 120000 * SLOW; while (await H.W(() => !!document.body.dataset.instruct).catch(() => false)) { if (Date.now() > end) throw new Error('the instruction pages did not end');
    if (!(await H.insOnce('the instruction pages'))) await sleep(300); } return true; }
// (backlog plan 1.5 and 1.6) what we found: "Next" on the result, "Put it in the case file", then the ranger's question held with "Next"
// (14 Dec 2026) in Night Cameras the result's "Next" first shows the river from the Upper Riffle to Kingfisher Pool and asks where the cameras saw
// nothing alive (level.js alive2, step 'strip'); Kingfisher Pool is the answer meant, and the band's "Next" after it brings the finding step
async function findingStep(H) { await H.press('Next');
  try { await H.f.waitForFunction(() => window.wild && (window.wild.step === 'strip' || window.wild.step === 'finding' || !!document.querySelector('[data-found-file]')), null, { timeout: 20000 * SLOW }); } catch (e) { /* went on as before */ }
  if ((await H.W(() => window.wild && window.wild.step).catch(() => '')) === 'strip') { await sleep(2000); await shot(H.page, 'cameras-the-river-strip');
    await H.sel('.rpart[data-part="pool"]', 'Kingfisher Pool'); log('  pressed "Kingfisher Pool"'); await sleep(1500); await shot(H.page, 'cameras-the-river-strip-answered'); await H.press('Next'); }
  const file = H.f.locator('[data-found-file]').first(); await file.waitFor({ state: 'visible', timeout: 120000 * SLOW }); await sleep(2500);
  const b = await file.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], 'Put it in the case file'); log('  pressed "Put it in the case file"');
  const hold = H.f.locator('[data-instruct="hold"]').filter({ visible: true }).first(); try { await hold.waitFor({ state: 'visible', timeout: 20000 * SLOW }); await sleep(900); await shot(H.page, 'the-ranger-asks'); const c = await hold.boundingBox(); await H.click([c.x + c.width / 2, c.y + c.height / 2], 'Next'); log('  pressed the ranger\'s "Next"'); } catch (e) { /* no question from the ranger after this level */ } }
const SEEN = Object.fromEntries(['cameras', 'ripple', 'water', 'picture', 'board'].map((k) => [`instruct:seen:wildlife.${k}.told`, '1']));

// ---- the reserve map ---------------------------------------------------------------------------------------------------------------------------
const G = (page) => page.evaluate(() => window.game.targets());
// No drop-down list (owner, 8 Dec 2026): over a level, "Reserve map" is the round map button in the corner; on the map, the small controls are
// ordinary buttons on the screen, pressed by their words
async function viaCorner(page, words, dbl = false) { const t = await G(page);
  const xy = words === 'Reserve map' ? t.corner : t[words]; if (!xy) throw new Error(`no "${words}" on the screen`); await page.mouse.move(xy[0], xy[1], { steps: 8 }); await sleep(200);
  if (dbl) await page.mouse.dblclick(xy[0], xy[1]); else { await page.mouse.down(); await sleep(60); await page.mouse.up(); } log(`  pressed "${words}"${words === 'Reserve map' ? ' (the map button)' : ''}`); }
async function mapReady(page) { await page.waitForFunction(() => window.game && window.game.playing < 0 && !window.game.busy && !window.game.arriving, null, { timeout: 90000 * SLOW }); await sleep(900); }
async function clickPlate(page, i, name) { await mapReady(page); const t = await G(page); const xy = t[`plate${i}`]; if (!xy) throw new Error(`no plate ${i} on the map`);
  await page.mouse.move(xy[0], xy[1], { steps: 12 }); await sleep(450); await shot(page, `map-${name}-plate-under-the-pointer`); await page.mouse.down(); await sleep(70); await page.mouse.up(); state.plateClicks++;
  return level(page, i); }
async function chip(L, i) { const c = await L.f.evaluate(() => [...document.querySelectorAll('.top .chip, .chip')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()).join(' | '));
  if (!/^5(?!\d)/.test(c.trim())) fail(`level ${i}: the corner chip shows "${c}"`); else log(`chip: ${c}`);
  const end = await L.f.evaluate(() => document.body.innerText); if (/end of the trial level/i.test(end)) fail(`level ${i}: says "end of the trial level"`); }
const counts = async (L, i) => { const c = await L.f.evaluate(() => ({ ...(window.wild.counts || {}) })).catch(() => ({})); state.levels[i] = { ...c }; log(`counts ${NAMES[i]}`, JSON.stringify(c)); };
// back to the map by the level's own last button, then the arrival: a picture while the change arrives, and one when it has come
async function home(page, H, i, tag = '') { const t0 = Date.now();
  if (i <= 4 && !(await H.f.locator('button', { hasText: 'Go to the reserve map' }).filter({ visible: true }).count())) await findingStep(H);
  await H.press('Go to the reserve map', false);
  await page.waitForFunction(() => window.game.playing < 0, null, { timeout: 30000 * SLOW }); await sleep(1900); await shot(page, `map-after-${NAMES[i]}${tag}-the-change-arrives`, false);
  await page.waitForFunction(() => !window.game.arriving && (!window.game.busy || window.game.choices), null, { timeout: 40000 * SLOW }); const a = await page.evaluate(() => window.game.lastArrival);
  state.arrivals.push([i, a]); log(`arrival took ${(+a).toFixed(1)} s (the whole return ${((Date.now() - t0) / 1000).toFixed(1)} s)`); await sleep(1000); await shot(page, `map-after-${NAMES[i]}${tag}`);
  const say = await page.evaluate(() => window.game.say()); state.florence.push([i, say]); log('Florence on the map:', say); log('plates:', JSON.stringify(await page.evaluate(() => window.game.plateState()))); log('marks:', JSON.stringify(await page.evaluate(() => window.game.marks())));
  const c = await page.evaluate(() => window.game.clash); for (const x of c) fail(`map after ${NAMES[i]}: a plate touches ${x}`);
  if (i === 7 && await page.evaluate(() => window.game.mission.isComplete())) await threeChoices(page, tag); }

// ---- the case report of level 5 (PART-2-PLAN.md section 5): one slip by two clicks, one by a drag, and the last by two clicks; with a slip sent back first in the least play
async function sortReport(page, H) { await H.press('Write the case report'); await H.until(() => window.wild.step === 'report', null, 20000 * SLOW); await sleep(900); const slip = (r) => H.wbox(`.rslip[data-slip-row="${r}"]`), row = (r) => H.wbox(`.rplace[data-row="${r}"]`), put = async (s, r) => { await H.click(await slip(s), `the slip ${s}`); await H.click(await row(r), `the line ${r}`); await sleep(1300); };
  if (LEAST) { await put('unknown', 'seen'); await sleep(900); await put('unknown', 'worked'); await sleep(900); } await put('seen', 'seen'); await H.drag(await slip('worked'), await row('worked'), 14); await sleep(600); await shot(page, 'board-the-case-report'); await put('unknown', 'unknown'); await H.until(() => window.wild.step === 'ready', null, 30000 * SLOW); await sleep(500); await shot(page, 'board-the-report-is-folded'); }
// ---- My Nature Reserve after The Rescue Plan (../my-reserve/, section 8): the invitation, three homes and two animals, one night, one photograph kept, and the leave button -------------
async function reserveFrame(page) { await page.waitForFunction(() => window.game.playing === 8, null, { timeout: 120000 * SLOW }); for (const t0 = Date.now(); ;) { const f = page.frames().find((x) => x.url().includes('/my-reserve/')); if (f && await f.evaluate(() => !!(window.studio && document.querySelector('.ms-invite'))).catch(() => false)) return f; if (Date.now() - t0 > 150000 * SLOW) throw new Error('My Nature Reserve did not open'); await sleep(250); } }
async function makeReserve(page, tag = '') { const f = await reserveFrame(page), box = await (await page.$('#hold iframe')).boundingBox(), H = hand(page, { f, ox: box.x, oy: box.y }), S = () => f.evaluate(() => window.studio.read()), on = async (what, id) => H.click(H.at(await f.evaluate(([w, i]) => window.studio[w](i), [what, id])), `${what} ${id}`), sel = (s) => H.sel(s, s);
  await sleep(1500); await shot(page, `reserve-invitation${tag}`); await sel('#tray .btn'); await f.waitForFunction(() => window.studio.S.ready); await sleep(1200); await shot(page, `reserve-opens${tag}`);
  for (const [k, id] of [['flowers', 'L4'], ['trees', 'L3'], ['gravel', 'W2']]) { await sel(`[data-tool="${k}"]`); await sleep(500); await on('plot', id); await sleep(700); if ((await S()).plots[id] !== k) fail(`the reserve: ${k} did not stand on ${id}`); }
  await sel('[data-tab="animals"]'); for (const k of ['hare', 'heron', 'owl']) await sel(`[data-tool="${k}"]`); await sleep(6000); await shot(page, `reserve-by-day${tag}`); await sel('[data-act="light"]'); await f.waitForFunction(() => !window.studio.S.turning, null, { timeout: 60000 * SLOW }); await sleep(3000); await shot(page, `reserve-by-night${tag}`);
  await sel('[data-tab="cameras"]'); await sel('[data-tool="camera"]'); await sleep(500); await on('cam', 'L2'); await sleep(500); await sel('[data-tool="camera"]').catch(() => {}); await sleep(400); await on('cam', 'L2'); await f.waitForFunction(() => window.studio.S.look === 'L2' && !window.studio.S.going, null, { timeout: 60000 * SLOW }); await sleep(800); await shot(page, `reserve-through-a-camera${tag}`); await sel('[data-act="take"]'); await H.wbox('[data-act="keep"]'); await sleep(900); await shot(page, `reserve-a-photograph${tag}`); await sel('[data-act="keep"]'); await sleep(500); await sel('[data-act="back"]'); await f.waitForFunction(() => !window.studio.S.look && !window.studio.S.going, null, { timeout: 60000 * SLOW }); await sleep(500);
  const w = await S(); if (!(w.animals.includes('hare') && w.cameras.includes('L2') && w.night)) fail(`the reserve holds ${JSON.stringify(w)}`); if (!(await page.evaluate(() => JSON.parse(localStorage.getItem('wildlife.creative.photos.v1') || '[]').length))) fail('the reserve kept no photograph'); log('the reserve:', JSON.stringify(w)); await sel('[data-act="leave"]'); }
// ---- the three choices of a finished mission, over the map ---------------------------------------------------------------------------------------------------------------------
async function threeChoices(page, tag = '') { await page.locator('.ms-choices').waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(1500); await shot(page, `three-choices${tag}`); const b = await page.locator('.ms-choices button').nth(3).boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 }); await page.mouse.down(); await sleep(60); await page.mouse.up(); await mapReady(page); log('  the three choices, and back to the map'); }

// ---- the reveal over the map (../../explorer/reveal.js): the postcard, the badge and, with 75 or more found, the stamp and the fact on the back ----------------
const trayPress = async (page, words) => { const l = page.locator('#tray .btn, .ms-slip .btn', { hasText: words }).filter({ visible: true }).first(); await l.waitFor({ state: 'visible', timeout: 60000 * SLOW }); await sleep(500); const b = await l.boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 }); await sleep(150); await page.mouse.down(); await sleep(70); await page.mouse.up(); log(`  pressed "${words}"`); };
async function reveal(page, tag = '') { await page.locator('.ms-sheet').waitFor({ state: 'visible', timeout: 180000 * SLOW }); await sleep(3500); await shot(page, `reveal${tag}`);
  const plates = await page.evaluate(() => [...document.querySelectorAll('.plate.wdp, #mapbar .btn, .press-corner-btn')].filter((e) => { const s = getComputedStyle(e), b = e.getBoundingClientRect(); return b.width && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; }).length); if (plates) fail(`the reveal: ${plates} plates or buttons of the map can be seen`);
  const stamped = !!(await page.locator('#tray .btn', { hasText: 'Go on' }).count()); log('the reveal has a stamp:', stamped); if (!stamped && /stamp|Invisible Animal/i.test(await page.evaluate(() => document.body.innerText))) fail('a reveal without the stamp has a word about it'); state.stamped = stamped;
  if (stamped) { await trayPress(page, 'Go on'); await sleep(5000); await shot(page, `reveal-turned${tag}`); } await trayPress(page, 'Keep the postcard'); }
const ledger = (page) => page.evaluate(async () => { const { DISCOVERIES } = await import(new URL('./rewards-data.js', location.href).href); let got = {}; try { got = JSON.parse(localStorage.getItem('wildlife.discovery.v1')).got || {}; } catch (e) { /* none */ } return { found: Object.keys(got), sum: DISCOVERIES.events.reduce((s, e) => s + (got[e.id] ? e.points : 0), 0), missing: DISCOVERIES.events.filter((e) => !got[e.id]).map((e) => e.id) }; });

// ---- the levels, each on its brief's sample path (the same path as the level's own play.mjs) ----------------------------------------------------
const PATH = {
  async 0(page, L, H, o = {}) { // the opening fills the whole page; o.colour and o.landing for the replay from the map
    if (!o.landing) { if (await H.W(() => !!(window.wild && window.wild.title))) { await H.sel('.world-start', 'Start'); await H.until(() => window.wild.arrived, null, 120000 * SLOW); }
      await H.ready('map'); await sleep(900); await shot(page, 'opening-world-map'); await H.press('Travel to Riverbend Reserve'); await sleep(4500); await shot(page, 'opening-the-ride'); }
    // the mission briefing, once in each attempt, before the ranger speaks
    await H.until(() => window.wild.step === 'colour' || !!document.querySelector('.brief-go'), null, 120000 * SLOW); if (await H.box('.brief-go')) { await sleep(1500); await shot(page, 'opening-the-briefing'); await H.sel('.brief-go', 'Begin the mission'); }
    await H.ready('colour'); await sleep(800); await shot(page, `opening-landing${o.landing ? '-again' : ''}`);
    const c = H.f.getByText(o.colour || 'Turquoise', { exact: true }).first(); await c.waitFor({ state: 'visible' }); const b = await c.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], o.colour || 'Turquoise');
    await H.ready('find'); await sleep(900); await shot(page, 'opening-jetty');
    for (const w of ['The kingfisher', 'The rings of the fish', 'The dragonfly', 'The otter', 'The heron']) { await H.press(w); await sleep(1100); }
    await H.ready('result'); await sleep(900); await shot(page, 'opening-result'); },
  async 1(page, L, H) { await skipPages(H); await H.step('rail'); await sleep(1500); await shot(page, 'cameras-the-rail');
    const press = (w) => H.press(w, false), print = (n) => H.sel(`.print[data-n="${n}"]`, `print ${n}`);
    // (14 Dec 2026) opening photograph 1 brings the four instruction pages (the third asks the child to try the field guide); H.step presses them through
    await print(1); await H.f.waitForFunction(() => !!document.body.dataset.instruct, null, { timeout: 20000 * SLOW }).catch(() => {}); await sleep(1500); await shot(page, 'cameras-photograph-1-instructions'); await H.step('photo'); await press('I agree with Spotter'); await H.step('rail');
    await print(2); await H.step('photo'); await press('Open the field guide'); await sleep(900);
    for (const k of [0, 1]) { const g = await H.wbox(`.gmark[data-i="${k}"]`); await page.mouse.move(g[0], g[1], { steps: 8 }); await sleep(900); }   // two marked parts are rested on
    await shot(page, 'cameras-field-guide'); await press('I think it is something else'); await H.step('other'); await press('A mink'); await H.step('rail');
    await print(3); await H.step('photo'); await press('I agree with Spotter'); await H.step('rail');
    await print(4); await H.step('photo'); await press('I agree with Spotter'); await H.step('rail');
    await print(5); await H.step('photo'); await press('I agree with Spotter'); await H.step('rail');
    await print(6); await H.step('photo'); await press('Compare with the Upper Riffle camera'); await sleep(800); await press('Nobody can tell from this picture'); await H.step('rail');
    await print(7); await H.step('photo'); await press('Open the field guide'); await sleep(800); await press('I think it is something else'); await H.step('other'); await press('A water vole'); await H.step('rail');
    await print(8); await H.step('photo'); await press('I agree with Spotter'); await H.step('shutter'); await sleep(900); await shot(page, 'cameras-all-eight');
    await H.sel('.handleT', 'the shutter'); await H.step('window'); await sleep(1300); await shot(page, 'cameras-the-window');
    for (const [k, more] of [['jetty', true], ['footbridge', true], ['riffle', false]]) { await sleep(600); await H.sel(`.ring[data-k="${k}"]`, k); await H.step('visit'); await sleep(2800); if (k === 'jetty') await shot(page, 'cameras-visit-the-jetty');
      await press('Back to the Hide'); await H.step('wall'); await sleep(700); if (more) { await press('Go and look at another place'); await H.step('window'); } }
    await H.sel('.pp[data-n="3"]', 'pinned print 3'); await H.step('photo'); await press('I think it is something else'); await H.step('other'); await press('A branch');
    await H.step('result'); await sleep(2600); await shot(page, 'cameras-result'); },
  async 2(page, L, H, o = {}) { const other = !!o.other; await skipPages(H); await H.ready('holt'); await sleep(700); await shot(page, `ripple-holt${other ? '-again' : ''}`);
    await H.press('Paddle after her'); await H.ready('fork'); await sleep(600); await shot(page, 'ripple-the-fork');
    await H.press('The ripples'); await sleep(500);
    if (!other) { await H.press('The Tracker'); await sleep(500); await H.press('Follow the Tracker’s guess into the pool'); await H.ready('pool'); await sleep(700); await shot(page, 'ripple-in-the-pool'); await H.press('Turn round and follow her'); }
    else { await H.press('Follow the ripples upstream');
      // (14 Dec 2026) the other way stops at the ripples (step 'ripples'): Florence's sentence is held with "Next" (pressed by H.ready), and a second
      // plate with the same words leads on to the Footbridge
      await H.ready(['ripples', 'bridge']); if ((await H.W(() => window.wild.step)) === 'ripples') { await sleep(600); await shot(page, 'ripple-the-ripples-again'); await H.press('Follow the ripples upstream'); } }
    await H.ready('bridge'); await sleep(600); await shot(page, `ripple-the-footbridge${other ? '-again' : ''}`);
    if (!other) { await H.press('Look for signs'); await H.ready('bridgeSigns'); for (let i = 1; i <= 4; i++) await H.press(String(i)); }
    else await H.press('Wait and listen');
    await H.ready('afterBridge'); await H.press('Paddle on');
    await H.ready(['find', 'compare', 'ask']);
    if ((await H.W(() => window.wild.step)) === 'find') { await sleep(600); await shot(page, `ripple-the-riffle${other ? '-again' : ''}`); for (const w of ['Flash', 'Old Grey', 'A trout']) await H.press(w); await H.ready(['compare', 'ask']); }
    if ((await H.W(() => window.wild.step)) === 'compare') for (const w of ['Food', 'Quiet', 'A safe holt', 'Good water']) await H.press(w);
    await H.ready('ask'); await sleep(600); await H.sel('button[aria-label^="Food:"]', 'the answer Food');
    // (14 Dec 2026, backlog plan 5.3) Florence replies to the answer (step 'answered') with "Choose again" and "Next"; the result comes on "Next"
    await H.step(['answered', 'result']); if ((await H.W(() => window.wild.step)) === 'answered') { await sleep(900); await shot(page, `ripple-florence-replies${other ? '-again' : ''}`); await H.press('Next'); }
    await H.ready('result'); await sleep(900); await shot(page, `ripple-result${other ? '-again' : ''}`); },
  async 3(page, L, H) { const press = (w) => H.pressText('#acts button', w);
    const sample = async (point, last) => { await H.ready('deck'); await H.sel(`.ring[data-name="${point}"]`, point); await H.ready('bank'); await H.drag(await H.box('.grip'), await H.box('.ring[data-name="dipRing"]')); await H.ready('bankFull'); await press('Back to the lab'); if (!last) await H.ready('deck'); };
    const standOne = async () => { await H.ready('bench'); await H.drag(await H.box('.grip'), await H.box('.ring[data-name="stand"]')); };
    await skipPages(H, 40000); await H.ready('deck'); await sleep(800); await shot(page, 'rain-the-deck');
    await sample('S1'); await sample('S2'); await sample('S4', true);
    await H.ready('bench'); await shot(page, 'rain-the-bench');
    for (const id of ['oxygen', 'clear', 'strips']) { await H.drag(await H.box('.grip'), await H.box(`.ring[data-name="${id}"]`)); await sleep(700); await H.ready(); }
    await standOne(); await sleep(1200); await standOne();
    await H.ready('oneNotEnough'); await press('Take two more samples'); await H.ready('deck');
    await sample('S5'); await sample('S3', true); await standOne(); await standOne();
    await H.ready('buoyCheck'); await shot(page, 'rain-buoy-3-disagrees');
    await press('Ask Buoy 3 again'); await H.ready('buoyCheck'); await press('Ask Buoy 3 again'); await H.ready('buoyCheck');
    await press('Lift Buoy 3 out and look'); await H.ready('canoe');
    { const g = await H.box('.grip'), t = await H.box('.ring[data-name="liftTo"]'); await page.mouse.move(g[0], g[1], { steps: 4 }); await page.mouse.down(); for (let i = 1; i <= 20; i++) { await page.mouse.move(g[0], g[1] + (t[1] - 40 - g[1]) * i / 20); await sleep(20); } await page.mouse.up(); }
    await sleep(1500); await shot(page, 'rain-buoy-3-lifted'); await H.ready('canoeDone'); await press('Back to the lab'); await H.ready('buoyCheck');
    await press('Go on'); await H.ready('trust'); await press('My own samples'); await H.ready('trust'); await press('See the whole rack'); await H.ready('result'); await sleep(900); await shot(page, 'rain-result'); },
  async 4(page, L, H, o = {}) { const world = async (x, z, y = 0.4) => H.at(await H.W(([a, b, c]) => window.wild.screen(a, b, c), [x, z, y]));
    const ring = () => H.W(() => window.wild.ring);
    await H.ready('platform'); await sleep(800); await shot(page, 'picture-the-platform');
    const d = await H.W(() => window.wild.debug().drone); await H.click(await world(d[0], d[2], d[1] + 0.1), 'the drone');
    await H.ready('layers'); await sleep(700); await shot(page, 'picture-high');
    for (let i = 0; i < 4; i++) { const l = H.f.locator('.lay').nth(i); await l.waitFor({ state: 'visible' }); const b = await l.boundingBox(); await H.ready(); await H.click([b.x + b.width / 2, b.y + b.height / 2], `layer ${i}`); await H.ready(); }
    await H.ready('patches'); await shot(page, 'picture-four-layers');
    if (!o.least) { await H.sel('.ptag[data-patch="pipe"]', 'pipe'); await H.ready('low'); await H.press('Back up'); await H.ready('patches'); }
    await H.sel('.ptag[data-patch="pool"]', 'pool'); await H.ready('low'); await H.press('Carpet weed on water'); await H.ready(); await H.press('Back up'); await H.ready('ring');
    await H.drag(await H.box('.ringplate'), await world(13.2, -21.2)); await H.ready();
    { const r = await ring(), a = -Math.PI * 0.78; await H.drag(await H.box('#ringsvg .grip'), await world(0 + Math.cos(a) * r.r, 15 + Math.sin(a) * r.r)); await H.ready(); }
    { const r = await ring(), a = Math.PI * 0.78; await H.drag(await H.box('#ringsvg .handle'), await world(r.x + Math.cos(a) * 17.5, r.z + Math.sin(a) * 17.5)); await H.ready(); }
    if (await H.f.locator('button', { hasText: 'This is the place' }).filter({ visible: true }).count()) await H.press('This is the place');   // (backlog plan 7) the ring is confirmed by the child
    await H.ready('dates'); await shot(page, 'picture-the-ring');
    for (let i = 0; i < 3; i++) { const l = H.f.locator('.datep').nth(i); const b = await l.boundingBox(); await H.click([b.x + b.width / 2, b.y + b.height / 2], `date ${i}`); await sleep(900); }
    // (plan round 1, item 4) the result now holds the clear picture for 2 seconds after a 0.3-second fade before the card comes in, so the picture waits longer
    await H.ready('arrow'); await H.sel('.arrowp[data-dir="downstream"]', 'the arrow downstream'); await H.ready('result'); await sleep(3600); await shot(page, 'picture-result'); },
  async 5(page, L, H) { if (await H.W(() => window.wild.step === 'arriving')) { await sleep(1500); await H.click(H.at([200, 200]), 'the board, to end the arrival'); }   // (backlog plan 8.1) a click ends the cards' arrival
    await skipPages(H); await H.ready(); await sleep(900); await shot(page, 'board-the-room');
    const card = (k) => H.box(`button.ecard[data-card="${k}"]`), strip = async (k) => { const l = H.f.locator(`[data-drop="${k}"]`).first(); const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + Math.min(b.height / 2, 60)]; };
    for (const [k, where] of [[1, 'hunter:not'], [2, 'hunter:fits'], [3, 'hunter:not'], [7, 'pipe:not'], [5, 'weed:fits'], [6, 'weed:fits'], [8, 'weed:fits'], [9, 'weed:fits'], [10, 'weed:fits']]) await H.drag(await card(k), await strip(where), 30);
    await shot(page, 'board-cards-pinned'); await H.press('Weigh the theories');
    // (15 Dec 2026, backlog plan 8.3 item 4) when a pin goes against the table, Florence asks about it at the weighing ("Move it" or "Leave it"; at most two
    // cards). This happens on the --alt route, where Night Cameras was played the other way; the script leaves the card where it is, a child's own choice
    for (let n = 0; n < 3; n++) { await H.until(() => ['stamp', 'ask'].includes(window.wild.step), null, 60000 * SLOW); if ((await H.W(() => window.wild.step)) !== 'ask') break;
      await sleep(1200); await shot(page, 'board-florence-asks-about-a-card'); await H.press('Leave it'); await sleep(900); }
    await H.until(() => window.wild.step === 'stamp', null, 60000 * SLOW); await sleep(1500); await shot(page, 'board-weighed');
    await H.sel('[data-instruct="hold"]', 'Next, after the board\'s words');   // (backlog plan 12.3) the board's words are held with "Next" before the stamp
    let stamped = false;
    for (const [slip, ks] of [['pike', [3]], ['report', [3, 5, 6, 8, 9, 10]], ['tracker', [5]], ['buoy', [8, 6]], ['meadow', [9]]]) {
      await H.drag(await H.wbox('.tool.stamp'), await H.wbox(`[data-slip="${slip}"]`), 26); await sleep(300); await H.until(() => window.wild.step === 'reason', null, 10000 * SLOW).catch(() => {}); if ((await H.W(() => window.wild.step)) !== 'reason') continue;
      for (const k of ks) { if (!(await H.W((c) => !!window.wild.board().pins[c], k))) continue; await H.click(await card(k), `card ${k}`); await sleep(500);
        // (15 Dec 2026) on a slow page the level answers the click a few seconds later: the step is read again until it changes, for up to 10 seconds (times SLOW)
        await H.until(() => window.wild.step !== 'reason', null, 10000 * SLOW).catch(() => {}); if ((await H.W(() => window.wild.step)) === 'reason') { await sleep(700); continue; } stamped = true; break; }
      if (stamped) break; }
    if (!stamped) fail('The Case Board: no slip could be stamped with a reason');
    await H.drag(await H.box('.tool.pin'), await H.box('.theory[data-theory="weed"] .tcard'), 26); await sleep(400); await shot(page, 'board-pinned');
    await sortReport(page, H); await H.press('Present the case'); await H.until(() => window.wild.step === 'result' && window.wild.ranger() !== '', null, 30000); await sleep(1400); await shot(page, 'board-the-case'); },
  async 6(page, L, H, o = {}) { const T = () => H.W(() => window.wild.targets());
    const button = async (text) => { let b = null; const end = Date.now() + 90000; while (Date.now() < end) { b = (await T()).buttons.find((x) => x.text.startsWith(text) && x.at); if (b) break; await sleep(200); } if (!b) throw new Error(`no button "${text}"`); await H.click(H.at(b.at), text); log('  pressed', JSON.stringify(text)); };
    const atStep = (s) => H.step(s, 120000);
    const planCard = async (id) => { let c = null; const end = Date.now() + 60000; while (Date.now() < end) { c = (await T()).plans.find((p) => p.plan === id && p.at); if (c) break; await sleep(200); } await H.click(H.at(c.at), `plan ${id}`); };
    const barTo = async (id) => { let b = null; const end = Date.now() + 60000; while (Date.now() < end) { b = (await T()).bars[id]; if (b && b.mid) break; await sleep(200); } await sleep(400); b = (await T()).bars[id]; await H.click(H.at(b.mid), `barrier ${id}`); };
    const close = async () => { let c = null; const end = Date.now() + 20000; while (Date.now() < end) { c = (await T()).close; if (c) break; await sleep(200); } await H.click(H.at(c), 'close'); };
    // (plan round 1, item 2) each raft is sent to the heap by one press on its rope loop (the loop that is due first); the next press waits until the pull is over
    const rakeAll = async () => { await atStep('rake'); await sleep(1800);
      for (let k = 0; k < 8; k++) { await H.until(() => window.wild.pulling === false, null, 30000); let t = await T(), left = t.rafts.filter((r) => !r.done);
        if (!left.length) break; const end = Date.now() + 20000; let r = null; while (Date.now() < end) { t = await T(); r = t.rafts.find((x) => !x.done && x.at && x.due) || t.rafts.find((x) => !x.done && x.at); if (r) break; await sleep(200); }
        if (!r) { fail('no rope loop to press while rafts are left'); break; } await H.click(H.at(r.at), `raft ${r.i}`); await sleep(600); }
      const end = Date.now() + 30000; while (Date.now() < end && !(await T()).rafts.every((r) => r.done)) await sleep(300); await H.until(() => window.wild.pulling === false, null, 30000); };
    await sleep(1200); await shot(page, `rescue-plans${o.again ? '-again' : ''}`);
    await planCard('weed'); await atStep('barrier'); await sleep(800); await barTo(o.barrier || 'below'); await sleep(700); await shot(page, `rescue-barrier-${o.barrier || 'below'}`);
    await rakeAll(); await shot(page, 'rescue-rafts-done'); await button('See the river in three weeks'); await sleep(3000); await shot(page, 'rescue-three-weeks');
    await atStep('spotter'); await sleep(1500); if (!o.again) { await button('Open the field guide'); await sleep(600); await close(); }
    await button('I agree with Spotter'); await atStep('result'); await sleep(1200); await shot(page, 'rescue-result');
    await button('Keep this'); await atStep('end'); await sleep(2200); await shot(page, 'rescue-kept'); },
  async 7(page, L, H, o = {}) { const tag = o.tag || '', WHO = ['heron', 'kingfisher', 'otter', 'angler'];
    const waitStep = (s) => H.until((x) => window.wild && window.wild.step === x && window.wild.ready, s, 60000);
    if (!o.debriefOnly) for (let i = 0; i < 4; i++) { await waitStep(`s${i + 1}`); await sleep(600); if (i === 0) await shot(page, `dawn-stop-1${tag}`);
      await H.sel(`#targets .ring[data-name="${WHO[i]}"]`, WHO[i]); await sleep(1500); if (i < 3) { await H.f.locator('#targets .ring.feet').waitFor(); await H.sel('#targets .ring.feet', 'walk on'); } }
    if (o.fromQuestions) await sleep(1); else {
    await waitStep('debrief'); await sleep(1000); await shot(page, `dawn-debrief${tag}`); log('debrief cards:', await H.W(() => [...document.querySelectorAll('.dq-card')].map((e) => `${e.classList.contains('is-empty') ? '[dashed] ' : ''}${(e.querySelector('.dq-text') || e).textContent.replace(/\s+/g, ' ').trim().slice(0, 90)}`).join(' | ')));
    if (o.stopAtDebrief) return;
    // (14 Dec 2026, repair pass) the debrief has two pages: "Turn the page" leads from the board to the notes page ("What happened", "What you did"),
    // and the same button on the notes page leads on to the case notebook
    await H.pressText('#acts .btn', 'Turn the page'); await sleep(1500);
    if (await H.W(() => !!document.querySelector('.wd-notesboard'))) { await sleep(800); await shot(page, `dawn-debrief-notes${tag}`); await H.pressText('#acts .btn', 'Turn the page'); }
    await waitStep('book'); await sleep(700);
    const slips = await H.W(() => window.wild.slips), ev = await H.W(() => window.wild.evidence), plan = { trout: ['trusted', 'visit'], otter: ['questioned', 'guide'], pike: ['not', 'visit'] };
    for (const [k, id] of slips.entries()) { const [sp, key] = plan[id] || [['trusted', 'questioned', 'not'][k], null]; await H.drag(await H.wbox(`.left .slip[data-slip="${id}"]`), await H.wbox(`.space[data-space="${sp}"]`), 30); await sleep(500);
      const keys = (ev[id] || []).map((e) => e.key), want = keys.includes(key) ? key : keys[0]; if (want) { await H.sel(`.card[data-slip="${id}"][data-key="${want}"]`, want); await sleep(400); } }
    await sleep(600); await shot(page, `dawn-notebook-page${tag}`); await H.sel('#bookFoot .btn', 'the notebook button');
    await H.f.locator('.dq-q').waitFor(); await sleep(600); await shot(page, `dawn-question-1${tag}`); log('q1:', await H.W(() => window.wild.said));
    if (o.skip) { await H.pressText('.dq-skip', 'Skip the questions'); await sleep(900); } else {
    // question 1: the third card is the thing that was seen; question 2: one other answer, then Kingfisher Pool; question 3: Buoy 3 and the tube of pool water
    await H.sel('.dq-ans >> nth=2', 'the card that was seen'); await sleep(900); await H.pressText('#acts .btn', 'Next question');
    await sleep(500); await H.pressText('.dq-ans', 'At the Old Pipe.'); await sleep(700); await shot(page, `dawn-question-2-hint${tag}`); await H.pressText('.dq-ans', 'At Kingfisher Pool.'); await sleep(1000); await H.pressText('#acts .btn', 'Next question');
    await sleep(600); const q3 = await H.W(() => window.wild.said); log('q3:', q3); state.q3 = state.q3 || {}; state.q3[tag || 'play'] = q3; await shot(page, `dawn-question-3${tag}`);
    await H.pressText('.dq-ans', 'Check with something new, such as a second bottle of water or a look at the buoy'); await sleep(1100); await shot(page, `dawn-question-3-answered${tag}`); await H.pressText('#acts .btn', 'Go on'); } }
    // in the game's own ending: one "Go on", the postcard with the badge over the map, then the farewell in the level's page again
    if (await page.evaluate(() => window.game.ending)) { if ((await H.W(() => window.wild.step).catch(() => '')) !== 'done') { await waitStep('asked'); await sleep(900); await shot(page, `dawn-after-the-questions${tag}`); await H.pressText('#acts .btn', 'Go on'); }
      await reveal(page, tag); L = await level(page, 7); H = hand(page, L); }
    await H.until(() => window.wild.step === 'end' && window.wild.ready, null, 60000 * SLOW); await sleep(600); await shot(page, `dawn-last${tag}`);
    const quiz = await H.W(() => { try { return JSON.parse(localStorage.getItem('wildlife.v1')).dawn.quiz; } catch (e) { return null; } }); log('quiz kept:', JSON.stringify(quiz)); return { L, H }; },
};

// ---- the least that each level allows (careless.mjs): it agrees with every machine, rests on nothing, tries nothing again and skips the questions ---------------
const LEASTPATH = { 0: PATH[0], 6: PATH[6],
  async 1(page, L, H) { await skipPages(H); await H.step('rail'); const press = (w) => H.press(w, false);
    for (let n = 1; n <= 8; n++) { await H.sel(`.print[data-n="${n}"]`, `print ${n}`); if (n === 1) await H.f.waitForFunction(() => !!document.body.dataset.instruct, null, { timeout: 20000 * SLOW }).catch(() => {}); await H.step('photo'); await press('I agree with Spotter'); await H.step(n < 8 ? 'rail' : 'shutter'); }
    await H.sel('.handleT', 'the shutter'); await H.step('window'); await sleep(1300); await H.sel('.ring[data-k="riffle"]', 'riffle'); await H.step('visit'); await sleep(2800); await press('Back to the Hide');
    await H.step('result'); await sleep(2600); await shot(page, 'cameras-result'); },
  async 2(page, L, H) { await skipPages(H); await H.ready('holt'); await H.press('Paddle after her'); await H.ready('fork'); await sleep(600); await H.press('The water ahead'); await sleep(500); await H.press('Follow the Tracker’s guess into the pool'); await H.ready('pool'); await sleep(700); await H.press('Turn round and follow her');
    await H.ready('bridge'); await sleep(600); await H.press('Wait and listen'); await H.ready('afterBridge'); await H.press('Paddle on'); await H.ready(['find', 'compare', 'ask']);
    if ((await H.W(() => window.wild.step)) === 'find') { for (const w of ['Flash', 'Old Grey', 'A trout']) await H.press(w); await H.ready(['compare', 'ask']); }
    if ((await H.W(() => window.wild.step)) === 'compare') for (const w of ['Food', 'Quiet', 'A safe holt', 'Good water']) await H.press(w);
    await H.ready('ask'); await sleep(600); await H.sel('button[aria-label^="Food:"]', 'the answer Food'); await H.step(['answered', 'result']); if ((await H.W(() => window.wild.step)) === 'answered') await H.press('Next'); await H.ready('result'); await sleep(900); await shot(page, 'ripple-result'); },
  async 3(page, L, H) { const press = (w) => H.pressText('#acts button', w);   // five bottles, none of them from Kingfisher Pool
    const sample = async (point, last) => { await H.ready('deck'); await H.sel(`.ring[data-name="${point}"]`, point); await H.ready('bank'); await H.drag(await H.box('.grip'), await H.box('.ring[data-name="dipRing"]')); await H.ready('bankFull'); await press('Back to the lab'); if (!last) await H.ready('deck'); };
    const standOne = async () => { await H.ready('bench'); await H.drag(await H.box('.grip'), await H.box('.ring[data-name="stand"]')); };
    await skipPages(H, 40000); await sample('S1'); await sample('S2'); await sample('S3', true); await H.ready('bench'); for (const id of ['oxygen', 'clear', 'strips']) { await H.drag(await H.box('.grip'), await H.box(`.ring[data-name="${id}"]`)); await sleep(700); await H.ready(); }
    await standOne(); await sleep(1200); await standOne(); await H.ready('oneNotEnough'); await press('Take two more samples'); await sample('S5'); await sample('S6', true); await standOne(); await standOne(); await H.ready('result'); await sleep(900); await shot(page, 'rain-result'); },
  async 5(page, L, H) { if (await H.W(() => window.wild.step === 'arriving')) { await sleep(1500); await H.click(H.at([200, 200]), 'the board, to end the arrival'); } await skipPages(H); await H.ready(); await sleep(900);
    const strip = async (k) => { const b = await H.f.locator(`[data-drop="${k}"]`).first().boundingBox(); return [b.x + b.width / 2, b.y + Math.min(b.height / 2, 60)]; };
    for (const [k, where] of [[1, 'hunter:not'], [2, 'hunter:fits'], [3, 'hunter:not'], [5, 'pipe:not'], [6, 'hunter:not'], [8, 'hunter:not']]) for (let n = 0; n < 4 && !(await H.W((c) => !!window.wild.board().pins[c], k)); n++) { await H.drag(await H.wbox(`button.ecard[data-card="${k}"]`), await strip(where), 30); await sleep(900); }   // a drag that a busy machine missed is done again
    await H.press('Weigh the theories'); for (let n = 0; n < 3; n++) { await H.until(() => ['stamp', 'ask'].includes(window.wild.step), null, 60000 * SLOW); if ((await H.W(() => window.wild.step)) !== 'ask') break; await sleep(1200); await H.press('Leave it'); await sleep(900); }
    await H.until(() => window.wild.step === 'stamp', null, 60000 * SLOW); await sleep(1500); await H.sel('[data-instruct="hold"]', 'Next, after the board\'s words'); await sleep(900);
    await H.drag(await H.wbox('.tool.stamp'), await H.wbox('[data-slip="tracker"]'), 26); await H.until(() => window.wild.step === 'reason', null, 20000 * SLOW); await H.click(await H.box('button.ecard[data-card="5"]'), 'card 5'); await H.until(() => window.wild.step === 'choose', null, 20000 * SLOW); await sleep(900);   // the pin comes only after one stamp
    await H.drag(await H.wbox('.tool.pin'), await H.wbox('.theory[data-theory="hunter"] .tcard'), 26); await sleep(600); await shot(page, 'board-pinned'); await sortReport(page, H); await H.press('Present the case'); await H.until(() => window.wild.step === 'result' && window.wild.ranger() !== '', null, 60000 * SLOW); await sleep(1400); await shot(page, 'board-the-case'); },
  7: (page, L, H) => PATH[7](page, L, H, { skip: true }) };
LEASTPATH[4] = (page, L, H) => PATH[4](page, L, H, { least: true });

// FAST=1: between the pictures only one frame in twenty is painted (the game itself runs every frame; what is drawn outside the frame loop, and everything while a level is not ready for a press, is always painted),
// so that a machine with software 3D can play the whole game; before each picture two whole frames are painted
const SPARE = () => { try { if (window.top === window) window.__paint = true; let skip = false, n = 0; const raf = window.requestAnimationFrame.bind(window), all = () => { try { return window.top.__paint; } catch (e) { return true; } };
  window.requestAnimationFrame = (cb) => raf((t) => { if (window.__tick !== t) { window.__tick = t; n++; } skip = !all() && n % 20 !== 0 && (window.wild ? window.wild.ready === true : !!(window.game || window.studio)); if (!skip) { try { window.top.__painted = (window.top.__painted || 0) + 1; } catch (e) { /* none */ } } try { cb(t); } finally { skip = false; } });
  const G = WebGL2RenderingContext.prototype; for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements', 'clear', 'clearBufferfv', 'clearBufferfi', 'blitFramebuffer', 'generateMipmap', 'multiDrawElementsWEBGL']) { const f = G[k]; if (f) G[k] = function (...a) { if (!skip) return f.apply(this, a); }; } } catch (e) { /* played as it is */ } };
const paint = async (page, on) => { if (!process.env.FAST) return; await page.evaluate((v) => { window.__paint = v; window.__painted = 0; }, on); if (on) await page.waitForFunction(() => window.__painted >= 4, null, { timeout: 60000 * SLOW }).catch(() => {}); };

// ---- a run of the game ---------------------------------------------------------------------------------------------------------------------------
async function openGame(query = '', storage = null, size = [1280, 720]) { const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] } }), page = await ctx.newPage(); page.setDefaultTimeout(30000 * SLOW);
  page.on('pageerror', (e) => fail(`page error: ${e.message}`)); page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) fail(`console error: ${m.text().slice(0, 200)}`); });
  await page.addInitScript((s) => { try { if (!sessionStorage.getItem('wd-loaded') && window.top === window) { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); sessionStorage.setItem('wd-loaded', '1'); } } catch (e) { /* none */ } }, { ...SEEN, 'explorer.v1': JSON.stringify({ offered: true }), ...(storage || {}) });
  if (process.env.FAST) await page.addInitScript(SPARE);
  await page.goto(`${GAME}?${process.env.LOOK || 'fx=on'}${query}`); await page.waitForFunction(() => window.game, null, { timeout: 60000 * SLOW }); await paint(page, false); return { ctx, page }; }
async function sheetOf(dir, to, cols = 6) { if (!fs.existsSync(dir)) return; const files = fs.readdirSync(dir).filter((f) => /\.jpg$/.test(f) && !/sheet/.test(f)).sort(); if (!files.length) return; const W = Math.floor((2400 - 6) / cols) - 6;
  const pg = await browser.newPage({ viewport: { width: cols * (W + 6) + 6, height: 400 } });
  await pg.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(${cols},${W}px);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:${W}px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption style="padding:2px">${f.replace('.jpg', '')}</figcaption></figure>`).join('')}</div></body>`);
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
const lq = (i) => (LSPEED[i] ? `&lspeed=${LSPEED[i]}` : '');
const RECS = (() => { const PH = (n, camera, spotter, lamps, answer, choice, visited, truth) => ({ n, camera, spotter, lamps, answer, choice, checks: [], visited, truth });
  const full = { colour: 'rose', quiet: ['kingfisher', 'fish', 'otter', 'heron'], cameras: { photos: [PH(1, 'Otter Holt camera', 'Otter', 5, 'agree', null, false, 'otter'), PH(2, 'Footbridge camera', 'Otter', 2, 'else', 'mink', true, 'mink'), PH(3, 'Kingfisher Pool underwater camera', 'Pike', 5, 'else', 'branch', true, 'branch'), PH(4, 'Upper Riffle underwater camera', 'Brown trout', 5, 'agree', null, true, 'trout')], visited: ['jetty', 'footbridge', 'riffle'] },
    ripple: { fork: 'ripples', footbridge: 'wait', answer: 'food', journeys: 1 }, water: { sampled: ['S1', 'S2', 'S4'], untested: ['S3', 'S5', 'S6'], buoy3: { askedAgain: 1, secondSample: true, lifted: false }, trust: 'samples', rounds: 1 },
    picture: { label: 'Carpet weed on water', ring: { x: 2, z: 14, r: 15 }, lit: 4, threads: { cameras: true, ripple: true, water: true, air: true }, arrow: 'downstream' }, board: { stamps: [{ slip: 'buoy', reason: 8 }], pinned: 'weed' },
    rescue: { tries: [{ plan: 'pipe', barrier: null, clear: false, patch: false }, { plan: 'weed', barrier: 'above', clear: true, patch: true }], kept: { plan: 'weed', barrier: 'above' }, barrier: 'above', clear: true, patch: true } };
  const nowater = { ...full }; delete nowater.water; const norescue = { ...full }; delete norescue.rescue;
  return { full, nowater, norescue, empty: {} }; })();
try {
  if (SHEET) { /* only the sheets, below */ }
  else if (RECORDS) { // the closing with one record, through the debrief and the three questions
    OUT = path.join(PICS, 'records'); fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) if (f.includes(`-${RECORDS}`)) fs.unlinkSync(path.join(OUT, f)); shotN = fs.readdirSync(OUT).filter((f) => /^\d{3}-/.test(f)).length;
    const { ctx, page } = await openGame('&step=7&keep', { 'wildlife.v1': JSON.stringify(RECS[RECORDS]), 'wildlife.game.v1': JSON.stringify({ done: [0, 1, 2, 3, 4, 5, 6] }) });
    const L = await level(page, 7); const H = hand(page, L); await chip(L, 7);
    try { await PATH[7](page, L, H, { tag: `-${RECORDS}` }); } catch (e) { fail(`records ${RECORDS}: ${e.message.split('\n')[0]}`); await shot(page, `records-${RECORDS}-stopped`, false); }
    state = { ...state }; const q3 = state.q3 && state.q3[`-${RECORDS}`]; log(`question 3 with the record ${RECORDS}: ${q3}`);
    if (RECORDS === 'nowater' && q3 && /Your sample said/.test(q3)) fail('question 3 says "Your sample said" when Rain on the River was not played');
    await ctx.close();
  } else if (QUESTIONS) { // route F: the questions of The River at Dawn inside the game, from the map's ready-made record
    await questionsRoute({
      open: async (size) => { const { ctx, page } = await openGame('&step=7&part=at%3Dq1', {}, size); const L = await level(page, 7); return { ctx, page, L }; },
      // the level by itself goes from the questions straight on to its farewell
      farewell: () => !!window.wild && window.wild.step === 'end',
      quizOf: (page, L) => L.f.evaluate(() => { try { return JSON.parse(localStorage.getItem('wildlife.v1')).dawn.quiz; } catch (e) { return null; } }) });
  } else if (CLOSINGS) { // route G: the two ends, the map afterwards, "My discoveries" and "Start a new game"
    OUT = path.join(PICS, 'closings'); fs.mkdirSync(OUT, { recursive: true }); shotN = 0; const DKEY = 'wildlife.discovery.v1';
    const pressAt = async (page, xy, why) => { if (!xy) throw new Error(`no "${why}" on the screen`); await page.mouse.move(xy[0], xy[1], { steps: 8 }); await sleep(200); await page.mouse.down(); await sleep(60); await page.mouse.up(); };
    for (const full of [false, true]) { const name = full ? 'every-discovery' : 'under-three-quarters'; const ids = await (async () => { const { DISCOVERIES } = await import('./rewards-data.js'); return DISCOVERIES.events.map((e) => e.id); })();
      const { ctx, page } = await openGame('', { 'wildlife.v1': JSON.stringify(RECS.full), 'wildlife.game.v1': JSON.stringify({ done: [0, 1, 2, 3, 4, 5, 6] }), ...(full ? { [DKEY]: JSON.stringify({ v: 1, got: Object.fromEntries(ids.map((i) => [i, 1])), card: 0, told: 0 }) } : {}) }, SIZE);
      try { await makeReserve(page, `-${name}`); let L = await level(page, 7), H = hand(page, L); await chip(L, 7); const r = await PATH[7](page, L, H, { tag: `-${name}` }); H = r.H;
        if (state.stamped !== full) fail(`${name}: the reveal ${full ? 'has no stamp' : 'has a stamp'}`);
        await home(page, H, 7, `-${name}`);
        await viaCorner(page, 'My discoveries'); await page.waitForSelector('.ms-sheet', { timeout: 20000 * SLOW }); await sleep(1500); await shot(page, `${name}-my-discoveries`); await trayPress(page, 'Back'); await sleep(900);
        if (full) { await mapReady(page); await viaCorner(page, 'Start a new game'); await sleep(900); await shot(page, 'new-game-the-question'); await trayPress(page, 'Yes, play it again');
          const L0 = await level(page, 0); await L0.f.waitForSelector('.brief-go', { state: 'visible', timeout: 120000 * SLOW }).catch(() => fail('after "Yes, play it again" the briefing did not show')); await sleep(1500); await shot(page, 'new-game-the-briefing');
          const st = await page.evaluate((k) => ({ rec: window.game.record(), disc: localStorage.getItem(k), played: window.game.played, rewards: JSON.parse(localStorage.getItem('wildlife.rewards.v1')) }), DKEY); log('after "Yes, play it again":', JSON.stringify(st));
          let got = 0; try { got = Object.keys(JSON.parse(st.disc).got || {}).length; } catch (e) { /* cleared */ } if (got) fail(`a replay kept ${got} discoveries`);
          if (st.played.length) fail(`a replay kept the levels played ${JSON.stringify(st.played)}`); if (!st.rewards || !st.rewards.stamp) fail('a replay lost the stamp'); } }
      catch (e) { fail(`closings ${name}: ${e.message.split('\n')[0]}`); await shot(page, `${name}-stopped`, false); }
      await ctx.close(); }
  } else if (MISTAKES) { // route C: each level by itself, its first try (the weaker plan), "Try another" and the better plan, with the discoveries counted
    OUT = path.join(PICS, 'mistakes'); fs.mkdirSync(OUT, { recursive: true }); shotN = 0; const DKEY = 'wildlife.discovery.v1';
    for (let i = Math.max(1, +opt('--from', 1)); i <= Math.min(6, +opt('--to', 6)); i++) { const { ctx, page } = await openGame(`&step=${i}${lq(i)}`, {}, SIZE);
      try { const D = await page.evaluate(async () => (await import('../reserve/discoveries.js')).DISCOVERIES.events.map((e) => ({ id: e.id, level: e.level, kind: e.kind, why: e.why })));
        const L = await level(page, i); const H = hand(page, L); await chip(L, i);
        await L.f.evaluate(() => { window.__slips = []; new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList.contains('disc-slip')) window.__slips.push(n.textContent.replace(/\s+/g, ' ').trim()); }).observe(document.body, { childList: true, subtree: true }); });
        await PATH[i](page, L, H, {});
        if (i <= 4 && !(await H.f.locator('button', { hasText: 'Go to the reserve map' }).filter({ visible: true }).count())) await findingStep(H);   // the finding that ends levels 1 to 4 awards too
        await sleep(1500); const slips = await L.f.evaluate(() => window.__slips), got = await page.evaluate((k) => { try { return Object.keys(JSON.parse(localStorage.getItem(k)).got || {}); } catch (e) { return []; } }, DKEY);
        log(`${NAMES[i]}: discoveries on the device ${JSON.stringify(got)}; notices ${slips.length}`);
        for (const e of D.filter((x) => x.level === i)) { const n = slips.filter((t) => t.includes(e.why.slice(0, 30))).length; log(`  ${e.kind} ${e.id}: ${got.includes(e.id) ? 'found' : 'not found'}, its notice rose ${n} time(s)`); if (n > 1) fail(`${NAMES[i]}: the discovery ${e.id} was awarded ${n} times`); if (e.kind === 'improve' && !got.includes(e.id)) fail(`${NAMES[i]}: the better plan did not award ${e.id}`); }
        await shot(page, `${NAMES[i]}-the-end`); }
      catch (e) { fail(`mistakes ${NAMES[i]}: ${e.message.split('\n')[0]}`); await shot(page, `${NAMES[i]}-stopped`, false); }
      await ctx.close(); }
  } else if (SIZES) { // the map and the debrief at four sizes
    OUT = path.join(PICS, 'sizes'); fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) fs.unlinkSync(path.join(OUT, f)); shotN = 0;
    for (const [w, h] of SIZESET) { for (const m of [3, 6]) { const { ctx, page } = await openGame(`&map=${m}`, {}, [w, h]); await mapReady(page); await sleep(1200);
        for (const x of await page.evaluate(() => window.game.clash)) fail(`${w}x${h} map ${m}: a plate touches ${x}`);
        const t = await G(page); for (const [k, xy] of Object.entries(t)) { if (k === 'people' || !xy) continue; if (xy[0] < 0 || xy[0] > w || xy[1] < 0 || xy[1] > h) fail(`${w}x${h} map ${m}: ${k} is off the screen`); }
        await shot(page, `map-after-${m}-${w}x${h}`); await ctx.close(); }
      const { ctx, page } = await openGame('&step=7&part=at=debrief', {}, [w, h]); const L = await level(page, 7); const H = hand(page, L); await H.until(() => window.wild.step === 'debrief' && window.wild.ready, null, 60000); await sleep(1200);
      const bar = await page.evaluate(() => [...document.querySelectorAll('#play .press-corner-btn')].map((b) => { const r = b.getBoundingClientRect(); return r.right <= innerWidth && r.bottom <= innerHeight && r.width > 0; })); if (!bar.length || bar.some((x) => !x)) fail(`${w}x${h}: the corner button is not on the screen`);
      await shot(page, `debrief-${w}x${h}`); await ctx.close(); log(`${w}x${h} checked`); }
  } else if (BACK) { // back into finished levels from the map
    OUT = path.join(PICS, 'back'); fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) fs.unlinkSync(path.join(OUT, f)); shotN = 0;
    const { ctx, page } = await openGame(lq(2), state.storage); await mapReady(page); await shot(page, 'back-the-map-at-the-start');
    // the opening again: from the landing, and coral is chosen; the map must show coral
    { const L = await clickPlate(page, 0, 'back-opening'); const H = hand(page, L); await chip(L, 0); await PATH[0](page, L, H, { landing: true, colour: 'Coral' }); await home(page, H, 0, '-again');
      const col = JSON.parse(await page.evaluate(() => window.game.record())).colour; if (col !== 'coral') fail(`the record shows ${col}, not coral`); }
    // Night Cameras again, left half-way by the "Reserve map" button: the record and the map must not change
    { const before = JSON.parse(await page.evaluate(() => window.game.record())).cameras; const L = await clickPlate(page, 1, 'back-cameras'); const H = hand(page, L); await H.step('rail'); await sleep(1200);
      await H.sel('.print[data-n="1"]', 'print 1'); await H.step('photo'); await H.press('I think it is something else', false); await H.step('other'); await H.press('A mink', false); await sleep(600); await shot(page, 'back-cameras-half-way');
      await viaCorner(page, 'Reserve map');
      await mapReady(page); await shot(page, 'back-map-after-leaving-cameras-half-way'); const after = JSON.parse(await page.evaluate(() => window.game.record())).cameras;
      if (JSON.stringify(before) !== JSON.stringify(after)) fail('leaving Night Cameras half-way changed its record'); else log('the cameras record is as it was'); }
    // Follow Ripple again, taking the ripples at the Fork: the map before and after
    { await shot(page, 'back-map-before-ripple-again'); const L = await clickPlate(page, 2, 'back-ripple'); const H = hand(page, L); await PATH[2](page, L, H, { other: true }); await home(page, H, 2, '-the-other-way');
      const rp = JSON.parse(await page.evaluate(() => window.game.record())).ripple; log('ripple record now:', JSON.stringify(rp)); }
    await saveState(page); await ctx.close();
  } else if (AGAIN6) { // The Rescue Plan again with the barrier moved: the map before and after
    OUT = path.join(PICS, 'back'); fs.mkdirSync(OUT, { recursive: true }); shotN = fs.readdirSync(OUT).filter((f) => /^\d{3}-/.test(f)).length;
    const { ctx, page } = await openGame('', state.storage); await mapReady(page); await shot(page, 'back-map-before-rescue-again');
    const L = await clickPlate(page, 6, 'back-rescue'); const H = hand(page, L); await PATH[6](page, L, H, { again: true, barrier: 'brook' }); await home(page, H, 6, '-barrier-moved');
    log('rescue record now:', JSON.stringify(JSON.parse(await page.evaluate(() => window.game.record())).rescue)); await saveState(page); await ctx.close();
  } else if (CARELESS) { // a careless child on the map and in the frames
    OUT = path.join(PICS, 'careless'); fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) fs.unlinkSync(path.join(OUT, f)); shotN = 0;
    const { ctx, page } = await openGame('&map=1'); await mapReady(page);
    const press = async (xy) => { if (!xy) { log('targets now:', JSON.stringify(await G(page))); throw new Error('a target is not on the screen'); } await page.mouse.move(xy[0], xy[1], { steps: 4 }); await page.mouse.down(); await sleep(50); await page.mouse.up(); };
    // clicks on the reserve itself, away from the plates (on the picture, not on a button)
    for (const xy of [[200, 200], [640, 300], [1000, 420], [80, 460], [420, 480], [900, 120]]) { if ((await page.evaluate(([x, y]) => (document.elementFromPoint(x, y) || {}).tagName, xy)) !== 'CANVAS') continue; await press(xy); }
    await sleep(400); await shot(page, 'careless-clicked-the-reserve'); if ((await page.evaluate(() => window.game.playing)) >= 0) fail('a click on the reserve opened a level');
    // (plan round 1, item 6) a plate not yet reached is not drawn at all, so there is no locked plate to press: none of the three may be on the map
    let t = await G(page); { const drawn = ['plate5', 'plate7', 'plate3'].filter((k) => t[k]); await shot(page, 'careless-no-locked-plates'); if (drawn.length) fail(`plates not yet reached are drawn on the map: ${drawn.join(', ')}`); else log('no plate that is not yet reached is drawn'); }
    // a person on the map under the pointer says something
    t = await G(page); if (t.people && t.people.ranger) { await page.mouse.move(t.people.ranger[0], t.people.ranger[1], { steps: 10 }); await sleep(600); const sp = await page.evaluate(() => window.game.speech()); log('the ranger says:', sp); await shot(page, 'careless-the-ranger-speaks'); if (!sp) fail('the ranger said nothing under the pointer'); }
    // a double click on an open plate opens one level, once
    await mapReady(page); t = await G(page); if (!t.plate2) log('targets:', JSON.stringify(t), JSON.stringify(await page.evaluate(() => window.game.plateState()))); await page.mouse.dblclick(t.plate2[0], t.plate2[1]); let L = await level(page, 2); await sleep(800); const frames = await page.evaluate(() => document.querySelectorAll('#hold iframe').length); if (frames !== 1) fail(`a double click opened ${frames} frames`);
    // the "Reserve map" button pressed twice at once, half-way through Follow Ripple
    let b; await viaCorner(page, 'Reserve map', true); await mapReady(page); await shot(page, 'careless-back-from-ripple-at-once');
    if ((await page.evaluate(() => window.game.played)).includes(2)) fail('leaving Follow Ripple at once marked it as played');
    // Night Cameras again, careless clicks in the frame, then left half-way
    t = await G(page); await press(t.plate1); L = await level(page, 1); let H = hand(page, L); for (const xy of [[300, 200], [900, 300], [640, 650]]) await press(xy); await sleep(400);
    // (14 Dec 2026, backlog plan 4.2) until the first photograph's four pages have been read, only photograph 1 opens: a careless click on print 2 must
    // open nothing; then print 1 is opened and its pages pressed through (H.step), as a child would
    await H.sel('.print[data-n="2"]', 'print 2'); await sleep(900); if ((await H.W(() => window.wild.step)) === 'photo') fail('Night Cameras: print 2 opened before the first photograph had been read'); else log('print 2 waits until photograph 1 has been read');
    await H.sel('.print[data-n="1"]', 'print 1'); await pagesWithBack(page, L, 'Night Cameras, photograph 1', 20); await H.step('photo'); await H.press('I agree with Spotter', false); await sleep(400);
    // over a level there is one round map button and no list (owner, 8 Dec 2026)
    { const c = await page.evaluate(() => ({ buttons: document.querySelectorAll('#play .press-corner-btn').length, menus: document.querySelectorAll('#play .press-corner-menu').length })); if (c.buttons !== 1 || c.menus) fail(`over a level: ${c.buttons} corner buttons and ${c.menus} lists`); else log('over a level: one map button, no list'); }
    await shot(page, 'careless-the-map-button-over-a-level');
    await viaCorner(page, 'Reserve map'); await page.waitForFunction(() => window.game.playing < 0, null, { timeout: 20000 * SLOW }); for (const xy of [[640, 300], [700, 250]]) await press(xy); await sleep(300);
    await mapReady(page); await shot(page, 'careless-map-after-leaving-cameras');
    { const c = await page.evaluate(() => document.querySelectorAll('.view .press-corner:not(.map-globe), .press-corner-menu').length); if (c) fail(`the map shows ${c} corner buttons or lists besides the globe`); }
    // music off and on with the map's small button, and "Start a new game" answered no
    b = await G(page); const m0 = Object.keys(b).find((k) => /^Music (on|off)$/.test(k) && b[k]); if (!m0) throw new Error('no music button on the map'); await press(b[m0]); await sleep(300);
    b = await G(page); const m1 = Object.keys(b).find((k) => /^Music (on|off)$/.test(k) && b[k]); if (!m1 || m1 === m0) fail('the music button did not change'); else await press(b[m1]); await sleep(300);
    await viaCorner(page, 'Start a new game'); await sleep(400); await shot(page, 'careless-new-game-question'); await trayPress(page, 'No, go back'); await sleep(900);
    if (!(await page.evaluate(() => window.game.played)).includes(1)) fail('"No, go back" changed the game'); else log('"No, go back" kept the game');
    // "Start a new game" answered yes: the opening starts again from the beginning, with nothing played
    await mapReady(page); await viaCorner(page, 'Start a new game'); await sleep(900); await trayPress(page, 'Yes, play it again'); await sleep(400);
    L = await level(page, 0); await sleep(800); await shot(page, 'careless-new-game-started'); { const st = await page.evaluate(() => ({ played: window.game.played, playing: window.game.playing, record: window.game.record() }));
      if (st.playing !== 0 || st.played.length || (st.record && st.record !== '{}' && st.record !== 'null')) fail(`"Yes, play it again" left ${JSON.stringify(st)}`); else log('"Yes, play it again" opened the opening with nothing played'); }
    await ctx.close();
  } else {
    const { ctx, page } = await openGame(lq(FROM), fresh ? {} : state.storage, SIZE); log(`run: levels ${FROM} to ${TO} at ${SIZE.join(' by ')}${ALT ? ', the other choices' : ''}`);
    for (let i = FROM; i <= TO; i++) { const t0 = Date.now();
      let L; if (i === 0) L = await level(page, 0); else if (i === 7) L = await level(page, 7); else { await mapReady(page); await shot(page, `map-before-${NAMES[i]}`); L = await clickPlate(page, i, NAMES[i]); }
      let H = hand(page, L); await chip(L, i);
      try { const went = await (LEAST ? LEASTPATH : PATH)[i](page, L, H, !ALT ? {} : i === 0 ? { colour: 'Coral' } : i === 2 ? { other: true } : i === 6 ? { again: true, barrier: 'brook' } : {}); if (went && went.L) { L = went.L; H = went.H; } } catch (e) { fail(`${NAMES[i]}: ${e.message.split('\n')[0]}`); await shot(page, `${NAMES[i]}-stopped`, false); break; }
      await counts(L, i);
      if (i === 6) { await H.press('Go on', false); await makeReserve(page); await page.waitForFunction(() => window.game.ending && window.game.playing === 7, null, { timeout: 120000 * SLOW }); log('the ending has begun'); } else await home(page, H, i);
      const led = await ledger(page); log(`discoveries: ${led.sum}; not found: ${led.missing.join(', ') || 'none'}`); if (LEAST) { if (led.sum >= 75) fail(`the least play ended at ${led.sum}, not under 75`); if (i === 7 && state.stamped) fail('the least play had a stamp'); }
      else if (i === 7 && !ALT && led.sum !== 100) fail(`the sample path ended at ${led.sum}, not 100`); if (i === 7 && !ALT && !LEAST && !state.stamped) fail('the sample path had no stamp');
      state.levels[i].seconds = Math.round((Date.now() - t0) / 1000); log(`${NAMES[i]} took ${state.levels[i].seconds} s with the map`);
      log('music:', JSON.stringify(await page.evaluate(() => window.game.music()))); await saveState(page); }
    log('record:', (await page.evaluate(() => window.game.record()) || '').replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+/g, '<picture>').slice(0, 1400));
    await ctx.close(); }
} catch (e) { fail(`stopped: ${e.message.split('\n')[0]} ${(e.stack || '').split('\n').find((l) => l.includes('play.mjs')) || ''}`); }
if (!RECORDS && !SIZES && !CARELESS && !SHEET && !BACK && !AGAIN6 && !MISTAKES && !QUESTIONS && !CLOSINGS) { const lv = Object.values(state.levels), sum = (k) => lv.reduce((n, c) => n + (+c[k] || 0), 0);
  log(`totals over ${lv.length} levels: presses that only move on ${sum('moveOn')}, decisions ${sum('decisions')} + ${state.plateClicks} plates chosen; arrivals ${state.arrivals.map((a) => (+a[1]).toFixed(1)).join(', ')} s`); }
if (SHEET) { await sheetOf(PLAY, path.join(PICS, 'sheet-play.jpg'), 6); await sheetOf(path.join(PICS, 'back'), path.join(PICS, 'sheet-back.jpg'), 5); await sheetOf(path.join(PICS, 'records'), path.join(PICS, 'sheet-records.jpg'), 5); await sheetOf(path.join(PICS, 'sizes'), path.join(PICS, 'sheet-sizes.jpg'), 4); await sheetOf(path.join(PICS, 'careless'), path.join(PICS, 'sheet-careless.jpg'), 4); }
for (const [on, dir] of [[MISTAKES, 'mistakes'], [QUESTIONS, 'questions'], [CLOSINGS, 'closings']]) if (SHEET || on) await sheetOf(path.join(PICS, dir), path.join(PICS, `sheet-${dir}.jpg`), 4);
{ const odd = nextLog.filter(([, n]) => n.length !== 1); console.log(`\nscreens pictured: ${nextLog.length}; with exactly one next press: ${nextLog.length - odd.length}; with none or more than one: ${odd.length}`); for (const [n, x] of odd) console.log(`  ${n}: ${x.length} ${JSON.stringify(x)}`); }
console.log(`\nproblems: ${problems.length}`); for (const q of [...new Set(problems)]) console.log('  ' + q);
await browser.close(); srv.close(); process.exitCode = problems.length ? 1 : 0;
