// Plays the whole of Rocket Base inside the joined game with the real mouse: it reads where things are on the screen (the game's window.game.targets(),
// each level's own window.base and the elements of the level's page) and then moves, presses and releases the mouse at those pixel positions.
// A level plays in a frame that fills the page from its top left corner, so a level's pixels are the page's pixels.
//
// Levels 0 to 5 are played by their OWN sample paths: this script reads each level's play.mjs, takes its helpers (the lines after its browser is made
// and before its main part) and its sample path (the opening: from "const p = await open();" to its "--early" part; levels 1 to 5: the branch
// "mode === 'sample'"), and runs them against the level's frame inside the game through a stand-in for the level's own page, so that the joined play
// stays up with every level's own script. The levels' waits on a page that must stand still are shortened to 2 seconds. T-Minus 60's last button, "Go on",
// leads into the ending, which is played here as number 6 with the record the earlier levels made: the Flight Playground (the invitation, three choices, one launch, the
// leave button), the Mission Debrief and the three questions, the
// postcard, the badge and the stamp over the base map, the farewell, and the world map (PART-2-PLAN.md section 8).
//
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=w1                  the whole game, 0 to 6
//   --from N --to M   only levels N to M (a run that does not start at 0 carries the device's memory from pictures/state-after-<N-1>.json)
//   --size 1366x768   the window's size (1280x720 when not given)
//   --speed N         the levels' animations N times faster (1 when not given; for checking only)
//                     --from 6 plays the ending alone
//   --back            after the levels: the opening again from the launch lawn's signboard (at the paint tins), and Engine Fire and Shake Test again
//                     (second plays, "Skip the instructions"), each left by the round map button; every signboard still open afterwards
//   --port N          the port to begin with (8912 when not given)
//   --careless        a careless child on the base map: a signboard not open yet, the Evidence Wall opened and closed, "Start a new game" answered
//                     "No", a double click on a signboard, the round map button in the middle of a level;
//                     then the whole ending with only the first discovery of each level, which has no stamp and no word about one
//   --questions       the ending's questions with the hint, two other answers (Florence shows the answer she meant) and "Skip the questions"
//   --closings        the ending with no discoveries, "My discoveries" on the map, the closing from its signboard, and "Start a new game" (the lawn, no ride)
// The ids of the discoveries that the levels earned are written to pictures/earned.json, which part2-check.mjs reads.
// Every picture is written to pictures/<run>/ with a number (the levels' own pictures in pictures/<run>/L<n>/), and pictures/<run>/sheet.jpg holds small
// copies of all of them in order. A run folder that exists already is refused, so nothing is written over. It serves docs/redesign on port 8912 (or
// the next free port) and stops its own server at the end.
import { driver } from '../levels/7-rocket-playground/drive.mjs';
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const folder = path.relative(root, here).split(path.sep).join('/'), gameDir = path.resolve(here, '..');
const { measureSheet } = await import(path.join(here, '../../debrief/one-sheet-check.mjs'));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav' };
// --site <folder>   the built site (games/ecotown/dist) is served and played in place of docs/redesign; the levels' scripts are still read from here
const SITE = (process.argv.join('\n').match(/--site[=\n]([^\n]+)/) || [])[1], served = SITE ? path.resolve(SITE) : root, UNDER = SITE ? 'eco-town/' : '';
const srv = http.createServer((q, r) => { const f = path.join(served, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(served) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
const PORT0 = +((process.argv.join(' ').match(/--port[ =](\d+)/) || [])[1] || 8912); let PORT = PORT0; for (;;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > PORT0 + 28) throw new Error('no free port'); }
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.findIndex((a) => a === k || a.startsWith(`${k}=`)); if (i < 0) return d; const a = argv[i]; return a.includes('=') ? a.split('=').slice(1).join('=') : argv[i + 1]; }, flag = (k) => argv.includes(k);
const FROM = +opt('--from', 0), TO = +opt('--to', 6), [VW, VH] = String(opt('--size', '1280x720')).split('x').map(Number), RUN = opt('--run', `run-${Date.now()}`), SPEED = +opt('--speed', 1);
const BACK = flag('--back'), CARELESS = flag('--careless'), QUESTIONS = flag('--questions'), CLOSINGS = flag('--closings');
const out = path.join(here, 'pictures', RUN); if (fs.existsSync(out)) { console.log('that run folder exists already; give a new --run'); srv.close(); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const STATE = path.join(here, 'pictures', 'state.json');
const GAME = `http://localhost:${PORT}/${UNDER}${folder}/index.html${SPEED !== 1 ? `?speed=${SPEED}` : ''}`, AND = SPEED !== 1 ? '&' : '?';
const LEVELS = ['0-opening', '1-engine-fire', '2-shake-test', '3-navigation-malfunction', '4-abort-drill', '5-t-minus-60', '6-closing'];
const T0 = Date.now(), problems = [], shots = [], log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a);
const fail = (m) => { problems.push(m); console.log('PROBLEM', m); };

const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
const page = await ctx.newPage(); page.setDefaultTimeout(240000);
let pageErrors = 0; page.on('pageerror', (e) => { pageErrors++; fail(`page error: ${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')}`); });
page.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); });
page.on('response', (r) => { if (r.status() === 404) console.log('MISSING', r.url().replace(`http://localhost:${PORT}`, '')); });
const sleep = (ms) => page.waitForTimeout(ms);
let N = 0; const pic = async (name, sub = 'game') => { N++; const f = path.join(out, `${String(N).padStart(3, '0')}-${sub}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82, timeout: 180000 }); shots.push(f); return f; };

// ---- the game page ------------------------------------------------------------------------------------------------------------------------------
const game = (fn, arg) => page.evaluate(fn, arg);
const G = () => game(() => window.game ? { playing: window.game.playing, busy: window.game.busy, played: window.game.played, say: window.game.say(), boards: window.game.boardState(), shown: window.game.mapShown, looking: window.game.looking } : null);
const gameTarget = async (k) => { for (let i = 0; i < 80; i++) { const t = await game((key) => window.game && window.game.targets()[key], k).catch(() => null); if (t) return t; await sleep(100); } throw new Error(`no target ${k} on the game page`); };
async function press([x, y], wait = 400) { await page.mouse.move(x, y, { steps: 5 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function mapReady(ms = 40000) { for (let i = 0; i < ms / 100; i++) { const g = await G().catch(() => null); if (g && g.playing < 0 && !g.busy && g.boards.length) return g; await sleep(100); } throw new Error('the base map did not settle'); }
// the pointer is moved to the window's right edge first, so that no signboard is under it
async function checkMap(name) { await page.mouse.move(VW - 4, Math.round(VH * 0.55), { steps: 3 }); await sleep(250); const r = await game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !e.closest('[hidden]'); };
    const box = (el) => { const q = el.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; }, meet = (a, c) => a[0] < c[2] - 1 && a[2] > c[0] + 1 && a[1] < c[3] - 1 && a[3] > c[1] + 1;
    const label = (e) => e.getAttribute('aria-label') || e.textContent.trim();
    const ban = [...document.querySelectorAll('.plate.rbs')].filter(vis), btns = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn')].filter(vis);
    const band = document.querySelector('.band'), bandBox = band && vis(band) ? box(band) : null;
    const laps = []; ban.forEach((a, i) => { ban.forEach((c, j) => { if (j > i && meet(box(a), box(c))) laps.push(`${label(a)} and ${label(c)}`); }); btns.forEach((c) => { if (meet(box(a), box(c))) laps.push(`${label(a)} and ${c.textContent.trim() || 'the globe'}`); });
      if (bandBox && meet(box(a), bandBox)) laps.push(`${label(a)} and Florence's band`);
      const q = box(a); if (q[0] < 0 || q[2] > innerWidth || q[1] < 0 || q[3] > innerHeight) laps.push(`${label(a)} goes past the window`); });
    const next = [...document.querySelectorAll('[data-press="next"], .rb-next')].filter(vis).map((e) => label(e));
    const text = document.body.innerText, bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const small = [...document.querySelectorAll('.btn, .plate.rbs .nm, #say')].filter(vis).filter((e) => parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
    const yellow = (e) => { const m = getComputedStyle(e).backgroundColor.match(/\d+/g); if (!m) return false; const [r, g, bl] = m.map(Number); return r > 215 && g > 165 && bl < 140; };
    const yellowNot = [...document.querySelectorAll('.plate.rbs.locked')].filter(vis).filter(yellow).length;
    return { laps, next: [...new Set(next)], bad, small, yellowNot, say: (document.getElementById('say') || { innerText: '' }).innerText.trim() }; });
  if (r.laps.length) fail(`[${name}] overlaps: ${r.laps.join('; ')}`); if (r.next.length > 1) fail(`[${name}] more than one next press: ${r.next.join(', ')}`);
  if (r.bad.length) fail(`[${name}] forbidden words: ${r.bad.join(', ')}`); if (r.small.length) fail(`[${name}] words under 14 pixels: ${r.small.join(', ')}`);
  if (r.yellowNot) fail(`[${name}] a signboard that is not open is yellow`); if (!r.say) fail(`[${name}] Florence's box is empty`);
  log(`  map ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 140)}"`); return r; }

// ---- the level's frame, and a stand-in for the level's own page ---------------------------------------------------------------------------------------
const lvlFrame = (id) => page.frames().find((f) => (id ? f.url().includes(`/levels/${id}/`) : /\/levels\/\d-[^/]+\/index\.html/.test(f.url())));
async function levelReady(id, ms = 120000) { for (let i = 0; i < ms / 100; i++) { const f = lvlFrame(id); if (f) { const ok = await f.evaluate(() => !!window.base && !!document.querySelector('#say') && document.readyState === 'complete').catch(() => false); if (ok) return f; } await sleep(100); } throw new Error(`the level ${id || ''} did not open in the game`); }
// What a level's own script sees as its page: the game page's mouse, keyboard and pictures, and the level frame's elements and window. Opening the
// level, closing it and its start-up scripts are left to the game, which has already opened the level in its frame.
function stand(id) { const F = async () => { for (let i = 0; i < 600; i++) { const f = lvlFrame(id); if (f) return f; await sleep(100); } throw new Error(`the frame of ${id} has gone`); };
  const Fnow = () => { const f = lvlFrame(id); if (!f) throw new Error(`the frame of ${id} has gone`); return f; };
  return { mouse: page.mouse, keyboard: page.keyboard, screenshot: (o) => page.screenshot({ timeout: 180000, ...o }), waitForTimeout: (ms) => page.waitForTimeout(ms), close: async () => {}, isClosed: () => false,
    on: () => {}, addInitScript: async () => {}, goto: async () => { await levelReady(id); }, setViewportSize: async () => {}, waitForURL: (u, o) => page.waitForURL(u, o), url: () => Fnow().url(),
    evaluate: async (fn, arg) => (await F()).evaluate(fn, arg), waitForFunction: async (fn, arg, o) => (await F()).waitForFunction(fn, arg, o), waitForSelector: async (s, o) => (await F()).waitForSelector(s, o),
    locator: (sel) => Fnow().locator(sel), click: async (sel, o) => (await F()).click(sel, o), $: async (s) => (await F()).$(s), $$: async (s) => (await F()).$$(s),
    $eval: async (s, fn, a) => (await F()).$eval(s, fn, a), $$eval: async (s, fn, a) => (await F()).$$eval(s, fn, a) }; }
const fakeCtx = (id) => ({ newPage: async () => stand(id), pages: () => [stand(id)] });
// a level's own helpers and sample path, taken from its play.mjs and run against the frame
const Fn = Object.getPrototypeOf(async function () {}).constructor;
function levelScript(id, sub, mainText) { const src = fs.readFileSync(path.join(gameDir, 'levels', id, 'play.mjs'), 'utf8').split('\n');
  const iC = src.findIndex((l) => /^const ctx = await b\.newContext/.test(l)); if (iC < 0) throw new Error(`cannot read the helpers of ${id}`);
  const iE = src.findIndex((l, k) => k > iC && /^(try \{|if \(mode|if \(ATS)/.test(l)); if (iE < 0) throw new Error(`cannot find the main part of ${id}`);
  const help = src.slice(iC + 1, iE).join('\n');
  let main = mainText;
  if (!main && id === LEVELS[0]) { const iP = src.findIndex((l, k) => k > iE && l.includes('const p = await open();')), iS = src.findIndex((l, k) => k > iP && l.includes('--early'));
    if (iP < 0 || iS < 0) throw new Error(`cannot read the sample path of ${id}`); main = src.slice(iP, iS).join('\n'); }
  if (!main) { const iP = src.findIndex((l, k) => k > iE && /mode === 'sample'/.test(l)), iS = src.findIndex((l, k) => k > iP && /^\s{0,4}\}\s*else/.test(l));
    if (iP < 0 || iS < 0) throw new Error(`cannot read the sample path of ${id}`); main = src.slice(iP + 1, iS).join('\n'); }
  // a busy Mac makes the levels' long waits for a result slow, so they get four minutes inside the joined play
  const body = `{\n${help}\n${main}\nreturn { shots, errors, notes: typeof notes === 'undefined' ? [] : notes };\n}`.replace(/waitForTimeout\(30000\)/g, 'waitForTimeout(2000)').replace(/timeout: 90000/g, 'timeout: 240000');
  const lout = path.join(out, `L${sub}`); fs.mkdirSync(lout, { recursive: true });
  const names = ['ctx', 'path', 'fs', 'out', 'W', 'Hh', 'H', 'LONG', 'mode', 'argv', 'args', 'here', 'root', 'PORT', 'folder', 'URL0', 'stamp', 'size', 'extra', 'EXTRA', 'QUICK', 'ATS', 'opt', 'measureSheet', 'run', 'shots', 'errors', 'n'];
  const make = new Fn(...names, body);
  return () => make(fakeCtx(id), path, fs, lout, VW, VH, VH, 2000, 'sample', [], [], path.join(gameDir, 'levels', id), root, PORT, folder, '', 'joined', '', '', '', true, null, () => null, measureSheet, RUN, [], 0, 0); }

// ---- the ending: the two pieces of the closing with the closing's own helpers, and the reveal between them ----------------------------------------------
const debriefMain = (MODE) => `
  await open(); await pause(1500);
  await radioAndClipboard({});
  await click('[data-cl="turn"]'); await step('notes'); await pause(2000); await shot('notes'); await click('[data-cl="back"]'); await step('debrief'); await pause(800);
  await click('[data-cl="questions"]');
  for (let k = 1; k <= 3; k++) { const st = await page.evaluate(() => window.base.step); if (!/^q\\d$/.test(st)) break; await pause(1400); await shot(st); await sheetCheck(st);
    if (${JSON.stringify(MODE)} === 'questions' && k === 3) { await click('.dq-skip'); await pause(900); await shot('skipped'); break; }
    if (${JSON.stringify(MODE)} === 'questions' && k === 1) { await click('.dq-hint'); await pause(900); await shot(st + '-hint'); }
    const r = await right();
    if (${JSON.stringify(MODE)} === 'questions' && k <= 2) { for (const i of [0, 1, 2].filter((x) => x !== r)) { await answer(i); await pause(1500); await shot(st + '-other-' + i); } await pause(2600); await shot(st + '-meant'); await sheetCheck(st + '-meant'); }
    else { await answer(r); await pause(2600); await shot(st + '-answered'); }
    await click('.dq-on'); await pause(700); }
  await step('after', 60000); await pause(1200); await shot('after');
  if (await page.locator('.disc-card, .disc-keep, [data-cl="cardnext"], .cl-job').count()) fault('the old fact card or the job cards are on the page');
  log('record', JSON.stringify(await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('rocketbase.v1') || '{}').debrief || null; } catch (e) { return null; } })));`;
const farewellMain = () => `
  await open(); await step('red-light'); await pause(1500); await shot('red-light');
  await click('[data-cl="hold"]'); await step('up'); const upT0 = await page.evaluate(() => performance.now()); await pause(1200); await shot('mars'); { const now = await page.evaluate(() => performance.now()); await pause(Math.max(0, upT0 + 4000 - now)); } await shot('rising'); await pause(2600); await shot('world'); await pause(2500); await shot('space');
  await step('end', 60000); await pause(1500); await shot('end');`;
// the reveal over the sunrise base map (T5): no signboard and no button of the map, the postcard and the badge, and the stamp when it was earned
async function playReveal(tag, stamp) { await page.waitForSelector('.ms-sheet', { timeout: 120000 }); await sleep(3000);
  const look = () => game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
    const sh = document.querySelector('.ms-sheet').getBoundingClientRect(); return { boards: [...document.querySelectorAll('.plate.rbs, .plate.rbl, #corner .btn, .view .press-corner-btn')].filter(vis).length, out: sh.left < 0 || sh.top < 0 || sh.right > innerWidth || sh.bottom > innerHeight,
      pics: [...document.querySelectorAll('.ms-sheet img')].filter((i) => !i.complete || !i.naturalWidth).length, card: (document.querySelector('.ms-front img') || {}).src || '', words: document.body.innerText.replace(/\s+/g, ' '), tray: [...document.querySelectorAll('#tray .btn')].map((e) => e.textContent.trim()) }; });
  const check = (k, v) => { if (v.boards) fail(`[${k}] ${v.boards} signboards or buttons of the map can be seen`); if (v.out) fail(`[${k}] the sheet goes past the window`); if (v.pics) fail(`[${k}] ${v.pics} pictures did not load`); if (/\bpoints?\b|\b(R|D|C|A|N|Q|E|F|W)-[a-z]/.test(v.words)) fail(`[${k}] an id or the word points can be read`); };
  const press1 = async (words) => { const l = page.locator('#tray .btn', { hasText: words }).first(); await l.waitFor({ state: 'visible', timeout: 60000 }); const bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 300); };
  let v = await look(); check(tag, v); await pic(`${tag}-reveal`); log(`  reveal: ${JSON.stringify(v.tray)} ${v.card.split('/').pop()} ${v.words.slice(0, 330)}`);
  const colour = await page.evaluate(() => (JSON.parse(localStorage.getItem('rocketbase.v1') || '{}').patch || {}).colour); if (!v.card.endsWith(colour === 'coral' ? 'postcard.jpg' : `postcard-${colour}.jpg`)) fail(`[${tag}] the postcard ${v.card} is not in the colour ${colour}`);
  if (stamp) { if (!v.tray.includes('Go on')) fail(`[${tag}] the stamp was earned and the reveal has no "Go on" (${v.tray})`); else { await press1('Go on'); await sleep(6000); v = await look(); check(`${tag} turned`, v); await pic(`${tag}-reveal-turned`); log(`  turned: ${v.words.slice(0, 500)}`); if (!/The Rocket That Comes Back/.test(v.words)) fail(`[${tag}] the turned postcard does not show the fact`); } }
  else if (v.tray.includes('Go on') || /stamp/i.test(v.words)) fail(`[${tag}] a stamp is named although it was not earned`);
  await press1('Keep the postcard'); }
const segReady = async (seg) => { for (let i = 0; i < 1800; i++) { const f = lvlFrame(LEVELS[6]); if (f && f.url().includes(`seg=${seg}`)) break; await sleep(100); } await levelReady(LEVELS[6]); if (!lvlFrame(LEVELS[6]).url().includes(`seg=${seg}`)) fail(`the piece ${seg} did not open`); };
const ledger = () => page.evaluate(async () => { const { DISCOVERIES: D } = await import(new URL('./rewards-data.js', location.href).href); const g = (JSON.parse(localStorage.getItem('rocketbase.discovery.v1') || '{}').got) || {}; return { sum: D.events.reduce((t, e) => t + (g[e.id] ? e.points : 0), 0), ids: Object.keys(g), missing: D.events.filter((e) => !g[e.id]).map((e) => e.id) }; });
// the creative play, the ending's first part: the invitation, three choices in the workshop, one launch, and the leave button
async function creativeStep(tag) { let f = null; for (let i = 0; i < 1800 && !(f = page.frames().find((x) => x.url().includes('/7-rocket-playground/'))); i++) await sleep(100); if (!f) throw new Error('the Flight Playground did not open'); if (!/ending=1/.test(f.url())) fail(`the playground of the ending opened at ${f.url()}`);
  const d = driver(page, f); await f.waitForSelector('.ms-invite'); await sleep(2500); await pic(`${tag}-invitation`); await d.begin(); await d.pick('nose-1'); await d.tab('paint'); await d.pick('body-sky'); await d.tab('trail'); await d.pick('trail-2'); await pic(`${tag}-workshop`); await d.toFly(); await sleep(1500); await d.launch(); await sleep(1200); await pic(`${tag}-launch`); await d.down(); await sleep(2500); await pic(`${tag}-landed`);
  const w = await d.world(), corner = await game(() => { const c = document.querySelector('#play .press-corner'); return !!c && getComputedStyle(c).display !== 'none'; }); if (w.nose !== 1 || w.body !== 'sky' || w.trail !== 2) fail(`the choices of the workshop did not stay: ${JSON.stringify(w)}`); if (!corner) fail('the round map button is not there in the creative play'); await d.leave(); log(`  the creative play: ${JSON.stringify(w)}`); }
// a finished game opens with the three choices: "Go to the map" makes the base map pressable
async function choicesToMap(tag) { await page.waitForSelector('.ms-choices', { timeout: 300000 }); await sleep(3000); await pic(`${tag}-choices`); const q = await page.locator('.ms-choices button', { hasText: /map/i }).last().boundingBox(); await press([q.x + q.width / 2, q.y + q.height / 2], 500); return mapReady(); }
async function wholeEnding(tag, mode, stamp) { await creativeStep(tag); await segReady('debrief'); if (await game(() => { const c = document.querySelector('#play .press-corner'); return !!c && getComputedStyle(c).display !== 'none'; })) fail('the round map button shows during the ending');
  await sleep(1500); const a = await runLevel(6, `${tag}-debrief`, debriefMain(mode)); await lastPress('[data-cl="goon"]');
  await playReveal(tag, stamp); await segReady('farewell'); await sleep(1500); const c = await runLevel(6, `${tag}-farewell`, farewellMain());
  await lastPress(LAST[6]); await toWorld(); return { errors: (a ? a.errors : 1) + (c ? c.errors : 1) }; }
// the answers of the shared slip "Start a new game"
const slip = async (sel) => { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 30000 }); const q = await l.boundingBox(); return [q.x + q.width / 2, q.y + q.height / 2]; };

// ---- opening a level from the base map, and coming back ------------------------------------------------------------------------------------------
async function fromMap(i, pre = true) { const g = await mapReady(); if (pre) { await sleep(3000); await checkMap(`before-${LEVELS[i]}`); await pic(`map-before-${i}`); }
  if (!/open|played/.test(g.boards[i] || '')) fail(`${LEVELS[i]}: its signboard is ${g.boards[i]}, not open`);
  const t = await gameTarget(`board${i}`); await press(t, 300); await levelReady(LEVELS[i]); await sleep(1500); log(`  ${LEVELS[i]} opened from its signboard`); }
const LAST = { 6: '[data-cl="finish"]' };
async function backToMap(i) { let g0 = await G();
  if (g0.playing >= 0) { const f = lvlFrame(LEVELS[i]); const sel = LAST[i] || '#tray button:has-text("The base map")';
    if (f) { const l = f.locator(sel).last(); try { await l.waitFor({ state: 'visible', timeout: 30000 }); const bx = await l.boundingBox(); log(`  the last button says "${(await l.textContent()).trim()}"`); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 300); } catch (e) { fail(`${LEVELS[i]}: no last button (${sel})`); } } }
  for (let k = 0; k < 100; k++) { const g = await G().catch(() => null); if (g && g.playing < 0) break; await sleep(100); }
  g0 = await G(); if (g0.playing >= 0) { fail(`${LEVELS[i]}: the level did not go back to the base map`); return; }
  await sleep(1300); await pic(`glide-${i}`); const g = await mapReady(); await sleep(3000);
  if (!g.played.includes(i)) fail(`${LEVELS[i]}: the game did not count the level as played (${g.played})`);
  log(`  marks after ${LEVELS[i]}: ${JSON.stringify(await game(() => window.game.marks()))}; signboards ${JSON.stringify(g.boards)}`);
  await checkMap(`after-${LEVELS[i]}`); await pic(`map-after-${i}`); }
const levelFindings = [];
async function runLevel(i, sub, mainText) { const run = levelScript(LEVELS[i], sub, mainText); let r;
  try { r = await run(); } catch (e) { fail(`${LEVELS[i]}: its sample path stopped: ${e.message.split('\n')[0]}`); await pic(`stopped-${i}`); return null; }
  for (const s of r.shots || []) { const f = Array.isArray(s) ? s[0] : s; if (fs.existsSync(f)) shots.push(f); }
  if (r.errors) { levelFindings.push(`${LEVELS[i]}${sub === i ? '' : ` (${sub})`}: the level's own checks counted ${r.errors} faults or page errors`); log(`  ${LEVELS[i]}: the level's own checks counted ${r.errors}`); }
  return r; }
async function toWorld() { for (let k = 0; k < 200 && !page.url().includes('/world/index.html'); k++) await sleep(100);
  if (!page.url().includes('/world/index.html?from=rock')) fail(`the closing's last press went to ${page.url()}`);
  await sleep(6000); await pic('world-map', 'world');
  const w = await page.evaluate(() => ({ world: window.world ? { done: window.world.state && window.world.state.done, chapter: window.world.chapter } : null, steps: localStorage.getItem('rocketbase.game.v1') })).catch(() => null);
  log(`  world map: ${JSON.stringify(w)}`); if (!w || !w.world || !Array.isArray(w.world.done) || !w.world.done.includes('rock')) fail('the world map does not show Rocket Base as finished'); }

// ---- the run ---------------------------------------------------------------------------------------------------------------------------------
const store = async () => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const saveState = async (i) => { try { const st = JSON.stringify(await store(), null, 1); fs.writeFileSync(STATE, st); if (i !== undefined) fs.writeFileSync(STATE.replace('.json', `-after-${i}.json`), st); } catch (e) { /* the page has gone */ } };
async function restore(s) { await page.goto(`${GAME}${AND}map=0&keep`).catch(() => {}); await page.evaluate((st) => { localStorage.clear(); sessionStorage.clear(); for (const [k, v] of Object.entries(st)) localStorage.setItem(k, v); }, s); }
async function lastPress(sel, lv = 6) { const f = lvlFrame(LEVELS[lv]); const l = f.locator(sel).last(); await l.waitFor({ state: 'visible', timeout: 30000 }); const bx = await l.boundingBox(); log(`  the last button says "${(await l.textContent()).trim()}"`); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 500); }
const results = {};
try {
  if (FROM === 0 && !QUESTIONS && !CLOSINGS && !CARELESS && !BACK) await restore({});
  else if (FROM > 0 || QUESTIONS || CLOSINGS) { let st = {}; try { const snap = STATE.replace('.json', `-after-${(QUESTIONS || CLOSINGS ? 6 : FROM) - 1}.json`); st = JSON.parse(fs.readFileSync(fs.existsSync(snap) ? snap : STATE, 'utf8')); } catch (e) { fail('no pictures/state.json: run the earlier levels first'); } await restore(st); }
  const LOOP = !(QUESTIONS || CLOSINGS || ((CARELESS || BACK) && !argv.includes('--from')));
  for (let i = FROM; i <= TO && LOOP; i++) { const id = LEVELS[i]; log(`== ${id}`); const t = Date.now();
    if (i < 6 || FROM === 6) await page.goto(GAME);
    if (i === 6) { const L = await ledger(); log(`  discoveries before the ending: ${JSON.stringify(L)}`); if (L.sum < 75) fail(`the whole play ends at ${L.sum}, under 75: ${L.missing}`);
      const e = await wholeEnding('ending', 'straight', L.sum >= 75); results[id] = { minutes: +((Date.now() - t) / 60000).toFixed(1), levelChecks: e.errors }; await saveState(6); log(`  the ending took ${((Date.now() - t) / 60000).toFixed(1)} minutes`); continue; }
    if (i === 0) { const no = page.locator('.sh-offer button', { hasText: 'Rocket Base' }).first(); await no.waitFor({ state: 'visible', timeout: 90000 }); await sleep(800); await pic('offer'); { const q = await no.boundingBox(); await press([q.x + q.width / 2, q.y + q.height / 2], 300); }
      await levelReady(id); await sleep(2500); const st = await lvlFrame(id).evaluate(() => window.base.step); log(`  a new game opened the opening at "${st}"`); if (st !== 'title') fail(`a new game did not open the opening at its title screen (${st})`);
      const corner = await game(() => !!document.querySelector('#play:not(.whole) > .press-corner')); if (corner) fail('the round map button shows over the title screen'); }
    else await fromMap(i);
    const r = await runLevel(i, i, null);
    results[id] = { minutes: +((Date.now() - t) / 60000).toFixed(1), levelChecks: r ? r.errors : 'stopped' };
    if (i < 5) await backToMap(i);
    else { await saveState(5); fs.writeFileSync(path.join(here, 'pictures', 'earned.json'), JSON.stringify((await ledger()).ids)); if (TO === 6) await lastPress('#tray button:has-text("Go on")', 5); }   // T-Minus 60 is the final challenge: its last button leads into the ending
    if (i < 5) await saveState(i); log(`  ${id} took ${((Date.now() - t) / 60000).toFixed(1)} minutes`); }
  if (BACK) { log('== back into finished levels'); if (!argv.includes('--from')) { try { await restore(JSON.parse(fs.readFileSync(STATE.replace('.json', '-after-6.json'), 'utf8'))); } catch (e) { fail('--back needs pictures/state-after-6.json'); } }
    await page.goto(GAME); await choicesToMap('back'); await sleep(3000);
    await fromMap(0, false); { const f = lvlFrame(LEVELS[0]); await sleep(2500); const st = await f.evaluate(() => window.base.step); log(`  the opening again starts at "${st}"`); if (st !== 'paint') fail(`the launch lawn's signboard opened the opening at "${st}", not at the paint tins`); await pic('back-opening');
      await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(3000); await checkMap('back-after-opening'); }
    for (const i of [1, 2]) { await fromMap(i, false); const f = lvlFrame(LEVELS[i]); await f.locator('[data-instruct="skip"]').first().waitFor({ state: 'visible', timeout: 30000 }).catch(() => {});
      const sk = f.locator('[data-instruct="skip"]'); if (await sk.count()) { const bx = await sk.first().boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 1500); } else fail(`${LEVELS[i]} again offers no "Skip the instructions"`);
      await pic(`back-${i}-skipped`); await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(3000); await pic(`back-${i}-map`); }
    const g = await G(); log(`  after going back: signboards ${JSON.stringify(g.boards)}`); if (g.boards.some((s) => /locked/.test(s))) fail('a later signboard closed after going back'); await checkMap('back'); }
  if (CARELESS) { log('== careless'); let st0 = {}; try { st0 = JSON.parse(fs.readFileSync(STATE.replace('.json', '-after-2.json'), 'utf8')); } catch (e) { fail('--careless needs pictures/state-after-2.json'); }
    await restore(st0); await page.goto(GAME); let g = await mapReady(); await sleep(3000); await pic('careless-map');
    const locked = g.boards.findIndex((s) => /locked/.test(s)); if (locked > 0) {
      // (round 4) the game shows the sentence for about 3.5 seconds, and its words say "comes first" or "both come first": it is read at once, before the
      // picture, and any sentence of that kind that differs from the map's own sentence passes
      const s0 = (await G()).say; await press(await gameTarget(`board${locked}`), 150); let s = '';
      for (let k = 0; k < 30; k++) { s = (await G()).say || ''; if (s !== s0 && /\bcomes? first\./.test(s)) break; await sleep(100); }
      log(`  a signboard not open: "${s}"`); await pic('careless-locked'); if (s === s0 || !/\bcomes? first\./.test(s)) fail('a signboard that is not open gave no sentence'); }
    const wl = await game(() => window.game.targets().wall).catch(() => null);
    if (wl) { await press(wl, 1200); await pic('careless-evidence-wall'); const gw = await G(); if (!gw.looking) fail(`a click on Launch Control did not open the Evidence Wall${gw.playing >= 0 ? ` (it opened level ${gw.playing})` : ''}`);
      if (gw.looking) { await press([VW / 2, 120], 900); await pic('careless-wall-closed'); if ((await G()).looking) fail('a click on the Evidence Wall did not close it'); } }
    else fail('Launch Control has no place on the map where a click reaches it');
    await press(await gameTarget('Start a new game'), 500); await pic('careless-ask'); await press(await slip('.ms-no'), 500); g = await mapReady(); await sleep(800); if (!g.played.length) fail('the answer that goes back lost the game');
    const nx = g.boards.findIndex((s) => /open/.test(s) && !/played/.test(s)); const i = nx > 0 ? nx : 1; const bt = await gameTarget(`board${i}`); await press(bt, 40); await press(bt, 300); await levelReady(LEVELS[i]); await sleep(4000); await pic('careless-in-level');
    const frames = page.frames().filter((f) => /\/levels\//.test(f.url())).length; if (frames !== 1) fail(`a double click on a signboard opened ${frames} levels`);
    await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(3000); await pic('careless-map-again'); await checkMap('careless'); g = await G(); if (g.played.includes(i) && !JSON.parse(st0['rocketbase.game.v1'] || '{"done":[]}').done.includes(i)) fail('leaving a level by the round map button counted it as played');
    // a child who clicked through: only the first discovery of each level, and a question passed over; the ending must be whole, without a stamp and without a word about one
    let st5 = null; try { st5 = JSON.parse(fs.readFileSync(STATE.replace('.json', '-after-5.json'), 'utf8')); } catch (e) { fail('--careless needs pictures/state-after-5.json for its ending'); }
    if (st5) { await restore(st5); await page.evaluate(async () => { const { DISCOVERIES: D } = await import(new URL('./rewards-data.js', location.href).href); const seen = new Set(), got = {}; for (const e of D.events) if (!seen.has(e.level)) { seen.add(e.level); got[e.id] = 1; } localStorage.setItem('rocketbase.discovery.v1', JSON.stringify({ v: 1, got, card: 0, told: 0 })); localStorage.removeItem('rocketbase.rewards.v1'); const a = JSON.parse(localStorage.getItem('rocketbase.attempt.v1') || '{}'); delete a.stage; localStorage.setItem('rocketbase.attempt.v1', JSON.stringify({ ...a, complete: false })); });
      const L = await ledger(); log(`  careless discoveries: ${L.sum} ${L.ids}`); if (L.sum >= 75) fail('the careless ledger is not below 75'); await page.goto(GAME); await wholeEnding('careless', 'questions', false); } }
  if (QUESTIONS || CLOSINGS) { if (CLOSINGS) await page.evaluate(() => { localStorage.removeItem('rocketbase.discovery.v1'); localStorage.removeItem('rocketbase.rewards.v1'); const a = JSON.parse(localStorage.getItem('rocketbase.attempt.v1') || '{}'); delete a.stage; localStorage.setItem('rocketbase.attempt.v1', JSON.stringify({ ...a, complete: false })); });
    await page.goto(GAME); await wholeEnding(QUESTIONS ? 'questions' : 'closings', QUESTIONS ? 'questions' : 'straight', QUESTIONS);
    if (CLOSINGS) { await page.goto(GAME); await choicesToMap('closings'); await sleep(3000); await pic('closings-map'); await checkMap('closings'); await press(await gameTarget('My discoveries'), 2500); await pic('closings-my-discoveries');
      if (!/Mission Safety Lead/.test(await game(() => document.body.innerText))) fail('"My discoveries" does not show the badge'); { const l = page.locator('#tray .btn').last(), q = await l.boundingBox(); await press([q.x + q.width / 2, q.y + q.height / 2], 500); } await mapReady(); await sleep(1500);
      await fromMap(6, false); if (/seg=/.test(lvlFrame(LEVELS[6]).url())) fail('signboard 6 of a finished game does not open the whole closing'); await pic('closings-board-6'); await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(2500);
      await press(await gameTarget('Start a new game'), 900); await pic('closings-ask'); await press(await slip('.ms-yes'), 500); await levelReady('0-opening'); await lvlFrame('0-opening').locator('.brief-go').waitFor({ state: 'visible', timeout: 90000 }); await sleep(1500); await pic('closings-new-game');
      const s = await store(); log(`  after "Start a new game": ${JSON.stringify(s).slice(0, 700)}`); if ((JSON.parse(s['rocketbase.game.v1'] || '{"done":[]}').done || []).length) fail('"Start a new game" kept the finished steps'); if (!JSON.parse(s['rocketbase.rewards.v1'] || '{}').shown) fail('"Start a new game" lost the postcard and the badge');
      const ph = await lvlFrame('0-opening').evaluate(() => window.base.phase).catch(() => null); if (ph !== 'brief') fail(`a new attempt did not begin on the launch lawn with its briefing (${ph})`); } }
} catch (e) { fail(`the run stopped: ${e.message.split('\n')[0]}`); await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }

// ---- the contact sheet: small copies of every picture, in order ---------------------------------------------------------------------------------------
try { const ok = shots.filter((f) => fs.existsSync(f)); const cells = ok.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.relative(out, f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 6 * 330 + 30, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 12px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(6,320px);gap:6px;padding:8px}figure{margin:0}img{width:320px;display:block}figcaption{padding:2px;overflow:hidden;white-space:nowrap}</style><main>${cells}</main>`);
  await sp.waitForTimeout(500); await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 72, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), ok.length, 'pictures'); } catch (e) { console.log('no sheet:', e.message); }
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ results, problems, levelFindings, pageErrors }, null, 1));
await b.close(); srv.close();
console.log('levels', JSON.stringify(results)); if (levelFindings.length) console.log(`the levels' own checks (not faults of the joined game):\n- ${levelFindings.join('\n- ')}`); console.log(`page errors: ${pageErrors}; minutes: ${((Date.now() - T0) / 60000).toFixed(1)}`);
console.log(problems.length ? `${problems.length} problems:\n- ${problems.join('\n- ')}` : 'no problems'); process.exit(problems.length ? 1 : 0);
