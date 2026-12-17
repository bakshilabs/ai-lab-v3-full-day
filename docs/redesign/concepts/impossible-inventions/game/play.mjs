// Plays the whole of Impossible Inventions inside the joined game with the real mouse: it reads where things are on the screen (the game's
// window.game.targets(), each level's own window.fair.targets and the elements of the level's page) and then moves, presses and releases the mouse
// at those pixel positions. A level plays in a frame that fills the page from its top left corner, so a level's pixels are the page's pixels.
//
// Levels 0 to 5 are played by their OWN sample paths: this script reads each level's play.mjs, takes its helpers and its function straight() (the
// text between "const sleep" and the top-level "try {"), and runs them against the level's frame inside the game, so that the joined play stays up
// with every level's own script. Two things are changed while it runs: page.goto() only waits for the level the game has opened, and a level script's
// own clearing of the device (localStorage.clear()) is not done, because inside the game the record of the earlier levels must stay. The closing,
// whose script starts from ready-made records, is played here by its own path, which follows whatever record the earlier levels made.
//
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=w1                  the whole game, 0 to 6
//   --from N --to M   only levels N to M (a run that does not start at 0 carries the device's memory from pictures/state.json)
//   --size 1366x768   the window's size (1280x720 when not given)
//   --back            after the levels: back into Crazy Brief and Frankenstein Builder from the yard map (second plays, "Skip the instructions"),
//                     and every later banner still open afterwards
//   --careless        a careless child on the yard map: a banner not open yet, the closer look, "Start a new game" answered "No", the round map
//                     button in the middle of a level, a double click on a banner
//   --questions       the closing's questions with the hint, another answer, two other answers (Florence shows the answer she meant) and "Skip"
//   --closings        the closing with no discoveries (the card face down), "My discoveries" on the map, and "Start a new game" (the title again)
// Every picture is written to pictures/<run>/ with a number, and pictures/<run>/sheet.jpg holds small copies of all of them in order.
// It serves docs/redesign on port 8908 (or uses the server already there).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8908, folder = path.relative(root, here).split(path.sep).join('/'), gameDir = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.findIndex((a) => a === k || a.startsWith(`${k}=`)); if (i < 0) return d; const a = argv[i]; return a.includes('=') ? a.split('=').slice(1).join('=') : argv[i + 1]; }, flag = (k) => argv.includes(k);
const FROM = +opt('--from', 0), TO = +opt('--to', 6), [VW, VH] = String(opt('--size', '1280x720')).split('x').map(Number), RUN = opt('--run', `run-${Date.now()}`);
const BACK = flag('--back'), CARELESS = flag('--careless'), QUESTIONS = flag('--questions'), CLOSINGS = flag('--closings');
const out = path.join(here, 'pictures', RUN); fs.mkdirSync(out, { recursive: true });
const STATE = path.join(here, 'pictures', 'state.json');
const GAME = `http://localhost:${PORT}/${folder}/index.html`, WORLD = `http://localhost:${PORT}/concepts/world/index.html`;
const LEVELS = ['0-opening', '1-crazy-brief', '2-idea-storm', '3-frankenstein-builder', '4-crash-test', '5-inventor-showdown', '6-prize-giving'];
const T0 = Date.now(), problems = [], shots = [], log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a);
const fail = (m) => { problems.push(m); console.log('PROBLEM', m); };

const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
const page = await ctx.newPage(); page.setDefaultTimeout(60000);
let pageErrors = 0; page.on('pageerror', (e) => { pageErrors++; fail(`page error: ${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')}`); });
page.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); });
page.on('response', (r) => { if (r.status() === 404) console.log('MISSING', r.url().replace(`http://localhost:${PORT}`, '')); });
const sleep = (ms) => page.waitForTimeout(ms);
let N = 0; const pic = async (name, sub = 'game') => { N++; const f = path.join(out, `${String(N).padStart(3, '0')}-${sub}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); shots.push(f); return f; };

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
  mouse: page.mouse, keyboard: page.keyboard, screenshot: (o) => page.screenshot(o), waitForTimeout: (ms) => page.waitForTimeout(ms),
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
  const body = src.slice(a, z).join('\n').replace(/\bpage\./g, 'P.');
  const lout = path.join(out, `L${sub}`); fs.mkdirSync(lout, { recursive: true });
  const make = new Fn('P', 'args', 'out', 'path', 'fs', 'URL0', 'VW', 'VH', 'here', `let n = 0, failed = 0; const log = [], T0 = Date.now(), shots = [];\n${body}\nreturn { straight: typeof straight === 'function' ? straight : null, getFailed: () => failed, shots, log };`);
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

// ---- the closing, by the record the earlier levels made ----------------------------------------------------------------------------------------------
async function closing(mode = 'straight') { const sub = 6; let n = 0; const lp = async (name) => { n++; await pic(`${String(n).padStart(2, '0')}-${name}`, `L${sub}`); };
  const fclick = async (k, wait = 500) => press(await ftarget(k), wait);
  const visible = async (sel) => (await FL().locator(sel).first().isVisible().catch(() => false));
  await sleep(4500); await lp('open');
  // the lantern answers only once the opening has settled (step 'open', not busy): wait for that, however slowly the page draws
  for (let k = 0; k < 600 && !(await P.evaluate(() => !!(window.fair && window.fair.state && window.fair.state.step === 'open' && !window.fair.state.busy)).catch(() => false)); k++) await sleep(100);
  const t = Date.now(); await fclick('lantern', 300); await sleep(2600); await lp('ride'); await FL().locator('[data-instruct="hold"]').first().waitFor({ state: 'visible', timeout: 60000 }); log(`  from the lantern to "Next": ${((Date.now() - t) / 1000).toFixed(1)}s`); await lp('after-ride');
  for (let k = 0; k < 4 && await visible('[data-instruct="hold"]'); k++) { await FL().locator('[data-instruct="hold"]').first().click({ force: true }); await sleep(1200); await lp(`held-${k}`); }
  await sleep(1200); await lp('debrief');
  if (await trayVisible('Turn the page', 3000)) { await pressTray('Turn the page', 900); await lp('debrief.2'); await pressTray('Turn back', 900); }
  const qBtn = FL().locator('.tray button:has-text("Florence’s")').first(); await qBtn.waitFor({ state: 'visible', timeout: 30000 }); const qb = await qBtn.boundingBox(); await press([qb.x + qb.width / 2, qb.y + qb.height / 2], 2500);
  for (let q = 0; q < 3; q++) { await lp(`q${q + 1}`);
    if (mode === 'questions' && q === 2) { await FL().locator('button:has-text("Skip the questions")').first().click({ force: true }); await sleep(1800); await lp('skipped'); break; }
    if (mode === 'questions' && q === 0) { await FL().locator('.dq-hint').first().click({ force: true }); await sleep(1200); await lp('q1-hint'); }
    // the first answer; if Florence was looking for another, the second; then the third (after two other answers she shows the answer she meant)
    // "Go on" stands beside a wrong answer and only moves past the question, so it does not end the answering here
    // after two other answers Florence shows the answer she meant and the other answers go, so a missing answer ends the answering
    for (const a of [0, 1, 2]) { const has = await P.evaluate((key) => !!(window.fair && window.fair.targets && window.fair.targets[key]), `ans:${a}`).catch(() => false); if (!has) break;
      await fclick(`ans:${a}`, a === 0 ? 1400 : 3200); if (await trayVisible('Next question')) break; if (a < 2) await lp(`q${q + 1}-other-${a}`); }
    await sleep(1200); await lp(`q${q + 1}-answered`);
    if (await trayVisible('Next question')) { await pressTray('Next question', 2500); continue; }
    if (await trayVisible('Go on')) { await pressTray('Go on', 2200); continue; }
    fail(`question ${q + 1}: neither "Next question" nor "Go on" could be pressed`); break; }
  await sleep(1500); await lp('after-questions');
  // the fact card if it is unlocked, or Florence's one sentence about the card lying face down
  for (let k = 0; k < 60; k++) { if (await visible('button:has-text("Keep the card")')) { await lp('card'); await FL().locator('button:has-text("Keep the card")').first().click({ force: true }); await sleep(1500); log('  the fact card arrived'); break; }
    if (await visible('[data-instruct="hold"]')) { await lp('face-down'); await FL().locator('[data-instruct="hold"]').first().click({ force: true }); await sleep(1500); log('  the card is still face down'); break; }
    if (await P.evaluate(() => !!(window.fair.targets && window.fair.targets.shutter)).catch(() => false)) break; await sleep(500); }
  await sleep(1200); await lp('photo'); await fclick('shutter', 400); await sleep(300); await lp('flash');
  const last = tray('Go to the world map'); await last.waitFor({ state: 'visible', timeout: 30000 }); await sleep(1800); await lp('end');
  const r = await P.evaluate(() => ({ closing: window.fair.record().closing, got: window.discovery ? window.discovery.got() : [] }));
  log(`  closing record: ${JSON.stringify({ quiz: r.closing && r.closing.quiz, photograph: !!(r.closing && r.closing.photograph) })}, discoveries ${r.got.length}`);
  const lb = await last.boundingBox(); await press([lb.x + lb.width / 2, lb.y + lb.height / 2], 500);
  for (let k = 0; k < 100 && !page.url().includes('/world/index.html'); k++) await sleep(100);
  if (!page.url().includes('/world/index.html?from=inv')) fail(`the closing's last press went to ${page.url()}`);
  await sleep(4000); await pic('world-map', 'world');
  const w = await page.evaluate(() => window.world ? { done: window.world.state && window.world.state.done, chapter: window.world.chapter } : null).catch(() => null);
  log(`  world map: ${JSON.stringify(w)}`); if (!w || !Array.isArray(w.done) || !w.done.includes('inv')) fail('the world map does not show Impossible Inventions as finished'); }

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
    if (i === 0) { await page.goto(GAME); await levelReady(id); log('  a new game opened the opening at its title screen'); }
    else { await page.goto(GAME); await fromMap(i); }
    if (i < 6) { const L = await levelScript(id, i); const f = await L.straight(false); const lf = L.getFailed(); results[id] = { problems: lf, minutes: +((Date.now() - t) / 60000).toFixed(1), got: f && f.got };
      shots.push(...L.shots); if (lf) { levelFindings.push(`${id}: the level's own checks found ${lf} things (listed above under its pictures)`); log(`  ${id}: the level's own checks found ${lf} things`); } await backToMap(i); }
    else { await closing(); results[id] = { minutes: +((Date.now() - t) / 60000).toFixed(1) }; }
    await saveState(i); log(`  ${id} took ${((Date.now() - t) / 60000).toFixed(1)} minutes`); }
  if (BACK) { log('== back into finished levels'); for (const i of [1, 3]) { await page.goto(GAME); await fromMap(i); const L = await levelScript(LEVELS[i], `back${i}`); await L.straight(true); shots.push(...L.shots); if (L.getFailed()) levelFindings.push(`${LEVELS[i]} again: the level's own checks found ${L.getFailed()} things`); await backToMap(i); }
    const g = await G(); const open = g.banners.filter((s) => /played|open/.test(s)).length; log(`  after going back: banners ${JSON.stringify(g.banners)}`); if (open < g.played.length) fail('a later banner closed after going back'); }
  if (CARELESS) { log('== careless'); await page.goto(GAME); let g = await mapReady(); await pic('careless-map');
    const locked = g.banners.findIndex((s) => /locked/.test(s)); if (locked > 0) { await press(await gameTarget(`banner${locked}`), 500); await pic('careless-locked'); const s = (await G()).say; log(`  a banner not open: "${s}"`); if (!/comes first/.test(s)) fail('a banner that is not open gave no sentence'); }
    const brd = await game(() => window.game.targets().board).catch(() => null); if (brd) { await press(brd, 1400); await pic('careless-close-look'); await press([VW / 2, 200], 1400); await pic('careless-back-from-look'); }
    await press(await gameTarget('Start a new game'), 500); await pic('careless-ask'); await press(await gameTarget('No, keep my game'), 500); g = await G(); if (!g.played.length) fail('"No, keep my game" lost the game');
    const nx = g.banners.findIndex((s) => /open/.test(s)); const i = nx > 0 ? nx : 1; const bt = await gameTarget(`banner${i}`); await press(bt, 40); await press(bt, 300); await levelReady(LEVELS[i]); await sleep(4000); await pic('careless-in-level');
    const frames = page.frames().filter((f) => /\/levels\//.test(f.url())).length; if (frames !== 1) fail(`a double click on a banner opened ${frames} levels`);
    await press(await gameTarget('Yard map'), 500); await mapReady(); await pic('careless-map-again'); await checkMap('careless'); }
  if (QUESTIONS || CLOSINGS) { await page.goto(GAME); let g = await mapReady(); for (let k = 0; k <= 5; k++) if (!g.played.includes(k)) fail(`--questions and --closings need levels 0 to 5 played (pictures/state.json); ${k} is not`);
    if (CLOSINGS) { await page.evaluate(() => localStorage.removeItem('inventions.discovery.v1')); await page.goto(GAME); g = await mapReady(); }
    await fromMap(6); await closing(QUESTIONS ? 'questions' : 'straight');
    if (CLOSINGS) { await page.goto(GAME); await mapReady(); await pic('closings-map'); await press(await gameTarget('My discoveries'), 1200); await pic('closings-my-discoveries'); await page.mouse.click(VW / 2, VH - 40); await sleep(600);
      await press(await gameTarget('Start a new game'), 500); await press(await gameTarget('Yes, start a new game'), 500); await levelReady('0-opening'); await sleep(2500); await pic('closings-new-game');
      const s = await page.evaluate(() => ({ rec: localStorage.getItem('inventions.v1'), steps: localStorage.getItem('inventions.game.v1'), disc: localStorage.getItem('inventions.discovery.v1') }));
      log(`  after "Start a new game": ${JSON.stringify(s)}`); if (s.steps) fail('"Start a new game" kept the finished steps');
      const title = await lvlFrame().evaluate(() => document.body.dataset.worldTitle).catch(() => null); if (title !== 'on') fail('"Start a new game" did not show the title screen'); } }
} catch (e) { fail(`the run stopped: ${e.message.split('\n')[0]}`); await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }

// ---- the contact sheet: small copies of every picture, in order ---------------------------------------------------------------------------------------
try { const ok = shots.filter((f) => fs.existsSync(f)); const cells = ok.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.relative(out, f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 6 * 330 + 30, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 12px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(6,320px);gap:6px;padding:8px}figure{margin:0}img{width:320px;display:block}figcaption{padding:2px;overflow:hidden;white-space:nowrap}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 72, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), ok.length, 'pictures'); } catch (e) { console.log('no sheet:', e.message); }
await b.close(); if (srv) srv.close();
console.log('levels', JSON.stringify(results)); if (levelFindings.length) console.log(`the levels' own checks (not faults of the joined game):\n- ${levelFindings.join('\n- ')}`); console.log(`page errors: ${pageErrors}; minutes: ${((Date.now() - T0) / 60000).toFixed(1)}`);
console.log(problems.length ? `${problems.length} problems:\n- ${problems.join('\n- ')}` : 'no problems'); process.exit(problems.length ? 1 : 0);
