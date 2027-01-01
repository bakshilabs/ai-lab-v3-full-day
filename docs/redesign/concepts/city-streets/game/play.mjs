// Plays the whole of City Streets through the joined game, with the sample choices that each part's own play.mjs uses, and saves one picture at the start of
// each of the seven steps and one at its end into pictures/play/. It prints the record after every step and at the end, and the number of page errors.
//   node play.mjs                    the whole game at its real speed (the machine draws in software, so this can take two hours)
//   node play.mjs --speed 3          the animations three times as fast, for a quicker check (every part passes "?speed=" on to the kit)
//   node play.mjs --from 4           starts at step 4 with the game's ready-made record of steps 1 to 3 (the page's "?step=4")
//   node play.mjs --from 4 --to 5    plays only steps 4 and 5
//   node play.mjs --out pictures/check   saves the pictures in another folder
//   node play.mjs --most             also keeps, for each step, a picture of the screen with the most things that can be pressed (pictures/revision-dec8/most-buttons/)
// The seven steps are: 1 the opening, 2 Traffic Detective, 3 Build the Bus Network, 4 Redesign the Street, 5 the Shuttle Test, 6 Morning Rush, 7 the closing.
// It serves docs/redesign on port 9768 (--port gives another) and stops that server at the end. It uses the pre-installed Playwright Chromium (do not install Playwright).
// The window is 1280 by 720. Since 7 Dec 2026 the game has no bar above a part (its controls are in the round corner button), so every part fills the window.
// Every press is made with the mouse at the place where the thing is drawn (7 Dec 2026), never by calling click() inside the page, because pressable things now
// move while they wait and a real child presses them with the mouse.
//   node play.mjs --size 1366x768 another window (1280 by 720 unless it is given)
// Since Part 2 (28 Dec 2026) it plays the new order: the offer of Game 0 passed over, "Start", the journey, the briefing card, the seven parts, the invitation, three
// changes in the Street Studio and one walk to school, the debrief, the three questions, the reveal, the farewell and the three choices.
//   careless.mjs plays each part carelessly (random presses, the corner button), and going back into a part from the start screen
// The click sequences were taken from the parts' own play scripts on 30 Nov 2026, without their holds and their pictures in between. If a part's buttons
// are renamed, the step that uses them here stops, says what it was waiting for, saves "failed.jpg", and the script ends.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(here, '../../..'), PRE = fs.existsSync(path.join(root, 'eco-town')) ? '/eco-town' : ''; // SITE_ROOT=<games/ecotown/dist> plays the built site
const args = process.argv.slice(2), opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; };
const SPEED = +opt('--speed', 1) || 1, FROM = Math.max(1, Math.min(7, +opt('--from', 1) || 1)), TO = Math.max(FROM, Math.min(7, +opt('--to', 7) || 7)), out = path.resolve(here, opt('--out', 'pictures/play')), PORT = +opt('--port', 9768), [WIDE, HIGH] = opt('--size', '1280x720').split('x').map(Number), LONG = 900000, BAR = 0;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (process.env.SITE_ROOT && !q.url.startsWith("/api/")) console.log("MISSING FILE", q.url); r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res, rej) => { srv.once('error', rej); srv.listen(PORT, res); });
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: WIDE, height: HIGH + BAR }, deviceScaleFactor: 1 });
let errors = 0, pictures = 0, now = 'the start screen'; p.setDefaultTimeout(LONG);
p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', `(${now})`, e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', `(${now})`, m.text()); } });
// ---- 8 Dec 2026 (owner's revision): a quiet watch in every page and frame. For each screen (known by Florence's first words) it notes how many things that can be
// seen carry the turning outline (data-press="next"), which of them fell back on the plain outline, which extra ones click.js made "wait", and any sign on the
// picture with white words on a pale ground. printWatch() prints the screens with no "next", or more than one, at the end of each step
await p.addInitScript(() => { const W = (window.__rev = { screens: {}, pale: [] }); const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'); };
  setInterval(() => { const say = document.getElementById('say'); if (!say) return; const key = say.textContent.trim().slice(0, 70) || '(no words)'; const nx = [...document.querySelectorAll('[data-press="next"]')].filter(vis);
    const s = (W.screens[key] = W.screens[key] || { min: 99, max: 0, names: [], plain: [], buttons: 0 }); s.min = Math.min(s.min, nx.length); s.max = Math.max(s.max, nx.length);
    for (const e of nx) { const n = (e.textContent || e.className).trim().slice(0, 30) + (e.dataset.pressRing === 'no' ? ' (plain outline)' : ''); if (!s.names.includes(n) && s.names.length < 6) s.names.push(n); }
    s.buttons = Math.max(s.buttons, [...document.querySelectorAll('[data-press="wait"],[data-press="next"]')].filter(vis).length);
    for (const e of document.querySelectorAll('.plate:not(.tap):not(.talk)')) { if (!vis(e)) continue; const cs = getComputedStyle(e), bg = cs.backgroundColor; if (cs.color === 'rgb(255, 255, 255)' && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') { const t = `${e.className}: ${e.textContent.trim().slice(0, 30)} on ${bg}`; if (!W.pale.includes(t) && W.pale.length < 30) W.pale.push(t); } } }, 400); });
const printWatch = async (fr, label) => { try { const w = await fr.evaluate(() => ({ ...window.__rev, note: window.csNext || null })); for (const [k, v] of Object.entries(w.screens)) if (v.max > 1 || (v.max === 0 && k !== '(no words)')) console.log(`  NEXT ${label}: ${v.min === v.max ? v.max : `${v.min} to ${v.max}`} on "${k}"${v.names.length ? ` (${v.names.join('; ')})` : ''}`);
  console.log(`  NEXT ${label}: ${Object.keys(w.screens).length} screens watched; made "wait" because another came first: ${w.note && w.note.demoted.length ? w.note.demoted.join('; ') : 'none'}; plain outline: ${w.note && w.note.plain.length ? w.note.plain.join('; ') : 'none'}`); if (w.pale.length) console.log(`  PALE GROUND ${label}:`, w.pale.join(' | ')); } catch (e) { console.log('  NEXT', label, 'could not be read:', e.message.split('\n')[0]); } };
// ---- 31 Dec 2026 (the engagement round): what the music does through the whole game. The game page notes each thing the music is asked for, and every change of its stage and mood, with the lowest loudness since
// the last line. printMusic() prints them at the end of each step
await p.addInitScript(() => { if (window.parent !== window) return; const N = (window.__tune = []), at = () => `${Math.round(performance.now() / 1000)} s`; let was = '', low = 9; addEventListener('engage:music', (e) => N.push(`${at()} asked ${JSON.stringify(e.detail)}`));
  setInterval(() => { if (!window.game || !window.game.music) return; const m = window.game.music(), q = m.state || {}, k = `${(m.now && (m.now.piece || m.now.name || JSON.stringify(m.now))) || "silence"}, stage ${q.stage}, mood ${q.mood}, layers ${(q.layers || []).join('+') || 'none'}`; if (typeof m.loudness === 'number') low = Math.min(low, m.loudness); if (k !== was) { N.push(`${at()} ${k}, loudness ${m.loudness === null || m.loudness === undefined ? 'none' : m.loudness.toFixed(3)}, lowest since the last line ${low === 9 ? 'none' : low.toFixed(3)}`); was = k; low = 9; } }, 100); });
const printMusic = async () => { for (const l of await p.evaluate(() => window.__tune.splice(0))) console.log('  MUSIC', l); };
// the screen of each step with the most things that can be pressed is kept as a picture in pictures/revision-dec8/ (only with --most)
const MOST = args.includes('--most'), mostDir = path.resolve(here, 'pictures/revision-dec8/most-buttons'); if (MOST) fs.mkdirSync(mostDir, { recursive: true });
let mostStep = -1, mostN = 0, mostBusy = false; const mostTick = async () => { if (!MOST || mostBusy || mostStep < 0 || !F) return; mostBusy = true; try { const n = await F.evaluate(() => [...document.querySelectorAll('[data-press="wait"],[data-press="next"]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'); }).length);
  if (n > mostN) { mostN = n; await p.screenshot({ path: path.join(mostDir, `${mostStep + 1}-${PLAY[mostStep].name}.jpg`), type: 'jpeg', quality: 84, timeout: 180000 }); console.log(`  most-buttons picture of step ${mostStep + 1}: ${n} pressable things`); } } catch (e) { /* the frame is changing */ } mostBusy = false; };
const mostIv = setInterval(mostTick, 2000);
const t0 = Date.now(), mins = () => `${((Date.now() - t0) / 60000).toFixed(1)} min`;
const finish = async (code = 0) => { clearInterval(mostIv); await printWatch(p.mainFrame(), 'the game page'); console.log(`DONE: ${pictures} pictures, ${errors} page errors, ${mins()}`); await b.close(); srv.close(); process.exit(code || (errors ? 1 : 0)); };
const shot = async (name) => { const file = path.join(out, `${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84, timeout: 180000 }); pictures++; console.log(`${name}.jpg`, Math.round(fs.statSync(file).size / 1024), 'KB,', mins()); };
const record = () => p.evaluate(() => window.game.record()), ledger = () => p.evaluate(async () => { const { discoveries } = await import('../../discovery/discovery.js'), { DISCOVERIES } = await import('../district/discoveries.js'), d = discoveries(DISCOVERIES); return `${Math.round(d.share() * 100)}: ${localStorage.getItem(DISCOVERIES.key)}`; });

// ---- the part that is being played: its frame, and the helpers that every step uses --------------------------------------------------------------
let F = null, OFF = [0, BAR];                                             // the frame of the part, and where its top left corner is on the page
const enter = async (i) => { await p.waitForFunction((i) => window.game && window.game.step === i && window.game.frame, i); const el = await p.waitForSelector('#hold iframe'); F = await el.contentFrame(); const box = await el.boundingBox(); OFF = [box.x, box.y]; };
const pause = (ms) => p.waitForTimeout(ms / SPEED + 300);
const until = (fn, arg = null) => F.waitForFunction(fn, arg, { timeout: LONG });
// a button with exactly these words, once it can be pressed and can be seen (the game puts "Play again" out of sight, so that one can never be pressed here)
const has = (t) => until((t) => [...document.querySelectorAll('button')].some((x) => x.textContent === t && !x.disabled && getComputedStyle(x).display !== 'none'), t);
// where a thing is drawn in the frame, once it can be seen and pressed: the middle of its box. text: only a thing with exactly these words
const centre = async (sel, text = null) => (await until(([sel, text]) => { const el = [...document.querySelectorAll(sel)].find((x) => (text === null || x.textContent.trim() === text) && !x.disabled && getComputedStyle(x).display !== 'none' && getComputedStyle(x).visibility !== 'hidden'); if (!el) return null; const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? [r.x + r.width / 2, r.y + r.height / 2] : null; }, [sel, text])).jsonValue();
const click = async (t) => { await has(t); await mouse(await centre('button', t), 80); };
const css = async (sel) => { await mouse(await centre(sel), 80); };
// a click with the mouse at a place that the part gives in its own page: the frame's corner is added
const mouse = async ([x, y], wait = 300) => {  await p.mouse.move(x + OFF[0], y + OFF[1]); await p.waitForTimeout(wait); await p.mouse.down(); await p.mouse.up(); };
// the step is over when the part has told the game that it has ended
const ended = (i) => p.waitForFunction((i) => window.game.ended === i, i);
const canvas = () => document.getElementById('c').getBoundingClientRect();
// a button of the game's own page (not of a part), pressed with the mouse once it can be seen
const pageClick = async (t) => { const q = await (await p.waitForFunction((t) => { const x = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === t && !b.hidden && getComputedStyle(b).display !== 'none' && getComputedStyle(b).visibility !== 'hidden'); if (!x) return null; const r = x.getBoundingClientRect(); return r.width > 2 ? [r.x + r.width / 2, r.y + r.height / 2] : null; }, t)).jsonValue(); await p.mouse.click(q[0], q[1]); };

// ---- the seven steps -------------------------------------------------------------------------------------------------------------------------
const PLAY = [
  // 1 the opening: all six places, the three goals in the order cars, bus, people on foot, and "People cross safely" as the goal to start with
  { name: 'opening', ready: () => until(() => window.part && window.part.G.step !== 'load'), next: 'Go on to Traffic Detective', play: async () => {
    const step = (name) => until((name) => window.part.G.step === name && !window.part.busy, name);
    const tap = async (name, id) => mouse(await F.evaluate(([name, id]) => window.partProject(...window.part.spot(name, id), document.getElementById('c').getBoundingClientRect()), [name, id]), 700);
    await click('Drive into the town'); await step('board'); await pause(1500);
    for (const id of ['school', 'shops', 'hospital', 'work', 'park', 'homes']) { await tap('marker', id); await step('visit'); await pause(2200); await click('Back to the bus'); await step('board'); await pause(800); }
    await click('Next'); await step('box'); await pause(1500);
    for (const [i, goal] of ['cars', 'bus', 'crossing'].entries()) { await tap('card', goal); await pause(900); await click('Try it'); await step('result'); await pause(2200); if (i < 2) { await click(i === 0 ? 'Try another goal' : 'Try the last goal'); await step('box'); await pause(1000); } }
    await click('Go on'); await step('choose'); await pause(1500); await css('[data-goal="crossing"]'); await step('end'); } },
  // 2 Traffic Detective: the five journeys in the order driver, walk to school, nurse, bus rider, van driver, and then cars, vehicles and people
  { name: 'traffic-detective', ready: () => until(() => window.td && window.td.want), play: async () => {
    const want = (w) => until((w) => window.td && window.td.want === w, w), at = (pt) => F.evaluate((pt) => window.trialProject(...pt, document.getElementById('c').getBoundingClientRect()), pt);
    const J = { driver: ['Go with the driver', 3, 1], walker: ['Go with them', 2, 0], nurse: ['Go with the nurse', 3, 1], bus: ['Go with the bus rider', 3, 1], van: ['Go with the van driver', 2, 0] };
    for (const [id, [go, taps, photo]] of Object.entries(J)) { await want('person'); await pause(2500); await mouse(await at(await F.evaluate((id) => window.td.person(id), id)), 150);
      await want('button'); await pause(1500); await click(go);
      for (let k = 0; k < taps; k++) { await want('tap'); await pause(1500); await want('tap'); await mouse(await at(await F.evaluate(() => window.td.point)), 150); await pause(600); }
      await want('button'); await pause(900); await click('See the photographs'); await want('photo'); await p.waitForTimeout(800); await css(`#over .photo[data-photo="${photo}"]`); await pause(600); await click('Put my pin here'); await pause(1200); }
    await want('word'); await pause(2600);
    for (const w of ['cars', 'vehicles', 'people']) { await click(w); await pause(w === 'people' ? 2600 : 1300); await want('word'); await pause(900); }
    await click('Go on'); } },
  // 3 Build the Bus Network: the fast route, then a pin at the far homes, then the hospital pin out, the third morning kept, green, The Clock Tower Line
  { name: 'build-the-network', ready: () => until(() => window.part), play: async () => {
    const tap = async (kind, id) => mouse(await F.evaluate(([kind, id]) => window.part.at(kind, id), [kind, id]), 250);
    await pause(2500); await tap('peg', 'nurse'); await pause(900); await tap('peg', 'pupil1'); await pause(400); await tap('peg', 'far1'); await pause(900); await click('Plan a bus route');
    await pause(900); await click('gets people there fast'); await pause(1200);
    await click('Start the morning'); await has('Line everyone up'); await pause(1200); await tap('peg', 'far1'); await pause(900);
    await click('Line everyone up'); await has('Change the route'); await pause(1200);
    await click('Change the route'); await pause(1800); await tap('stop', 'farHomes'); await pause(1000);
    await click('Start the morning'); await has('Line everyone up'); await pause(1200); await click('Line everyone up'); await has('Keep this morning'); await pause(1200);
    await css('[data-keep="1"]'); await has('Change the route again'); await pause(1200);
    await click('Change the route again'); await pause(1800); await tap('stop', 'hospital'); await pause(1000);
    await click('Start the morning'); await has('Line everyone up'); await pause(1200); await click('Line everyone up'); await has('Keep this morning'); await pause(1200);
    await css('[data-keep="2"]'); await has('This is my bus line'); await pause(1500);
    await click('This is my bus line'); await pause(1500); await click('Green'); await click('The Clock Tower Line'); await pause(900); await click('See your bus'); } },
  // 4 Redesign the Street: the first street, then pavement, trees, two car lanes, a bus lane and pavement; Florence's cleanest air and most people; the child's
  //   own street is kept, the crossing goes in the middle and its lights are yellow. (The part's own script drags the bus lane; here every strip is clicked.)
  { name: 'redesign-the-street', ready: () => until(() => window.part && window.part.state), play: async () => {
    const hit = async (sel, text = null) => { const q = await until(([sel, text]) => { const el = [...document.querySelectorAll(sel)].find((x) => (text === null || x.textContent === text) && !x.disabled && getComputedStyle(x).display !== 'none'); if (!el) return null; const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, [sel, text]); await mouse(await q.jsonValue(), 60); };
    const press = (t) => hit('button', t), tap = async (name, i) => mouse(await F.evaluate(([name, i]) => window.part.project(...window.part.spotOf(name, i)), [name, i]), 60);
    const lay = async (kind, i) => { await hit(`[data-kind="${kind}"]`); await pause(300); await tap('space', i); await pause(900); }, phase = (name) => until((name) => window.part.state.phase === name, name);
    const runIt = async () => { await press('Start the street'); await pause(3600); await phase('result'); await pause(900); };
    await pause(4000); await runIt();
    await press('Change the street'); await pause(2600); await lay('walking', 0); await pause(1500); await lay('trees', 1); await lay('cars', 2); await lay('cars', 3); await lay('bus', 4); await lay('walking', 5); await pause(900); await runIt();
    await press('Ask Florence'); await pause(1800); await press('the air stays cleanest'); await pause(400); await press('Ask Florence'); await phase('laid'); await pause(600); await runIt();
    await press('Ask again'); await pause(600); await press('the most people get through'); await pause(400); await press('Ask Florence'); await phase('laid'); await pause(600); await runIt();
    await press('Keep a street'); await pause(1800); const mine = await F.evaluate(() => window.part.state.runs.slice(-5).findIndex((q) => q.key === 'mine')); await hit(`[data-keep="${mine}"]`); await phase('shelter'); await pause(1500); await tap('shelter', 1); await phase('crossing'); await pause(1500);
    await tap('crossing', 1); await pause(2400); await hit('.sw[data-c="1"]'); await pause(900); await press('Finish the street'); await phase('end'); } },
  // 5 the Shuttle Test: the clear road, six situations set up by hand, five practice sets and retests, two mixed tests, the plate and the first ride
  { name: 'shuttle-test', ready: () => until(() => window.trial && window.trial.cur), play: async () => {
    const tok = async (name) => { await until((name) => [...document.querySelectorAll('button.tok')].some((x) => x.querySelector('span').textContent === name && !x.disabled), name); await mouse(await (await until((name) => { const x = [...document.querySelectorAll('button.tok')].find((q) => q.querySelector('span').textContent === name && !q.disabled); const r = x.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, name)).jsonValue(), 80); };
    const tap = async (name, i = 0, ms = 1100) => { await until((name) => window.trial.cur.live().includes(name), name); await pause(1700);
      await mouse(await F.evaluate(([name, i]) => window.trialProject(...window.trial.cur.spot(name, i), document.getElementById('c').getBoundingClientRect()), [name, i]), 120); await pause(ms); };
    const runIt = async () => { await click('Start the test'); await has('Next'); await pause(700); await click('Next'); };
    const practise = async (set) => { await tok(set); await pause(600); await click('Start the practice'); await has('Choose another practice set'); await pause(1000); };
    const again = async (test) => { await click(`Test again: ${test}`); await has('Next'); await pause(700); await click('Next'); };
    const toBay = async () => { await click('Go to the practice room'); await has('Back to the test chart'); await pause(2500); };
    await pause(2500); await runIt(); await pause(1500);
    await tok('Rain'); await pause(1900); await tap('lever', 0, 1800); await runIt();
    await tok('Roadworks'); await pause(1900); for (const i of [0, 3, 4]) await tap('cone', i, 500); await runIt();
    await tok('Cyclist'); await pause(1900); await tap('side', 1, 700); await runIt();
    await tok('Dog'); await pause(1900); for (let i = 0; i < 3; i++) await tap('crate', 0, 600); await runIt();
    await tok('School crossing'); await pause(1900); await tap('sign', 0, 600); for (let i = 0; i < 3; i++) await tap('kid', 0, 600); await runIt();
    await tok('Darkness'); await pause(1900); await tap('shutter', 0, 900); await tap('shutter', 0, 1100); await runIt();
    await pause(1500); await toBay();
    await practise('Clear road'); await again('Darkness'); await toBay(); await practise('Night'); await again('Darkness'); await toBay(); await practise('Rain'); await again('Rain'); await toBay();
    await practise('Animals'); await again('Dog'); await toBay(); await practise('Children'); await again('School crossing');
    await pause(1500); await click('Build a mixed test'); await pause(800); await tok('Darkness'); await tok('Dog'); await pause(500); await click('Set up this test'); await tap('shutter', 0, 1300); await tap('crate', 0, 900); await runIt();
    await pause(1500); await toBay(); await practise('Animals, rain and night'); await again('Dog in the dark');
    await click('Build a mixed test'); await pause(800); await tok('Rain'); await tok('Cyclist'); await click('Set up this test'); await tap('lever', 0, 1900); await tap('side', 0, 800); await runIt();
    await pause(1500); await click('Put on the label'); await pause(3000); await click('Take the first ride'); } },
  // 6 Morning Rush: the four visits, the stamps, "reach every neighbourhood" and Florence's first change, which is kept; then the three settings at the gate
  { name: 'morning-rush', ready: () => until(() => window.rush && window.rush.step), play: async () => {
    const press = (words) => click(words), sign = async (words) => mouse(await (await until((w) => { const x = [...document.querySelectorAll('.plate.tap')].find((q) => q.textContent.includes(w) && q.style.display !== 'none'); if (!x) return null; const r = x.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, words)).jsonValue(), 80), step = (name) => until((s) => window.rush.step === s, name), rest = (ms) => p.waitForTimeout(ms);
    await rest(4000); await press('Start Monday morning'); await step('look'); await rest(1500);
    for (const words of ['The school', 'Cross Street', 'The hospital', 'The far homes']) { await sign(words); await rest(3500 / SPEED + 2500); await press('Back up high'); await step('look'); await rest(800); }
    await press('I have looked'); await rest(1200); for (const [row, kind] of [[0, 'happy'], [1, 'change'], [2, 'happy'], [3, 'change']]) await css(`.stamp[data-row="${row}"][data-kind="${kind}"]`);
    await rest(800); await press('I have stamped all four'); await rest(1200); await mouse(await centre('.word', 'everyone reach a bus'), 80); await rest(1500);
    await css('.over .card:nth-child(1) button'); await has('Start the second Monday'); await rest(1500); await press('Start the second Monday');
    await step('compare'); await rest(1500); await press('Keep the change'); await step('friday'); await rest(5000); await press('Open the gate'); await step('fridayEnd'); await rest(1500); await press('Get ready for Saturday');
    await rest(3500 / SPEED + 2500); await sign('Timetable sign'); await rest(700); await sign('Timetable sign'); await rest(1200); await sign('Barriers'); await rest(1500); await sign('Shuttle sign'); await rest(700); await sign('Shuttle sign'); await rest(1200);
    await press('Open the gate on Saturday'); await step('saturdayEnd'); await rest(1500); await press('See the two nights'); await rest(1500); await css('.sw[data-c="1"]'); await rest(1500); await press('Finish'); } },
  // 7 the closing: safe crossings, clean air and reaching the hospital go up on the bridge
  { name: 'closing', ready: () => until(() => window.part && window.part.G.step !== 'load'), play: async () => {
    const step = (name) => until((name) => window.part.G.step === name && !window.part.busy, name);
    const tap = async (name, id) => mouse(await F.evaluate(([name, id]) => window.partProject(...window.part.spot(name, id), document.getElementById('c').getBoundingClientRect()), [name, id]), 700);
    console.log('  the closing built the district at better =', await F.evaluate(() => window.part.better));
    await pause(2500); await click('Look at the street'); await step('street'); await pause(1800); await click('Next');
    await step('goals'); await pause(1500); for (const id of ['safe', 'air', 'hospital']) { await tap('goal', id); await pause(900); }
    await click('Put these goals on the bridge'); await step('set'); } },
];

// ---- the ending, from the goals on the bridge to the three choices (PART-2-PLAN.md, sections 7 and 8) --------------------------------------------------
const theFrame = async (has) => { await p.waitForFunction((has) => { const f = document.querySelector('#hold iframe'); return f && f.src.includes(has); }, has); const el = await p.waitForSelector('#hold iframe'); F = await el.contentFrame(); const box = await el.boundingBox(); OFF = [box.x, box.y]; };
async function ending() { now = 'the ending'; await click('Go on'); await theFrame('street-studio'); await until(() => window.studio && document.querySelector('.ms-inviting')); await pause(2500); await shot('8a-the-invitation');
  await click('Start creating'); await until(() => window.studio.S.ready); await pause(3000); await shot('8b-the-street-studio');
  const at = async (name, i) => mouse(await F.evaluate(([a, i]) => window.studio.project(...window.studio.at(a, i)), [name, i]), 120);
  await css('[data-tab="extras"]'); await css('[data-tool="bench"]'); await at('spot', 1); await css('[data-tool="tub"]'); await at('spot', 3); await css('[data-tool="bunting"]'); await at('bunting', 1); await pause(1500); await shot('8c-three-changes');
  await css('[data-act="walk"]'); await until(() => window.studio.S.p && window.studio.S.p.x > -36); await shot('8d-the-walk-to-school'); await until(() => window.studio.S.mode === 'build'); await pause(800); await css('[data-act="leave"]');
  await theFrame('seg=debrief'); await until(() => window.part && window.part.G.step === 'debrief'); await pause(2500); await shot('9a-the-mission-debrief'); await click("Florence's three questions");
  for (const [k, right] of [[1, 2], [2, 0], [3, 1]]) /* the answers Florence is looking for since 10 Dec 2026 (../QUIZ-RETHINK.md) */ { await until((k) => window.part.G.step === `q${k}`, k); await pause(1500); await shot(`9b-question-${k}`); await css(`.dq-q .dq-ans:nth-child(${right + 1})`); await pause(1500); await click(k < 3 ? 'Next question' : 'Go on'); }
  await until(() => window.part.G.step === 'asked'); await pause(1200); await shot('9c-after-the-questions'); await click('Go on');
  await p.waitForSelector('.ms-reveal'); await p.waitForTimeout(5000); await shot('9d-the-postcard-and-the-badge'); const stamped = await p.evaluate(() => window.game.mission.stamped()); console.log('  the stamp:', stamped);
  if (stamped) { await pageClick('Go on'); await p.waitForSelector('.ms-turn.over'); await p.waitForTimeout(4000); await shot('9e-the-fact'); }
  await p.waitForSelector('#tray .btn.next'); await pageClick(await p.evaluate(() => document.querySelector('#tray .btn.next').textContent.trim()));
  await theFrame('seg=farewell'); await until(() => window.part && window.part.G.step === 'open'); await pause(3000); await shot('9f-the-farewell'); await has('Back to the start screen'); await pause(600); await shot('9g-the-end-of-the-farewell'); await click('Back to the start screen');
  await p.waitForFunction(() => window.game.choices && window.game.step === -1); await p.waitForTimeout(6000); await shot('9h-the-three-choices'); }

try {
  const base = `http://localhost:${PORT}${PRE}/concepts/city-streets/game/index.html?fx=on&speed=${SPEED}`;
  if (FROM === 1) { await p.goto(base); await p.waitForFunction(() => window.game && window.game.home); await p.waitForTimeout(8000); { const q = await (await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Go to City Streets'); if (!x) return null; const r = x.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })).jsonValue(); await shot('0-the-offer'); await p.mouse.click(q[0], q[1]); } await p.waitForTimeout(3000); await shot('0-start-screen'); await pageClick('Start');
    now = 'the journey'; await p.waitForFunction(() => window.game.journey, null, { timeout: LONG }); const jf = await (await p.waitForSelector('#hold iframe')).contentFrame(); await jf.waitForSelector('button:text-is("Set off for City Streets")', { timeout: LONG }); await p.waitForTimeout(6000); await shot('0b-the-journey-map');
    { const q = await (await jf.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find((b) => b.textContent === 'Set off for City Streets'); const r = x.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })).jsonValue(); const fb = await (await p.$('#hold iframe')).boundingBox(); await p.mouse.click(q[0] + fb.x, q[1] + fb.y); } console.log('  the journey has set off'); await p.waitForSelector('.brief-go'); await p.waitForTimeout(3000); await shot('0c-the-briefing'); { const q = await p.locator('.brief-go').boundingBox(); await p.mouse.click(q.x + q.width / 2, q.y + q.height / 2); } await p.waitForFunction(() => !window.game.journey && window.game.step === 0 && document.querySelectorAll('#hold iframe').length === 1, null, { timeout: LONG }); console.log('  the journey has handed over to part 1,', mins()); }
  else await p.goto(`${base}&step=${FROM}`);
  for (let i = FROM - 1; i < TO; i++) { const S = PLAY[i], tag = `${i + 1}`; now = `step ${tag}, ${S.name}`; console.log(`STEP ${tag}: ${S.name}, ${mins()}`);
    await enter(i); mostStep = i; mostN = 0; await S.ready(); await p.waitForTimeout(6000); console.log('  the record as the step begins:', await record()); await shot(`${tag}a-${S.name}-start`);
    await S.play(); await ended(i); await pause(2500); await shot(`${tag}b-${S.name}-end`); console.log('  the record as the step ends:', await record()); console.log('  the discoveries:', await ledger());
    await printMusic(); await printWatch(F, `step ${tag}`); mostStep = -1;
    console.log('  buttons on the last screen:', await F.evaluate(() => [...document.querySelectorAll('button')].filter((x) => getComputedStyle(x).display !== 'none').map((x) => x.textContent).join(' | ')));
    if (i < 6 && i + 1 < TO) await click(S.next || 'Go on to the next part'); }
  if (TO === 7) { await ending(); await printMusic(); }
  console.log('THE RECORD AT THE END:', await record()); console.log('THE DISCOVERIES AT THE END:', await ledger()); console.log('THE REWARDS:', await p.evaluate(() => localStorage.getItem('citystreets.rewards.v1'))); await finish();
} catch (e) { errors++; console.log('FAILED in', now, '-', e.message.split('\n')[0]); try { await shot('failed'); console.log('  the record:', await record()); } catch (x) { /* no picture */ } await finish(1); }
