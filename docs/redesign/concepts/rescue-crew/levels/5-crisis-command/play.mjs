// Plays Crisis Command by its sample path (BRIEF.md, "The sample path for play.mjs") and saves a numbered picture of every step into a new folder
// pictures/<run>/, with a contact sheet. Things are clicked with the mouse at the places the level publishes on window.rescue.targets; the band's
// buttons are pressed by their instruction marks or their words. Run it by its full path:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=r1
//   options: --size=1366x768   --second (play again; the second time skips the instructions)   --at=<step>[,<step>...] (single pictures)
//            --port=9970   --clock (only the proofs of the running clock)   --noclock (leave those proofs out)
// The clock runs by itself (PART-2-PLAN.md section 5). The sample path is played with the clock running, but with quarters of 40 minutes, because a
// machine without a graphics card needs far more than 120 seconds for its clicks and pictures. clockProof() then proves with the real 120 seconds
// that a quarter passes by itself, and that an open slip closes without an answer, and that "Pause" holds the time.
// Besides the rules' checks it takes an answer back from the spike and
// gives it again, takes a picture of the discovery slip at each of the three awards, checks the three count cards against day.js, and prints the
// counts, the discoveries and the record. It serves docs/redesign on port 8911 (or uses the server that is already there).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const PORT = +((process.argv.find((a) => a.startsWith('--port=')) || '=8911').split('=')[1]), folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
let srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('error', () => { srv = null; res(); }); srv.listen(PORT, res); });
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const s = a.replace(/^--/, ''), i = s.indexOf('='); return i < 0 ? [s, true] : [s.slice(0, i), s.slice(i + 1)]; }));
const [VW, VH] = (args.size || '1280x720').split('x').map(Number), run = args.run || `run-${Date.now()}`;
const out = path.join(here, 'pictures', run); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: VW, height: VH } });
let n = 0, failed = 0; const log = [], T0 = Date.now(); const shots = [];
const page = await ctx.newPage(); page.setDefaultTimeout(180000); page.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', e.message, (e.stack || '').split('\n')[1] || ''); }); page.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 300)); });
const sleep = (ms) => page.waitForTimeout(ms);
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84, timeout: 240000 }); shots.push(f); await check(name); log.push(`${((Date.now() - T0) / 1000).toFixed(1)}s ${name}`); }
async function check(name) { const r = await page.evaluate(() => { const vis = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]') && getComputedStyle(e).display !== 'none'; };
    const nx = [...document.querySelectorAll('.pc-next')].filter(vis);
    const text = document.body.innerText; const bad = ['points', 'score', 'trial', 'placeholder', 'lens', 'solution', 'smoke'].filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    const slipE = document.querySelector('.disc-slip'); let covers = [];
    if (slipE && vis(slipE)) { const s = slipE.getBoundingClientRect(); const hit = (e) => { const q = e.getBoundingClientRect(); return q.width > 2 && q.left < s.right && q.right > s.left && q.top < s.bottom && q.bottom > s.top; };
      covers = [...document.querySelectorAll('button, .rc-openable')].filter((e) => vis(e) && !e.closest('.disc-slip, .disc-glass, .band') && hit(e)).map((e) => e.getAttribute('aria-label') || e.className || e.tagName); }
    // no two parts of the layer lie over each other
    const parts = ['.cc-row', '.cc-big', '.cc-panel', '.cc-bubble', '.cc-cards', '.cc-marks', '.cc-sheet', '.cc-tries', '.cc-quarter'];
    const boxes = parts.flatMap((sel) => [...document.querySelectorAll(sel)].filter(vis).map((e) => ({ sel, e, r: e.getBoundingClientRect() })));
    const ov = (a, c) => a.r.left < c.r.right - 3 && a.r.right > c.r.left + 3 && a.r.top < c.r.bottom - 3 && a.r.bottom > c.r.top + 3; const clash = [];
    for (let i = 0; i < boxes.length; i++) for (let k = i + 1; k < boxes.length; k++) { const a = boxes[i], c = boxes[k]; if (a.e.contains(c.e) || c.e.contains(a.e)) continue; if (ov(a, c)) clash.push(`${a.sel} over ${c.sel}`); }
    // the papers and buttons of the row do not run out of the picture
    const view = document.getElementById('view').getBoundingClientRect(); const outside = [...document.querySelectorAll('.cc-row > *, .cc-panel button, .cc-bubble button, .cc-quarter, .cc-plate')].filter(vis).filter((e) => { const q = e.getBoundingClientRect(); return q.left < view.left - 1 || q.right > view.right + 1 || q.top < view.top - 1 || q.bottom > view.bottom + 1; }).map((e) => e.className);
    const say = document.getElementById('say').innerText.trim(), bub = window.rescue.bubble();
    return { next: nx.map((e) => e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30) || e.className), bad, covers, clash: [...new Set(clash)], outside, say: say || (bub ? `(bubble) ${bub}` : ''), step: window.rescue.step, clock: window.rescue.clock() }; });
  if (r.next.length > 1) { console.log(`  [${name}] MORE THAN ONE next press:`, r.next); failed++; }
  if (r.bad.length) { console.log(`  [${name}] forbidden words:`, r.bad); failed++; }
  if (r.covers.length) { console.log(`  [${name}] the slip covers`, r.covers); failed++; }
  if (r.clash.length) { console.log(`  [${name}] overlaps:`, r.clash); failed++; }
  if (r.outside.length) { console.log(`  [${name}] outside the picture:`, r.outside); failed++; }
  if (!r.say) console.log(`  [${name}] nobody is speaking`);
  console.log(`  ${name}: step=${r.step} clock=${r.clock} next=${JSON.stringify(r.next)} say="${r.say.slice(0, 110)}"`); }
const target = async (k, tries = 80) => { for (let i = 0; i < tries; i++) { const p = await page.evaluate((key) => window.rescue && window.rescue.targets[key], k); if (p) return p; await sleep(100); } throw new Error(`no target ${k}`); };
async function clickAt(k, wait = 450) { const [x, y] = await target(k); await page.mouse.move(x, y, { steps: 4 }); await sleep(60); await page.mouse.down(); await sleep(50); await page.mouse.up(); await sleep(wait); }
async function band(sel, wait = 450) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 180000 }); await l.click({ force: true }); await sleep(wait); }
const bandText = (t, wait) => band(`.band button:has-text("${t}")`, wait);
const step = () => page.evaluate(() => window.rescue.step);
async function waitStep(list, ms = 40000) { const want = [].concat(list); const t = Date.now(); while (Date.now() - t < Math.max(ms, 180000)) /* a busy machine is slow */  { if (want.includes(await step())) return; await sleep(200); } console.log(`  waited for step ${want.join('|')}, it is ${await step()}`); failed++; }
const R = (fn, a) => page.evaluate(fn, a);
const info = () => page.evaluate(() => ({ step: window.rescue.step, counts: window.rescue.counts, record: window.rescue.record(), got: window.discovery ? window.discovery.got() : [], result: window.rescue.result() }));
const got = () => page.evaluate(() => (window.discovery ? window.discovery.got() : []));
async function slipShot(id) { for (let i = 0; i < 900; i++) { if ((await got()).includes(id)) break; await sleep(100); } if (!(await got()).includes(id)) { console.log(`  discovery ${id} was NOT awarded`); failed++; } await sleep(700); await shot(`slip-${id.split('.')[1]}`); }
async function waitHold() { for (let i = 0; i < 900 && !(await page.locator('[data-instruct="hold"]').count()); i++) await sleep(200); }
const hold = async (wait = 700) => { await waitHold(); await band('[data-instruct="hold"]', wait); };
const expect = (what, ok, detail = '') => { if (!ok) { console.log(`  NOT AS EXPECTED: ${what} ${detail}`); failed++; } else console.log(`  ok: ${what}`); };

// into a room by its door plate, and back to the whole station
let inRoom = null;
async function room(r) { if (inRoom === r) return; if (inRoom) await back(); await clickAt(`plate:${r}`, 1500); await waitStep('room'); inRoom = r; }
async function back() { await band('.cc-back', 1500); await waitStep(['station', 'last']); inRoom = null; }
// one answer to one slip: the clip, then "Go ahead", "Look first" or "Change it" and one of the person's choices
async function answer(r, k, kind, choice = null, name = null) { await room(r); await clickAt(`clip:${k}`, 700); if (name) await shot(`${name}-slip`);
  await clickAt(`ans:${kind}`, choice == null ? 900 : 700); if (choice != null) { if (name) await shot(`${name}-change`); await clickAt(`choice:${choice}`, 900); } if (name) await shot(`${name}-spike`); }
// a quarter of an hour passes; at 16:15 the held sentence about the barrier
async function quarter(name, repeat = false) { if (inRoom) await back(); await clickAt('quarter', 400); if (name) { await sleep(repeat ? 600 : 1500); await shot(`${name}-passing`); }
  await waitStep(['station', 'last', 'quarter-1615'], 20000); if ((await step()) === 'quarter-1615') { await waitHold(); await sleep(300); await shot('barrier'); await band('[data-instruct="hold"]', 800); await waitStep(['station']); } }

async function evening(first) {
  // 15:30: a in the Call Room, b in the bays
  if (first) { await room('call'); await shot('room-call'); await clickAt('clip:a', 700); await shot('slip-a');
    await clickAt('slipwords', 700); await shot('source-a'); await clickAt('slipwords', 400);
    await clickAt('ans:go', 900); await shot('a-spike'); await back(); await shot('station-after-a');
    await room('bays'); await shot('room-bays'); await clickAt('clip:b', 700); await clickAt('ans:go', 900); await shot('b-spike');
    await clickAt('spike:b', 800); await shot('b-taken-back'); expect('the answer to b was taken back', (await R(() => window.rescue.answers().b)) === '');
    await clickAt('clip:b', 700); await clickAt('ans:go', 900); await shot('bays-answered'); await back(); await shot('quarter');
    await quarter('q1');
  } else { await answer('call', 'a', 'go'); await answer('bays', 'b', 'go'); await quarter(null, true); }
  // 15:45: c on the drone deck, d in the Map Room
  if (first) { await answer('deck', 'c', 'go', null, 'c'); await answer('map', 'd', 'go', null, 'd'); await quarter('q2'); }
  else { await answer('deck', 'c', 'look', null, 'c-look'); await answer('map', 'd', 'go'); await back(); await quarter(null, true); }
  // 16:00: e in the Call Room (Sam's note, then the truck crew), f in the bays
  if (first) { await room('call'); await clickAt('clip:e', 700); await shot('e-slip'); await clickAt('tok:e.0', 900); await slipShot('command.note'); await shot('e-note');
    await clickAt('ans:change', 800); await shot('e-change'); await clickAt('choice:0', 900); await shot('e-spike');
    await answer('bays', 'f', 'go'); await quarter('q3'); }
  else { await answer('deck', 'c', 'change', 0, 'c-back'); await answer('call', 'e', 'change', 0); await answer('bays', 'f', 'go'); await quarter(null, true); }
  // 16:15: g in the Map Room (the barrier first, then Mill Lane), h on the deck
  if (first) { await room('map'); await shot('room-map'); await clickAt('ring:barrier', 900); await slipShot('command.changed'); await clickAt('clip:g', 700); await shot('g-slip');
    await clickAt('ans:change', 800); await shot('g-change'); await clickAt('choice:0', 900); await answer('deck', 'h', 'go', null, 'h'); await quarter('q4'); }
  else { await answer('map', 'g', 'change', 0); await answer('deck', 'h', 'go'); await quarter(null, true); }
  // 16:30: i in the Call Room (tomorrow), j in the bays
  await answer('call', 'i', 'change', 0, first ? 'i' : null); await answer('bays', 'j', 'go', null, first ? 'j' : null); await quarter(first ? 'q5' : null, !first);
  // 16:45: k in the Map Room (Look first), l on the deck
  await answer('map', 'k', 'look', null, first ? 'k' : null); await answer('deck', 'l', 'go', null, first ? 'l' : null); await quarter(first ? 'q6' : null, !first);
  // 17:00: the look at Brook House has come back; "No search"
  if (first) await shot('last-flag');
  await room('map'); if (first) await shot('k-back'); await clickAt('clip:k', 700); if (first) await shot('k-back-slip'); await clickAt('ans:change', 700); await clickAt('choice:0', 900); await back();
  if (first) await shot('last');
  await clickAt('quarter', 900); await waitStep(['tower', 'result'], 6000); await sleep(first ? 2500 : 1500); if (first) await shot('tower');
  await waitStep('result', 30000); await sleep(first ? 3000 : 2000); if (first) await shot('result-places');
  await waitHold(); await sleep(600); await shot(first ? 'result' : 'result-again');
}

// the three proofs of the running clock, each on a page of its own that has seen the instructions
async function clockProof() {
  const now = () => R(() => ({ clock: window.rescue.clock(), step: window.rescue.step, q: window.rescue.state.q, sec: window.rescue.state.sec, room: window.rescue.state.room, open: window.rescue.state.open, say: window.rescue.florence(), a: window.rescue.answers(), panel: !document.querySelector('.cc-panel').hidden, off: document.querySelectorAll('[data-press]:not(.cc-pause)').length }));
  const until = async (fn, ms) => { const t = Date.now(); let v = await now(); while (!fn(v) && Date.now() - t < ms) { await sleep(150); v = await now(); } return v; };
  // 1: nothing is pressed
  await page.goto(`${URL0}?at=station`); await waitStep('station'); const t0 = Date.now(), len = await R(() => window.rescue.quarterLen()); let v = await until((x) => x.sec > 0, 60000);
  v = await until((x) => x.clock >= '15:43', 300000); expect('at 15:43 Florence says that the quarter is nearly over', v.clock === '15:43' && /nearly over/.test(v.say), JSON.stringify(v));
  const p0 = Date.now(); await R(() => { window.rescue.state.paused = true; }); await shot('clock-nearly-over'); await R(() => { window.rescue.state.paused = false; }); const held = Date.now() - p0;   // the time stands still while the picture is made
 
  v = await until((x) => x.step === 'passing', 300000); const took = (Date.now() - t0 - held) / 1000; await R(() => window.rescue.setQuarter(1e6)); /* the next quarter waits: on a slow machine a picture can take longer than a quarter */ expect('a quarter passes by itself, with its sentence', v.step === 'passing' && /has passed/.test(v.say), JSON.stringify(v)); await shot('clock-passes');
  v = await until((x) => x.q === 1 && x.step === 'station', 120000); expect(`a quarter of ${len} seconds took ${took.toFixed(0)} seconds and led to 15:45, and nothing was answered`, len === 120 && took >= 110 && v.q === 1 && !v.a.a && !v.a.b, JSON.stringify(v)); await shot('clock-next-quarter');
  // 2: a slip lies open
  await page.goto(`${URL0}?at=slip-a`); await waitStep('slip'); v = await now(); expect('the slip is open', v.open === 'a' && v.panel, JSON.stringify(v)); await R(() => window.rescue.setQuarter(45)); await sleep(1500); await shot('clock-slip-open');
  v = await until((x) => x.step === 'passing', 300000); expect('when the quarter is up the open slip closes without an answer and the whole station shows', v.step === 'passing' && !v.open && !v.panel && !v.room && !v.a.a, JSON.stringify(v)); expect('Florence says that the slip has no answer yet', /has passed/.test(v.say) && /has no answer yet/.test(v.say), v.say);
  // the two sentences wait for "Next", the clock stands still and the doors stay grey (game/PROUD-PLAN.md, "Small faults", item 3)
  v = await until((x) => x.step === 'quarter-cut' && x.q === 1, 120000); await waitHold(); await sleep(400); v = await now(); expect('both sentences wait for "Next" at 15:45', v.step === 'quarter-cut' && v.clock === '15:45' && /has passed/.test(v.say) && /has no answer yet/.test(v.say), JSON.stringify(v)); await shot('clock-cut-held');
  { await sleep(10000); const z = await now(); expect('the clock stood still for ten seconds, and the doors are grey', z.sec === v.sec && z.clock === v.clock && z.step === 'quarter-cut' && await R(() => !!document.querySelector('.cc-passing')), JSON.stringify(z)); } await band('[data-instruct="hold"]', 900);
  v = await until((x) => x.q === 1 && x.step === 'station', 120000); expect('the slip waits on its clip', v.q === 1 && !v.a.a, JSON.stringify(v));
  // the clock in the room's own picture, with a slip open: the Map Room at 16:15 and amber, the bays at 15:30, and the whole station (item 2)
  for (const at of ['slip-g', 'slip-b']) { await page.goto(`${URL0}?at=${at}`); await waitStep('slip'); await R(() => window.rescue.setQuarter(1e6)); await sleep(1500); await shot(`clock-room-${at}`);
    if (at === 'slip-g') { await R(() => { window.rescue.setQuarter(1200); window.rescue.state.sec = 1060; }); await sleep(1500); await shot('clock-room-slip-g-amber'); } }
  await page.goto(`${URL0}?at=station&clock=off`); await waitStep('station'); await sleep(1500); await shot('clock-whole-station');
  // 3: "Pause", on the whole station and in a room
  await page.goto(`${URL0}?at=station`); await waitStep('station'); await until((x) => x.clock >= '15:31', 90000);
  for (const place of ['station', 'room']) { if (place === 'room') { await clickAt('plate:call', 1500); await waitStep('room'); }
    await clickAt('pause', 500); const a = await now(); await sleep(place === 'room' ? 10000 : 20000); const z = await now(); expect(`"Pause" held the clock (${place})`, a.sec === z.sec && a.clock === z.clock, `${a.clock} ${a.sec} ${z.clock} ${z.sec}`); await shot(`clock-paused-${place}`); expect(`the band says only that the time stands still (${place})`, z.say.trim() === 'The time is standing still. Click “Carry on” when you want to go on.', z.say);
    if (place === 'room') { const [x, y] = await target('clip:a'); await page.mouse.click(x, y); await sleep(600); expect('nothing opens while it is paused', (await now()).step === 'room'); }
    await clickAt('pause', 500); const y2 = await until((q) => q.sec > z.sec, 20000); expect(`"Carry on" lets it run again (${place})`, y2.sec > z.sec); } }

async function straight(second = false) {
  await page.goto(URL0); await sleep(2500); await R(() => window.rescue.setQuarter(2400)); await shot('start-1');
  if (second) { const skip = await page.locator('[data-instruct="skip"]').count(); console.log(`  second play: "Skip the instructions" ${skip ? 'is offered' : 'is NOT offered'}`); if (!skip) failed++; await band('[data-instruct="skip"]', 1000); await shot('second-station'); const f = await info(); return f; }
  await band('[data-instruct="next"]', 600); await shot('start-2'); await band('[data-instruct="next"]', 600); await shot('start-3'); await band('[data-instruct="next"]', 600); await shot('start-4'); await band('[data-instruct="next"]', 600); await shot('start-5'); expect('the last page says that the clocks run by themselves', /run by themselves/.test(await R(() => window.rescue.florence())));
  await band('[data-instruct="last"], [data-instruct="next"]', 800); await waitStep('station', 8000); await shot('station');
  // a click on the snow that does nothing
  await clickAt('snow', 500); await shot('w10');
  await evening(true);
  const res = await R(() => ({ cards: window.rescue.cards(), result: window.rescue.result() }));
  expect('the first evening: 10 on time, 1 late, 1 wrong, Pop at 16:30', res.result && res.result.onTime === 10 && res.result.late === 1 && res.result.wrong === 1 && res.result.pop === '16:30', JSON.stringify(res));
  expect('the cards say the same', /10 calls got help in time\./.test(res.cards) && /\b1 call was late\./.test(res.cards) && /\b1 crew went where it was not needed\./.test(res.cards), res.cards);
  await band('[data-instruct="hold"]', 900); await waitStep('marks'); await sleep(800); await shot('marks');
  await clickAt('place:c', 900); await shot('inspect-snowman'); await clickAt('place:e', 900); await shot('inspect-pop');
  await band('.cc-logb', 900); await shot('log');
  await bandText('Run the evening again', 1500); await waitHold(); await sleep(1200); await shot('again'); await band('[data-instruct="hold"]', 900); await waitStep('station'); await shot('again-station');
  await evening(false);
  const res2 = await R(() => window.rescue.result());
  expect('the second evening: 12 on time, none late, none wrong', res2 && res2.onTime === 12 && res2.late === 0 && res2.wrong === 0, JSON.stringify(res2));
  await slipShot('command.evening');
  await band('[data-instruct="hold"]', 900); await waitStep('marks'); await sleep(800); await shot('marks-again');
  await clickAt('try:0', 900); await shot('first-try'); await clickAt('try:1', 900);
  await bandText('Finish', 1500); await waitHold(); await sleep(1500); await shot('end-ife'); await band('[data-instruct="hold"]', 900);
  await waitHold(); await shot('end-florence'); await band('[data-instruct="hold"]', 900); await waitHold(); await shot('end-hill'); await band('[data-instruct="hold"]', 900); await sleep(600); await shot('end');
  const f = await info(); console.log('  step', f.step, 'counts', JSON.stringify(f.counts)); console.log('  discoveries', f.got.join(', ')); console.log('  record', JSON.stringify(f.record)); return f;
}

const LONG = ['tower', 'result', 'marks', 'inspect', 'log', 'again', 'end', 'passing', 'quarter-1615', 'look-back'];
try {
  if (args.at) { for (const at of String(args.at).split(',')) { const p2 = await ctx.newPage(); p2.on('pageerror', (e) => { failed++; console.log('PAGE ERROR', at, e.stack); });
    await p2.goto(`${URL0}?at=${at}&clock=off`); await p2.waitForTimeout(LONG.includes(at) ? 14000 : 6000); const f = path.join(out, `${at}.jpg`); await p2.screenshot({ path: f, type: 'jpeg', quality: 84 }); shots.push(f); console.log(at, 'saved', await p2.evaluate(() => `${window.rescue.step} ${window.rescue.clock()}`)); await p2.close(); } }
  else if (args.clock) await clockProof();
  else { await page.goto(URL0); await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* nothing kept */ } });
    const first = await straight(false); expect('the three discoveries came in the order note, changed, evening', first.got.filter((g) => g.startsWith('command.')).join() === 'command.note,command.changed,command.evening', first.got.join());
    if (args.second) { await straight(true); } if (!args.noclock) await clockProof(); }
  console.log(log.join('\n'));
} catch (e) { console.log('FAILED', e.message); failed++; await page.screenshot({ path: path.join(out, 'failed.jpg') }).catch(() => {}); shots.push(path.join(out, 'failed.jpg')); }
try {
  const cells = shots.filter((f) => fs.existsSync(f)).map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 5 * 390 + 60, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(5,380px);gap:10px;padding:10px}figure{margin:0}img{width:380px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg'), shots.length, 'pictures');
} finally { await b.close(); if (srv) srv.close(); }
console.log(failed ? `${failed} problems` : 'no problems'); process.exit(failed ? 1 : 0);
