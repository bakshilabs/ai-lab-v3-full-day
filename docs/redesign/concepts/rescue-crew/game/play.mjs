// Plays the whole of Rescue Crew inside the joined game with the real mouse: it reads where things are on the screen (the game's window.game.targets()
// and each level's own window.rescue.targets) and then moves, presses and releases the mouse at those pixel positions. A level plays in a frame that
// fills the page from its top left corner, so a level's pixels are the page's pixels.
//
// Levels 0 to 5 are played by their OWN sample paths: this script reads each level's play.mjs, takes its helpers (the text from the line with
// "const sleep" to the top-level "try {"), and calls the level's own straight() against the level's frame inside the game, so that the joined play
// keeps up with every level's own script. While it runs, the level script's page.goto() only waits for the level the game has opened, its
// page.close() does nothing, localStorage.clear() is not run and its 30-second waits are left out (args.quick). The ending (PART-2-PLAN.md section 7: the
// debrief, the questions, the postcard and the badge, and the farewell) is played by the path below, on whatever record the earlier levels made. After a level's own path, the
// level's last button ("Go on") is pressed if the path did not press it, and the game must come back to the valley map and count the level as played.
//
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run w1        the whole game, 0 to 6
//   --from N --to M   only levels N to M (a run that does not start at 0 carries the device's memory from pictures/state-after-<N-1>.json)
//   --size 1366x768   the window's size (1280x720 when not given)
//   --back            after the levels: back into Triage Desk from the valley map ("Skip the instructions"), out through the round map button
//   --careless        a careless child on the valley map: a signboard not open yet, "Start a new game" answered "No, go back", a double click on a signboard,
//                     the round map button in the middle of a level
//                     and then an evening of nothing but "Go ahead" and an ending with nothing found: no stamp (needs pictures/state-after-5.json)
//   --questions       the ending again, pressing "Skip the questions" at the first question (needs levels 0 to 5 played: pictures/state-after-5.json)
//   --closings        the ending with only one discovery (no stamp), "My discoveries" on the valley map, signboard 6 of a finished game, and "Start a
//                     new game" (the briefing card again, in the tower room)
// Every picture is written to pictures/<run>/ with a number, and pictures/<run>/sheet.jpg holds small copies of all of them in order.
//   --port=9826       the port (8911 when not given)
//   --site=http://localhost:9950/eco-town   plays the built site on a server that is already there, in place of docs/redesign
// The ending begins with the creative play, My Rescue Command Centre: the invitation, three changes, one photograph and the leave button (from Part 2 stage 2).
// A finished game opened again shows its three choices, and "Go to the map" leads to the valley map.
// It serves docs/redesign on that port (or uses the server already there).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = +((process.argv.find((a) => a.startsWith('--port=')) || '=8911').split('=')[1]), gameDir = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.wav': 'audio/wav' };
const SITE = (process.argv.find((a) => a.startsWith('--site=')) || '').slice(7);
let srv = SITE ? null : http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
if (srv) await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.findIndex((a) => a === k || a.startsWith(`${k}=`)); if (i < 0) return d; const a = argv[i]; return a.includes('=') ? a.split('=').slice(1).join('=') : argv[i + 1]; }, flag = (k) => argv.includes(k);
const FROM = +opt('--from', 0), TO = +opt('--to', 6), [VW, VH] = String(opt('--size', '1280x720')).split('x').map(Number), RUN = opt('--run', `run-${Date.now()}`);
const BACK = flag('--back'), CARELESS = flag('--careless'), QUESTIONS = flag('--questions'), CLOSINGS = flag('--closings');
const out = path.join(here, 'pictures', RUN); if (fs.existsSync(out)) { console.log('the folder', RUN, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const STATE = path.join(here, 'pictures', 'state.json');
const GAME = `${SITE || `http://localhost:${PORT}`}/concepts/rescue-crew/game/index.html`;
const LEVELS = ['0-the-big-snow', '1-triage-desk', '2-search-drone', '3-resource-board', '4-override-room', '5-crisis-command', '6-lanterns-on-the-hill'];
const T0 = Date.now(), missing = [], problems = [], shots = [], log = (...a) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0)}s]`, ...a);
const fail = (m) => { problems.push(m); console.log('PROBLEM', m); };

const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
// every frame (the game and each level) hands its uncaught errors to the top page, where this script reads them
await ctx.addInitScript(() => { const put = (m) => { try { (window.top.__rcErrors = window.top.__rcErrors || []).push(`${location.pathname.replace(/^.*\/concepts\//, '')}: ${m}`); } catch (e) { /* another origin */ } };
  addEventListener('error', (e) => put(e.message || String(e.error))); addEventListener('unhandledrejection', (e) => put(`unhandled: ${e.reason && (e.reason.stack || e.reason.message || e.reason)}`)); });
const page = await ctx.newPage(); page.setDefaultTimeout(60000);
let pageErrors = 0; page.on('pageerror', (e) => { pageErrors++; fail(`page error: ${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')}`); });
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); });
page.on('response', (r) => { if (r.status() === 404 && !/favicon/.test(r.url())) { missing.push(r.url()); fail(`missing file: ${r.url()}`); } });
const sleep = (ms) => page.waitForTimeout(ms);
let N = 0; const pic = async (name, sub = 'game') => { N++; const f = path.join(out, `${String(N).padStart(3, '0')}-${sub}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82, timeout: 120000 }).catch(() => {}); shots.push(f); return f; };
let frameErrors = 0; const readErrors = async (where) => { const e = await page.evaluate(() => { const l = window.__rcErrors || []; window.__rcErrors = []; return l; }).catch(() => []);
  for (const m of e) { frameErrors++; fail(`error in a page (${where}): ${String(m).split('\n').slice(0, 2).join(' | ')}`); } };

// ---- the game page ------------------------------------------------------------------------------------------------------------------------------
const game = (fn, arg) => page.evaluate(fn, arg);
const G = () => game(() => window.game ? { playing: window.game.playing, busy: window.game.busy, played: window.game.played, say: window.game.say(), signs: window.game.signState(), shown: window.game.homeShown, guarded: !!window.game.guarded, steps: window.game.steps(), hour: window.game.hour() } : null);
const gameTarget = async (k) => { for (let i = 0; i < 80; i++) { const t = await game((key) => window.game && window.game.targets()[key], k).catch(() => null); if (t) return t; await sleep(100); } throw new Error(`no target ${k} on the game page`); };
async function press([x, y], wait = 400) { await page.mouse.move(x, y, { steps: 5 }); await sleep(80); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function homeReady(ms = 40000) { for (let i = 0; i < ms / 100; i++) { const g = await G().catch(() => null); if (g && g.playing < 0 && !g.busy && !g.guarded && g.signs.length && g.shown > 0) return g; await sleep(100); } throw new Error('the valley map did not settle'); }
async function checkHome(name) { const r = await game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !e.closest('[hidden]'); };
    const box = (el) => { const q = el.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; }, meet = (a, c) => a[0] < c[2] - 1 && a[2] > c[0] + 1 && a[1] < c[3] - 1 && a[3] > c[1] + 1;
    const names = [...document.querySelectorAll('.rc-name')].filter(vis), btns = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn, .view .press-says')].filter(vis), hits = [...document.querySelectorAll('.rc-sign')].filter(vis);
    const laps = []; names.forEach((a, i) => { names.forEach((c, j) => { if (j > i && meet(box(a), box(c))) laps.push(`${a.textContent} and ${c.textContent}`); }); btns.forEach((c) => { if (meet(box(a), box(c))) laps.push(`${a.textContent} and ${c.textContent.trim() || 'the globe'}`); });
      const q = box(a); if (q[0] < 0 || q[2] > innerWidth || q[1] < 0) laps.push(`${a.textContent} goes past the window`); });
    hits.forEach((a, i) => { hits.forEach((c, j) => { if (j > i && meet(box(a), box(c))) laps.push(`the signboards ${a.getAttribute('aria-label')} and ${c.getAttribute('aria-label')}`); }); btns.forEach((c) => { if (meet(box(a), box(c))) laps.push(`the signboard ${a.getAttribute('aria-label')} and a button`); }); });
    const next = [...document.querySelectorAll('[data-press="next"]')].filter(vis).map((e) => e.getAttribute('aria-label') || e.textContent.trim());
    const text = document.body.innerText, bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const small = [...document.querySelectorAll('.btn, .rc-name, #say')].filter(vis).filter((e) => parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.textContent.trim().slice(0, 20));
    const t = window.game.targets(); const off = Object.entries(t).filter(([k, v]) => /^sign/.test(k) && (!v || v[0] < 0 || v[0] > innerWidth || v[1] < 0 || v[1] > innerHeight)).map(([k]) => k);
    return { laps, next, bad, small, off, say: document.getElementById('say').innerText.trim(), shown: names.length }; });
  if (r.laps.length) fail(`[${name}] overlaps: ${r.laps.join('; ')}`); if (r.next.length > 1) fail(`[${name}] more than one next press: ${r.next.join(', ')}`);
  if (r.bad.length) fail(`[${name}] forbidden words: ${r.bad.join(', ')}`); if (r.small.length) fail(`[${name}] words under 14 pixels: ${r.small.join(', ')}`);
  if (r.off.length) fail(`[${name}] signboards outside the picture: ${r.off.join(', ')}`); if (!r.say) fail(`[${name}] Florence's band is empty`);
  log(`  map ${name}: names shown ${r.shown}, next ${JSON.stringify(r.next)}, say="${r.say.slice(0, 140)}"`); return r; }

// ---- the level's frame and what a level's own script sees as its page ------------------------------------------------------------------------------
const lvlFrame = () => page.frames().find((f) => /\/levels\/\d-[^/]+\/index\.html/.test(f.url()));
async function levelReady(id, ms = 180000) { for (let i = 0; i < ms / 100; i++) { const f = lvlFrame(); if (f && (!id || f.url().includes(`/levels/${id}/`))) { const ok = await f.evaluate(() => !!window.rescue && document.readyState === 'complete' && !!window.rescue.step).catch(() => false); if (ok) return f; } await sleep(100); } throw new Error(`the level ${id || ''} did not open in the game`); }
const seen = new Map();
const onFrame = async (name, ...a) => { for (let k = 0; k < 3; k++) { try { const f = lvlFrame(); if (!f) throw new Error('no level frame (detached)'); return await f[name](...a); } catch (e) { if (k === 2 || !/context|detached|navigat|no level frame/i.test(e.message)) throw e; await sleep(400); } } };
let current = null;
const P = {
  mouse: page.mouse, keyboard: page.keyboard, screenshot: (o) => page.screenshot({ timeout: 120000, ...o }), waitForTimeout: (ms) => page.waitForTimeout(ms), waitForURL: (u, o) => page.waitForURL(u, o),
  setDefaultTimeout: () => {}, setViewportSize: async () => {}, on: () => {}, addInitScript: (fn, arg) => ctx.addInitScript(fn, arg), close: async () => {}, context: () => ({ close: async () => {} }),
  goto: async () => { await levelReady(current); await sleep(1500); },
  url: () => (lvlFrame() ? lvlFrame().url() : page.url()),
  // once the game has taken the level away (its last press), the script's last questions are answered by what the same question last gave
  evaluate: async (fn, arg) => { const key = String(fn); if (/localStorage\.clear\(\)/.test(key)) return undefined;
    if (!lvlFrame()) { try { return await page.evaluate(fn, arg); } catch (e) { return seen.get(key) ?? null; } }
    try { const v = await onFrame('evaluate', fn, arg); seen.set(key, v); return v; } catch (e) { if (!lvlFrame()) return seen.get(key) ?? null; throw e; } },
  waitForFunction: (fn, arg, o) => onFrame('waitForFunction', fn, arg, o),
  waitForSelector: (sel, o) => onFrame('waitForSelector', sel, o),
  $: (sel) => onFrame('$', sel), $$: (sel) => onFrame('$$', sel), locator: (sel) => lvlFrame().locator(sel),
};
const CTX = { newPage: async () => P, close: async () => {} };
// a level's own helpers, taken from its play.mjs, and its own straight() run against the frame
const Fn = Object.getPrototypeOf(async function () {}).constructor;
function levelScript(id, i) { const src = fs.readFileSync(path.join(gameDir, 'levels', id, 'play.mjs'), 'utf8').split('\n');
  const a = src.findIndex((l) => /^(let page = null;\s*)?const sleep\b/.test(l)), z = src.findIndex((l, k) => k > a && l.startsWith('try {')); if (a < 0 || z < 0) throw new Error(`cannot read the helpers of ${id}`);
  const helpers = src.slice(a, z).join('\n').replace(/^let page = null;\s*/, '');
  const body = i === 3 ? 'await straight(false, false);' : i === 0 ? 'await straight();' : 'await straight(false);';
  if (!/async function straight\(/.test(helpers)) throw new Error(`${id} has no straight() in its play script`);
  const lout = path.join(out, `L${i}`); fs.mkdirSync(lout, { recursive: true });
  const code = `let n = 0, failed = 0; const log = [], T0 = Date.now();\n${helpers}\n${body}\nconsole.log(log.slice(-3).join(' / '));\nreturn failed;`;
  const make = new Fn('page', 'ctx', 'args', 'out', 'shots', 'URL0', 'b', 'PORT', 'folder', 'here', 'root', 'fs', 'path', 'VW', 'VH', 'run', 'srv', code);
  const lshots = [];
  return { run: () => make(P, CTX, { quick: true }, lout, lshots, `${GAME}`, b, PORT, `concepts/rescue-crew/levels/${id}`, path.join(gameDir, 'levels', id), root, fs, path, VW, VH, RUN, null), shots: lshots }; }

// ---- a finished game opened again: the three choices, then the valley map -------------------------------------------------------------------------------
async function openMap(shot) { await page.goto(GAME); for (let i = 0; i < 1200; i++) { const s = await game(() => ({ cards: !!document.querySelector('.ms-finished .ms-sheet'), up: !!(window.game && window.game.playing < 0 && !window.game.busy && window.game.homeShown > 0) })).catch(() => ({})); if (s.cards) { await sleep(2000);
    const w = await game(() => [...document.querySelectorAll('.ms-finished button')].map((e) => e.textContent.trim())); for (const k of ['Continue Creating', 'Replay Mission', 'My discoveries']) if (!w.some((q) => q.toLowerCase() === k.toLowerCase())) fail(`the three choices have no "${k}" (${w})`); if (shot) await pic(shot);
    const bx = await page.locator('.ms-finished button', { hasText: 'Go to the map' }).first().boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 900); return; } if (s.up) return; await sleep(100); } throw new Error('the game showed neither the three choices nor its valley map'); }

// ---- the creative play at the start of the ending: the invitation, three changes, one photograph and the leave button -----------------------------------
async function creative(quick) { current = '7-command-centre'; await levelReady(current); await sleep(2000); await pic('invitation', 'L7'); await pressText('Start creating', 1500); const cs = () => F(() => ({ steps: centre.steps, phase: centre.phase, up: centre.photoUp }));
  if (!quick) { for (const [sel, n] of [['.tools .mt.col', 2], ['.tools .mt.pic', 0], ['.tools .mt.pic', 8]]) await press(await F(([s, k]) => { const q = document.querySelectorAll(s)[k].getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, [sel, n]), 500);
    const s = await cs(); if (s.steps !== 3) fail(`three changes in the Command Centre are ${s.steps} steps`); await pic('three-changes', 'L7'); await pressText('Crew photograph', 500); for (let i = 0; i < 300 && !(await cs()).up; i++) await sleep(200); await sleep(1500); await pic('photograph', 'L7'); await pressText('Back to my station', 1500); }
  await pressIn('.btn.leave', 800); }

// ---- the closing, played on the record the day made --------------------------------------------------------------------------------------------------
const F = async (fn, arg) => onFrame('evaluate', fn, arg);
const fstep = () => F(() => window.rescue.step).catch(() => null);
async function waitStep(list, ms = 40000) { const want = [].concat(list); const t = Date.now(); while (Date.now() - t < ms) { if (want.includes(await fstep())) return true; await sleep(200); } fail(`the closing waited for ${want.join('|')}, it is ${await fstep()}`); return false; }
const visibleIn = (sel) => onFrame('evaluate', (s) => { const e = [...document.querySelectorAll(s)].filter((x) => { const q = x.getBoundingClientRect(); return q.width > 2 && getComputedStyle(x).visibility !== 'hidden' && !x.closest('[hidden]'); }).pop(); if (!e) return null; const q = e.getBoundingClientRect(); return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; }, sel).catch(() => null);
const byText = (t) => onFrame('evaluate', (w) => { const e = [...document.querySelectorAll('button')].filter((x) => x.textContent.trim() === w && x.offsetParent && !x.disabled).pop(); if (!e) return null; const q = e.getBoundingClientRect(); return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; }, t).catch(() => null);
async function pressIn(sel, wait = 700, ms = 30000) { const t = Date.now(); while (Date.now() - t < ms) { const at = await visibleIn(sel); if (at) { await press(at, wait); return true; } await sleep(200); } fail(`the closing has no ${sel}`); return false; }
async function pressText(w, wait = 900, ms = 30000) { const t = Date.now(); while (Date.now() - t < ms) { const at = await byText(w); if (at) { await press(at, wait); return true; } await sleep(200); } fail(`the closing has no button "${w}"`); return false; }
const ftarget = async (k) => { for (let i = 0; i < 80; i++) { const p = await F((key) => window.rescue && window.rescue.targets[key], k).catch(() => null); if (p) return p; await sleep(100); } throw new Error(`no target ${k} in the closing`); };
const segReady = async (seg) => { current = LEVELS[6]; for (let i = 0; i < 1800; i++) { const f = lvlFrame(); if (f && f.url().includes(`seg=${seg}`)) break; await sleep(100); } const f = await levelReady(LEVELS[6]); if (!f.url().includes(`seg=${seg}`)) fail(`the piece ${seg} did not open`); return f; };
// the reveal over the valley map at 18:00 (T3): no signboard and no button of the map, the postcard and the badge, and the stamp when it was earned
async function playReveal(tag, stamp) { await page.waitForSelector('.ms-sheet', { timeout: 120000 }); await sleep(3500);
  const look = () => game(() => { const vis = (e) => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); return q.width > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
    const sh = document.querySelector('.ms-sheet').getBoundingClientRect(); return { boards: [...document.querySelectorAll('.rc-sign, #corner .btn, .press-corner-btn')].filter(vis).length, out: sh.left < 0 || sh.top < 0 || sh.right > innerWidth || sh.bottom > innerHeight,
      pics: [...document.querySelectorAll('.ms-sheet img')].filter((i) => !i.complete || !i.naturalWidth).length, words: document.body.innerText.replace(/\s+/g, ' '), tray: [...document.querySelectorAll('#tray .btn')].map((e) => e.textContent.trim()), next: document.querySelectorAll('[data-press="next"]').length }; });
  const check = (k, v) => { if (v.boards) fail(`[${k}] ${v.boards} signboards or buttons of the map can be seen`); if (v.out) fail(`[${k}] the sheet goes past the window`); if (v.pics) fail(`[${k}] ${v.pics} pictures did not load`); if (v.next !== 1) fail(`[${k}] ${v.next} next presses`); if (/\bpoints?\b|\b(R|D|B|K|Q|E|W|C)-[a-z]/.test(v.words)) fail(`[${k}] an id or the word points can be read`); };
  const press1 = async (words) => { const l = page.locator('#tray .btn', { hasText: words }).first(); await l.waitFor({ state: 'visible', timeout: 60000 }); const bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 300); };
  let v = await look(); check(tag, v); await pic('reveal', tag); log(`  reveal: ${JSON.stringify(v.tray)} ${v.words.slice(0, 330)}`);
  if (stamp) { if (!v.tray.includes('Go on')) fail(`[${tag}] the stamp was earned and the reveal has no "Go on" (${v.tray})`); else { await press1('Go on'); await sleep(6000); v = await look(); for (let k = 0; k < 6 && !v.next; k++) { await sleep(1000); v = await look(); } check(`${tag} turned`, v); await pic('reveal-turned', tag); log(`  turned: ${v.words.slice(0, 500)}`); if (!/The Rescue Robot/.test(v.words)) fail(`[${tag}] the turned postcard does not show the fact`); } }
  else if (v.tray.includes('Go on') || /stamp/i.test(v.words)) fail(`[${tag}] a stamp is named although it was not earned`);
  await press1('Keep the postcard'); }
const ledger = () => page.evaluate(async () => { const { DISCOVERIES: D } = await import(new URL('./rewards-data.js', location.href).href); const g = (JSON.parse(localStorage.getItem('rescuecrew.discovery.v1') || '{}').got) || {}; return { sum: D.events.reduce((s, e) => s + (g[e.id] ? e.points : 0), 0), missing: D.events.filter((e) => !g[e.id]).map((e) => e.id) }; });
// the whole ending, as the game runs it
async function closing({ skip = false, tag = 'L6' } = {}) {
  const L = await ledger(); log(`  discoveries before the ending: ${JSON.stringify(L)}`); const stamp = L.sum >= 75; await creative(skip);
  await segReady('debrief'); if (await game(() => { const c = document.querySelector('#play .press-corner'); return !!c && getComputedStyle(c).display !== 'none'; })) fail('the round map button shows during the ending');
  await sleep(3000); await pic('arrive', 'L6');
  await pressIn('[data-instruct="hold"]', 900, 20000); await waitStep('book'); await sleep(600); await pic('book', 'L6');
  await press(await ftarget('book'), 1600); await waitStep('debrief'); await sleep(600); await pic('debrief', 'L6');
  await pressText('Day Book notes', 2000); await waitStep('notes'); await pic('notes', 'L6');
  await pressText('Back to the Debrief', 1000); await waitStep('debrief');
  const lead = await onFrame('evaluate', () => [...document.querySelectorAll('.band button')].map((x) => x.textContent.trim()).find((t) => /question/i.test(t)) || null).catch(() => null);
  if (!lead) { fail('the closing offers no questions'); } else await pressText(lead, 1500);
  for (let q = 0; q < 3; q++) {
    const has = await onFrame('waitForSelector', '.dq-q', { timeout: 15000 }).then(() => true).catch(() => false); if (!has) break; await sleep(2200); await pic(`q${q + 1}`, 'L6');
    if (skip && q === 0) { await pressIn('.dq-skip', 2500); break; }
    if (q === 0) { await pressIn('.dq-hint', 900); await pic('q1-hint', 'L6'); await pressIn('.dq-hint', 400); }
    // the way on ("Next question", or "Go on" after the last question) is the band's button marked dq-on, which the questions show once an answer is settled
    const wayOn = () => onFrame('evaluate', () => { const e = [...document.querySelectorAll('.dq-on')].filter((x) => x.offsetParent && !x.disabled).pop(); if (!e) return null; const r = e.getBoundingClientRect(); return { t: e.textContent.trim(), at: [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] }; }).catch(() => null);
    // after another answer the band offers a quiet "Go on" too (the questions never block), so an answer is settled only when the answer Florence meant shows
    const settled = () => onFrame('evaluate', () => { const a = [...document.querySelectorAll('.dq-q')].pop(); return !!(a && a.querySelector('.is-meant')); }).catch(() => false);
    for (let k = 0; k < 3; k++) { if (await settled()) break;
      const ans = await onFrame('evaluate', (k2) => { const a = [...document.querySelectorAll('.dq-q')].pop(); const e = a && a.querySelectorAll('.dq-ans')[k2]; if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, k).catch(() => null);
      if (ans) await press(ans, 2600); }
    await sleep(1500); await pic(`q${q + 1}-answered`, 'L6');
    if (!(await settled())) fail(`question ${q + 1}: no answer settled after three answers`);
    let on = null; for (let w = 0; w < 30 && !on; w++) { on = await wayOn(); if (!on) await sleep(300); }
    if (!on) { fail(`question ${q + 1} offers no way on`); break; }
    log(`  question ${q + 1}: the way on says "${on.t}"`); await press(on.at, 2200); if (on.t !== 'Next question') break; }
  await waitStep('asked'); await sleep(1500); await pic('asked', 'L6'); await pressText('Go on', 500);
  await playReveal(tag === 'L6' ? 'ending' : tag, stamp); await segReady('farewell'); await waitStep('question', 60000); await sleep(1500); await pic('question', 'L6');
  const night = await byText('Say good night'); if (night) await press(night, 1500); else fail('the closing has no "Say good night"');
  // the holds of the good night, then the last button, which goes to the world map
  for (let k = 0; k < 40; k++) { const last = await byText('Go to the world map'); if (last) { await sleep(800); await pic('end', 'L6'); await press(last, 2500); return true; }
    const h = await visibleIn('[data-instruct="hold"]'); if (h) { await pic(`end-hold-${k}`, 'L6'); await press(h, 1200); } else await sleep(500); }
  fail('the closing never offered "Go to the world map"'); return false; }

// ---- opening a level from the valley map, and coming back ------------------------------------------------------------------------------------------
async function fromMap(i, ending = false) {   // ending: signboard 6 before the ending has been seen, which leads to the creative play first
  await homeReady(); await checkHome(`before-${LEVELS[i]}`); await pic(`map-before-${i}`);
  const t = await gameTarget(`sign${i}`); await press(t, 300); current = ending ? '7-command-centre' : LEVELS[i]; const f = await levelReady(current); log(`  ${current} opened from its signboard`); return f; }
async function backHome(i) { // the level's last button, if the level's own path did not press it
  await page.evaluate(() => { if (window.game) window.game.hold = true; }).catch(() => {});   // the glide waits at its mark for the picture (PROUD-PLAN item 19)
  for (let k = 0; k < 80; k++) { const g = await G(); if (g.playing < 0) break; const f = lvlFrame(); const bt = f ? await f.evaluate(() => { const e = [...document.querySelectorAll('#tray .btn.sun')].find((x) => x.textContent.trim() === 'Go on' && x.offsetParent); if (!e) return null; const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }).catch(() => null) : null;
    if (bt) { await pic(`last-button-${i}`); await press(bt, 600); }
    else { const h = f ? await f.evaluate(() => { const e = document.querySelector('[data-instruct="hold"]'); if (!e || !e.offsetParent) return null; const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }).catch(() => null) : null; if (h) await press(h, 800); else await sleep(500); } }
  const g0 = await G(); if (g0.playing >= 0) { fail(`${LEVELS[i]}: the level did not go back to the valley map`); await pic(`stuck-${i}`); return; }
  // the picture of the glide is taken when it has arrived and the level's mark has grown (PROUD-PLAN item 19), then the glide goes on
  let arrived = false; for (let k = 0; k < 160 && !arrived; k++) { arrived = await page.evaluate(() => !!(window.game && window.game.halfway)).catch(() => false); if (!arrived) await sleep(250); }
  if (!arrived) log(`  ${LEVELS[i]}: the glide to its mark was not seen to arrive; the picture is taken as it stands`);
  await sleep(400); await pic(`glide-${i}`); await page.evaluate(() => { if (window.game) window.game.hold = false; }).catch(() => {}); const g = await homeReady(); await sleep(1500);
  if (!g.played.includes(i)) fail(`${LEVELS[i]}: the game did not count the level as played (${g.played})`);
  log(`  finished steps now: ${g.steps}; hour on the map ${g.hour}`); await checkHome(`after-${LEVELS[i]}`); await pic(`map-after-${i}`); }

// ---- the run ---------------------------------------------------------------------------------------------------------------------------------
const store = async () => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const saveState = async (i) => { try { const st = JSON.stringify(await store(), null, 1); fs.writeFileSync(STATE, st); if (i !== undefined) fs.writeFileSync(STATE.replace('.json', `-after-${i}.json`), st); } catch (e) { /* the page has gone */ } };
async function restore(s) { await page.goto(GAME + '?map=0&keep').catch(() => {}); await page.evaluate((st) => { localStorage.clear(); sessionStorage.clear(); for (const [k, v] of Object.entries(st)) localStorage.setItem(k, v); }, s); }
async function playLevel(i) { const id = LEVELS[i]; current = id; let lf = 0;
  if (i === 6) { try { await closing(); } catch (e) { lf++; fail(`${id}: the closing's path stopped: ${e.message.split('\n')[0]}`); await pic(`stopped-${i}`); } }
  else { const L = levelScript(id, i); try { lf = await L.run(); } catch (e) { lf++; fail(`${id}: its own path stopped: ${e.message.split('\n')[0]}`); await pic(`stopped-${i}`); } shots.push(...L.shots); }
  const got = await page.evaluate(() => { try { return Object.keys((JSON.parse(localStorage.getItem('rescuecrew.discovery.v1') || '{}').got) || {}); } catch (e) { return []; } }).catch(() => []);
  if (lf) fail(`${id}: the level's own checks found ${lf} things (see its lines above)`); log(`  discoveries so far: ${got.join(', ') || 'none'}`); await readErrors(id); return lf; }
// the answers of the shared question before a new game
const slip = async (words) => { const l = page.locator('.ms-slip button', { hasText: words }).first(); await l.waitFor({ state: 'visible', timeout: 30000 }); const bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 700); };
// the memory after Crisis Command as it was a moment before the attempt was complete, so that the stamp is worked out again from what is found now; the ending then begins at signboard 6
const notYetComplete = (st, got) => { const at = JSON.parse(st['rescuecrew.attempt.v1'] || '{"n":1}'); st['rescuecrew.attempt.v1'] = JSON.stringify({ n: at.n, complete: false, briefed: true }); delete st['rescuecrew.rewards.v1']; st['rescuecrew.discovery.v1'] = JSON.stringify({ v: 1, got, card: 0, told: 0 }); return st; };
const results = {};
try {
  if (FROM === 0 && !QUESTIONS && !CLOSINGS) { await page.goto(GAME + '?map=0&keep'); await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); }
  else { let st = {}; try { const snap = STATE.replace('.json', `-after-${FROM - 1}.json`); st = JSON.parse(fs.readFileSync(QUESTIONS || CLOSINGS ? STATE.replace('.json', '-after-5.json') : FROM > 0 && fs.existsSync(snap) ? snap : STATE, 'utf8')); } catch (e) { fail('no pictures/state.json: run the earlier levels first'); } await restore(st); }
  for (let i = FROM; i <= TO && !QUESTIONS && !CLOSINGS; i++) { const id = LEVELS[i]; log(`== ${id}`); const t = Date.now();
    if (i === 0) { await page.goto(GAME); current = id;
      const no = page.locator('.sh-offer button', { hasText: 'Rescue Crew' }).first(); await no.waitFor({ state: 'visible', timeout: 90000 }); await sleep(800); await pic('offer'); await no.click();   // the offer of the introduction, to a new player only
      await levelReady(id); log('  a new game opened the opening at its title screen');
      const tb = await lvlFrame().evaluate(() => ({ built: window.rescue.towerBuilt(), step: window.rescue.step })).catch(() => null); log(`  opening: ${JSON.stringify(tb)}`); if (!tb || tb.built || tb.step !== 'title') fail('the opening did not start at its title screen with nothing built behind it'); }
    else if (i === 6) { if (FROM === 6) await page.goto(GAME); }   // Crisis Command led into the ending by itself; opened again, the game goes on with it
    else { await page.goto(GAME); await fromMap(i); }
    await playLevel(i);
    if (i < 5) await backHome(i);
    else if (i === 5) { if (!(await game(() => window.game.mission.isComplete()))) fail('the end of Crisis Command did not complete the attempt'); await saveState(5); if (TO >= 6) { const at = await byText('Go on'); if (at) { await pic('last-button-5'); await press(at, 600); } else if (!/7-command-centre/.test(lvlFrame() ? lvlFrame().url() : '')) fail('Crisis Command has no last button "Go on"'); } }   // the final challenge: its last button leads into the ending
    else { await sleep(2000); const steps = await page.evaluate(() => localStorage.getItem('rescuecrew.game.v1')).catch(() => null); log(`  after the closing: ${page.url().replace(/^.*?\/concepts\//, '')}, steps ${steps}`);
      if (!/world\/index\.html\?from=resc/.test(page.url())) fail(`the closing's last press went to ${page.url()}`);
      const w = await page.evaluate(() => window.world ? { done: window.world.state && window.world.state.done } : null).catch(() => null); log(`  world map: ${JSON.stringify(w)}`);
      if (w && Array.isArray(w.done) && !w.done.includes('resc')) fail('the world map does not show Rescue Crew as finished'); await sleep(3000); await pic('world-map', 'world');
      await openMap('three-choices'); const g = await homeReady(); await sleep(600); await pic('map-at-night'); log(`  coming back from the world map: the valley map at hour ${g.hour}`); if (!(g.hour >= 19)) fail('coming back after the closing did not show the valley map at night'); }
    results[id] = +((Date.now() - t) / 60000).toFixed(1); if (i !== 5) await saveState(i); log(`  ${id} took ${results[id]} minutes`); }
  if (BACK) { log('== back into Triage Desk'); await openMap(); await fromMap(1); await sleep(2500); await pic('back-open', 'L1b');
    const sk = await lvlFrame().evaluate(() => !!document.querySelector('[data-instruct="skip"]')).catch(() => false); log(`  "Skip the instructions" offered: ${sk}`); if (!sk) fail('no "Skip the instructions" on the second visit');
    if (sk) { const at = await visibleIn('[data-instruct="skip"]'); if (at) await press(at, 1500); await pic('back-skipped', 'L1b'); }
    await press(await gameTarget('home'), 800); await homeReady(); await pic('back-map'); const g = await G(); log(`  signboards after going back: ${JSON.stringify(g.signs)}`); }
  if (CARELESS) { log('== careless'); await openMap(); let g = await homeReady(); await pic('careless-map');
    const locked = g.signs.findIndex((s) => s === 'locked'); if (locked > 0) { await press(await gameTarget(`sign${locked}`), 600); const s = (await G()).say; await pic('careless-locked'); log(`  a signboard not open: "${s}"`); if (!/comes first/.test(s)) fail('a signboard that is not open gave no sentence'); }
    if (await game(() => !!window.game.targets()['Start a new game'])) { await press(await gameTarget('Start a new game'), 500); await sleep(900); await pic('careless-ask'); await slip('No, go back'); g = await homeReady(); if (!g.played.length) fail('"No, go back" lost the game'); }
    const nx = g.signs.findIndex((s) => s === 'next' || s === 'played'); const i = nx >= 0 ? nx : 1; const bt = await gameTarget(`sign${i}`); await press(bt, 40); await press(bt, 300); current = LEVELS[i]; await levelReady(LEVELS[i]); await sleep(4000); await pic('careless-in-level');
    const frames = page.frames().filter((f) => /\/levels\//.test(f.url())).length; if (frames !== 1) fail(`a double click on a signboard opened ${frames} levels`);
    if (i !== 0) { await press(await gameTarget('home'), 500); await homeReady(); await pic('careless-map-again'); await checkHome('careless'); }
    // a child who clicked through: nothing found, every question passed over; the ending must be whole, without a stamp and without a word about one
    let st5 = null; try { st5 = JSON.parse(fs.readFileSync(STATE.replace('.json', '-after-5.json'), 'utf8')); } catch (e) { fail('--careless needs pictures/state-after-5.json for its ending'); }
    if (st5) { await restore(notYetComplete(st5, {})); await page.goto(GAME); await fromMap(6, true); await closing({ skip: true, tag: 'careless' }); await sleep(3000); } }
  if (QUESTIONS || CLOSINGS) {
    if (CLOSINGS) await restore(notYetComplete(await store(), { 'triage.ask': 1 }));
    await page.goto(GAME); if (CLOSINGS) await fromMap(6, true); try { await closing({ skip: QUESTIONS, tag: QUESTIONS ? 'questions' : 'closings' }); } catch (e) { fail(`the ending stopped: ${e.message.split('\n')[0]}`); }
    if (CLOSINGS) { await sleep(2500); await openMap(); await homeReady(); await pic('closings-map'); await press(await gameTarget('My discoveries'), 1200); await sleep(3000); await pic('closings-my-discoveries'); { const l = page.locator('#tray .btn', { hasText: 'Back' }).first(), bx = await l.boundingBox(); await press([bx.x + bx.width / 2, bx.y + bx.height / 2], 600); } await homeReady();
      await fromMap(6); await sleep(2500); if (/seg=/.test(lvlFrame().url())) fail('signboard 6 of a finished game does not open the whole closing'); await pic('closings-board-6'); await press(await gameTarget('home'), 800); await homeReady();
      await press(await gameTarget('Start a new game'), 900); await pic('closings-ask'); await slip('Yes, play it again'); current = '0-the-big-snow'; const lf = await levelReady('0-the-big-snow'); await lf.locator('.brief-go').waitFor({ state: 'visible', timeout: 90000 }); await sleep(1200); await pic('closings-new-game');
      const s = await store(); log(`  after "Yes, play it again": ${JSON.stringify(s).slice(0, 700)}`); if (s['rescuecrew.v1'] || (s['rescuecrew.game.v1'] && JSON.parse(s['rescuecrew.game.v1']).length)) fail('the new game kept the record or the finished steps'); if (!JSON.parse(s['rescuecrew.rewards.v1'] || '{}').shown) fail('the new game lost the postcard and the badge');
      const ph = await lf.evaluate(() => window.rescue.phase); if (ph !== 'brief') fail(`the new game does not begin at the briefing card (${ph})`); } }
} catch (e) { fail(`the run stopped: ${e.message.split('\n')[0]}`); await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }
await readErrors('the end');

// ---- the contact sheet: small copies of every picture, in order ---------------------------------------------------------------------------------------
try { const ok = shots.filter((f) => fs.existsSync(f)); const cells = ok.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.relative(out, f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 6 * 330 + 30, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 12px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(6,320px);gap:6px;padding:8px}figure{margin:0}img{width:320px;display:block}figcaption{padding:2px;overflow:hidden;white-space:nowrap}</style><main>${cells}</main>`);
  await sp.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 120000 }).catch(() => {});
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 72, fullPage: true, timeout: 180000 }); console.log('sheet', path.join(out, 'sheet.jpg'), ok.length, 'pictures'); } catch (e) { console.log('no sheet:', e.message); }
await b.close(); if (srv) srv.close();
console.log('minutes per level', JSON.stringify(results)); console.log(`page errors: ${pageErrors}; errors inside the frames: ${frameErrors}; missing files: ${missing.length}; minutes: ${((Date.now() - T0) / 60000).toFixed(1)}`);
console.log(problems.length ? `${problems.length} problems:\n- ${problems.join('\n- ')}` : 'no problems'); process.exit(problems.length ? 1 : 0);
