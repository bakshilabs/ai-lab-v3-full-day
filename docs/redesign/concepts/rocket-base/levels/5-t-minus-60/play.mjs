// T-Minus 60: plays the level with the mouse, as BRIEF.md "The sample path for play.mjs" says, and takes a picture at each step.
//   node play.mjs                 the sample path at 1280 by 720 (waits 30 seconds without the mouse on each opening page, the held warning and the result)
//   node play.mjs --again         a record in which the bolt ring came loose: "Fix it now", Go at 95 with Tick's checklist, the fail-safe, then No-Go
//                                 and the launch the next morning
//   node play.mjs --nogo          "Skip the instructions" on a second visit, "Show me" on the page for the pin, "Pause" in the first count and the last
//                                 count, and No-Go at once
//                                 (--again then runs launch morning again and meets the hatch warning: the panel, the camera, Tick's list, Go)
//   node play.mjs --hatch-wait    opened again with a launch morning already in the record, so the hatch warning comes first: Wait once, with evidence
//                                 that does not cover it and then the hatch panel, and Go; then opened once more: No-Go and the next morning
//   node play.mjs --ats           every ?at= name opened alone, one picture each
//   --size 1366x768               another screen size; --short waits 3 seconds instead of 30 (for checking only)
// Port 8912, or the one given with --port. Each run writes to a new folder under pictures/, with a contact sheet (sheet.jpg) at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../../..');
const argv = process.argv.slice(2), PORT = argv.includes('--port') ? +argv[argv.indexOf('--port') + 1] : 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); });
for (let i = 0; ; i++) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; if (i > 90) { console.log('port 8912 stayed busy'); process.exit(2); } console.log('port 8912 is busy; waiting'); await new Promise((r) => setTimeout(r, 10000)); }
const mode = argv.includes('--again') ? 'again' : argv.includes('--nogo') ? 'nogo' : argv.includes('--ats') ? 'ats' : argv.includes('--probe') ? 'probe' : argv.includes('--hatch-wait') ? 'hatch-wait' : 'sample';
const size = (argv.includes('--size') && argv[argv.indexOf('--size') + 1]) ? argv[argv.indexOf('--size') + 1] : '1280x720'; const [W, Hh] = size.split('x').map(Number);
const LONG = argv.includes('--short') ? 3000 : 30000;
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `play-${mode}-${W}x${Hh}-${stamp}`); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: Hh } }); ctx.setDefaultTimeout(240000);
let page, n = 0, errors = 0, slipsSeen = 0; const shots = [], notes = [];
const log = (...a) => { console.log(...a); notes.push(a.join(' ')); };
const fault = (m) => { errors++; log('FAULT:', m); };
async function open(q = '') { page = await ctx.newPage(); page.on('pageerror', (e) => { errors++; log('ERR', e.message, (e.stack || '').split('\n').slice(1, 3).join(' ')); }); page.on('console', (m) => { if (m.type() === 'error') log('CONSOLE', m.text().slice(0, 300)); });
  await page.addInitScript(() => { window.__slips = 0; new MutationObserver((ms) => { for (const m of ms) for (const e of m.addedNodes) if (e.nodeType === 1 && /disc-slip/.test(String(e.className))) window.__slips++; }).observe(document, { childList: true, subtree: true }); });
  await page.goto(`${URL0}${q ? `?${q}` : ''}`, { timeout: 180000 }); await page.waitForFunction(() => window.ready, null, { timeout: 240000 }); }
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); shots.push([f, name]);
  const s = await page.evaluate(() => ({ step: window.base && window.base.step, say: (document.getElementById('say') || {}).textContent || '', next: [...document.querySelectorAll('.next, [data-press-pick]')].filter((e) => e.offsetParent).map((e) => e.dataset.tm || e.dataset.instruct || e.className).join(' | ') }));
  log('picture', path.basename(f), 'step', s.step, 'next', s.next || '(none)', '| says', s.say.slice(0, 180)); }
const pause = (ms) => page.waitForTimeout(ms);
async function step(names, timeout = 240000) { names = [].concat(names); await page.waitForFunction((ns) => window.base && ns.includes(window.base.step), names, { timeout, polling: 100 }); }
async function slips() { const k = await page.evaluate(() => window.__slips || 0); if (k > slipsSeen) { slipsSeen = k; await pause(700); await shot('slip'); } }
async function centre(sel, timeout = 240000) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout }); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }
async function click(sel, timeout) { const [x, y] = await centre(sel, timeout); await page.mouse.move(x, y, { steps: 8 }); await pause(120); await page.mouse.click(x, y); await pause(300); await slips(); }
const tm = (k) => `[data-tm="${k}"]`;
const NEXT = '[data-instruct="last"], [data-instruct="next"]';
const state = () => page.evaluate(() => window.base.state());
const sayText = () => page.evaluate(() => document.getElementById('say').textContent);
async function waits(name) { const a = await sayText(); await page.mouse.move(W - 4, Hh - 4); await pause(LONG); const b2 = await sayText(); await shot(`${name}-after-wait`); log(a === b2 ? `waited ${LONG / 1000} s on ${name}: the words did not change` : `FAULT: the words changed while waiting on ${name}`); if (a !== b2) errors++; }
async function expectSay(part, where) { const s = await sayText(); if (!s.includes(part)) fault(`${where}: Florence says "${s.slice(0, 160)}", not "${part}"`); }
// the opening pages
async function opening(o = {}) {
  await centre('[data-instruct="next"]'); await pause(1500); await shot('told-1'); if (o.wait) await waits('told-1'); await click('[data-instruct="next"]');
  await centre(NEXT); await pause(1500); await shot('told-2'); if (o.wait) await waits('told-2'); await click(NEXT); }
// the poll: each station in the brief's order; a picture after each answer named in pics
async function poll(pics = []) { await step(['poll', 'all-go']); await pause(600); await shot('poll');
  for (const st of ['gus', 'priya', 'crew', 'wen', 'imani']) { const s0 = await state(); if (s0.asked.includes(st) && s0.go[st]) continue; await click(tm(`ring-${st}`)); await pause(900);
    const s = await state(); if (!s.bubble) fault(`${st} said nothing`); if (pics.includes(st)) await shot(`asked-${st}`);
    if (s.go[st] === false) { await shot(`not-ready-${st}`); await click(tm(`fix-${st}`)); await pause(800); await shot(`fixing-${st}`); await page.waitForFunction((x) => window.base.state().go[x] === true, st, { timeout: 240000, polling: 100 }); await pause(700); await shot(`fixed-${st}`);
      const c = await state(); log('card after the fix', JSON.stringify(c.cards)); } }
  await step('all-go'); await pause(500); await shot('all-go'); }
async function card(k, name) { await click(tm(`card-${k}`)); await pause(700); if (name) await shot(name); }
// a wait for something that comes after the count or the lift-off has run: it waits as long as the level is still moving (its step, clock, view, time
// of day or phase changes), so that a slow machine, on which the count's seconds take longer than real seconds, is not taken for a fault; it fails
// only when nothing has changed for 90 seconds. kind 'step': one of the names; 'clock': the clock's figures match; 'mode': the view is that one.
async function waitMoving(kind, arg) { let last = '', since = Date.now();
  for (;;) { const [ok, sig] = await page.evaluate(([k, a]) => { const s = window.base.state(); const ok = k === 'step' ? [].concat(a).includes(window.base.step) : k === 'clock' ? new RegExp(a).test(s.clock) : k === 'stopped' ? !!s.stopped : s.mode === a;
      return [ok, [window.base.step, s.clock, s.msg, s.mode, s.tod, s.phase].join('|')]; }, [kind, arg]);
    if (ok) return; if (sig !== last) { last = sig; since = Date.now(); } else if (Date.now() - since > 90000) throw new Error(`nothing moved for 90 seconds while waiting for ${kind} ${arg}`); await pause(300); } }
// the first count, the warning and the held place
async function countAndWarning(o = {}) { await click(tm('start')); await step('count'); await pause(2500); await shot('count');
  if (o.pause) { await click(tm('pause')); const a = await state(); await pause(2500); const b2 = await state(); await shot('count-paused'); log(a.clock === b2.clock ? 'paused: the clock did not move' : `FAULT: the clock moved while paused (${a.clock} to ${b2.clock})`); if (a.clock !== b2.clock) errors++; await click(tm('pause')); }
  await waitMoving('step', 'held'); await pause(900); await shot('held'); const s = await state(); log('held: clock', s.clock, s.msg, '| tick', s.tickSign, '| imani', s.bubble); if (s.msg !== 'and holding') fault('the clock is not holding');
  if (o.wait) await waits('held'); await click('[data-instruct="hold"]'); await step('look'); await pause(600); await shot('look'); }
async function look(k, name) { const sel = { balloon: tm('panel'), tick: tm('look-tick'), window: tm('look-window'), wen: tm('look-wen'), shake: tm('card-shake'), engine: tm('card-engine') }[k];
  await click(sel); await pause(900); await shot(name || `look-${k}`); }
async function know(o = {}) { await step('know', 240000); await pause(500); await shot('know'); if (o.wait) await waits('know'); await click('[data-instruct="hold"]'); await step(['decide', 'next-morning']); await pause(500); await shot('decide');
  const s = await state(); log('decide: buttons', JSON.stringify(s.can)); }
// pin a thing to the tray: by drag, or by click and then click
async function pinTo(item, how = 'drag', name) { const [x, y] = await centre(tm(`plate-${item}`)); const [tx, ty] = await centre(tm('tray')); await page.mouse.move(x, y, { steps: 6 });
  if (how === 'drag') { await page.mouse.down(); await pause(150); await page.mouse.move((x + tx) / 2, (y + ty) / 2, { steps: 10 }); if (name) await shot(`${name}-held`); await page.mouse.move(tx, ty, { steps: 10 }); await pause(200); await page.mouse.up(); }
  else { await page.mouse.click(x, y); await pause(300); await page.mouse.move(tx, ty, { steps: 14 }); if (name) await shot(`${name}-held`); await page.mouse.click(tx, ty); }
  await pause(600); const s = await state(); if (s.pinned !== item) fault(`${item} is not in the tray (${s.pinned})`); if (name) await shot(name); await slips(); }
async function decide(d, name) { await click(tm(`decide-${d}`)); await pause(700); if (name) await shot(name); }
async function keep(name) { await click(tm('keep')); await pause(700); if (name) await shot(name); await slips(); }
async function balloon(name) { await waitMoving('step', 'balloon'); await pause(400); await shot(`${name}-ready`); await click(tm('balloon')); await pause(3000); await shot(`${name}-rising`);
  await waitMoving('step', ['decide']); await pause(800); await shot(name); const s = await state(); log('after the balloon: high', s.reading.high, '| clock', s.tod, '| says', s.say.slice(0, 160)); }
async function launchToEnd(o = {}) {
  await waitMoving('step', 'last-count'); await pause(1500); await shot('last-count');
  if (o.pause) { await click(tm('pause')); const a = await state(); await pause(2500); const b2 = await state(); await shot('last-count-paused'); log(a.clock === b2.clock ? 'paused: the last count did not move' : 'FAULT: the last count moved while paused'); if (a.clock !== b2.clock) errors++; await click(tm('pause')); }
  await waitMoving('clock', '^[1-5]$'); await shot('last-ten');
  await waitMoving('step', 'liftoff'); await pause(2800); await shot('liftoff-room');
  await waitMoving('mode', 'lawn'); await pause(2400); await shot('liftoff-lawn');
  await waitMoving('mode', 'beach'); await pause(3000); await shot('liftoff-beach');
  await waitMoving('step', 'in-space'); await pause(1200); await shot('in-space'); if (o.wait) await waits('in-space'); await click('[data-instruct="hold"]');
  await waitMoving('step', 'result'); await pause(2200); await shot('result'); const s = await state(); log('result says', s.say); if (o.result) await expectSay(o.result, 'result'); }
const STATION_GO = (s) => ['gus', 'priya', 'crew', 'wen', 'imani'].every((st) => s.go[st] === true);
async function finish() { await click(tm('finish')); await step('end'); await pause(2500); await shot('end'); }

// ---- the run with the hatch warning (BRIEF.md, "The replay warning") ----
async function hatchTo(name) { await click(tm('start')); await step('count'); await waitMoving('step', 'held'); await pause(900); await shot(`${name}-held`); const s = await state(); if (!s.hatch) fault('this run has no hatch warning'); if (s.msg !== 'and holding') fault('the clock is not holding'); await expectSay('One of the hatch', name);
  if (!s.tickSign.includes('Hatch sensor 1 reads shut')) fault(`Tick's sign says ${s.tickSign}`); await click('[data-instruct="hold"]'); await step('look'); await pause(600); await shot(`${name}-look`); }
async function hatchLook(k, name) { await click(tm(`look-${k}`)); await pause(900); await shot(name); }
async function hatchKnow() { await step('know', 240000); await expectSay('Sensor 2 is blinking', 'know'); await click('[data-instruct="hold"]'); await step('decide'); await pause(500); await shot('hatch-decide'); }

try {
  if (mode === 'probe') {
    // one picture of the room, with where the people, the rocket and the window stand (for framing only); --q adds to the address
    const q = argv.includes('--q') ? argv[argv.indexOf('--q') + 1] : ''; await open(`at=${argv.includes('--at') ? argv[argv.indexOf('--at') + 1] : 'poll'}&record=none${q ? `&${q}` : ''}`); await pause(2500);
    log('probe', JSON.stringify(await page.evaluate(() => window.base.probe()))); await shot('probe');
  } else if (mode === 'ats') {
    for (const at of ['told-1', 'told-2', 'poll', 'not-ready', 'count', 'warning', 'held', 'look', 'know', 'decide', 'pin-try', 'pin', 'keep', 'balloon', 'failsafe', 'no-go', 'next-morning', 'liftoff', 'in-space', 'result', 'end', 'hatch', 'hatch-cam', 'hatch-pin', 'hatch-wait', 'hatch-result']) {
      await open(`at=${at}&record=none`); await pause({ 'not-ready': 2500, count: 4000, warning: 5000, balloon: 5000, failsafe: 7000, 'no-go': 3000, liftoff: 9000, 'in-space': 2500, result: 3500, end: 3000 }[at] || 2500); await shot(`at-${at}`); await page.close(); }
  } else if (mode === 'sample') {
    await open(); await pause(700); await shot('title'); await opening({ wait: true });
    await poll(['gus', 'crew', 'imani']);
    await card('engine', 'engine-card'); await click(tm('forward')); await pause(400);
    await countAndWarning({ wait: true });
    await look('balloon'); await look('tick'); await look('shake', 'look-shake-card');
    await know();
    // Wait, with the balloon reading pinned on the page for the pin
    await decide('wait'); await step('pin-try'); await pause(500); await shot('pin-try'); await pinTo('balloon', 'drag', 'pin-balloon'); await click(NEXT); await pause(500); await shot('pinned-balloon');
    await expectSay('You chose Wait, and you pinned the balloon reading', 'first pin'); await keep(); await balloon('balloon-60');
    // Wait again, with Wen's forecast, then the Shake Test card pinned over it
    await decide('wait'); await pinTo('forecast', 'click', 'pin-forecast'); await expectSay('Wen could not promise anything', 'forecast'); await pinTo('shake', 'drag', 'pin-shake-over'); await keep(); await balloon('balloon-35');
    // No-Go pressed and taken back, then Go with the balloon reading
    await decide('nogo', 'nogo-pressed'); await pinTo('balloon', 'click'); await click(tm('takeback')); await pause(500); await shot('taken-back');
    const s = await state(); if (s.pinned || s.decision) fault('the decision was not taken back'); if (s.can.wait !== 'off') fault(`Wait is still offered after two waits (${s.can.wait})`);
    await decide('go'); await pinTo('balloon', 'drag'); await shot('go-pinned'); await keep();
    await launchToEnd({ result: 'You waited twice' }); if (LONG > 3000) await waits('result');
    await click(tm('row-card')); await pause(600); await shot('row-card');
    await finish();
  } else if (mode === 'again') {
    await open('rec=bolt'); await opening({});
    await poll(['priya']);
    await countAndWarning({});
    await look('balloon'); await look('window');
    await know();
    await decide('go'); await step('pin-try'); await pinTo('tick', 'click', 'pin-tick'); await click(NEXT); await pause(500); await shot('pinned-tick'); await keep();
    await waitMoving('step', 'failsafe'); await waitMoving('stopped');   // (round 4) waits while the count is still moving, as the other waits after the count do
    await pause(1200); await shot('failsafe');
    { const s = await state(); log('after the fail-safe: buttons', JSON.stringify(s.can), '| clock', s.clock, s.msg); if (s.can.go !== 'grey') fault('Go is not grey after the fail-safe'); }
    await decide('nogo'); await pinTo('balloon', 'drag'); await keep();
    await waitMoving('step', 'no-go'); await pause(1800); await shot('no-go'); await click('[data-instruct="hold"]');
    await waitMoving('step', 'next-morning'); await pause(1200); await shot('next-morning');
    await decide('wait'); await pinTo('balloon', 'click'); await pause(800); await shot('next-morning-wait'); await waitMoving('step', 'next-morning'); await pause(400);
    await decide('go'); await pinTo('balloon', 'drag'); await keep();
    await launchToEnd({ result: 'the fail-safe stopped the count. Then you chose No-Go' });
    // "Run launch morning again" goes back to "Start the clock" with every station Go, and keeps the earlier row on the wall
    await click(tm('again')); await step('all-go'); await pause(600); await shot('run-again');
    { const s = await state(); if (s.runs !== 1) fault(`the earlier run is not kept (${s.runs})`); if (!STATION_GO(s)) fault('a station is not Go on the second run'); }
    await hatchTo('hatch'); await hatchLook('hpanel', 'hatch-panel'); await hatchLook('cam', 'hatch-camera'); await hatchKnow(); await hatchLook('tick', 'hatch-tick-list');
    await decide('go'); await pinTo('cam', 'drag', 'hatch-pin-camera'); await keep(); await launchToEnd({ result: 'Looking closer can end in Go too' });
    await click(tm('row-card')); await pause(500); await shot('hatch-rows'); const s2 = await page.evaluate(() => window.base.record()); log('second run', JSON.stringify(s2.decisions)); await finish();
  } else if (mode === 'hatch-wait') {
    // a visit after a finished launch morning: the record is put in place first, from the ready-made value
    await open('at=poll&record=none'); await page.evaluate(async () => { const R = await import('../../base/record.js'); R.save('count', R.ready('count')); }); await page.close();
    await open(); await opening({}); await poll([]); await hatchTo('hatch'); await hatchLook('zara', 'hatch-zara'); await hatchLook('tick', 'hatch-tick-list'); await hatchKnow();
    await decide('wait'); await step('pin-try'); await pinTo('engine', 'click', 'hatch-pin-engine'); await click(NEXT); await pause(600);
    await expectSay('The evidence you pinned does not show', 'uncovered'); await pinTo('hpanel', 'drag', 'hatch-pin-panel'); await keep(); await step('hatch-wait'); await pause(1300); await shot('hatch-tomas');
    await waitMoving('step', 'decide'); await pause(600); await shot('hatch-waited'); await expectSay('Tomas pressed the hatch', 'after the wait'); { const s = await state(); log('clock after the wait', s.tod); if (s.tod !== '05:45') fault('the wall clock did not move on five minutes'); }
    await decide('go'); await pinTo('zara', 'click', 'hatch-pin-zara'); await keep(); await launchToEnd({ result: 'Looking closer can end in Go too' });
    { const a = await page.evaluate(async () => (await import('../../base/record.js')).record().count.decisions.length); if (a !== 3) fault('the record of the first launch morning was written over'); else log('the record of the first launch morning is kept'); }
    // the third kind of ending: "Run launch morning again" has the wind, and once more the hatch, with No-Go
    await click(tm('again')); await step('all-go'); { const s = await state(); if (s.hatch) fault('two hatch runs came one after the other'); } await page.close();
    await open(); await click('[data-instruct="skip"]'); await poll([]); await hatchTo('nogo'); await hatchLook('hpanel', 'nogo-panel'); await hatchLook('cam', 'nogo-camera'); await hatchKnow();
    await decide('nogo'); await step('pin-try'); await pinTo('hpanel', 'drag'); await click(NEXT); await pause(600); await expectSay('The evidence you pinned does not show', 'No-Go is covered by nothing'); await keep(); await waitMoving('step', 'no-go'); await page.waitForSelector('[data-instruct="hold"]', { timeout: 240000 }); await pause(400); await expectSay('The launch is stopped for today', 'No-Go'); await shot('hatch-no-go'); await click('[data-instruct="hold"]');
    await waitMoving('step', 'next-morning'); await pause(800); await shot('hatch-next-morning'); await click('[data-instruct="hold"]'); await launchToEnd({ result: 'You chose No-Go. Hatch sensor 2 was blinking' }); await finish();
  } else {
    await open(); await opening({}); await page.close();
    await open(); await centre('[data-instruct="skip"]'); await shot('second-visit-skip'); await click('[data-instruct="skip"]');
    await poll([]);
    await countAndWarning({ pause: true });
    await look('balloon'); await look('tick');
    await know();
    await decide('nogo'); await step('pin-try'); await pause(400); await click('[data-instruct="showme"]'); await pause(900); await shot('show-me'); await centre(NEXT, 240000); await shot('after-show-me');
    { const s = await state(); if (s.pinned) fault('"Show me" pinned something'); else log('after Show me: nothing pinned'); }
    await pinTo('balloon', 'drag'); await click(NEXT); await pause(400); await keep();
    await step('no-go', 240000); await pause(1500); await shot('no-go'); await click('[data-instruct="hold"]');
    await step('next-morning', 480000); await pause(1000); await shot('next-morning');
    await decide('go'); await pinTo('balloon', 'click'); await keep();
    await launchToEnd({ pause: true, result: 'You chose No-Go, and the next morning' });
    await finish();
  }
  if (page && !page.isClosed()) { const info = await page.evaluate(() => ({ counts: window.base.counts, record: window.base.record(), keys: Object.keys(localStorage).filter((k) => /rocketbase|instruct|discover/i.test(k)).map((k) => [k, localStorage.getItem(k).slice(0, 900)]) }));
    log('counts', JSON.stringify(info.counts)); log('record', JSON.stringify(info.record)); for (const [k, v] of info.keys) log('stored', k, v); log('slips seen', slipsSeen); log('discoveries earned', Object.keys((JSON.parse(await page.evaluate(() => localStorage.getItem('rocketbase.discovery.v1')) || '{}').got) || {}).join(' ') || '(none)'); }
} catch (e) { errors++; log('FAILED', e.message.split('\n')[0]); try { await shot('failed'); } catch (e2) { /* no picture */ } }

// the contact sheet: every picture in order, small, with its name
const sheet = await ctx.newPage(); const cols = 4, tw = 316, th = Math.round(tw * Hh / W);
const cells = shots.map(([f, name], i) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${i + 1}. ${name}</figcaption></figure>`).join('');
await sheet.setViewportSize({ width: cols * (tw + 8) + 8, height: 400 });
await sheet.setContent(`<style>body{margin:0;padding:4px;background:#1f2a44;font:12px system-ui;color:#fff;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:8px}figure{margin:0}img{width:${tw}px;height:${th}px;display:block}figcaption{padding:2px 0}</style>${cells}`);
await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 78, fullPage: true });
log('sheet', path.join(out, 'sheet.jpg'), 'pictures', shots.length, 'errors', errors);
fs.writeFileSync(path.join(out, 'log.txt'), notes.join('\n'));
await b.close(); srv.close(); process.exit(errors ? 1 : 0);
