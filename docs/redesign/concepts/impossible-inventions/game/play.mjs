// Plays the whole of Impossible Inventions inside the joined game with the real mouse: it reads where things are on the screen (the game's
// window.game.targets(), each level's own window.fair.targets and the elements of the level's page) and then moves, presses and releases the mouse
// at those pixel positions. A level plays in a frame that fills the page from its top left corner, so a level's pixels are the page's pixels.
//
// Levels 0 to 5 are played by their OWN sample paths: this script reads each level's play.mjs, takes its helpers and its function straight() (the
// text between "const sleep" and the top-level "try {"), and runs them against the level's frame inside the game, so that the joined play stays up
// with every level's own script. Two things are changed while it runs: page.goto() only waits for the level the game has opened, and a level script's
// own clearing of the device (localStorage.clear()) is not done, because inside the game the record of the earlier levels must stay. The ending (the
// bedtime ride and the photograph, the debrief, the questions, the postcard, good night) is played here by its own path, which follows whatever record
// the earlier levels made.
//
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=w1                  the whole game, 0 to 6
//   --from N --to M   only levels N to M (a run that does not start at 0 carries the device's memory from pictures/state.json)
//   --size 1366x768   the window's size (1280x720 when not given)
//   --back            after the levels: back into Crazy Brief and Frankenstein Builder from the yard map (second plays, "Skip the instructions"),
//                     and every later banner still open afterwards
//   --careless        the whole game clicked through by each level's careless(): it must end with a postcard that has no stamp and no word about one
//   --wander          a careless child on the yard map: a banner not open yet, the closer look, "Start a new game" answered "No", the round map
//                     button in the middle of a level, a double click on a banner
//   --questions       the ending with the hint, another answer, two other answers (Florence shows the answer she meant) and "Skip"
//   --closings        the ending with no discoveries (no stamp), "My discoveries" on the map, and "Start a new game" (the briefing in the yard, without the ride)
//   --slow 2.5        gives the levels' own scripts 2.5 times their waits, for a machine that is busy with other work
// Every picture is written to pictures/<run>/ with a number, and pictures/<run>/sheet.jpg holds small copies of all of them in order.
// It serves docs/redesign on port 8908, or on the one given with --port (or uses the server already there).
//   --site=http://localhost:9935/eco-town   plays another copy, such as the built site (the address in front of "/concepts/"), from its own server
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = +(((process.argv.join(' ').match(/--port[= ](\d+)/)) || [])[1] || 8908), folder = path.relative(root, here).split(path.sep).join('/'), gameDir = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.findIndex((a) => a === k || a.startsWith(`${k}=`)); if (i < 0) return d; const a = argv[i]; return a.includes('=') ? a.split('=').slice(1).join('=') : argv[i + 1]; }, flag = (k) => argv.includes(k);
const FROM = +opt('--from', 0), TO = +opt('--to', 6), [VW, VH] = String(opt('--size', '1280x720')).split('x').map(Number), RUN = opt('--run', `run-${Date.now()}`);
const SLOW = +opt('--slow', 1), BACK = flag('--back'), CARELESS = flag('--careless'), WANDER = flag('--wander'), QUESTIONS = flag('--questions'), CLOSINGS = flag('--closings');
const out = path.join(here, 'pictures', RUN); fs.mkdirSync(out, { recursive: true });
const STATE = path.join(here, 'pictures', CARELESS ? 'state-careless.json' : 'state.json');
const SITE = opt('--site', `http://localhost:${PORT}`), GAME = `${SITE}/${folder}/index.html`, WORLD = `${SITE}/concepts/world/index.html`;
const LEVELS = ['0-opening', '1-crazy-brief', '2-idea-storm', '3-frankenstein-builder', '4-crash-test', '5-inventor-showdown', '6-prize-giving'];
const T0 = Date.now(), problems = [], shots = [], log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a);
const fail = (m) => { problems.push(m); console.log('PROBLEM', m); };

const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
const page = await ctx.newPage(); page.setDefaultTimeout(180000);
let pageErrors = 0; page.on('pageerror', (e) => { pageErrors++; fail(`page error: ${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')}`); });
page.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); });
page.on('response', (r) => { if (r.status() === 404) console.log('MISSING', r.url().replace(`http://localhost:${PORT}`, '')); });
const sleep = (ms) => page.waitForTimeout(ms);
let N = 0; const pic = async (name, sub = 'game') => { N++; const f = path.join(out, `${String(N).padStart(3, '0')}-${sub}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82, timeout: 300000 }); shots.push(f); return f; };

// ---- the game page ------------------------------------------------------------------------------------------------------------------------------
const game = (fn, arg) => page.evaluate(fn, arg);
const G = () => game(() => window.game ? { playing: window.game.playing, busy: window.game.busy, calm: window.game.calm !== false, played: window.game.played, say: window.game.say(), banners: window.game.bannerState(), shown: window.game.mapShown } : null);
const gameTarget = async (k) => { for (let i = 0; i < 80; i++) { const t = await game((key) => window.game && window.game.targets()[key], k); if (t) return t; await sleep(100); } throw new Error(`no target ${k} on the game page`); };
async function press([x, y], wait = 400) { await page.mouse.move(x, y, { steps: 5 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function mapReady(ms = 90000) { for (let i = 0; i < ms / 100; i++) { const g = await G().catch(() => null); if (g && g.playing < 0 && !g.busy && g.calm && g.banners.length) return g; await sleep(100); } throw new Error('the yard map did not settle'); }
async function checkMap(name) { const r = await game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !e.closest('[hidden]'); };
    const box = (el) => { const q = el.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; }, meet = (a, c) => a[0] < c[2] - 1 && a[2] > c[0] + 1 && a[1] < c[3] - 1 && a[3] > c[1] + 1;
    const ban = [...document.querySelectorAll('.plate.iib')].filter(vis), btns = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn')].filter(vis);
    const laps = []; ban.forEach((a, i) => { ban.forEach((c, j) => { if (j > i && meet(box(a), box(c))) laps.push(`${a.getAttribute('aria-label')} and ${c.getAttribute('aria-label')}`); }); btns.forEach((c) => { if (meet(box(a), box(c))) laps.push(`${a.getAttribute('aria-label')} and ${c.textContent.trim() || 'the globe'}`); });
      const q = box(a); if (q[0] < 0 || q[2] > innerWidth || q[1] < 0) laps.push(`${a.getAttribute('aria-label')} goes past the window`); });
    const next = [...document.querySelectorAll('[data-press="next"]')].filter(vis).map((e) => e.getAttribute('aria-label') || e.textContent.trim());
    const text = document.body.innerText, bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const small = [...document.querySelectorAll('.btn, .plate.iib, #say')].filter(vis).filter((e) => parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
    const yellowNot = [...document.querySelectorAll('.plate.iib.locked')].filter(vis).filter((e) => /255, 210|255, 220/.test(getComputedStyle(e).backgroundColor)).length;
    return { laps, next, bad, small, yellowNot, say: document.getElementById('say').innerText.trim() }; });
  if (r.laps.length) fail(`[${name}] overlaps: ${r.laps.join('; ')}`); if (r.next.length > 1) fail(`[${name}] more than one next press: ${r.next.join(', ')}`);
  if (r.bad.length) fail(`[${name}] forbidden words: ${r.bad.join(', ')}`); if (r.small.length) fail(`[${name}] words under 14 pixels: ${r.small.join(', ')}`);
  if (r.yellowNot) fail(`[${name}] a banner that is not open is yellow`); if (!r.say) fail(`[${name}] Florence's box is empty`);
  log(`  map ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 120)}"`); return r; }

// ---- the level's frame ---------------------------------------------------------------------------------------------------------------------------
const lvlFrame = () => page.frames().find((f) => /\/levels\/\d-[^/]+\/index\.html/.test(f.url()));
async function levelReady(id, ms = 180000) { for (let i = 0; i < ms / 100; i++) { const f = lvlFrame(); if (f && (!id || f.url().includes(`/levels/${id}/`))) { const ok = await f.evaluate(() => !!window.fair && document.readyState === 'complete').catch(() => false); if (ok) return f; } await sleep(100); } throw new Error(`the level ${id || ''} did not open in the game`); }
// what a level's own script sees as "page": the page's mouse and pictures, and the level frame's elements and window
const FL = () => page.frameLocator('#hold iframe'), seen = new Map();
const P = {
  mouse: page.mouse, keyboard: page.keyboard, screenshot: (o) => page.screenshot({ timeout: 300000, ...o }), waitForTimeout: (ms) => page.waitForTimeout(ms * SLOW),
  setDefaultTimeout: () => {}, route: async () => {}, on: () => {},
  url: () => (lvlFrame() ? lvlFrame().url() : page.url()),
  goto: async () => { await levelReady(); },
  locator: (sel) => FL().locator(sel),
  // a level script's own clearing of the device is not done inside the game; once the game has taken the level away (its last press), the script's
  // last questions to the level are answered with what the same question last gave
  evaluate: async (fn, arg) => { const key = String(fn); if (/localStorage\.clear\(\)/.test(key)) return undefined;
    for (let k = 0; k < 3; k++) { try { if (!lvlFrame() && (await G().catch(() => null) || {}).playing < 0) return seen.get(key) ?? {}; const f = await levelReady(); const v = await f.evaluate(fn, arg); seen.set(key, v); return v; }
      catch (e) { if (k === 2 || !/context|detached|navigat|did not open/i.test(e.message)) throw e; await sleep(400); } } },
};
// a level's own helpers and straight(), taken from its play.mjs and run against the frame
const Fn = Object.getPrototypeOf(async function () {}).constructor;
function levelScript(id, sub) { const src = fs.readFileSync(path.join(gameDir, 'levels', id, 'play.mjs'), 'utf8').split('\n');
  const a = src.findIndex((l) => l.startsWith('const sleep')), z = src.findIndex((l, k) => k > a && l.startsWith('try {')); if (a < 0 || z < 0) throw new Error(`cannot read the sample path of ${id}`);
  const body = src.slice(a, z).join('\n').replace(/\bpage\./g, 'P.').replace(/timeout: (\d{5,})/g, (m, d) => `timeout: ${Math.round(d * SLOW * 3)}`);
  const lout = path.join(out, `L${sub}`); fs.mkdirSync(lout, { recursive: true });
  const make = new Fn('P', 'args', 'out', 'path', 'fs', 'URL0', 'VW', 'VH', 'here', `let n = 0, failed = 0; const log = [], T0 = Date.now(), shots = [];\n${body}\nreturn { straight: typeof straight === 'function' ? straight : null, careless: typeof careless === 'function' ? careless : null, getFailed: () => failed, shots, log };`);
  return make(P, { run: RUN }, lout, path, fs, `http://localhost:${PORT}/concepts/impossible-inventions/levels/${id}/index.html`, VW, VH, path.join(gameDir, 'levels', id)); }
const tray = (t) => FL().locator(`.tray button:has-text("${t}")`).first();
async function trayVisible(t, ms = 0) { const l = tray(t); if (!ms) return l.isVisible().catch(() => false); try { await l.waitFor({ state: 'visible', timeout: ms }); return true; } catch (e) { return false; } }
async function pressTray(t, wait = 600) { const l = tray(t); await l.waitFor({ state: 'visible', timeout: 30000 }); const bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], wait); }
const ftarget = async (k) => { for (let i = 0; i < 80; i++) { const p = await P.evaluate((key) => window.fair && window.fair.targets && window.fair.targets[key], k).catch(() => null); if (p) return p; await sleep(100); } throw new Error(`no target ${k} in the level`); };

// ---- opening a level from the yard map, and coming back ------------------------------------------------------------------------------------------
async function fromMap(i) { await mapReady(); await checkMap(`before-${LEVELS[i]}`); await pic(`map-before-${i}`);
  await mapReady(); const t = await gameTarget(`banner${i}`); await press(t, 300); const f = await levelReady(LEVELS[i]); log(`  ${LEVELS[i]} opened from its banner`); return f; }
async function backToMap(i) { // the level's last button, if the level's script did not press it
  for (let k = 0; k < 40; k++) { const g = await G(); if (g.playing < 0) break; if (await trayVisible('Go to the yard map')) { await pressTray('Go to the yard map', 300).catch(() => {}); } await sleep(300); }   // the button may go between seeing it and pressing it (the level's own press); the loop then waits for the map
  const g0 = await G(); if (g0.playing >= 0) { fail(`${LEVELS[i]}: the level did not go back to the yard map`); return; }
  await sleep(1500); await pic(`glide-${i}`); const g = await mapReady(); await sleep(400);
  if (!g.played.includes(i)) fail(`${LEVELS[i]}: the game did not count the level as played (${g.played})`);
  await checkMap(`after-${LEVELS[i]}`); await pic(`map-after-${i}`); }

// ---- the ending, by the record the earlier levels made: the bedtime ride and the photograph, the Mission Debrief, the three questions, the reveal, the farewell (PART-2-PLAN.md, 6.4) ----
const inSeg = async (seg, ms = 240000) => { for (let i = 0; i < ms / 100; i++) { const f = lvlFrame(); if (f && f.url().includes(`seg=${seg}`) && await f.evaluate(() => !!window.fair).catch(() => false)) return f; await sleep(100); } throw new Error(`the piece ${seg} of the ending did not open`); };
const pageBtn = async (text, wait = 700) => { const l = page.locator(`#tray button:has-text("${text}")`).first(); await l.waitFor({ state: 'visible', timeout: 90000 }); const bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], wait); };
// what stands on the postcard's sheet: whole words, nothing over them, and no word about a stamp when there is none
async function checkReveal(stamped) { const r = await game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
    const sheet = document.querySelector('.ms-reveal'), out = [...sheet.querySelectorAll('h2, h3, p, button')].filter(vis).filter((e) => { const q = e.getBoundingClientRect(), s = sheet.getBoundingClientRect(); return q.left < s.left - 1 || q.right > s.right + 1 || q.top < s.top - 1 || q.bottom > s.bottom + 1 || e.scrollWidth > e.clientWidth + 1; }).map((e) => e.textContent.slice(0, 30));
    const behind = [...document.querySelectorAll('.plate, #corner .btn, .view > .press-corner, .disc-glass')].filter(vis).map((e) => e.className); const text = document.body.innerText; const c = document.querySelector('.ms-front canvas, .ms-front img');
    return { out, behind, stamp: !!sheet.querySelector('.ms-stamp'), words: sheet.innerText, bad: ['points', 'score', 'trial', 'placeholder', 'locked', 'face down'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text)), figures: (sheet.innerText.match(/\d+/g) || []).filter((d) => d !== '1960'), picture: c ? [c.width || c.naturalWidth, c.height || c.naturalHeight] : null }; });
  if (r.out.length) fail(`the reveal: cut or outside: ${r.out.join('; ')}`); if (r.behind.length) fail(`the reveal: also on the screen: ${r.behind.join('; ')}`); if (r.bad.length) fail(`the reveal: forbidden words: ${r.bad.join(', ')}`); if (r.stamp !== stamped) fail(`the reveal ${r.stamp ? 'shows' : 'does not show'} a stamp, and ${stamped ? 'one was' : 'none was'} earned`);
  if (!stamped && /stamp|turn the postcard|bubble wrap/i.test(r.words)) fail('the reveal without a stamp says something about one'); log(`  reveal: stamp ${r.stamp}, picture ${r.picture}, words "${r.words.replace(/\n+/g, ' / ')}"`); return r; }
async function closingPlay(mode = 'straight') { const sub = 6; let n = 0; const lp = async (name) => { n++; await pic(`${String(n).padStart(2, '0')}-${name}`, `L${sub}`); }, quick = mode === 'careless';
  const fclick = async (k, wait = 500) => press(await ftarget(k), wait);
  const visible = async (sel) => (await FL().locator(sel).first().isVisible().catch(() => false));
  const holds = async (name) => { const h = FL().locator('.tray [data-instruct="hold"]').first(); await h.waitFor({ state: 'visible', timeout: 180000 }); await sleep(500); await lp(name); for (let k = 0; k < 4 && await h.isVisible().catch(() => false); k++) { await pressHold(); await sleep(1200); } };
  // the held sentence's button, pressed where it stands: a locator's own click gives up after its time on a slow machine
  const pressHold = async () => { const p = await P.evaluate(() => { const e = document.querySelector('.tray [data-instruct="hold"]'), r = e && e.getBoundingClientRect(); return r && r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; }).catch(() => null); if (p) await press(p, 300); };
  await inSeg('ride'); await sleep(4500); await lp('open');
  // the lantern answers only once the opening has settled (step 'open', not busy): wait for that, however slowly the page draws
  for (let k = 0; k < 600 && !(await P.evaluate(() => !!(window.fair && window.fair.state && window.fair.state.step === 'open' && window.fair.state.view === 'court' && !window.fair.state.busy)).catch(() => false)); k++) await sleep(100);
  const t = Date.now(); await sleep(1500);
  await P.evaluate(() => { window.heard = []; for (const t of ['pointerdown', 'pointerup', 'click']) document.addEventListener(t, (e) => window.heard.push(`${t}:${e.target.className || e.target.tagName}`), true); });
  for (let k = 0; k < 3; k++) { await fclick('lantern', 300); await sleep(2600); const s = await P.evaluate(() => ({ step: window.fair.state.step, wanted: window.fair.state.bedWanted, busy: window.fair.state.busy, view: window.fair.state.view, heard: window.heard.splice(0) })); if (s.step !== 'open') break; log(`  the lantern did not answer press ${k + 1}: ${JSON.stringify(s)}`); }
  await lp('ride'); await holds('in-bed'); log(`  from the lantern to the photograph's view: ${((Date.now() - t) / 1000).toFixed(1)}s`);
  for (let k = 0; k < 900 && !(await P.evaluate(() => !!(window.fair.targets && window.fair.targets.shutter)).catch(() => false)); k++) { const h = FL().locator('.tray [data-instruct="hold"]').first(); if (k % 30 === 29) { if (await h.isVisible().catch(() => false)) await pressHold(); if (k % 150 === 149) log(`  waiting for the camera: ${JSON.stringify(await P.evaluate(() => { const s = window.fair.state; return { step: s.step, view: s.view, busy: s.busy, holding: s.holding }; }).catch((e) => e.message))}`); } await sleep(100); }   /* on a slow machine a held sentence may miss its press */ await sleep(900); await lp('photo');
  if ((await game(() => window.game.stage())) !== null) fail('the ending began before the photograph'); await fclick('shutter', 700); await lp('flash'); await tray('Go on').waitFor({ state: 'visible', timeout: 90000 }); await sleep(900); await lp('print');
  const kept = await page.evaluate(() => { const v = JSON.parse(localStorage.getItem('inventions.postcard.v1') || 'null'); return v ? { rank: v.rank, kb: Math.round(v.jpeg.length / 1024) } : null; }); log(`  the kept photograph: ${JSON.stringify(kept)}`); if (!kept) fail('the photograph was not kept for the postcard');
  await pressTray('Go on', 300);
  // the Invention Workshop comes first: the invitation, three changes, one invention kept, one test in the dome, and leaving (its own whole play is ../levels/7-invention-workshop/play.mjs)
  { const w = () => page.frames().find((f) => f.url().includes('/7-invention-workshop/')), wait = async (fn, what) => { for (let k = 0; k < 1800; k++) { if (await (async () => fn())().catch(() => false)) return; await sleep(100); } throw new Error(`the Invention Workshop: ${what} did not come`); };
    const wb = async (sel, after = 400) => { const l = w().locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 120000 }); const r = await l.boundingBox(); await press([r.x + r.width / 2, r.y + r.height / 2], after); };
    await wait(() => w().locator('#tray button:has-text("Start creating")').isVisible(), 'the invitation'); await sleep(1500); await pic('invitation', 'workshop'); await wb('#tray button:has-text("Start creating")', 1200);
    if (!quick) { await wb('[data-tab=paint]'); await wb('[data-paint=plum]'); await wb('[data-paint=coral]'); await wb('[data-tab=mark]'); await wb('[data-mark=paw]'); await wb('#tray button:has-text("Keep it on the board")', 900); await pic('one-kept', 'workshop'); await wb('#tray button:has-text("Wheel it")'); await wait(() => w().evaluate(() => window.fair.step === 'dome'), 'the dome'); await sleep(1500); await wb('.ct-ctl[data-test=ride]', 3200); await pic('one-test', 'workshop'); }
    await wb('#tray button:has-text("I’ve finished for now")', 300); }
  await inSeg('debrief'); await holds('look-back'); await sleep(1200); await lp('debrief');
  if (!quick && await trayVisible('Turn the page', 3000)) { await pressTray('Turn the page', 900); await lp('debrief.2'); await pressTray('Turn back', 900); }
  const qBtn = FL().locator('.tray button:has-text("Florence’s")').first(); await qBtn.waitFor({ state: 'visible', timeout: 60000 }); const qb = await qBtn.boundingBox(); await press([qb.x + qb.width / 2, qb.y + qb.height / 2], 2500);
  for (let q = 0; q < 3; q++) { await lp(`q${q + 1}`);
    if (quick || (mode === 'questions' && q === 2)) { await FL().locator('button:has-text("Skip the questions")').first().click({ force: true }); await sleep(1800); break; }
    if (mode === 'questions' && q === 0) { await FL().locator('.dq-hint').first().click({ force: true }); await sleep(1200); await lp('q1-hint'); }
    // the first answer; if Florence was looking for another, the second; then the third (after two other answers she shows the answer she meant)
    for (const a of [0, 1, 2]) { const has = await P.evaluate((key) => !!(window.fair && window.fair.targets && window.fair.targets[key]), `ans:${a}`).catch(() => false); if (!has) break;
      await fclick(`ans:${a}`, a === 0 ? 1400 : 3200); if (await trayVisible('Next question')) break; if (a < 2) await lp(`q${q + 1}-other-${a}`); }
    await sleep(1200); await lp(`q${q + 1}-answered`);
    if (await trayVisible('Next question')) { await pressTray('Next question', 2500); continue; }
    if (await trayVisible('Go on')) { await pressTray('Go on', 2200); if (q < 2) continue; break; }
    fail(`question ${q + 1}: neither "Next question" nor "Go on" could be pressed`); break; }
  // after the last question the page keeps Florence's words and one "Go on" (a second one, when the third question ended with a "Go on" of its own)
  await sleep(1500); if (await P.evaluate(() => window.fair && window.fair.step === 'asked').catch(() => false)) { await lp('after-questions'); await pressTray('Go on', 300); }
  // the reveal, over the night scene
  await page.locator('.ms-reveal').waitFor({ state: 'visible', timeout: 180000 }); await sleep(2500); const stamped = await game(() => window.game.stamped()); await lp('reveal'); await checkReveal(stamped); if (quick && stamped) fail('the careless play earned the stamp'); if (mode === 'straight' && !stamped) fail('the straight play did not earn the stamp');
  if (stamped) { await pageBtn('Go on', 450); await lp('stamp-lands'); await page.locator('#tray button:has-text("Keep the postcard")').waitFor({ state: 'visible', timeout: 90000 }); await sleep(1200); await lp('postcard-back'); await checkReveal(true);
    const tb = await page.locator('.ms-under button').first().boundingBox(); await press([tb.x + tb.width / 2, tb.y + tb.height / 2], 1500); await lp('postcard-front'); }
  await pageBtn('Keep the postcard', 300);
  await inSeg('farewell'); const last = tray('Go to the world map'); await last.waitFor({ state: 'visible', timeout: 120000 }); await sleep(1800); await lp('farewell');
  const r = await P.evaluate(() => ({ closing: window.fair.record().closing, got: window.discovery ? window.discovery.got() : [] }));
  log(`  closing record: ${JSON.stringify({ quiz: r.closing && r.closing.quiz, photograph: !!(r.closing && r.closing.photograph) })}, discoveries ${r.got.length}`);
  const lb = await last.boundingBox(); await press([lb.x + lb.width / 2, lb.y + lb.height / 2], 500);
  for (let k = 0; k < 200 && !page.url().includes('/world/index.html'); k++) await sleep(100);
  if (!page.url().includes('/world/index.html?from=inv')) fail(`the ending's last press went to ${page.url()}`);
  await sleep(4000); await pic('world-map', 'world');
  const w = await page.evaluate(() => window.world ? { done: window.world.state && window.world.state.done, chapter: window.world.chapter } : null).catch(() => null);
  log(`  world map: ${JSON.stringify(w)}`); if (!w || !Array.isArray(w.done) || !w.done.includes('inv')) fail('the world map does not show Impossible Inventions as finished');
  if (r.got.length) fs.writeFileSync(path.join(here, 'pictures', `earned-${quick ? 'careless' : mode}.json`), JSON.stringify(r.got));   // read by part2-check.mjs
  const kv = await page.evaluate(() => ({ attempt: localStorage.getItem('inventions.attempt.v1'), rewards: localStorage.getItem('inventions.rewards.v1') })); log(`  records: ${JSON.stringify(kv)}`); }

// ---- the run ---------------------------------------------------------------------------------------------------------------------------------
const store = async () => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const saveState = async (i) => { try { const st = JSON.stringify(await store(), null, 1); fs.writeFileSync(STATE, st); if (i !== undefined) fs.writeFileSync(STATE.replace('.json', `-after-${i}.json`), st); } catch (e) { /* the page has gone */ } };
async function restore(s) { await page.goto(GAME + '?map=0&keep').catch(() => {});
  await page.evaluate((st) => { localStorage.clear(); sessionStorage.clear(); for (const [k, v] of Object.entries(st)) localStorage.setItem(k, v); }, s); }
const results = {}, levelFindings = [];
try {
  if (FROM === 0 && !QUESTIONS && !CLOSINGS) { await page.goto(GAME); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); }
  else { let st = {}; try { const snap = STATE.replace('.json', `-after-${FROM - 1}.json`); st = JSON.parse(fs.readFileSync(FROM > 0 && !QUESTIONS && !CLOSINGS && fs.existsSync(snap) ? snap : STATE, 'utf8')); } catch (e) { fail('no pictures/state.json: run the earlier levels first'); } await restore(st); }
  for (let i = FROM; i <= TO && !QUESTIONS && !CLOSINGS; i++) { const id = LEVELS[i]; log(`== ${id}`); const t = Date.now();
    if (i === 0) { await page.goto(GAME); const no = page.locator('.sh-offer button:has-text("Go to Impossible Inventions")').first(); await no.waitFor({ state: 'visible', timeout: 180000 }); await sleep(800); await pic('offer'); await no.click(); await levelReady(id); log('  a new game offered the five-minute start, and then opened the opening at its title screen'); }
    else { await page.goto(GAME); await fromMap(i); }
    if (i < 6) { const L = await levelScript(id, i); const f = CARELESS ? await L.careless() : await L.straight(false); const lf = L.getFailed(); results[id] = { problems: lf, minutes: +((Date.now() - t) / 60000).toFixed(1), got: f && f.got };
      shots.push(...L.shots); if (lf) { levelFindings.push(`${id}: the level's own checks found ${lf} things (listed above under its pictures)`); log(`  ${id}: the level's own checks found ${lf} things`); } await backToMap(i); }
    else { await closingPlay(CARELESS ? 'careless' : 'straight'); results[id] = { minutes: +((Date.now() - t) / 60000).toFixed(1) }; }
    await saveState(i); log(`  ${id} took ${((Date.now() - t) / 60000).toFixed(1)} minutes`); }
  if (BACK) { log('== back into finished levels'); for (const i of [1, 3]) { await page.goto(GAME); await fromMap(i); const L = await levelScript(LEVELS[i], `back${i}`); await L.straight(true); shots.push(...L.shots); if (L.getFailed()) levelFindings.push(`${LEVELS[i]} again: the level's own checks found ${L.getFailed()} things`); await backToMap(i); }
    const g = await G(); const open = g.banners.filter((s) => /played|open/.test(s)).length; log(`  after going back: banners ${JSON.stringify(g.banners)}`); if (open < g.played.length) fail('a later banner closed after going back'); }
  if (WANDER) { log('== careless on the map'); await page.goto(GAME); let g = await mapReady(); await pic('careless-map');
    const locked = g.banners.findIndex((s) => /locked/.test(s)); if (locked > 0) { await press(await gameTarget(`banner${locked}`), 500); await pic('careless-locked'); const s = (await G()).say; log(`  a banner not open: "${s}"`); if (!/comes first/.test(s)) fail('a banner that is not open gave no sentence'); }
    const brd = await game(() => window.game.targets().board).catch(() => null); if (brd) { await press(brd, 1400); await pic('careless-close-look'); await press([VW / 2, 200], 1400); await pic('careless-back-from-look'); }
    await press(await gameTarget('Start a new game'), 900); await pic('careless-ask'); await page.locator('.ms-no').first().click(); await sleep(900); g = await G(); if (!g.played.length) fail('"No, go back" lost the game');
    const nx = g.banners.findIndex((s) => /open/.test(s)); const i = nx > 0 ? nx : 1; const bt = await gameTarget(`banner${i}`); await press(bt, 40); await press(bt, 300); await levelReady(LEVELS[i]); await sleep(4000); await pic('careless-in-level');
    const frames = page.frames().filter((f) => /\/levels\//.test(f.url())).length; if (frames !== 1) fail(`a double click on a banner opened ${frames} levels`);
    await press(await gameTarget('Yard map'), 500); await mapReady(); await pic('careless-map-again'); await checkMap('careless'); }
  if (QUESTIONS || CLOSINGS) { await page.goto(GAME); let g = await mapReady(); for (let k = 0; k <= 5; k++) if (!g.played.includes(k)) fail(`--questions and --closings need levels 0 to 5 played (pictures/state.json); ${k} is not`);
    if (CLOSINGS) { await page.evaluate(() => localStorage.removeItem('inventions.discovery.v1')); await page.goto(GAME); g = await mapReady(); }
    await fromMap(6); await closingPlay(QUESTIONS ? 'questions' : 'closings');
    if (CLOSINGS) { await page.goto(GAME); await mapReady(); await pic('closings-map'); await press(await gameTarget('My discoveries'), 2500); await pic('closings-my-discoveries'); await page.locator('#tray button').last().click(); await sleep(900);
      await press(await gameTarget('Start a new game'), 900); await pic('closings-ask'); await page.locator('.ms-yes').first().click(); await levelReady('0-opening'); await FL().locator('.brief-go').waitFor({ state: 'visible', timeout: 120000 }); await sleep(900); await pic('closings-new-game');
      const s = await page.evaluate(() => ({ rec: localStorage.getItem('inventions.v1'), steps: localStorage.getItem('inventions.game.v1'), disc: localStorage.getItem('inventions.discovery.v1') }));
      log(`  after "Start a new game": ${JSON.stringify(s)}`); if (s.steps) fail('"Start a new game" kept the finished steps');
      const kept = await page.evaluate(() => [localStorage.getItem('inventions.postcard.v1'), localStorage.getItem('inventions.rewards.v1')]); if (!kept[0] || !kept[1]) fail('"Start a new game" took the postcard or the badge away'); } }
} catch (e) { fail(`the run stopped: ${e.message.split('\n')[0]}`); await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }

// ---- the contact sheet: small copies of every picture, in order ---------------------------------------------------------------------------------------
try { const ok = shots.filter((f) => fs.existsSync(f)); const cells = ok.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.relative(out, f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 6 * 330 + 30, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 12px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(6,320px);gap:6px;padding:8px}figure{margin:0}img{width:320px;display:block}figcaption{padding:2px;overflow:hidden;white-space:nowrap}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 72, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), ok.length, 'pictures'); } catch (e) { console.log('no sheet:', e.message); }
await b.close(); if (srv) srv.close();
console.log('levels', JSON.stringify(results)); if (levelFindings.length) console.log(`the levels' own checks (not faults of the joined game):\n- ${levelFindings.join('\n- ')}`); console.log(`page errors: ${pageErrors}; minutes: ${((Date.now() - T0) / 60000).toFixed(1)}`);
console.log(problems.length ? `${problems.length} problems:\n- ${problems.join('\n- ')}` : 'no problems'); process.exit(problems.length ? 1 : 0);
