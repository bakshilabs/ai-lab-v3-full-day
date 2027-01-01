// Plays the whole of Smart Port inside the joined game with the real mouse: it reads where things are on the screen (the game's window.game.targets(),
// each level's own window.port.targets and the elements of the level's page) and then moves, presses and releases the mouse at those pixel positions.
// A level plays in a frame that fills the page from its top left corner, so a level's pixels are the page's pixels.
//
// Levels 0 to 5 are played by their OWN sample paths: this script reads each level's play.mjs, takes its helpers (the lines between "const URL0" and
// "if (ats)", without its open()) and its main path (from "const p = await open(ctx);" to "// the second play"), and runs them against the level's frame
// inside the game, so that the joined play stays up with every level's own script. The level's waits of 30 seconds on a page that must stand still are
// shortened to 2 seconds. The closing, whose own script starts from ready-made records, is played here along its sample path with the record the earlier
// levels made, answering each question in the order of its answers until Florence lets the child go on.
//
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=w1                  the whole game, 0 to 6
//   --from N --to M   only levels N to M (a run that does not start at 0 carries the device's memory from pictures/state.json)
//   --size 1366x768   the window's size (1280x720 when not given)
//   --back            after the levels: the opening again from its board (from the ride), and Agent Jobs and Crane Scheduler again (second plays, the
//                     skip), each left by the round map button; every board still open afterwards
//   --careless        a careless child on the port map: a board not open yet, the close look, "Start a new game" answered "No", a double click on a
//                     board, the round map button in the middle of a level
//   --questions       the closing's questions with the hint, two other answers (Florence shows the answer she meant) and "Skip the questions"
//   --closings        the closing with no discoveries (the card face down), "My discoveries" on the map, and "Start a new game" (the title again)
//   --site=http://localhost:9945/eco-town/   plays a copy that is served already (the built site) and starts no server of its own
//   --speed N   the speed of the levels' animations (2 when not given; 5 on a slow machine)
//   --dpr=0.4   draws the picture in fewer points (the page keeps its size), for a slow machine
//   --plain   leaves the glow out, for a machine without a graphics card
// Every picture is written to pictures/<run>/ with a number (the levels' own pictures in pictures/<run>/L<n>/), and pictures/<run>/sheet.jpg holds small
// copies of all of them in order. A run folder that exists already is refused, so nothing is written over. It serves docs/redesign on port 9820 (or
// the next free port) and stops its own server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const folder = path.relative(root, here).split(path.sep).join('/'), gameDir = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
const SITE = (process.argv.find((a) => a.startsWith('--site=')) || '').slice(7); let PORT = +((process.argv.find((a) => a.startsWith('--port=')) || '').slice(7) || 9820); for (; !SITE;) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; PORT++; if (PORT > 9824) throw new Error('no free port'); }
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.findIndex((a) => a === k || a.startsWith(`${k}=`)); if (i < 0) return d; const a = argv[i]; return a.includes('=') ? a.split('=').slice(1).join('=') : argv[i + 1]; }, flag = (k) => argv.includes(k);
const FROM = +opt('--from', 0), TO = +opt('--to', 6), [VW, VH] = String(opt('--size', '1280x720')).split('x').map(Number), RUN = opt('--run', `run-${Date.now()}`), SPEED = +opt('--speed', 2);
const BACK = flag('--back'), CARELESS = flag('--careless'), QUESTIONS = flag('--questions'), CLOSINGS = flag('--closings');
const out = path.join(here, 'pictures', RUN); if (fs.existsSync(out)) { console.log('that run folder exists already; give a new --run'); srv.close(); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const STATE = path.join(here, 'pictures', 'state.json');
const BASE = SITE || `http://localhost:${PORT}/`, GAME = `${BASE}${folder}/index.html?speed=${SPEED}${process.argv.includes('--plain') ? '&plain' : ''}`; let missing = 0;
const LEVELS = ['0-opening', '1-agent-jobs', '2-container-sort', '3-crane-scheduler', '4-hand-off-debugger', '5-port-rush', '6-closing'];
const T0 = Date.now(), problems = [], shots = [], log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a);
const fail = (m) => { problems.push(m); console.log('PROBLEM', m); };

const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ deviceScaleFactor: +opt('--dpr', 1), viewport: { width: VW, height: VH } });
const page = await ctx.newPage();
// --no-glass: the round picture of Agent Jobs is not drawn. On a machine without a graphics card one frame with it takes half a minute (see QUESTIONS.md, item 13)
if (process.argv.includes('--no-glass')) await page.route('**/port/tube.js', async (route) => { const t = fs.readFileSync(path.join(root, 'concepts/smart-port/port/tube.js'), 'utf8'); await route.fulfill({ contentType: 'text/javascript; charset=utf-8', body: t.replace('if (scene) r.render(scene, cam);', "if (scene && !location.pathname.includes('1-agent-jobs')) r.render(scene, cam);") }); });
 page.setDefaultTimeout(900000);   /* 60 to 240 seconds: on a busy machine a click on a moving button waited longer than a minute (round 1) */
let pageErrors = 0; page.on('pageerror', (e) => { pageErrors++; fail(`page error: ${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')}`); });
page.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); });
page.on('response', (r) => { if (r.status() === 404 && !/favicon/.test(r.url())) { missing++; console.log('MISSING', r.url()); } });
const sleep = (ms) => page.waitForTimeout(ms);
// --music: every change the game's music is told of, and what the music is then (docs/redesign/engagement/BUILD-PLAN.md, section 2.19)
if (process.argv.includes('--music')) { await page.exposeFunction('heardMusic', (t) => console.log('   MUSIC', t)); await page.addInitScript(() => { if (window !== window.top) return;
  const where = () => { try { const f = document.querySelector('#play iframe'), w = f && f.contentWindow; return `${window.game.playing < 0 ? 'the map' : `level ${window.game.playing}`}${w && w.port ? ` (${w.port.step || ''})` : ''}`; } catch (e) { return 'the page'; } };
  addEventListener('engage:music', (e) => window.heardMusic(`told ${JSON.stringify(e.detail)} at ${where()}`)); let was = '';
  setInterval(() => { try { const s = window.game.tune().state, now = `stage ${s.stage}, mood ${s.mood}, layers ${s.layers.join('+') || 'none'}`; if (now !== was) { was = now; window.heardMusic(`${now} at ${where()}, bed ${window.game.tune().voices}`); } } catch (e) { /* not ready */ } }, 150); }); }
let N = 0; const pic = async (name, sub = 'game') => { N++; const f = path.join(out, `${String(N).padStart(3, '0')}-${sub}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82, timeout: 900000 }); shots.push(f); return f; };

// ---- the game page ------------------------------------------------------------------------------------------------------------------------------
const game = (fn, arg) => page.evaluate(fn, arg);
const G = () => game(() => window.game ? { playing: window.game.playing, busy: window.game.busy, played: window.game.played, say: window.game.say(), boards: window.game.boardState(), shown: window.game.mapShown, looking: window.game.looking, ready: window.game.ready } : null);
const gameTarget = async (k) => { for (let i = 0; i < 80; i++) { const t = await game((key) => window.game && window.game.targets()[key], k).catch(() => null); if (t) return t; await sleep(100); } throw new Error(`no target ${k} on the game page`); };
async function press([x, y], wait = 400) { await page.mouse.move(x, y, { steps: 5 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function mapReady(ms = 240000) { for (let i = 0; i < ms / 100; i++) { const mc = page.locator('.ms-finished button', { hasText: 'Go to the map' }).first(); if (await mc.isVisible().catch(() => false)) { await sleep(1500); await mc.click({ force: true }); await sleep(600); } const g = await G().catch(() => null); if (g && g.playing < 0 && !g.busy && g.ready !== false && g.boards.length) return g; await sleep(100); } throw new Error('the port map did not settle'); }
// the pointer is moved to the window's right edge first: a board under the pointer shows its name over its neighbours while the pointer is on it, as it should
async function checkMap(name) { await page.mouse.move(VW - 4, Math.round(VH * 0.55), { steps: 3 }); await sleep(250); const r = await game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !e.closest('[hidden]'); };
    const box = (el) => { const q = el.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; }, meet = (a, c) => a[0] < c[2] - 1 && a[2] > c[0] + 1 && a[1] < c[3] - 1 && a[3] > c[1] + 1;
    const label = (e) => e.getAttribute('aria-label') || e.textContent.trim();
    const ban = [...document.querySelectorAll('.plate.spb')].filter(vis), btns = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn')].filter(vis);
    const band = document.querySelector('.band'), bandBox = band && vis(band) ? box(band) : null;
    const laps = []; ban.forEach((a, i) => { ban.forEach((c, j) => { if (j > i && meet(box(a), box(c))) laps.push(`${label(a)} and ${label(c)}`); }); btns.forEach((c) => { if (meet(box(a), box(c))) laps.push(`${label(a)} and ${c.textContent.trim() || 'the globe'}`); });
      if (bandBox && meet(box(a), bandBox)) laps.push(`${label(a)} and Florence's band`);
      const q = box(a); if (q[0] < 0 || q[2] > innerWidth || q[1] < 0 || q[3] > innerHeight) laps.push(`${label(a)} goes past the window`); });
    const next = [...document.querySelectorAll('[data-press="next"], .sp-next')].filter(vis).map((e) => label(e));
    const text = document.body.innerText, bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const small = [...document.querySelectorAll('.btn, .plate.spb .nm, .plate.spb .no, #say')].filter(vis).filter((e) => parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
    const yellow = (e) => { const m = getComputedStyle(e).backgroundColor.match(/\d+/g); if (!m) return false; const [r, g, bl] = m.map(Number); return r > 215 && g > 165 && bl < 140; };
    const yellowNot = [...document.querySelectorAll('.plate.spb.locked')].filter(vis).filter(yellow).length;
    return { laps, next: [...new Set(next)], bad, small, yellowNot, say: (document.getElementById('say') || { innerText: '' }).innerText.trim() }; });
  if (r.laps.length) fail(`[${name}] overlaps: ${r.laps.join('; ')}`); if (r.next.length > 1) fail(`[${name}] more than one next press: ${r.next.join(', ')}`);
  if (r.bad.length) fail(`[${name}] forbidden words: ${r.bad.join(', ')}`); if (r.small.length) fail(`[${name}] words under 14 pixels: ${r.small.join(', ')}`);
  if (r.yellowNot) fail(`[${name}] a board that is not open is yellow`); if (!r.say) fail(`[${name}] Florence's box is empty`);
  log(`  map ${name}: next=${JSON.stringify(r.next)} say="${r.say.slice(0, 140)}"`); return r; }

// ---- the level's frame ---------------------------------------------------------------------------------------------------------------------------
const lvlFrame = (id) => page.frames().find((f) => (id ? f.url().includes(`/levels/${id}/`) : /\/levels\/\d-[^/]+\/index\.html/.test(f.url())));
async function levelReady(id, ms = 300000) { for (let i = 0; i < ms / 100; i++) { const f = lvlFrame(id); if (f) { const ok = await f.evaluate((six) => !!window.port && !!document.querySelector('#say') && document.readyState === 'complete' && (!six || !!(window.port.targets && window.port.targets.can)), id === LEVELS[6]).catch(() => false); if (ok) return f; } await sleep(100); } throw new Error(`the level ${id || ''} did not open in the game`); }
// what a level's own script sees as its page "p": the page's mouse and pictures, and the level frame's elements and window
function proxy(id) { const F = () => { const f = lvlFrame(id); if (!f) throw new Error(`the frame of ${id} has gone`); return f; };
  return { mouse: page.mouse, keyboard: page.keyboard, screenshot: (o) => page.screenshot({ timeout: 900000, ...o }), waitForTimeout: (ms) => page.waitForTimeout(ms), close: async () => {},
    evaluate: (fn, arg) => F().evaluate(fn, arg), waitForFunction: (fn, arg, o) => F().waitForFunction(fn, arg, o), locator: (sel) => F().locator(sel), click: (sel, o) => F().click(sel, o), url: () => F().url() }; }
// a level's own helpers and sample path, taken from its play.mjs and run against the frame
const Fn = Object.getPrototypeOf(async function () {}).constructor;
function levelScript(id, sub, mainText) { const src = fs.readFileSync(path.join(gameDir, 'levels', id, 'play.mjs'), 'utf8').split('\n');
  const iU = src.findIndex((l) => l.startsWith('const URL0')), iA = src.findIndex((l) => l.startsWith('if (ats)')); if (iU < 0 || iA < 0) throw new Error(`cannot read the helpers of ${id}`);
  const help = []; for (let k = iU + 1; k < iA; k++) { if (src[k].startsWith('async function open')) { k++; continue; } help.push(src[k]); }
  let main = mainText; if (!main) { const iP = src.findIndex((l, k) => k > iA && l.includes('const p = await open(ctx);')), iS = src.findIndex((l, k) => k > iP && l.includes('// the second play'));
    if (iP < 0 || iS < 0) throw new Error(`cannot read the sample path of ${id}`); main = [src[iP].split('const p = await open(ctx);')[1], ...src.slice(iP + 1, iS)].join('\n'); }
  const tails = src.filter((l, k) => k > iA && l.startsWith('async function '));
  let body = [help.join('\n'), main, tails.join('\n')].join('\n').replace(/waitForTimeout\(30000\)/g, 'waitForTimeout(2000)')
    // a busy Mac (six builders at once) makes Agent Jobs' third trial hour take 80 seconds or more at speed 2 (run w5 stopped at its 90-second wait),
    // so every wait of a level's own script gets fifteen minutes inside the joined play (a picture took longer than four on a machine shared by nine plays)
    .replace(/timeout: \d+/g, 'timeout: 900000');
  const head = `${/const notes\b/.test(body) ? '' : 'const notes = [], problems = [], shots = []; let n = 0, errors = 0, failed = 0;'}\n${/const note = /.test(body) ? '' : "const note = (s) => { console.log('   ', s); notes.push(s); }, bad = (s) => { console.log('LEVEL PROBLEM', s); problems.push(s); };"}`;
  body = body.replace(/console\.log\(s\); notes\.push\(s\);/g, "console.log('   ', s); notes.push(s);").replace(/console\.log\('PROBLEM', s\)/g, "console.log('LEVEL PROBLEM', s)");
  const lout = path.join(out, `L${sub}`); fs.mkdirSync(lout, { recursive: true });
  const make = new Fn('p', 'out', 'path', 'fs', 'W', 'H', 'SPEED', 'STILL', 'arg', `${head}\n${body}\nreturn { problems, shots, notes };`);
  return () => make(proxy(id), lout, path, fs, VW, VH, SPEED, false, (k, d) => d); }

// ---- the closing, along its sample path with the record the earlier levels made ------------------------------------------------------------------------
// in two pieces, as the game plays it: the debrief with the questions, and the farewell (PART-2-PLAN.md section 7.2)
const debriefMain = (mode) => `
  const MODE = ${JSON.stringify(mode)};
  await shot(p, 'open'); await said(p, 'open');
  await at(p, 'can'); await until(p, 'debrief'); await p.waitForTimeout(900); await shot(p, 'debrief'); note('board: ' + await sheetText(p)); await small(p, 'debrief');
  for (const id of ['rush', 'moved']) { const c = await xy(p, 'card', id); if (c) { await at(p, 'card', id); await p.waitForTimeout(600); await shot(p, 'card-' + id); await at(p, 'big'); await p.waitForTimeout(400); } else note('no card ' + id); }
  await at(p, 'tray', 'cl-turn'); await until(p, 'notes'); await p.waitForTimeout(900); await shot(p, 'notes'); note('notes: ' + await sheetText(p));
  const c2 = await xy(p, 'card', 'sort'); if (c2) { await at(p, 'card', 'sort'); await p.waitForTimeout(700); await shot(p, 'card-sort'); await at(p, 'big'); }
  await at(p, 'tray', 'cl-back'); await until(p, 'debrief'); await at(p, 'tray', 'cl-q');
  for (const k of [1, 2, 3]) { await until(p, 'q' + k); await p.waitForFunction(() => document.querySelectorAll('.dq-ans').length >= 3, null, { timeout: 30000 }).catch(() => bad('question ' + k + ' has no answers')); await p.waitForTimeout(900);
    await shot(p, 'q' + k); await small(p, 'q' + k);
    if (MODE === 'questions' && k === 3) { await at(p, 'skip'); await p.waitForTimeout(900); await shot(p, 'skipped'); break; }
    if (MODE === 'questions' && k === 1) { await at(p, 'hint'); await p.waitForTimeout(800); await shot(p, 'q1-hint'); await said(p, 'q1 hint'); }
    const order = MODE === 'questions' && k === 2 ? [2, 0, 1] : [0, 1, 2];
    for (const i of order) { if (await xy(p, 'on')) break; const c = await xy(p, 'answer', i); if (!c) continue; await at(p, 'answer', i); await p.waitForTimeout(1500); if (!(await xy(p, 'on'))) await shot(p, 'q' + k + '-other-' + i); }
    await p.waitForTimeout(1200); await shot(p, 'q' + k + '-after'); await said(p, 'q' + k + ' after');
    if (!(await xy(p, 'on'))) { bad('question ' + k + ': no way on after the answers'); break; } await at(p, 'on'); await p.waitForTimeout(700); }
  await until(p, 'asked', 30000); await p.waitForTimeout(700); await shot(p, 'asked'); await said(p, 'asked');
  if (await p.locator('.cl-jobs, .cl-job, .disc-card, .disc-keep').count()) bad('the old fact card or the job portraits are on the page');
  note('record: ' + JSON.stringify(await p.evaluate(() => window.port.record())));`;
const farewellMain = () => `
  await until(p, 'photo'); await p.waitForTimeout(1500); await shot(p, 'photo-can');
  await at(p, 'can'); await p.waitForTimeout(1500); await shot(p, 'photo'); await at(p, 'can'); await p.waitForTimeout(400);
  if (await step(p) === 'photo') { await at(p, 'can'); await p.waitForTimeout(1000); await elsewhere(p); }
  await until(p, 'lamp'); await p.waitForFunction(() => window.port.targets.ring(), null, { timeout: 30000 }).catch(() => bad('no lamp ring')); await p.waitForTimeout(800); await shot(p, 'lamp'); await said(p, 'lamp');
  await at(p, 'ring'); await p.waitForTimeout(700); await shot(p, 'flash'); await p.waitForTimeout(1500); if (await xy(p, 'ring')) await at(p, 'ring'); await p.waitForTimeout(1600);
  await until(p, 'end', 60000); await p.waitForTimeout(3500); await shot(p, 'end'); await said(p, 'end');
  note('record: ' + JSON.stringify(await p.evaluate(() => window.port.record())));`;

// ---- opening a level from the port map, and coming back ------------------------------------------------------------------------------------------
async function fromMap(i, pre = true) { const g = await mapReady(); if (pre) { await sleep(3500); await checkMap(`before-${LEVELS[i]}`); await pic(`map-before-${i}`); }
  if (!/open|played/.test(g.boards[i] || '')) fail(`${LEVELS[i]}: its board is ${g.boards[i]}, not open`);
  const t = await gameTarget(`board${i}`); await press(t, 300); await levelReady(LEVELS[i]); await sleep(2500); log(`  ${LEVELS[i]} opened from its board`); }
const LAST = { 0: '#tray .op-next', 6: '#tray .cl-last' };
async function backToMap(i) { const f = lvlFrame(LEVELS[i]); const sel = LAST[i] || '#tray button:has-text("Go to the map of the port")';
  if (f) { const l = f.locator(sel).first(); try { await l.waitFor({ state: 'visible', timeout: 240000 }); const bx = await l.boundingBox(); log(`  the last button says "${(await l.textContent()).trim()}"`); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 300); } catch (e) { fail(`${LEVELS[i]}: no last button (${sel})`); } }
  for (let k = 0; k < 100; k++) { const g = await G().catch(() => null); if (g && g.playing < 0) break; await sleep(100); }
  const g0 = await G(); if (g0.playing >= 0) { fail(`${LEVELS[i]}: the level did not go back to the port map`); return; }
  await sleep(1300); await pic(`glide-${i}`); const g = await mapReady(); await sleep(3500);
  if (!g.played.includes(i)) fail(`${LEVELS[i]}: the game did not count the level as played (${g.played})`);
  log(`  marks after ${LEVELS[i]}: ${JSON.stringify(await game(() => window.game.marks()))}; boards ${JSON.stringify(g.boards)}`);
  await checkMap(`after-${LEVELS[i]}`); await pic(`map-after-${i}`); }
async function runLevel(i, sub, mainText) { const run = levelScript(LEVELS[i], sub, mainText); let r;
  try { r = await run(); } catch (e) { fail(`${LEVELS[i]}: its sample path stopped: ${e.message.split('\n')[0]}`); await pic(`stopped-${i}`); return null; }
  shots.push(...r.shots.filter((f) => fs.existsSync(f)));
  if (r.problems.length) { levelFindings.push(`${LEVELS[i]}${sub === i ? '' : ` (${sub})`}: ${r.problems.length} things found by the level's own checks: ${r.problems.join(' / ')}`); log(`  ${LEVELS[i]}: the level's own checks found ${r.problems.length} things`); }
  return r; }
// the reveal over the sunset port map (T5): no board and no button of the map, the postcard and the badge, and the stamp when it was earned
async function playReveal(tag, stamp) { await page.waitForSelector('.ms-sheet', { timeout: 120000 }); await sleep(3000);
  const look = () => game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
    const sh = document.querySelector('.ms-sheet').getBoundingClientRect(); return { boards: [...document.querySelectorAll('.plate.spb, #corner .btn, .view .press-corner-btn')].filter(vis).length, out: sh.left < 0 || sh.top < 0 || sh.right > innerWidth || sh.bottom > innerHeight,
      pics: [...document.querySelectorAll('.ms-sheet img')].filter((i) => !i.complete || !i.naturalWidth).length, words: document.body.innerText.replace(/\s+/g, ' '), tray: [...document.querySelectorAll('#tray .btn')].map((e) => e.textContent.trim()) }; });
  const check = (k, v) => { if (v.boards) fail(`[${k}] ${v.boards} boards or buttons of the map can be seen`); if (v.out) fail(`[${k}] the sheet goes past the window`); if (v.pics) fail(`[${k}] ${v.pics} pictures did not load`); if (/\bpoints?\b|\b(R|D|B|K|Q|E|W)-[a-z]/.test(v.words)) fail(`[${k}] an id or the word points can be read`); };
  const press1 = async (words) => { const l = page.locator('#tray .btn', { hasText: words }).first(); await l.waitFor({ state: 'visible', timeout: 60000 }); const bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 300); };
  let v = await look(); check(tag, v); await pic(`${tag}-reveal`); log(`  reveal: ${JSON.stringify(v.tray)} ${v.words.slice(0, 330)}`);
  if (stamp) { if (!v.tray.includes('Go on')) fail(`[${tag}] the stamp was earned and the reveal has no "Go on" (${v.tray})`); else { await press1('Go on'); await sleep(6000); v = await look(); check(`${tag} turned`, v); await pic(`${tag}-reveal-turned`); log(`  turned: ${v.words.slice(0, 500)}`); if (!/A Fridge That Crosses Oceans/.test(v.words)) fail(`[${tag}] the turned postcard does not show the fact`); } }
  else if (v.tray.includes('Go on') || /stamp/i.test(v.words)) fail(`[${tag}] a stamp is named although it was not earned`);
  await press1('Keep the postcard'); }
const segReady = async (seg) => { for (let i = 0; i < 1200; i++) { const f = lvlFrame(LEVELS[6]); if (f && f.url().includes(`seg=${seg}`)) break; await sleep(100); } await levelReady(LEVELS[6]); if (!lvlFrame(LEVELS[6]).url().includes(`seg=${seg}`)) fail(`the piece ${seg} did not open`); };
const ledger = () => page.evaluate(async () => { const { DISCOVERIES: D } = await import(new URL('./rewards-data.js', location.href).href); const g = (JSON.parse(localStorage.getItem('smartport.discovery.v1') || '{}').got) || {}; return { sum: D.events.reduce((s, e) => s + (g[e.id] ? e.points : 0), 0), missing: D.events.filter((e) => !g[e.id]).map((e) => e.id) }; });
// Port Builder, the first part of the ending: the invitation, five changes, "Look around" and back, night and day, and the leave button; the round map button is over it. brief: only the leave button
async function playBuilder(tag, brief) { const F = () => page.frames().find((f) => f.url().includes('/7-port-builder/')); for (let k = 0; k < 1200; k++) { const f = F(); if (f && await f.evaluate(() => !!(window.builder && window.builder.ready)).catch(() => false)) break; await sleep(100); } const f = F(); if (!f) { fail('the ending did not open Port Builder'); return; }
  if (!f.url().includes('ending=1')) fail('Port Builder in the ending was opened without ?ending=1'); if (!(await page.locator('#play .press-corner-btn').isVisible())) fail('the round map button is not over Port Builder'); await sleep(2000); await pic(`${tag}-builder-invitation`);
  const on = async (sel) => { const l = f.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 90000 }); const q = await l.boundingBox(); await press([q.x + q.width / 2, q.y + q.height / 2], 500); }, at = async (k) => press(await f.evaluate((q) => builder.square(q), k), 500), idle = async (w) => { for (let k = 0; k < 900; k++) { if (await f.evaluate((x) => builder.phase === x && !builder.busy, w)) return; await sleep(100); } fail(`Port Builder did not reach "${w}"`); };
  if (await f.evaluate(() => builder.phase === 'invite')) await on('#tray .btn'); await idle('build'); if (!brief) { for (const [tool, ...list] of [['road', '4,2', '5,2'], ['bay', '3,2'], ['tree', '0,2'], ['lamp', '7,0']]) { await on(`[data-tool="${tool}"]`); for (const k of list) await at(k); await on(`[data-tool="${tool}"]`); }
    const n = await f.evaluate(() => [builder.changes, builder.moving().join()]); if (n[0] !== 5 || n[1] !== 'Look around') fail(`after five changes: ${n}`); await pic(`${tag}-builder-five-changes`); await on('.look'); await idle('look'); await pic(`${tag}-builder-look-around`); await on('.backTo:not(.nextView)'); await idle('build'); await on('[data-night="true"]'); await idle('build'); await pic(`${tag}-builder-night`); await on('[data-night="false"]'); await idle('build'); }
  await on('.leave'); log('  Port Builder was left'); }
async function wholeEnding(tag, mode, stamp) { await playBuilder(tag, tag !== 'ending'); await segReady('debrief'); if (await game(() => { const c = document.querySelector('#play .press-corner'); return !!c && getComputedStyle(c).display !== 'none'; })) fail('the round map button shows during the ending');
  await sleep(1500); const a = await runLevel(6, `${tag}-debrief`, debriefMain(mode)); const go = lvlFrame(LEVELS[6]).locator('#tray .cl-goon').first(); await go.waitFor({ state: 'visible', timeout: 30000 }); const bx = await go.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 300);
  await playReveal(tag, stamp); await segReady('farewell'); await sleep(1500); const c = await runLevel(6, `${tag}-farewell`, farewellMain());
  const l = lvlFrame(LEVELS[6]).locator(LAST[6]).first(); await l.waitFor({ state: 'visible', timeout: 60000 }); const q = await l.boundingBox(); log(`  the last button says "${(await l.textContent()).trim()}"`); await press([q.x + q.width / 2, q.y + q.height / 2], 500); await toWorld();
  return { problems: [...(a ? a.problems : ['stopped']), ...(c ? c.problems : ['stopped'])] }; }
async function toWorld() { for (let k = 0; k < 150 && !page.url().includes('/world/index.html'); k++) await sleep(100);
  if (!page.url().includes('/world/index.html?from=port')) fail(`the closing's last press went to ${page.url()}`);
  await sleep(5000); await pic('world-map', 'world');
  const w = await page.evaluate(() => window.world ? { done: window.world.state && window.world.state.done, chapter: window.world.chapter } : null).catch(() => null);
  log(`  world map: ${JSON.stringify(w)}`); if (!w || !Array.isArray(w.done) || !w.done.includes('port')) fail('the world map does not show Smart Port as finished'); }

// ---- the run ---------------------------------------------------------------------------------------------------------------------------------
// the answers of the shared slip "Start a new game"
const trayless = async (words) => { const l = page.locator('.ms-slip .btn', { hasText: words }).first(); await l.waitFor({ state: 'visible', timeout: 30000 }); const q = await l.boundingBox(); return [q.x + q.width / 2, q.y + q.height / 2]; };
const store = async () => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const saveState = async (i) => { try { const st = JSON.stringify(await store(), null, 1); fs.writeFileSync(STATE, st); if (i !== undefined) fs.writeFileSync(STATE.replace('.json', `-after-${i}.json`), st); } catch (e) { /* the page has gone */ } };
async function restore(s) { await page.goto(GAME + '&map=0&keep').catch(() => {}); await page.evaluate((st) => { localStorage.clear(); sessionStorage.clear(); for (const [k, v] of Object.entries(st)) localStorage.setItem(k, v); }, s); }
const results = {}, levelFindings = [];
try {
  if (FROM === 0 && !QUESTIONS && !CLOSINGS) { await page.goto(GAME); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); }
  else { let st = {}; try { const snap = STATE.replace('.json', `-after-${(QUESTIONS || CLOSINGS ? 6 : FROM) - 1}.json`); st = JSON.parse(fs.readFileSync(fs.existsSync(snap) ? snap : STATE, 'utf8')); } catch (e) { fail('no pictures/state.json: run the earlier levels first'); } await restore(st); }
  for (let i = FROM; i <= TO && !QUESTIONS && !CLOSINGS; i++) { const id = LEVELS[i]; log(`== ${id}`); const t = Date.now();
    if (i === 6) { if (FROM === 6) await page.goto(GAME); const L = await ledger(); log(`  discoveries before the ending: ${JSON.stringify(L)}`); if (L.sum !== 100) fail(`the whole play ends at ${L.sum} and not at 100: ${L.missing}`);
      const e = await wholeEnding('ending', 'straight', L.sum >= 75); results[id] = { minutes: +((Date.now() - t) / 60000).toFixed(1), levelChecks: e.problems.length }; await saveState(6); continue; }
    await page.goto(GAME);
    if (i === 0) { const no = page.locator('.sh-offer button', { hasText: 'Smart Port' }).first(); await no.waitFor({ state: 'visible', timeout: 90000 }); await sleep(800); await pic('offer'); await no.click();
      await levelReady(id); await sleep(2500); const ph = await lvlFrame(id).evaluate(() => window.port.phase); log(`  a new game opened the opening at "${ph}"`); if (ph !== 'title') fail(`a new game did not open the opening at its title screen (${ph})`); }
    else await fromMap(i);
    const r = await runLevel(i, i, null);
    results[id] = { minutes: +((Date.now() - t) / 60000).toFixed(1), levelChecks: r ? r.problems.length : 'stopped' };
    if (i === 5) { await saveState(5); if (TO < 6) break; const l = lvlFrame(id).locator('#tray button:has-text("Go to the map of the port")').first(); await l.waitFor({ state: 'visible', timeout: 60000 }); const bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 300); continue; }   // Port Rush is the final challenge: its last button leads into the ending
    await backToMap(i);
    await saveState(i); log(`  ${id} took ${((Date.now() - t) / 60000).toFixed(1)} minutes`); }
  if (BACK) { log('== back into finished levels'); await page.goto(GAME); await mapReady(); await sleep(3000);
    await fromMap(0, false); { const f = lvlFrame(LEVELS[0]); const ph = await f.evaluate(() => window.port.phase); log(`  the opening again starts at "${ph}"`); await pic('back-opening');
      const sk = f.locator('#tray button:has-text("Skip the ride")'); if (await sk.count()) { await sk.first().click(); await sleep(1500); await pic('back-opening-skipped'); } else fail('the opening again offers no "Skip the ride"');
      await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(3000); await checkMap('back-after-opening'); }
    for (const i of [1, 3]) { await fromMap(i, false); const f = lvlFrame(LEVELS[i]); const sk = f.locator('[data-instruct="skip"]:visible'); if (await sk.count()) { await sk.first().click({ force: true }); await sleep(1500); } else fail(`${LEVELS[i]} again offers no skip`);
      await pic(`back-${i}-skipped`); await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(3000); await pic(`back-${i}-map`); }
    const g = await G(); log(`  after going back: boards ${JSON.stringify(g.boards)}`); if (g.boards.some((s) => /locked/.test(s))) fail('a later board closed after going back'); await checkMap('back'); }
  if (CARELESS) { log('== careless'); let st0 = {}; try { st0 = JSON.parse(fs.readFileSync(STATE.replace('.json', '-after-2.json'), 'utf8')); } catch (e) { /* the whole game's state instead */ }
    if (Object.keys(st0).length) await restore(st0); await page.goto(GAME); let g = await mapReady(); await sleep(3000); await pic('careless-map');
    const locked = g.boards.findIndex((s) => /locked/.test(s)); if (locked > 0) { await press(await gameTarget(`board${locked}`), 500); const s = (await G()).say; await pic('careless-locked'); /* Florence holds the sentence 3.5 s; a slow picture can take longer, so it is read first */ log(`  a board not open: "${s}"`); if (!/comes first|not open/.test(s)) fail('a board that is not open gave no sentence'); }
    const brd = await game(() => window.game.targets().board).catch(() => null); if (brd) { await press(brd, 1800); await pic('careless-close-look'); const gl = await G(); if (!gl.looking) fail(`a click on the Port Board did not bring the close look${gl.playing >= 0 ? ` (it opened level ${gl.playing})` : ''}`);
      if (gl.looking) { await press([VW / 2, 120], 1800); await pic('careless-back-from-look'); if ((await G()).looking) fail('a click after the close look did not bring the camera back'); }
      else if (gl.playing >= 0) { await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(2000); } }
    else fail('the Port Board has no place on the map where a click reaches it');
    // the other close look, box 07 on pad 2 (it stands there from the opening until Hand-off Debugger)
    const bx7 = await game(() => window.game.targets().box).catch(() => null);
    if (bx7) { await press(bx7, 1800); await pic('careless-box-look'); const gb = await G(); if (!gb.looking) fail(`a click on box 07 did not bring the close look${gb.playing >= 0 ? ` (it opened level ${gb.playing})` : ''}`);
      if (gb.looking) { await press([VW / 2, 120], 1800); if ((await G()).looking) fail('a click after the close look of box 07 did not bring the camera back'); else log('  the close look of box 07 came and went'); }
      else if (gb.playing >= 0) { await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(2000); } }
    else log('  box 07 has no place on the map where a click reaches it');
    await press(await gameTarget('Start a new game'), 500); await pic('careless-ask'); await press(await trayless('No, go back'), 500); g = await G(); if (!g.played.length) fail('"No, go back" lost the game');
    const nx = g.boards.findIndex((s) => /open/.test(s) && !/played/.test(s)); const i = nx > 0 ? nx : 1; const bt = await gameTarget(`board${i}`); await press(bt, 40); await press(bt, 300); await levelReady(LEVELS[i]); await sleep(4000); await pic('careless-in-level');
    const frames = page.frames().filter((f) => /\/levels\//.test(f.url())).length; if (frames !== 1) fail(`a double click on a board opened ${frames} levels`);
    await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(3000); await pic('careless-map-again'); await checkMap('careless'); g = await G(); if (g.played.includes(i) && !(st0.played || '').length && i > 2) fail('leaving a level by the round map button counted it as played');
    // a child who clicked through: only the first finding of each part, every question passed over; the ending must be whole, without a stamp and without a word about one
    let st5 = null; try { st5 = JSON.parse(fs.readFileSync(STATE.replace('.json', '-after-5.json'), 'utf8')); } catch (e) { fail('--careless needs pictures/state-after-5.json for its ending'); }
    if (st5) { await restore(st5); await page.evaluate(async () => { const { DISCOVERIES: D } = await import(new URL('./rewards-data.js', location.href).href); const seen = new Set(), got = {}; for (const e of D.events) if (!seen.has(e.level)) { seen.add(e.level); got[e.id] = 1; } localStorage.setItem('smartport.discovery.v1', JSON.stringify({ v: 1, got, card: 0, told: 0 })); localStorage.removeItem('smartport.rewards.v1'); });
      await page.evaluate(() => { const a = JSON.parse(localStorage.getItem('smartport.attempt.v1') || '{}'); localStorage.setItem('smartport.attempt.v1', JSON.stringify({ ...a, complete: false })); });
      const L = await ledger(); log(`  careless discoveries: ${L.sum}`); if (L.sum >= 75) fail('the careless ledger is not below 75');
      await page.goto(GAME); await fromMap(6); await wholeEnding('careless', 'questions', false); } }
  if (QUESTIONS || CLOSINGS) { if (CLOSINGS) await page.evaluate(() => { localStorage.removeItem('smartport.discovery.v1'); localStorage.removeItem('smartport.rewards.v1'); const a = JSON.parse(localStorage.getItem('smartport.attempt.v1') || '{}'); localStorage.setItem('smartport.attempt.v1', JSON.stringify({ ...a, complete: false })); });
    await page.goto(GAME); if (CLOSINGS) await fromMap(6);   // a child who finished Port Rush before there was a postcard meets the ending from board 6
    await wholeEnding(QUESTIONS ? 'questions' : 'closings', QUESTIONS ? 'questions' : 'straight', QUESTIONS);
    if (CLOSINGS) { await page.goto(GAME); await mapReady(); await sleep(3000); await pic('closings-map'); await checkMap('closings'); await press(await gameTarget('My discoveries'), 2500); await pic('closings-my-discoveries');
      if (!/Port Coordinator/.test(await game(() => document.body.innerText))) fail('"My discoveries" does not show the badge'); await page.locator('#tray .btn').last().click(); await mapReady(); await sleep(1500);
      await fromMap(6, false); if (/seg=/.test(lvlFrame(LEVELS[6]).url())) fail('board 6 of a finished game does not open the whole closing'); await pic('closings-board-6'); await press(await gameTarget('toMap'), 500); await mapReady(); await sleep(2500);
      await press(await gameTarget('Start a new game'), 900); await pic('closings-ask'); await press(await trayless('Yes'), 500); await levelReady('0-opening'); await sleep(3500); await pic('closings-new-game');
      const s = await store(); log(`  after "Start a new game": ${JSON.stringify(s).slice(0, 600)}`); if (JSON.parse(s['smartport.game.v1'] || '{"done":[]}').done.length) fail('"Start a new game" kept the finished steps'); if (!JSON.parse(s['smartport.rewards.v1'] || '{}').shown) fail('"Start a new game" lost the postcard and the badge');
      const ph = await lvlFrame('0-opening').evaluate(() => [window.port.phase, window.port.step]).catch(() => null); if (!ph || ['title', 'map', 'ride'].includes(ph[0])) fail(`a new attempt did not begin on the quay (${ph})`); } }
} catch (e) { fail(`the run stopped: ${e.message.split('\n')[0]}`); await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }

// ---- the contact sheet: small copies of every picture, in order ---------------------------------------------------------------------------------------
try { const ok = shots.filter((f) => fs.existsSync(f)); const cells = ok.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.relative(out, f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 6 * 330 + 30, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 12px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(6,320px);gap:6px;padding:8px}figure{margin:0}img{width:320px;display:block}figcaption{padding:2px;overflow:hidden;white-space:nowrap}</style><main>${cells}</main>`);
  await sp.waitForTimeout(500); await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 72, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), ok.length, 'pictures'); } catch (e) { console.log('no sheet:', e.message); }
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ results, problems, levelFindings, pageErrors }, null, 1));
await b.close(); srv.close();
console.log('levels', JSON.stringify(results)); if (levelFindings.length) console.log(`the levels' own checks (not faults of the joined game):\n- ${levelFindings.join('\n- ')}`); console.log(`page errors: ${pageErrors}; missing files: ${missing}; minutes: ${((Date.now() - T0) / 60000).toFixed(1)}`);
console.log(problems.length ? `${problems.length} problems:\n- ${problems.join('\n- ')}` : 'no problems'); process.exit(problems.length ? 1 : 0);
