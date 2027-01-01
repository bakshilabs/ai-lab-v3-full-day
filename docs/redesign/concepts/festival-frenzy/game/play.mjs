// Plays the whole of Festival Frenzy inside the joined game with the real mouse: it reads where things are on the screen (the game's window.game.targets()
// and each level's own window.fest.targets()) and then moves, presses and releases the mouse at those pixel positions. A level plays in a frame that fills
// the page from its top left corner, so a level's pixels are the page's pixels.
//
// Levels 0 to 5 are played by their OWN sample paths: this script reads each level's play.mjs, takes its helpers (the text from "const sleep" to the
// top-level "try {") and its sample path (the rest of the try block, up to "// the contact sheet"), and runs them against the level's frame inside the
// game, so that the joined play keeps up with every level's own script. While it runs, the level script's open() only waits for the level the game has
// opened, its p.close() does nothing, --at and --back of the level script are off and its 30-second wait on the first page is left out. The finale is
// played by its own playOne(), one piece at a time (the light show, the debrief with the questions, the farewell), on whatever record the earlier levels made,
// with the reveal of the postcard and the badge between the pieces, on the game's own page. After a level's own path, the level's last button ("Go on") is pressed if the
// path did not press it, and the game must come back to the home view and count the level as played.
//
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run w1        the whole game, 0 to 6
//   --from N --to M   only levels N to M (a run that does not start at 0 carries the device's memory from pictures/state-after-<N-1>.json)
//   --size 1366x768   the window's size (1280x720 when not given)
//   --back            after the levels: back into Pick the Line-up from the home view ("Skip the instructions"), out through the round map button
//   --careless        a careless child on the home view: a banner not open yet, "Start a new game" answered "No, go back", a double click on a banner, the
//                     round map button in the middle of a level; then the ending with fewer than 75 found and every question passed over: no stamp, no word
//                     about one, and the postcard and the badge all the same (needs pictures/state-after-5.json)
//   --questions       the finale again, pressing "Skip the questions" at the first question (needs levels 0 to 5 played: pictures/state.json)
//   --closings        the finale with nothing found, "My discoveries" on the home view, the finale's banner of a finished game, and "Start a new game"
//   --ending          the ending alone, from the end of the light show, with what the whole play found (needs pictures/state-after-5.json)
//   --no-glow         leaves the glow out, for a machine with no graphics card;  --music  prints every change of the music and its loudness then
// Every picture is written to pictures/<run>/ with a number, and pictures/<run>/sheet.jpg holds small copies of all of them in order.
// The ending begins with a short visit to the Festival Studio: the invitation, one change in each of its four tabs, a walk, and "I've finished for now".
// It serves docs/redesign on port 8907, or on the one of --port=N (or uses the server already there).
//   --site=<address>  plays the built site instead: the address of the folder that holds concepts/, for example http://localhost:9930/eco-town
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = +(process.argv.find((a) => a.startsWith('--port=')) || '--port=8907').slice(7), gameDir = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.findIndex((a) => a === k || a.startsWith(`${k}=`)); if (i < 0) return d; const a = argv[i]; return a.includes('=') ? a.split('=').slice(1).join('=') : argv[i + 1]; }, flag = (k) => argv.includes(k);
const FROM = +opt('--from', 0), TO = +opt('--to', 6), [VW, VH] = String(opt('--size', '1280x720')).split('x').map(Number), RUN = opt('--run', `run-${Date.now()}`);
const BACK = flag('--back'), CARELESS = flag('--careless'), QUESTIONS = flag('--questions'), CLOSINGS = flag('--closings'), ENDING = flag('--ending'), ALONE = QUESTIONS || CLOSINGS || ENDING;
const out = path.join(here, 'pictures', RUN); if (fs.existsSync(out)) { console.log('the folder', RUN, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const STATE = path.join(here, 'pictures', 'state.json');
const SITE = String(opt('--site', `http://localhost:${PORT}`)).replace(/\/$/, ''), GAME = `${SITE}/concepts/festival-frenzy/game/index.html`;
const LEVELS = ['0-opening', '1-swipe-the-line-up', '2-for-you-festival', '3-the-bubble', '4-go-viral', '5-fake-out', '6-finale'];
const T0 = Date.now(), problems = [], shots = [], log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a);
const fail = (m) => { problems.push(m); console.log('PROBLEM', m); };

const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
const page = await ctx.newPage(); page.setDefaultTimeout(180000);   // three minutes: the cloud machine is shared with other renders and a step can take longer than one
let pageErrors = 0; page.on('pageerror', (e) => { pageErrors++; fail(`page error: ${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')}`); });
page.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); });
let missing = 0; page.on('response', (r) => { if (r.status() === 404 && !/favicon/.test(r.url())) { missing++; console.log('MISSING', r.url()); } });
// --no-glow: the game and its levels without the glow, for a machine with no graphics card
if (process.argv.includes('--no-glow')) { const go = page.goto.bind(page); page.goto = (u, o) => go(u.startsWith(GAME) && !/[?&]fx=/.test(u) ? `${u}${u.includes('?') ? '&' : '?'}fx=off` : u, o); }
const sleep = (ms) => page.waitForTimeout(ms);
// --music: every change the game's music is told of, and what the music is then (docs/redesign/engagement/BUILD-PLAN.md, section 2.19)
if (process.argv.includes('--music')) { await page.exposeFunction('heardMusic', (t) => console.log('   MUSIC', t)); await page.addInitScript(() => { if (window !== window.top) return;
  const where = () => { try { const f = document.querySelector('#play iframe'), w = f && f.contentWindow; return `${window.game.playing < 0 ? 'the map' : `level ${window.game.playing}`}${w && w.fest ? ` (${w.fest.step || w.fest.phase || ''})` : ''}`; } catch (e) { return 'the page'; } };
  addEventListener('engage:music', (e) => window.heardMusic(`told ${JSON.stringify(e.detail)} at ${where()}`)); let was = '';
  setInterval(() => { try { const s = window.game.tune().state, now = `stage ${s.stage}, mood ${s.mood}, layers ${s.layers.join('+') || 'none'}`; if (now !== was) { was = now; const w = where(), f = (v) => (v == null ? v : +v.toFixed(3)); setTimeout(() => { const a = window.game.tune(); window.heardMusic(`${now} at ${w} | after 1.4 s: loudness ${f(a.loudness)}, playing ${a.playing ? a.playing.name : 'nothing'}, voices ${a.voices}`); }, 1400); } } catch (e) { /* not ready */ } }, 150); }); }
let N = 0; const pic = async (name, sub = 'game') => { N++; const f = path.join(out, `${String(N).padStart(3, '0')}-${sub}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); shots.push(f); return f; };

// ---- the game page ------------------------------------------------------------------------------------------------------------------------------
const game = (fn, arg) => page.evaluate(fn, arg);
const G = () => game(() => window.game ? { playing: window.game.playing, busy: window.game.busy, ready: window.game.ready, played: window.game.played, say: window.game.say(), banners: window.game.bannerState(), shown: window.game.homeShown, steps: window.game.steps() } : null);
const gameTarget = async (k) => { for (let i = 0; i < 80; i++) { const t = await game((key) => window.game && window.game.targets()[key], k).catch(() => null); if (t) return t; await sleep(100); } throw new Error(`no target ${k} on the game page`); };
async function press([x, y], wait = 400) { await page.mouse.move(x, y, { steps: 5 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function homeReady(ms = 40000) { for (let i = 0; i < ms / 100; i++) { const g = await G().catch(() => null); if (g && g.playing < 0 && !g.busy && g.ready && g.banners.length && g.shown > 0) return g; await sleep(100); } throw new Error('the home view did not settle'); }
async function checkHome(name) { const r = await game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !e.closest('[hidden]'); };
    const box = (el) => { const q = el.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; }, meet = (a, c) => a[0] < c[2] - 1 && a[2] > c[0] + 1 && a[1] < c[3] - 1 && a[3] > c[1] + 1;
    const names = [...document.querySelectorAll('.ff-name')].filter(vis), btns = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn, .view .press-says')].filter(vis);
    const laps = []; names.forEach((a, i) => { names.forEach((c, j) => { if (j > i && meet(box(a), box(c))) laps.push(`${a.textContent} and ${c.textContent}`); }); btns.forEach((c) => { if (meet(box(a), box(c))) laps.push(`${a.textContent} and ${c.textContent.trim() || 'the globe'}`); });
      const q = box(a); if (q[0] < 0 || q[2] > innerWidth || q[1] < 0) laps.push(`${a.textContent} goes past the window`); });
    const next = [...document.querySelectorAll('[data-press="next"]')].filter(vis).map((e) => e.getAttribute('aria-label') || e.textContent.trim());
    const text = document.body.innerText, bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const small = [...document.querySelectorAll('.btn, .ff-name, #say')].filter(vis).filter((e) => parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
    const ban = window.game.targets(); const off = Object.entries(ban).filter(([k, v]) => /^banner/.test(k) && (!v || v[0] < 0 || v[0] > innerWidth || v[1] < 0 || v[1] > innerHeight)).map(([k]) => k);
    return { laps, next, bad, small, off, say: document.getElementById('say').innerText.trim(), shown: names.length }; });
  if (r.laps.length) fail(`[${name}] overlaps: ${r.laps.join('; ')}`); if (r.next.length > 1) fail(`[${name}] more than one next press: ${r.next.join(', ')}`);
  if (r.bad.length) fail(`[${name}] forbidden words: ${r.bad.join(', ')}`); if (r.small.length) fail(`[${name}] words under 14 pixels: ${r.small.join(', ')}`);
  if (r.off.length) fail(`[${name}] banners outside the picture: ${r.off.join(', ')}`); if (!r.say) fail(`[${name}] Florence's band is empty`);
  log(`  home ${name}: names shown ${r.shown}, say="${r.say.slice(0, 140)}"`); return r; }

// ---- the level's frame and what a level's own script sees as its page ------------------------------------------------------------------------------
const lvlFrame = () => page.frames().find((f) => /\/levels\/\d-[^/]+\/index\.html/.test(f.url()));
async function levelReady(id, ms = 180000) { for (let i = 0; i < ms / 100; i++) { const f = lvlFrame(); if (f && (!id || f.url().includes(`/levels/${id}/`))) { const ok = await f.evaluate(() => !!window.fest && document.readyState === 'complete' && !!(document.querySelector('#say p') || document.querySelector('.dq-q') || window.fest.step)).catch(() => false); if (ok) return f; } await sleep(100); } throw new Error(`the level ${id || ''} did not open in the game`); }
const seen = new Map();
const onFrame = async (name, ...a) => { for (let k = 0; k < 3; k++) { try { const f = lvlFrame(); if (!f) throw new Error('no level frame (detached)'); return await f[name](...a); } catch (e) { if (k === 2 || !/context|detached|navigat|no level frame/i.test(e.message)) throw e; await sleep(400); } } };
const P = {
  mouse: page.mouse, keyboard: page.keyboard, screenshot: (o) => page.screenshot(o), waitForTimeout: (ms) => page.waitForTimeout(ms), waitForURL: (u, o) => page.waitForURL(u, o),
  setDefaultTimeout: () => {}, setViewportSize: async () => {}, on: () => {}, close: async () => {}, context: () => ({ close: async () => {} }),
  url: () => (lvlFrame() ? lvlFrame().url() : page.url()),
  // once the game has taken the level away (its last press), the script's last questions are answered by the page itself, or by what the same question last gave
  evaluate: async (fn, arg) => { const key = String(fn); if (/localStorage\.clear\(\)/.test(key)) return undefined;
    if (!lvlFrame()) { try { return await page.evaluate(fn, arg); } catch (e) { return seen.get(key) ?? null; } }
    try { const v = await onFrame('evaluate', fn, arg); seen.set(key, v); return v; } catch (e) { if (!lvlFrame()) return seen.get(key) ?? null; throw e; } },
  waitForFunction: (fn, arg, o) => onFrame('waitForFunction', fn, arg, o),
  waitForSelector: (sel, o) => onFrame('waitForSelector', sel, o),
  $: (sel) => onFrame('$', sel), $$: (sel) => onFrame('$$', sel), locator: (sel) => lvlFrame().locator(sel),
};
// a level's own helpers and sample path, taken from its play.mjs and run against the frame
const Fn = Object.getPrototypeOf(async function () {}).constructor;
function levelScript(id, sub, finaleR = {}, seg = '') { const src = fs.readFileSync(path.join(gameDir, 'levels', id, 'play.mjs'), 'utf8').split('\n');
  const a = src.findIndex((l) => l.startsWith('const sleep')), z = src.findIndex((l, k) => k > a && l.startsWith('try {')); if (a < 0 || z < 0) throw new Error(`cannot read the sample path of ${id}`);
  const e = src.findIndex((l, k) => k > z && /^\s*\/\/ the contact sheet/.test(l)); if (e < 0) throw new Error(`cannot find the end of the sample path of ${id}`);
  const helpers = src.slice(a, z).join('\n'), body = id === '6-finale' ? `await playOne('game', ${JSON.stringify(finaleR)}, ${JSON.stringify(seg)});` : src.slice(z + 1, e).join('\n');
  const lout = path.join(out, `L${sub}`); fs.mkdirSync(lout, { recursive: true });
  const needFail = !/\bconst fail\b/.test(helpers);
  const code = `let n = 0, errors = 0; ${needFail ? 'const fail = (w) => { errors++; console.log("   FAULT:", w); };' : ''}\n${helpers}\nasync function open() { return await OPEN(); }\n${body}\nreturn errors;`;
  const make = new Fn('p0', 'OPEN', 'args', 'opt', 'run', 'W', 'H', 'ATS', 'LOOKS', 'ONLY', 'BACK', 'QUICK', 'out', 'shots', 'b', 'ctx', 'PORT', 'folder', 'here', 'root', 'fs', 'path', 'srv', code);
  const OPEN = async () => { await levelReady(id); await sleep(1500); return P; }, lshots = [];
  return { run: () => make(P, OPEN, [], () => null, RUN, VW, VH, null, null, null, false, true, lout, lshots, b, ctx, PORT, `concepts/festival-frenzy/levels/${id}`, path.join(gameDir, 'levels', id), root, fs, path, null), shots: lshots }; }

// ---- opening a level from the home view, and coming back ------------------------------------------------------------------------------------------
async function fromHome(i) { await homeReady(); await checkHome(`before-${LEVELS[i]}`); await pic(`home-before-${i}`);
  // the home view ignores clicks for a moment after it appears (so that a double click does not open a level twice): wait until it listens again, then
  // press the banner once and check that the game began to open the level; a fast machine used to press inside that moment, and the level never opened
  await homeReady(); const t = await gameTarget(`banner${i}`); await press(t, 300);
  let g = null; for (let k = 0; k < 50; k++) { g = await G().catch(() => null); if (g && (g.playing === i || g.busy)) break; await sleep(100); }
  if (!g || (g.playing !== i && !g.busy)) { await pic(`banner-${i}-not-opened`); throw new Error(`a click on the banner of ${LEVELS[i]} at ${t} did not open it (Florence says "${g ? g.say : ''}")`); }
  const f = await levelReady(LEVELS[i]); log(`  ${LEVELS[i]} opened from its banner`); return f; }
async function backHome(i) { // the level's last button, if the level's own path did not press it
  for (let k = 0; k < 60; k++) { const g = await G(); if (g.playing < 0) break; const f = lvlFrame(); const bt = f ? await f.evaluate(() => { const e = [...document.querySelectorAll('#tray .btn.sun')].find((x) => x.textContent.trim() === 'Go on' && x.offsetParent); if (!e) return null; const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }).catch(() => null) : null;
    if (bt) { await pic(`last-button-${i}`); await press(bt, 600); } else await sleep(500); }
  const g0 = await G(); if (g0.playing >= 0) { fail(`${LEVELS[i]}: the level did not go back to the home view`); return; }
  await sleep(1200); await pic(`glide-${i}`); const g = await homeReady(); await sleep(400);
  if (!g.played.includes(i)) fail(`${LEVELS[i]}: the game did not count the level as played (${g.played})`);
  log(`  finished steps now: ${g.steps}`); await checkHome(`after-${LEVELS[i]}`); await pic(`home-after-${i}`); }

// ---- the finale's pieces, and the reveal between them ----------------------------------------------------------------------------------------------
const OFFER = async () => { const no = page.locator('.sh-offer button', { hasText: 'Festival Frenzy' }).first(); await no.waitFor({ state: 'visible', timeout: 120000 }); await sleep(800); await pic('offer'); await no.click(); };
const segReady = async (seg) => { for (let i = 0; i < 1800; i++) { const f = lvlFrame(); if (f && f.url().includes(`seg=${seg}`)) break; await sleep(100); } await levelReady(LEVELS[6]); if (!lvlFrame().url().includes(`seg=${seg}`)) fail(`the piece ${seg} did not open`); };
async function piece(seg, R, sub) { const L = levelScript(LEVELS[6], sub, R, seg); let lf = 0; try { lf = await L.run(); } catch (e) { lf = 1; fail(`the finale's ${seg} stopped: ${e.message.split('\n')[0]}`); await pic(`stopped-${seg}`); } shots.push(...L.shots); if (lf) fail(`the finale's ${seg}: its own checks found ${lf} things`); }
const ledger = () => page.evaluate(async () => { const { DISCOVERIES: D } = await import(new URL('./rewards-data.js', location.href).href); const g = (JSON.parse(localStorage.getItem('festival.discovery.v1') || '{}').got) || {}; return { sum: D.events.reduce((s, e) => s + (g[e.id] ? e.points : 0), 0), got: D.events.filter((e) => g[e.id]).map((e) => e.id), missing: D.events.filter((e) => !g[e.id]).map((e) => e.id) }; });
// the reveal over the night scene (T5): no name and no button of the home view, the postcard and the badge, and the stamp when it was earned
async function playReveal(tag, stamp) { await page.waitForSelector('.ms-sheet', { timeout: 180000 }); await sleep(4000);
  const look = () => game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !e.closest('[hidden]'); };
    const sh = document.querySelector('.ms-sheet').getBoundingClientRect(); return { behind: [...document.querySelectorAll('.ff-name, #corner .btn, .view .press-corner-btn')].filter(vis).length, out: sh.left < 0 || sh.top < 0 || sh.right > innerWidth || sh.bottom > innerHeight,
      pics: [...document.querySelectorAll('.ms-sheet img')].filter((i) => !i.complete || !i.naturalWidth).length, src: [...document.querySelectorAll('.ms-sheet img')].map((i) => i.src.split('/').pop()), words: document.body.innerText.replace(/\s+/g, ' '), tray: [...document.querySelectorAll('#tray .btn')].map((e) => e.textContent.trim()) }; });
  const check = (k, v) => { if (v.behind) fail(`[${k}] ${v.behind} names or buttons of the home view can be seen`); if (v.out) fail(`[${k}] the sheet goes past the window`); if (v.pics) fail(`[${k}] ${v.pics} pictures did not load`); if (/\bpoints?\b|\b(R|C|E|W)-[a-z]/.test(v.words)) fail(`[${k}] an id or the word points can be read`); };
  const press1 = async (words) => { const l = page.locator('#tray .btn', { hasText: words }).first(); await l.waitFor({ state: 'visible', timeout: 90000 }); const bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 300); };
  let v = await look(); check(tag, v); await pic(`${tag}-reveal`); log(`  reveal: ${JSON.stringify(v.tray)} ${v.src.join(' ')} | ${v.words.slice(0, 420)}`);
  if (stamp) { if (!v.tray.includes('Go on')) fail(`[${tag}] the stamp was earned and the reveal has no "Go on" (${v.tray})`); else { await press1('Go on'); await sleep(7000); v = await look(); check(`${tag} turned`, v); await pic(`${tag}-reveal-turned`); log(`  turned: ${v.words.slice(0, 500)}`); if (!/The Musical Fingerprint/.test(v.words)) fail(`[${tag}] the turned postcard does not show the fact`); } }
  else if (v.tray.includes('Go on') || /stamp/i.test(v.words)) fail(`[${tag}] a stamp is named although it was not earned`);
  await press1('Keep the postcard'); }
// a short visit to the Festival Studio, as the ending opens it: one change in each tab, a walk that is left, and the leave button (its own play.mjs uses every tool)
async function studioVisit(tag) { let f = null; for (let i = 0; i < 1800 && !f; i++) { f = page.frames().find((x) => x.url().includes('/7-festival-studio/')) || null; if (f && !(await f.evaluate(() => !!(window.studio && window.studio.ready)).catch(() => false))) f = null; if (!f) await sleep(100); } if (!f) throw new Error('the Festival Studio did not open');
  const T = 300000, tray = async (words) => { const l = f.locator('#tray .btn', { hasText: words }).first(); await l.waitFor({ state: 'visible', timeout: T }); const q = await l.boundingBox(); await press([q.x + q.width / 2, q.y + q.height / 2], 500); }, S = (c) => f.evaluate(c), key = async (k) => press(await S(`studio.button('${k}')`), 900), stand = async (id) => press(await S(`studio.stand('${id}')`), 900), is = (c) => f.waitForFunction(c, null, { timeout: T });
  await f.waitForSelector('.ms-invite', { timeout: T }); await sleep(2500); await pic(`${tag}-studio-invitation`); await tray(''); await is(() => studio.phase === 'build'); await sleep(2000);
  await key('tab-move'); await stand('noodleCart'); await is(() => studio.lifted === 'noodleCart'); await stand('giantChess'); await is(() => !studio.lifted && !studio.busy); await key('tab-stage'); await sleep(4000); await key('act-controller'); await key('tab-dress'); await sleep(4000); await key('hour-1'); await key('deco-lanterns'); await stand('fruitKebabBar'); await key('tab-visitors'); await key('visitor-wren'); await sleep(1500); await pic(`${tag}-studio`);
  const w = await S(() => studio.read()); if (w.plotOf.noodleCart === 'noodleCart' || w.act !== 'controller' || w.hour !== 1 || w.dress.fruitKebabBar !== 'lanterns') fail(`the studio did not take every change: ${JSON.stringify(w)}`);
  await tray('Walk the route'); await is(() => studio.phase === 'walk' && studio.stop === 0); await pic(`${tag}-studio-walk`); await tray('Back to the festival'); await is(() => studio.phase === 'build'); await sleep(800); await tray('finished for now'); }
// a finished game opens on the three choices; "Go to the map" shows its home view
async function toHome(name) { await page.waitForSelector('.ms-choices', { timeout: 300000 }); await sleep(2500); if (name) await pic(name); const q = await page.locator('.ms-choices button', { hasText: 'Go to the map' }).first().boundingBox(); await press([q.x + q.width / 2, q.y + q.height / 2], 400); return homeReady(); }
// the whole ending from the creative play; the light show, when it is wanted, has been played before
async function wholeEnding(tag, R, stamp) { await studioVisit(tag); await segReady('debrief'); if (await game(() => { const c = document.querySelector('#play .press-corner'); return !!c && getComputedStyle(c).display !== 'none'; })) fail('the round map button shows during the ending');
  await piece('debrief', R, `${tag}-debrief`); await playReveal(tag, stamp); await segReady('farewell'); await piece('farewell', R, `${tag}-farewell`);
  if (!/world\/index\.html\?from=fest/.test(page.url())) fail(`the finale's last press went to ${page.url()}`);
  const w = await page.evaluate(() => window.world ? { done: window.world.state && window.world.state.done } : null).catch(() => null); log(`  world map: ${JSON.stringify(w)}`);
  if (w && Array.isArray(w.done) && !w.done.includes('fest')) fail('the world map does not show Festival Frenzy as finished'); await sleep(3000); await pic('world-map', 'world');
  const r = await page.evaluate(() => ({ rewards: JSON.parse(localStorage.getItem('festival.rewards.v1') || 'null'), attempt: JSON.parse(localStorage.getItem('festival.attempt.v1') || 'null'), steps: localStorage.getItem('festival.game.v1') })); log(`  kept: ${JSON.stringify(r)}`);
  if (!r.rewards || !r.rewards.badge || !r.rewards.postcard) fail('the badge or the postcard was not kept'); if (!!(r.rewards && r.rewards.stamp) !== stamp) fail(`the stamp is ${r.rewards && r.rewards.stamp}, and ${stamp} was expected`); }
const showPiece = async (R, sub) => { await segReady('show'); await piece('show', R, sub); };

// ---- the run ---------------------------------------------------------------------------------------------------------------------------------
// the answers of the shared slip "Start a new game"
const slip = async (words) => { const l = page.locator('.ms-slip .btn', { hasText: words }).first(); await l.waitFor({ state: 'visible', timeout: 60000 }); const q = await l.boundingBox(); return [q.x + q.width / 2, q.y + q.height / 2]; };
// the attempt as it stands before the light show has ended, with what was found
const before6 = (got) => page.evaluate((g) => { localStorage.removeItem('festival.rewards.v1'); const a = JSON.parse(localStorage.getItem('festival.attempt.v1') || '{}'); delete a.stage; localStorage.setItem('festival.attempt.v1', JSON.stringify({ ...a, complete: false })); const l = JSON.parse(localStorage.getItem('festival.game.v1') || '[]').filter((x) => x !== 6 && x !== 'finale'); localStorage.setItem('festival.game.v1', JSON.stringify(l)); if (g) localStorage.setItem('festival.discovery.v1', JSON.stringify({ v: 1, got: g })); }, got);
const store = async () => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const saveState = async (i) => { try { const st = JSON.stringify(await store(), null, 1); fs.writeFileSync(STATE, st); if (i !== undefined) fs.writeFileSync(STATE.replace('.json', `-after-${i}.json`), st); } catch (e) { /* the page has gone */ } };
async function restore(s) { await page.goto(GAME + '?map=0&keep').catch(() => {}); await page.evaluate((st) => { localStorage.clear(); sessionStorage.clear(); for (const [k, v] of Object.entries(st)) localStorage.setItem(k, v); }, s); }
async function playLevel(i) { const id = LEVELS[i], L = levelScript(id, i); let lf = 0; try { lf = await L.run(); } catch (e) { lf++; fail(`${id}: its own path stopped: ${e.message.split('\n')[0]}`); await pic(`stopped-${i}`); }
  shots.push(...L.shots); const got = await page.evaluate(() => { try { return Object.keys((JSON.parse(localStorage.getItem('festival.discovery.v1') || '{}').got) || {}); } catch (e) { return []; } }).catch(() => []);
  if (lf) fail(`${id}: the level's own checks found ${lf} things (see its lines above)`); log(`  discoveries so far: ${got.join(', ')}`); return lf; }
const results = {};
try {
  if (FROM === 0 && !ALONE) { await page.goto(GAME); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); }
  else { let st = {}; try { const snap = STATE.replace('.json', `-after-${FROM - 1}.json`); st = JSON.parse(fs.readFileSync(ALONE ? STATE.replace('.json', '-after-5.json') : FROM > 0 && fs.existsSync(snap) ? snap : STATE, 'utf8')); } catch (e) { fail('no pictures/state.json: run the earlier levels first'); } await restore(st); }
  for (let i = FROM; i <= TO && !ALONE; i++) { const id = LEVELS[i]; log(`== ${id}`); const t = Date.now();
    if (i === 0) { await page.goto(GAME); await OFFER(); await levelReady(id); log('  a new game opened the opening at its title screen'); const gb = await lvlFrame().evaluate(() => window.fest.gateBuilt).catch(() => null); if (gb) fail('the gate is built behind the title screen'); }
    else { await page.goto(GAME); await fromHome(i); }
    if (i < 6) { await playLevel(i); await backHome(i); }
    else { const L = await ledger(); log(`  discoveries before the finale: ${L.sum} of 100; found ${L.got.join(', ')}; not found ${L.missing.join(', ') || 'none'}`); if (L.sum < 75) fail(`the sample path reaches ${L.sum}, below 75`);
      await showPiece({}, '6-show'); await wholeEnding('ending', {}, L.sum >= 75);
      await page.goto(GAME); const g = await toHome('finished-choices'); await sleep(1500); await pic('finished-home'); if (g.played.length !== 7) fail('the home view of a finished game does not show every banner played'); }
    results[id] = +((Date.now() - t) / 60000).toFixed(1); await saveState(i); log(`  ${id} took ${results[id]} minutes`); }
  if (BACK) { log('== back into Pick the Line-up'); await page.goto(GAME); if (JSON.parse((await store())['festival.game.v1'] || '[]').includes(6)) await toHome(); await fromHome(1); await sleep(1500); await pic('back-open', 'L1b');
    const sk = await lvlFrame().evaluate(() => !!document.querySelector('[data-instruct="skip"]')).catch(() => false); log(`  "Skip the instructions" offered: ${sk}`); if (!sk) fail('no "Skip the instructions" on the second visit');
    if (sk) { const e = await lvlFrame().$('[data-instruct="skip"]'); await e.click(); await sleep(1500); await pic('back-skipped', 'L1b'); }
    await press(await gameTarget('home'), 800); await homeReady(); await pic('back-home'); const g = await G(); log(`  banners after going back: ${JSON.stringify(g.banners)}`); }
  if (CARELESS) { log('== careless'); await page.goto(GAME); let g = await homeReady(); await pic('careless-home');
    const locked = g.banners.findIndex((s) => s === 'cream'); if (locked > 0) { await press(await gameTarget(`banner${locked}`), 600); const s = (await G()).say; /* read first: the sentence stands for 3.5 seconds, and a picture can take longer than that here */ await pic('careless-locked'); log(`  a banner not open: "${s}"`); if (!/comes first/.test(s)) fail('a banner that is not open gave no sentence'); }
    if (await game(() => !!window.game.targets()['Start a new game'])) { await press(await gameTarget('Start a new game'), 700); await pic('careless-ask'); await press(await slip('No, go back'), 700); g = await homeReady(); if (!g.played.length) fail('"No, go back" lost the game'); }
    const later = g.banners.findIndex((s, k) => k > 0 && (s === 'next' || s === 'played')), nx = g.banners.findIndex((s) => s === 'next' || s === 'played'); const i = later > 0 ? later : nx >= 0 ? nx : 1; const bt = await gameTarget(`banner${i}`); await press(bt, 40); await press(bt, 300); await levelReady(LEVELS[i]); await sleep(4000); await pic('careless-in-level');
    const frames = page.frames().filter((f) => /\/levels\//.test(f.url())).length; if (frames !== 1) fail(`a double click on a banner opened ${frames} levels`);
    if (i !== 0) { await press(await gameTarget('home'), 500); await homeReady(); await pic('careless-home-again'); await checkHome('careless'); }
    // a child who clicked through: only the first finding of each part, every question passed over
    let st5 = null; try { st5 = JSON.parse(fs.readFileSync(STATE.replace('.json', '-after-5.json'), 'utf8')); } catch (e) { fail('--careless needs pictures/state-after-5.json for its ending'); }
    if (st5) { await restore(st5); await before6({ 'lineup.pattern': 1, 'routes.why': 1, 'bubble.outside': 1, 'viral.why': 1, 'fake.cues': 1 }); const L = await ledger(); log(`  careless discoveries: ${L.sum}`); if (L.sum >= 75) fail('the careless ledger is not below 75');
      await page.goto(GAME); await fromHome(6); await showPiece({}, 'careless-show'); await wholeEnding('careless', { skip: true }, false); } }
  if (ENDING) { log('== the ending alone'); await before6(null); const L = await ledger(); log(`  discoveries: ${L.sum}`); await page.goto(GAME); await fromHome(6); await showPiece({}, 'ending-show'); await wholeEnding('ending', {}, L.sum >= 75); }
  if (QUESTIONS || CLOSINGS) { await before6(CLOSINGS ? {} : null); const L = await ledger(); await page.goto(GAME); const g = await homeReady(); for (let k = 0; k <= 5; k++) if (!g.played.includes(k)) fail(`--questions and --closings need levels 0 to 5 played (pictures/state-after-5.json); ${k} is not`);
    const tag = QUESTIONS ? 'questions' : 'closings'; await fromHome(6); await showPiece({}, `${tag}-show`); await wholeEnding(tag, QUESTIONS ? { skip: true } : {}, L.sum >= 75);
    if (CLOSINGS) { await page.goto(GAME); await toHome('closings-choices'); await sleep(1500); await pic('closings-home'); await press(await gameTarget('My discoveries'), 2500); await pic('closings-my-discoveries');
      if (!/Algorithm Explorer/.test(await game(() => document.body.innerText))) fail('"My discoveries" does not show the badge'); await page.locator('#tray .btn').last().click(); await homeReady(); await sleep(1200);
      await press(await gameTarget('banner6'), 500); await levelReady(LEVELS[6]); if (/seg=/.test(lvlFrame().url())) fail('the finale’s banner of a finished game does not open the whole finale'); await sleep(2000); await pic('closings-banner-6'); await press(await gameTarget('home'), 800); await homeReady();
      await press(await gameTarget('Start a new game'), 900); await pic('closings-ask'); await press(await slip('Yes'), 500); await levelReady('0-opening'); await lvlFrame().waitForSelector('.brief-go', { state: 'visible', timeout: 180000 }); await sleep(2500); await pic('closings-new-game');
      const s = await store(); log(`  after "Start a new game": ${JSON.stringify(s).slice(0, 600)}`); if (JSON.parse(s['festival.game.v1'] || '[]').length) fail('"Start a new game" kept the finished steps'); if (!JSON.parse(s['festival.rewards.v1'] || '{}').badge) fail('"Start a new game" lost the badge');
      if (!s['festival.flight.seen']) fail('"Start a new game" cleared the flight'); if (!/at=arrive-1/.test(lvlFrame().url())) fail('a new attempt does not begin at the gate'); } }
} catch (e) { fail(`the run stopped: ${e.message.split('\n')[0]}`); await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }

// ---- the contact sheet: small copies of every picture, in order ---------------------------------------------------------------------------------------
try { const ok = shots.filter((f) => fs.existsSync(f)); const cells = ok.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.relative(out, f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 6 * 330 + 30, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 12px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(6,320px);gap:6px;padding:8px}figure{margin:0}img{width:320px;display:block}figcaption{padding:2px;overflow:hidden;white-space:nowrap}</style><main>${cells}</main>`);
  await sp.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 120000 }).catch(() => {});
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 72, fullPage: true, timeout: 180000 }); console.log('sheet', path.join(out, 'sheet.jpg'), ok.length, 'pictures'); } catch (e) { console.log('no sheet:', e.message); }
await b.close(); if (srv) srv.close();
console.log('minutes per level', JSON.stringify(results)); console.log(`page errors: ${pageErrors}; missing files: ${missing}; minutes: ${((Date.now() - T0) / 60000).toFixed(1)}`);
console.log(problems.length ? `${problems.length} problems:\n- ${problems.join('\n- ')}` : 'no problems'); process.exit(problems.length ? 1 : 0);
