// Plays Fake Out! with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes a contact sheet.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs play-1 --back       the sample path at 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs again-1 --again        the second path: no pause, the whole thread, a notice with no proof, then two cards
//   NODE_PATH=... node <this folder>/play.mjs results-1 --results    the five results the brief says must come out, each played from a fresh start
//   NODE_PATH=... node <this folder>/play.mjs emblems-1 --emblems    the two pairs of stamps for each of the four emblems
//   NODE_PATH=... node <this folder>/play.mjs at-1366 --size 1366x768 --at page-1,clip,slow,thread-1,source,radio,notice,result,rules,stamps,last-result,end
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself on port 8907, or on 8905 if
// 8907 is taken, or on any free port, and stops the server at the end. --quick leaves out the 30-second check of the instruction page.
// Every run checks Florence's sentences: none may call the clip untrue before a card of proof is in the tray.
// --port=N gives another port to try first; --no-glow leaves the glow out, for a machine with no graphics card.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
const ASKED = +((process.argv.find((a) => a.startsWith('--port=')) || '--port=8907').slice(7)); let PORT = ASKED; if (!(await listen(ASKED))) { PORT = 8905; if (!(await listen(8905))) { await listen(0); PORT = srv.address().port; } }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, BACK = args.includes('--back'), QUICK = args.includes('--quick');
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
let ctx = await b.newContext({ viewport: { width: W, height: H } });
// --voice: a pretend voice of this device, so that the speaker buttons show
const voiced = async (c) => { if (!args.includes('--voice')) return; const { pathToFileURL } = await import('url'), { pretend, VOICES } = await import(pathToFileURL(path.join(root, 'concepts/explorer/speak/serve.mjs')).href); await c.addInitScript(pretend, { voices: VOICES, ms: 600 }); };
await voiced(ctx);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (what) => { errors++; console.log('   FAULT', what); };
async function open(q = '', o = {}) { if (o.fresh) { await ctx.close(); ctx = await b.newContext({ viewport: { width: W, height: H } }); await voiced(ctx); }
  const p = await ctx.newPage(); p.setDefaultTimeout(300000);   /* a slow page is not a fault */
  p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (/needs both a why and a clue/.test(m.text()) && !/fake\./.test(m.text())) return; if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error') errors++; });
  if (o.emblem) { await p.goto(`http://localhost:${PORT}/${folder}/index.html?at=clip`); await p.evaluate((e) => { const r = JSON.parse(localStorage.getItem('festival.v1') || '{}'); r.emblem = e; localStorage.setItem('festival.v1', JSON.stringify(r)); }, o.emblem); }
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=${process.argv.includes('--no-glow') ? 'off' : 'on'}${q}`); await p.waitForFunction(() => window.fest && document.querySelector('#say p'), null, { timeout: 180000 }); await sleep(1500); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => document.querySelector('#say') ? document.querySelector('#say').innerText.replace(/\s+/g, ' ') : ''); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 170)); }
const until = async (p, fn, arg, ms = 90000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.fest.targets());
const free = (p) => until(p, () => !window.fest.busy && !document.querySelector('.ins-ghost'));
async function press(p, sel) { const el = await p.waitForSelector(sel, { state: 'visible', timeout: 180000 }); await sleep(250); const bx = await el.boundingBox(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 5 }); await sleep(120); await p.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2); await sleep(300); }
async function at(p, pt, what) { if (!pt) throw new Error(`nothing to click for ${what}`); await p.mouse.move(pt.x, pt.y, { steps: 6 }); await sleep(150); await p.mouse.click(pt.x, pt.y); await sleep(350); console.log('   click', what); }
const tgt = async (p, pathTo) => pathTo.split('.').reduce((o, k) => o && o[k], await T(p));
async function click(p, pathTo, what = pathTo) { await free(p); await at(p, await tgt(p, pathTo), what); }
// drags a card with the mouse held down all the way to a slot
async function dragCard(p, card, k, mid) { await free(p); const t = await T(p), a = t.cards[card], to = t.slots[k]; if (!a || !to) throw new Error(`no card ${card} or slot ${k}`); await p.mouse.move(a.x, a.y, { steps: 5 }); await p.mouse.down();
  for (let i = 1; i <= 14; i++) { await p.mouse.move(a.x + (to.x - a.x) * i / 14, a.y + (to.y - a.y) * i / 14); await sleep(30); } if (mid) await shot(p, mid); await p.mouse.up(); await sleep(500);
  console.log('   drag', card, 'to slot', k + 1, '| notice', (await p.evaluate(() => window.fest.state().slots)).join(' ')); }
// Florence's sentences: none calls the clip untrue (or the page not the crew's) before a card of proof is in the tray
const PAUSED = 'Paused. That is not the same as saying it is untrue. If it turns out to be true, you can let Tip boost it again.';
async function florence(p, label) { const log = await p.evaluate(() => window.fest.sayLog()); let bad = 0;
  for (const e of log) { if (e.proof) continue; const w = e.words.replace(PAUSED, ''); if (/not true|untrue|not the crew/i.test(w)) { bad++; fail(`${label}: Florence said "${w}" before any card of proof`); } }
  console.log(`   Florence before proof (${label}):`, bad ? `${bad} FAULTS` : `none of ${log.filter((e) => !e.proof).length} sentences calls the clip untrue`); }
// the lanterns on the path, counted, against the counter by the path
async function lanterns(p, label) { const r = await p.evaluate(() => ({ n: window.fest.lanterns(), c: window.fest.counter() })); const shown = +(r.c.match(/(\d+)/) || [0, -1])[1];
  if (r.n * 10 !== shown) fail(`${label}: ${r.n} lanterns on the path but the counter says ${r.c}`); else console.log(`   lanterns (${label}): ${r.n} lanterns, counter ${shown}`); return shown; }
async function pagesThrough(p, o = {}) { await p.waitForSelector('[data-instruct="next"], [data-instruct="last"]', { state: 'visible', timeout: 180000 }); if (o.shots) await shot(p, 'page-1');
  if (o.wait30 && !QUICK) { const w0 = await p.evaluate(() => window.fest.words()), l0 = await p.evaluate(() => window.fest.lanterns()); await sleep(30000); const w1 = await p.evaluate(() => window.fest.words()), l1 = await p.evaluate(() => window.fest.lanterns());
    console.log('   page after 30 seconds:', w0 === w1 ? 'the same words' : `CHANGED to ${w1}`, '| lanterns', l0, '->', l1); if (w0 !== w1 || l0 !== l1) fail('the page changed while it waited'); }
  await press(p, '[data-instruct="next"]'); await sleep(700); if (o.shots) await shot(p, 'page-2');
  if (o.back) { await press(p, '[data-instruct="back"]'); await sleep(600); await press(p, '[data-instruct="next"]'); await sleep(600); }
  await press(p, '[data-instruct="next"]'); await sleep(700); if (o.shots) await shot(p, 'page-3');
  await press(p, '[data-instruct="next"], [data-instruct="last"]'); await until(p, () => window.fest.phase === 'plaza' && !window.fest.busy); await sleep(600); }
async function holdNext(p) { await p.waitForSelector('[data-instruct="hold"]', { state: 'visible', timeout: 180000 }); await sleep(300); await press(p, '[data-instruct="hold"]'); }
// the five checks
async function slowClip(p, o = {}) { await click(p, 'rings.clip', 'the clip'); await until(p, () => window.fest.phase === 'clip'); await sleep(2500); if (o.shots) await shot(p, 'slow');
  if (o.stop) { await click(p, 'stop', 'Stop here'); await sleep(500); }
  for (const k of o.odd || ['clock']) { const t = await T(p); await p.mouse.move(t.odd[k].x - 30, t.odd[k].y - 10, { steps: 5 }); await sleep(400); if (o.shots && k === (o.odd || ['clock'])[0]) await shot(p, 'near-odd'); await at(p, (await T(p)).odd[k], `odd: ${k}`); await sleep(1200); }
  if (o.shots) await shot(p, 'odd-marked'); await click(p, 'close', 'Close'); await until(p, () => window.fest.phase === 'plaza' && !window.fest.busy); }
async function followThread(p, steps, o = {}) { await click(p, 'rings.thread', 'Tariq\'s wristband'); await until(p, () => window.fest.phase === 'thread' && !window.fest.busy); await sleep(1200); if (o.shots) await shot(p, 'thread-1');
  for (let k = 2; k <= steps; k++) { await click(p, 'threadNext', `thread step ${k}`); await until(p, () => !window.fest.busy); await sleep(1500); if (o.shots) await shot(p, k === 4 ? 'source' : `thread-${k}`);
    if (k === 4) { await click(p, o.badge ? 'badgeStamp' : 'srcStamp', 'a stamp'); await sleep(1500); if (o.shots) await shot(p, 'stamps-compared'); } }
  await click(p, 'back', 'Back to the plaza'); await until(p, () => window.fest.phase === 'plaza' && !window.fest.busy); await sleep(500); }
async function radio(p, o = {}) { await click(p, 'rings.radio', 'Pia\'s radio'); await until(p, () => !window.fest.busy && window.fest.state().cards.includes('radio')); await sleep(1500); if (o.shots) await shot(p, 'radio'); }
async function camera(p, o = {}) { await click(p, 'rings.camera', 'Pia\'s screen'); await until(p, () => !window.fest.busy && window.fest.state().cards.includes('camera')); await sleep(1500); if (o.shots) await shot(p, 'camera'); }
async function programme(p, o = {}) { await click(p, 'rings.programme', 'the pointing hand'); await until(p, () => window.fest.phase === 'programme' && !window.fest.busy); await sleep(1200); if (o.shots) await shot(p, 'programme');
  await click(p, 'lines.1', 'the line "closed this year"'); await sleep(1200); if (o.shots) await shot(p, 'programme-card'); await click(p, 'back', 'Back to the plaza'); await until(p, () => window.fest.phase === 'plaza' && !window.fest.busy); await sleep(400); }
async function pause(p, o = {}) { await click(p, 'pause', 'Pause Tip\'s boost'); await sleep(900); if (o.shots) await shot(p, 'paused'); await holdNext(p); await sleep(400); }
async function bring(p) { await click(p, 'notice', 'the notice'); await until(p, () => ['notice', 'pages'].includes(window.fest.phase)); await sleep(700); }
// posts the notice; with no proof, Florence says so once and the button is pressed again
async function postIt(p, name, o = {}) { const before = await lanterns(p, name); await click(p, 'post', 'Stamp it and post it'); await sleep(600);
  if (await p.evaluate(() => window.fest.phase === 'notice' && !window.fest.busy && document.querySelector('#say').innerText.includes('There is no proof from a source'))) { if (o.shots) await shot(p, `${name}-no-proof`); await click(p, 'post', 'Stamp it and post it (again)'); }
  if (o.mid) { await sleep(2500); await shot(p, o.mid); }
  await until(p, () => window.fest.phase === 'result' && !window.fest.busy, null, 120000); await sleep(1500); await shot(p, name);
  const r = await p.evaluate(() => ({ c: window.fest.counter(), b: window.fest.believed(), words: window.fest.words(), tries: window.fest.tries() })); const t = r.tries[r.tries.length - 1];
  const nums = (r.words.match(/\d+/g) || []).map(Number), agree = nums.every((x) => x === t.setOff || x === t.believed || x === 10) && r.c.includes(String(t.setOff)) && r.b.includes(String(t.believed)) && t.setOff === before;
  if (!agree) fail(`${name}: the sentence or the lines do not agree with ${t.setOff}/${t.believed}: ${r.c} | ${r.b} | ${r.words}`);
  console.log(`   result ${name}: ${t.setOff} set off, ${t.believed} still believed it | ${t.cards.join(', ')} | ${r.words}`); return t; }
async function partTwo(p, o = {}) { await click(p, 'toRules', 'Go on to Tip\'s rules'); await until(p, () => window.fest.phase === 'rules' && !window.fest.busy); await sleep(900); if (o.shots) await shot(p, 'rules');
  if (o.row1) { await click(p, 'row1', 'the row "Something new"'); await sleep(600); if (o.shots) await shot(p, 'row1'); }
  await click(p, o.rule || 'check', 'rule 3'); await sleep(600); if (o.shots) await shot(p, 'rule-chosen');
  await click(p, 'run', 'Run the last hour of the festival'); for (const k of [1, 2, 3]) { await sleep(k === 1 ? 2000 : 4000); if (o.shots) await shot(p, `hour-${k}`); }
  await until(p, () => window.fest.phase === 'stamps' && !window.fest.busy, null, 180000); await sleep(800); if (o.shots) await shot(p, 'stamps');
  if (o.wrongStamp) { await click(p, 'stampPage', 'the page\'s stamp'); await sleep(800); if (o.shots) await shot(p, 'stamp-wrong'); }
  await click(p, 'stampProg', 'the programme\'s stamp'); await sleep(900); if (o.shots) await shot(p, 'stamp-right'); await holdNext(p);
  await until(p, () => window.fest.phase === 'last' && !window.fest.busy, null, 180000); await sleep(1200); await shot(p, 'last-result');
  const lh = await p.evaluate(() => ({ lines: window.fest.lastLines(), words: window.fest.words() })); console.log('   last hour:', lh.lines.join(' | '));
  // (round 2 item 6) the band holds the one sentence the level gives for the hour (P4-1 after Boost, P5-1 after Pause), not the three lines again
  { const want = (await p.evaluate(() => window.fest.lastHour().say)).join(' '); if (!lh.words.includes(want)) fail(`the last hour's sentence is not the level's own: ${lh.words}`); }
  if (o.change) { await click(p, 'change', 'Change the rule and run the hour again'); await sleep(800); await click(p, 'boost', 'Boost it straight away'); await click(p, 'run', 'Run the hour again'); await sleep(3500); if (o.shots) await shot(p, 'hour-again');
    await until(p, () => window.fest.phase === 'last' && !window.fest.busy, null, 180000); await sleep(1200); await shot(p, 'last-result-boost');
    const lb = await p.evaluate(() => window.fest.lastHour()); console.log('   last hour with boost:', lb.marks.join(' '), '|', lb.lines[2]); if (lb.marks[2] !== 'p' || !/60 people/.test(lb.lines[2])) fail('the boost rule did not set 60 people off'); }
  await click(p, 'finish', 'Finish'); await sleep(5000); await shot(p, 'end'); }
async function report(p) { const res = await p.evaluate(() => ({ counts: window.fest.counts, record: window.fest.record(), got: window.discovery ? window.discovery.got() : [] }));
  console.log('counts', JSON.stringify(res.counts)); console.log('record', JSON.stringify(res.record)); console.log('discoveries', res.got.join(', ')); return res; }

try {
  if (ATS) { for (const a of ATS) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const p = await open(`&at=${a}`);
      if (/^(last-result|end)$/.test(a)) { await until(p, (s) => window.fest.step === s && !window.fest.busy, a, 150000).catch(() => console.log(a, 'did not settle')); await sleep(2500); } else
      await sleep(/^(result|again)$/.test(a) ? 14000 : /rules|hour|stamps|last|end/.test(a) ? 16000 : /thread|source/.test(a) ? 9000 : /notice|slow|radio|camera|programme/.test(a) ? 5000 : 3000); await shot(p, `${a}-${W}x${H}`);
      if (args.includes('--probe')) console.log('protect', JSON.stringify(await p.evaluate(() => window.fest.protect())));
      if (opt('--js')) { console.log('js', JSON.stringify(await p.evaluate(opt('--js')))); await sleep(2500); await shot(p, `${a}-js`); }
      await p.close(); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
  else if (args.includes('--emblems')) {
    for (const e of ['kite', 'wave', 'leaf', 'drum']) { const p = await open('&at=source', { fresh: true, emblem: e }); await sleep(9000); await shot(p, `source-${e}`); await p.close();
      const q = await open('&at=stamps', { emblem: e }); await sleep(16000); await shot(q, `stamps-${e}`); await q.close(); } }
  else if (args.includes('--results')) {
    // the five results the brief says must come out; each also checks Florence's sentences in its own order of play
    const paths = [
      ['r1-pause-radio-programme', async (p) => { await pause(p); await radio(p); await programme(p); await bring(p); await dragCard(p, 'radio', 0); await dragCard(p, 'programme', 1); await click(p, 'notTrue'); return [40, 10]; }],
      ['r2-five-checks-no-pause', async (p) => { await programme(p); await camera(p); await slowClip(p); await radio(p); await followThread(p, 4); await bring(p); await dragCard(p, 'began', 0); await dragCard(p, 'radio', 1); await dragCard(p, 'camera', 2); await click(p, 'notTrue'); return [140, 10]; }],
      ['r3-pause-watched-only', async (p) => { await pause(p); await bring(p); await dragCard(p, 'watched', 0); await click(p, 'notTrue'); return [40, 32]; }],
      ['r4-clip-and-friends', async (p) => { await slowClip(p); await followThread(p, 1); await bring(p); await dragCard(p, 'odd', 0); await dragCard(p, 'friends', 1); await click(p, 'notTrue'); return [80, 64]; }],
      ['r5-pause-radio', async (p) => { await pause(p); await radio(p); await bring(p); await dragCard(p, 'radio', 0); await click(p, 'notTrue'); return [40, 20]; }]];
    for (const [name, fn] of paths) { const p = await open('', { fresh: true }); await pagesThrough(p); const want = await fn(p);
      if (await p.evaluate(() => window.fest.phase === 'pages')) { await press(p, '[data-instruct="next"], [data-instruct="last"]'); await sleep(500); }
      if (await p.evaluate(() => !window.fest.state().says)) await click(p, 'notTrue');
      const t = await postIt(p, name); if (t.setOff !== want[0] || t.believed !== want[1]) fail(`${name}: ${t.setOff}/${t.believed}, the brief says ${want[0]}/${want[1]}`); await florence(p, name); await p.close(); } }
  else if (args.includes('--again')) {
    // the second path: no pause, the whole thread, post only "My friends shared it", then take the notice down and post two cards of proof
    const p = await open('', { fresh: true }); await pagesThrough(p); await followThread(p, 4, { shots: true, badge: true }); await shot(p, 'plaza-after-thread');
    await bring(p); await shot(p, 'notice-page'); await sleep(500); await dragCard(p, 'friends', 0); await press(p, '[data-instruct="next"], [data-instruct="last"]'); await sleep(500);
    await click(p, 'notTrue', 'This clip is not true'); const t1 = await postIt(p, 'result-friends', { shots: true }); if (t1.setOff !== 60 || t1.believed !== 48) fail(`friends only: ${t1.setOff}/${t1.believed}`);
    await click(p, 'again', 'Take the notice down and try again'); await sleep(1200); await shot(p, 'again');
    await radio(p); await programme(p); await bring(p); await shot(p, 'notice-again'); await dragCard(p, 'radio', 0); await dragCard(p, 'programme', 1); await click(p, 'isTrue', 'This clip is true'); await sleep(600); await shot(p, 'says-true');
    await click(p, 'notTrue', 'This clip is not true'); const t2 = await postIt(p, 'result-again', { shots: true }); if (t2.setOff !== 80 || t2.believed !== 10) fail(`again: ${t2.setOff}/${t2.believed}`);
    await click(p, 'posted.0', 'the first notice posted'); await sleep(900); await shot(p, 'posted-first'); await click(p, 'posted.1', 'the second notice posted'); await sleep(600);
    await florence(p, 'again'); await report(p); await p.close(); }
  else {
    // the sample path
    const p = await open('', { fresh: true }); await pagesThrough(p, { shots: true, back: true, wait30: true }); await shot(p, 'checks');
    await slowClip(p, { shots: true, stop: true, odd: ['clock'] }); await shot(p, 'plaza-odd');
    await pause(p, { shots: true }); await radio(p, { shots: true }); await programme(p, { shots: true }); await shot(p, 'plaza-cards');
    await bring(p); await shot(p, 'notice-try'); await press(p, '[data-instruct="showme"]'); await sleep(1300); await shot(p, 'show-me'); await sleep(2800);
    const empty = await p.evaluate(() => window.fest.state().slots.every((x) => !x)); console.log('   after Show me the notice is', empty ? 'empty' : 'NOT EMPTY'); if (!empty) fail('Show me left a card on the notice');
    await dragCard(p, 'watched', 0, 'dragging'); await press(p, '[data-instruct="next"], [data-instruct="last"]'); await sleep(600); await shot(p, 'notice');
    await click(p, 'clear', 'Clear the notice'); await sleep(500); await shot(p, 'cleared');
    await dragCard(p, 'watched', 0); await dragCard(p, 'radio', 1); await at(p, (await T(p)).cards.programme, 'the programme card'); await sleep(300); await at(p, (await T(p)).slots[2], 'slot 3');
    await click(p, 'notTrue', 'This clip is not true'); await sleep(500); await shot(p, 'notice-ready');
    const t = await postIt(p, 'result', { mid: 'posting' }); if (t.setOff !== 60 || t.believed !== 10) fail(`sample (the clip was checked before the pause): ${t.setOff}/${t.believed}`);
    await florence(p, 'sample');
    await partTwo(p, { shots: true, row1: true, wrongStamp: true, change: true }); await florence(p, 'sample, part two');
    const res = await report(p); for (const d of ['fake.cues', 'fake.sources', 'fake.notice']) if (!res.got.includes(d)) fail(`the discovery ${d} was not made`);
    console.log('   presses that only move on', res.counts.moveOn, '(the brief expects 5 with the last button, which this play does not press)');
    await p.close();
    if (BACK) { const q = await open(); await shot(q, 'back-page-1'); await press(q, '[data-instruct="skip"]'); await sleep(1500); await shot(q, 'back-skipped'); await q.close(); }
  }
  // the contact sheet, in order
  const cols = 4, cw = 400, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await ctx.newPage(); await sp.setViewportSize({ width: cols * (cw + 10) + 10, height: 400 });
  await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 120000 }); await sleep(500);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true, timeout: 180000 }); console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('PLAY STOPPED:', e.message.split('\n')[0]); try { const pages = ctx.pages(); const pg = pages[pages.length - 1]; if (pg) { await pg.screenshot({ path: path.join(out, 'stopped.jpg'), type: 'jpeg', quality: 80 }); console.log('words now:', await pg.evaluate(() => document.querySelector('#say').innerText), 'step', await pg.evaluate(() => window.fest.step + ' ' + window.fest.phase)); } } catch (e2) { /* nothing more */ } }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
