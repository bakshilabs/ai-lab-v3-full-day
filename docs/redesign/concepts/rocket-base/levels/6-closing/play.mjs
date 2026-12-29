// The closing: plays the level with the mouse, as BRIEF.md "The sample path for play.mjs" says, and takes a picture at each step.
//   node play.mjs              the sample path at 1280 by 720: 30 seconds without the mouse on each radio call; open one evidence card and close it; the
//                              notes page and back; question 1 answered as Florence means; question 2 (what the team knew) with the hint, another answer, then hers;
//                              question 3 (No-Go) with two other answers; the radio; looking up; Finish to the world map
//   node play.mjs --again      a record with a No-Go and ?disc=none: "Skip the questions" on question 1
//   node play.mjs --failsafe   a record in which the fail-safe stopped the count
//   node play.mjs --two        a record without Engine Fire: "Question 1 of 2"
//   node play.mjs --poor       the record in which the child looked at nothing (?record=poor)
//   node play.mjs --seg=debrief   the game's first piece in a frame: the messages `debriefed` and `asked`, and the record; then again from ?at=q1
//   node play.mjs --seg=farewell  the game's last piece in a frame: the messages `end` and `next`
//   node play.mjs --ats        every ?at= name opened alone, one picture each
//   node play.mjs --probe      one picture of the first step and where everything stands, for framing
//   --size 1366x768            another screen size; --short waits 3 seconds instead of 30 (for checking only)
// Port 8912, or the one given with --port. Each run writes to a new folder under pictures/, with a contact sheet (sheet.jpg) and log.txt at the end. Exit code 1 when anything failed.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../../..');
const { measureSheet } = await import(path.join(here, '../../../debrief/one-sheet-check.mjs'));
const argv = process.argv.slice(2), PORT = argv.includes('--port') ? +argv[argv.indexOf('--port') + 1] : 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); });
for (let i = 0; ; i++) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; if (i > 90) { console.log('the port stayed busy'); process.exit(2); } console.log('the port is busy; waiting'); await new Promise((r) => setTimeout(r, 10000)); }
const SEG = (argv.find((a) => a.startsWith('--seg=')) || '').slice(6);
const mode = SEG ? `seg-${SEG}` : ['again', 'failsafe', 'two', 'poor', 'ats', 'probe'].find((m) => argv.includes(`--${m}`)) || 'sample';
const size = (argv.includes('--size') && argv[argv.indexOf('--size') + 1]) ? argv[argv.indexOf('--size') + 1] : '1280x720'; const [W, Hh] = size.split('x').map(Number);
const LONG = argv.includes('--short') ? 3000 : 30000;
const extra = (argv.includes('--q') && argv[argv.indexOf('--q') + 1]) ? argv[argv.indexOf('--q') + 1] : '';
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `play-${mode}-${W}x${Hh}-${stamp}`); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: Hh } }); ctx.setDefaultTimeout(240000);
let page, n = 0, errors = 0; const shots = [], notes = [];
const log = (...a) => { console.log(...a); notes.push(a.join(' ')); };
const fault = (m) => { errors++; log('FAULT:', m); };
async function open(q = '') { page = await ctx.newPage(); page.on('pageerror', (e) => { errors++; log('ERR', e.message, (e.stack || '').split('\n').slice(1, 3).join(' ')); }); page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') log('CONSOLE', m.type(), m.text().slice(0, 300)); });
  await page.addInitScript(() => { try { localStorage.clear(); } catch (e) { /* none */ } window.__slips = 0; new MutationObserver((ms) => { for (const m of ms) for (const e of m.addedNodes) if (e.nodeType === 1 && /disc-slip/.test(String(e.className))) window.__slips++; }).observe(document, { childList: true, subtree: true }); });
  await page.goto(`${URL0}${q ? `?${q}` : ''}${extra ? `&${extra}` : ''}`, { timeout: 180000 }); await page.waitForFunction(() => window.ready, null, { timeout: 180000 }); }
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); shots.push([f, name]);
  const s = await page.evaluate(() => ({ step: window.base && window.base.step, say: (document.getElementById('say') || {}).textContent || '', next: [...document.querySelectorAll('.next')].filter((e) => e.offsetParent || e.getClientRects().length).map((e) => e.dataset.cl || e.dataset.instruct || e.textContent.trim().slice(0, 30)).join(' | ') }));
  log('picture', path.basename(f), 'step', s.step, 'next', s.next || '(none)', '| says', s.say.slice(0, 200)); }
const pause = (ms) => page.waitForTimeout(ms);
async function step(names, timeout = 120000) { names = [].concat(names); await page.waitForFunction((ns) => window.base && ns.includes(window.base.step), names, { timeout, polling: 100 }); }
async function centre(sel, timeout = 60000) { const l = page.locator(sel).last(); await l.waitFor({ state: 'visible', timeout }); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }
async function click(sel, timeout) { const [x, y] = await centre(sel, timeout); await page.mouse.move(x, y, { steps: 8 }); await pause(150); await page.mouse.click(x, y); await pause(350); }
const sayText = () => page.evaluate(() => (document.getElementById('say') || {}).textContent || '');
const bubbleText = () => page.evaluate(() => [...document.querySelectorAll('.cl-bubble')].map((e) => e.textContent).join(' '));
async function waits(name) { const a = (await sayText()) + (await bubbleText()); await page.mouse.move(W - 4, Hh - 4); await pause(LONG); const b2 = (await sayText()) + (await bubbleText()); await shot(`${name}-after-wait`);
  if (a === b2) log(`waited ${LONG / 1000} s on ${name}: the words did not change`); else fault(`the words changed while waiting on ${name}`); }
async function expectSay(part, where) { const s = await sayText(); if (!s.includes(part)) fault(`${where}: Florence says "${s.slice(0, 160)}", not "${part}"`); }
async function sheetCheck(name) { const m = await measureSheet(page); log('one sheet', name, JSON.stringify({ bad: m.bad, band: m.band, scale: m.scale, evNat: m.evNat, evMin: m.evMin })); if (m.bad.length) fault(`${name}: ${m.bad.join('; ')}`); }
const ans = (i) => `.dq-q >> nth=-1 >> .dq-ans >> nth=${i}`;
async function answer(i) { const l = page.locator('.dq-q').last().locator('.dq-ans').nth(i); await l.waitFor({ state: 'visible', timeout: 60000 }); const r = await l.boundingBox(); await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 8 }); await pause(150); await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await pause(500); }
const right = () => page.evaluate(() => { const f = window.base.facts(); const k = window.base.step; const i = +String(k).replace('q', '') - 1; return f.qs[i] ? f.qs[i].right : 0; });
async function heights(name) { const p = await page.evaluate(() => window.base.probe()); const h = (x) => (x && x[0] && x[1] ? x[1][1] - x[0][1] : null);
  log('heights', name, JSON.stringify({ imani: h(p.imani), gus: h(p.gus), priya: h(p.priya), wen: h(p.wen), flop: h(p.flop), flump: h(p.flump), view: p.view })); return p; }

// the first steps, the same on every path
async function radioAndClipboard(o = {}) {
  await step('radio', 480000); await centre('[data-cl="hold"]'); await pause(1500); await shot('radio'); await heights('radio');
  if (o.wait) await waits('radio'); await click('[data-cl="hold"]');
  await step('clipboard'); await pause(1200); await shot('clipboard'); await click('[data-cl="clipboard"]'); await step('debrief'); await pause(1400); await shot('debrief'); }
async function questionsWithAll(kind = 'right') { // answers every question as Florence means it
  const qn = await page.evaluate(() => window.base.facts().qs.length); for (let k = 1; k <= qn; k++) { const st = await page.evaluate(() => window.base.step); if (!/^q\d$/.test(st)) break; await pause(900); await answer(await right()); await pause(2600); await shot(`${st}-answered`); await click('.dq-on'); await pause(700); } void kind; }
async function toTheEnd(o = {}) {
  await step('red-light'); await pause(1500); await shot('red-light'); if (o.wait) await waits('red-light');
  await click('[data-cl="hold"]'); await step('up'); const upT0 = await page.evaluate(() => performance.now()); await pause(1200); await shot('mars'); /* (round 4) "rising" is taken 4 seconds after the look upward's step began, by the page's own clock, before the fade at about 5.1 seconds */ { const now = await page.evaluate(() => performance.now()); await pause(Math.max(0, upT0 + 4000 - now)); } await shot('rising'); await pause(2600); await shot('world'); await pause(2500); await shot('space');
  await step('end', 480000); await pause(1500); await shot('end');
  const c = await page.evaluate(() => window.base.counts); log('counts', JSON.stringify(c));
  const r = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('rocketbase.v1') || '{}').debrief || null; } catch (e) { return null; } }); log('record', JSON.stringify(r));
  if (o.world) { await click('[data-cl="finish"]'); await page.waitForURL(/world\/index\.html/, { timeout: 60000 }); await pause(6000); await shot('world-map'); }
  else { await click('[data-cl="finish"]'); await page.waitForFunction(() => window.base && window.base.step === 'radio', null, { timeout: 120000 }).catch(() => fault('Finish did not return to step 1')); await pause(800); await shot('back-to-step-1'); } }

if (mode === 'probe') { await open(`at=radio&record=sample${argv.includes('--at') ? '' : ''}`); await pause(2500); const p = await heights('probe'); log('probe', JSON.stringify(p)); await shot('probe'); }
else if (mode === 'ats') {
  for (const a of ['radio', 'clipboard', 'debrief', 'notes', 'q1', 'q2', 'q3', 'after', 'red-light', 'up']) { await open(`at=${a}&record=sample&disc=all`); await pause(a === 'up' ? 4500 : 3200); await shot(`at-${a}`);
    if (/^q\d$/.test(a)) await sheetCheck(a); await page.close(); } }
else if (mode === 'sample') {
  await open('record=sample&disc=all&next=Finish'); await pause(3600); await shot('title');
  await radioAndClipboard({ wait: true });
  // one evidence card, opened and closed; the notes page and back
  await click('.cl-board .dq-card:not(.is-empty) >> nth=0'); await pause(900); await shot('card-big'); await page.mouse.click(40, 40); await pause(600);
  await click('[data-cl="turn"]'); await step('notes'); await pause(2400); await shot('notes'); await click('[data-cl="back"]'); await step('debrief'); await pause(800); await shot('debrief-again');
  await click('[data-cl="questions"]'); await step('q1'); await pause(1600); await shot('q1'); await sheetCheck('q1');
  await answer(await right()); await pause(3000); await shot('q1-meant'); await sheetCheck('q1-meant'); await click('.dq-on');
  await step('q2'); await pause(1400); await shot('q2'); await click('.dq-hint'); await pause(800); await shot('q2-hint'); await sheetCheck('q2-hint');
  const r2 = await right(); await answer(r2 === 0 ? 1 : 0); await pause(1200); await shot('q2-other'); await answer(r2); await pause(3200); await shot('q2-meant'); await sheetCheck('q2-meant'); await click('.dq-on');
  await step('q3'); await pause(1400); await shot('q3'); const r3 = await right(); const others = [0, 1, 2].filter((i) => i !== r3); await answer(others[0]); await pause(1000); await shot('q3-other'); await answer(others[1]); await pause(3400); await shot('q3-meant'); await sheetCheck('q3-meant'); await click('.dq-on');
  await toTheEnd({ wait: true, world: true }); }
else if (mode === 'again') {
  await open('record=nogo&disc=none'); await radioAndClipboard();
  await click('[data-cl="questions"]'); await step('q1'); await pause(1400); await shot('q1'); await click('.dq-skip'); await toTheEnd(); }
else if (mode === 'failsafe' || mode === 'poor') {
  await open(`record=${mode}&disc=75`); await radioAndClipboard(); await click('[data-cl="turn"]'); await step('notes'); await pause(2000); await shot('notes'); await click('[data-cl="questions"]'); await step('q1'); await pause(1400); await shot('q1'); await sheetCheck('q1');
  await questionsWithAll(); await toTheEnd(); }
else if (mode === 'two') {
  await open('record=two&disc=all'); await radioAndClipboard(); await click('[data-cl="questions"]'); await step('q1'); await pause(1400); await shot('q1-of-2'); await sheetCheck('q1-of-2');
  const place = await page.evaluate(() => (document.querySelector('.dq-place') || {}).textContent || ''); if (!/of 2/.test(place)) fault(`the place says "${place}"`); else log('place', place);
  await questionsWithAll(); await toTheEnd(); }

else if (SEG) { // the piece in a frame, as the joined game opens it, and the messages it sends
  const framed = async (q) => { page = await ctx.newPage(); page.on('pageerror', (e) => { errors++; log('ERR', e.message); }); await page.goto(`http://localhost:${PORT}/${folder}/log-frame`).catch(() => {});
    await page.setContent('<style>html,body{margin:0;height:100%;overflow:hidden}iframe{border:0;width:100%;height:100%;display:block}</style><iframe></iframe>'); await page.evaluate((u) => { window.heard = []; addEventListener('message', (e) => { if (e.data && e.data.rocketBase) window.heard.push(e.data.rocketBase); }); document.querySelector('iframe').src = u; }, `${URL0}?${q}`);
    for (let i = 0; i < 1200; i++) { const f = page.frames()[1]; if (f && await f.evaluate(() => !!(window.ready && window.base)).catch(() => false)) return f; await pause(200); } throw new Error('the piece did not open'); };
  const heard = () => page.evaluate(() => window.heard.join(' ')), want = async (w, where) => { const h = await heard(); if (h === w) log('messages', where, h || '(none)'); else fault(`${where}: heard "${h}", not "${w}"`); };
  const until = async (f, s) => { await f.waitForFunction((k) => window.base.step === k, s, { timeout: 180000, polling: 100 }); await pause(900); }, press = async (f, sel) => { const l = f.locator(sel).last(); await l.waitFor({ state: 'visible', timeout: 90000 }); await pause(250); const r = await l.boundingBox(); await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 8 }); await pause(150); await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await pause(350); };
  const pic = async (name) => { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); shots.push([f, name]); log('picture', path.basename(f)); }, say = (f) => f.evaluate(() => (document.getElementById('say') || {}).textContent.trim());
  const answerAll = async (f) => { for (let k = 1; k <= 3; k++) { await until(f, `q${k}`); const r = await f.evaluate((i) => window.base.facts().qs[i].right, k - 1); await press(f, `.dq-q >> nth=-1 >> .dq-ans >> nth=${r}`); await pause(2200); await press(f, '.dq-on'); } };
  if (SEG === 'debrief') { let f = await framed('seg=debrief'); await until(f, 'radio'); await pic('radio'); await press(f, '[data-cl="hold"]'); await until(f, 'clipboard'); await press(f, '[data-cl="clipboard"]'); await until(f, 'debrief'); await pic('debrief'); await want('', 'before the questions'); await press(f, '[data-cl="questions"]'); await want('debriefed', 'the way on to the questions');
    await answerAll(f); await until(f, 'after'); await pic('after'); if ((await say(f)) !== 'That was my last question for today.') fault(`after the questions Florence says "${await say(f)}"`); await press(f, '[data-cl="goon"]'); await want('debriefed asked', 'the button after the questions');
    const rec = await f.evaluate(() => JSON.parse(localStorage.getItem('rocketbase.v1') || '{}').debrief); log('record', JSON.stringify(rec)); if (!rec || rec.quiz.length !== 3 || rec.quiz.some((q) => q.first === 'skipped')) fault('the answers are not in the record'); await page.close();
    f = await framed('seg=debrief&at=q1'); await until(f, 'q1'); await pic('reopened-q1'); await press(f, '.dq-skip'); await until(f, 'after'); await pic('after-skip'); if (await say(f)) fault(`after "Skip the questions" the band says "${await say(f)}"`); await press(f, '[data-cl="goon"]'); await want('asked', 'after the skip'); await page.close(); }
  else { const f = await framed('seg=farewell&next=Finish'); await until(f, 'red-light'); await pic('red-light'); if (await f.evaluate(() => !!document.querySelector('.press-title:not(.gone)'))) fault('the farewell shows the title'); await press(f, '[data-cl="hold"]'); await until(f, 'end'); await pause(1200); await pic('end'); await want('end', 'at the end'); await press(f, '[data-cl="finish"]'); await want('end next', 'the last button'); } }

// the contact sheet: every picture in order, small, with its name
const sheet = await ctx.newPage(); const cols = 4, tw = 316, th = Math.round(tw * Hh / W);
const cells = shots.map(([f, name], i) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${i + 1}. ${name}</figcaption></figure>`).join('');
await sheet.setViewportSize({ width: cols * (tw + 8) + 8, height: 400 });
await sheet.setContent(`<style>body{margin:0;padding:4px;background:#1f2a44;font:12px system-ui;color:#fff;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:8px}figure{margin:0}img{width:${tw}px;height:${th}px;display:block}figcaption{padding:2px 0}</style>${cells}`);
await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 78, fullPage: true });
log('sheet', path.join(out, 'sheet.jpg'), 'pictures', shots.length, 'errors', errors);
fs.writeFileSync(path.join(out, 'log.txt'), notes.join('\n'));
await b.close(); srv.close(); process.exit(errors ? 1 : 0);
