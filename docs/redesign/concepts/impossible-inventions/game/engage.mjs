// Shows each item of the engagement round (docs/redesign/engagement/BUILD-PLAN.md, section 2.8) in the real levels with a real mouse at 1280 by 720, and prints what happened.
//   node engage.mjs                         every part, and pictures/engage/sheet.jpg (without --only and --calm)
//   node engage.mjs --calm                  with less movement asked for (pictures begin with calm-)
//   node engage.mjs --old <folder>          the same plays with an unchanged copy of the game, for the record from before (no pictures)
//   node engage.mjs --only carry,lever      some parts: carry cord weigh ride wriggle rain slow prize lever music
//   node engage.mjs --sheet                 only the contact sheet, from the pictures that are there
import fs from 'fs'; import os from 'os'; import path from 'path'; import { fileURLToPath } from 'url';
import { lab, want, OLD, CALM, args } from './engage-kit.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), L = await lab(here), C = CALM ? 'calm-' : '';
// what each play left behind is kept in a file, so that a run with --old can be compared with a run of the game as it is
const keepDir = path.join(os.tmpdir(), 'engage-impossible-inventions'), keep = `${keepDir}/results-${OLD ? 'old' : CALM ? 'calm' : 'new'}.json`; fs.mkdirSync(keepDir, { recursive: true });
const results = new Proxy({}, { set(o, k, v) { o[k] = v; const had = fs.existsSync(keep) ? JSON.parse(fs.readFileSync(keep, 'utf8')) : {}; had[k] = v; fs.writeFileSync(keep, JSON.stringify(had, null, 1)); return true; } });
const SHEET = args.includes('--sheet'), on = (n) => !SHEET && want(n);
const T = (p, k) => p.evaluate((q) => window.fair.targets[q], k), rec = (p) => p.evaluate(() => localStorage.getItem('inventions.v1'));
const at = async (p, k) => { for (let i = 0; i < 60; i++) { const t = await T(p, k); if (t) return t; await p.go(100); } throw new Error(`no target ${k}`); };
const click = async (p, [x, y]) => { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up(); await p.clock.fastForward(1); };
// the mouse goes along points, with a picture of the scene between each two
const along = async (p, from, to, n = 8, ms = 40) => { for (let i = 1; i <= n; i++) { await p.mouse.move(from[0] + (to[0] - from[0]) * i / n, from[1] + (to[1] - from[1]) * i / n); await p.go(ms, ms); } };
const round = async (p, c, r, deg, step = 20, ms = 30, half = null) => { for (let a = step; a <= deg + 0.1; a += step) { const q = a * Math.PI / 180; await p.mouse.move(c[0] + r * Math.sin(q), c[1] - r * Math.cos(q)); await p.go(ms, ms); if (half && a >= deg * 0.6) { const h = half; half = null; await h(); } } };
const light = (way) => (OLD || way === 'click' ? '&plain' : '');   // the plays that take no pictures run without the effects of light, which is several times quicker here
const key = (v) => JSON.stringify(v, (k, x) => (['pic', 'at', 'holdsFrom'].includes(k) ? undefined : x));
const music = (p) => p.evaluate(() => JSON.stringify(window.__music));
const same = (name, a, b) => L.check(name, a === b, a === b ? '' : `${String(a).slice(0, 200)} / ${String(b).slice(0, 200)}`);

// ---- II-1: the part is carried and bolted on
if (on('carry')) { const url = 'levels/3-frankenstein-builder/index.html?parts=,', ready = () => window.fair && window.fair.step === 'fit' && window.fair.targets['plate:hoist']; const got = [];
  for (const way of OLD ? ['click'] : ['drag', 'click']) { const p = await L.open(url + light(way), { ready });
    for (const [id, place] of [['balloons', 'way'], ['tub', 'seat'], ['strap', 'x0']]) { const a = await at(p, `plate:${id}`), b = await at(p, `place:${place}`);
      if (way === 'drag') { await p.mouse.move(...a); await p.mouse.down(); await along(p, a, [a[0] + (b[0] - a[0]) * 0.55, a[1] + (b[1] - a[1]) * 0.55], 6, 50); if (!OLD) { const q = await p.evaluate(() => { const e = document.querySelector('.ii-drag'), r = e.getBoundingClientRect(); return { hidden: e.hidden, x: r.left + r.width / 2, y: r.top + r.height / 2, rot: e.style.rotate }; }); L.say(`   ${id} is carried`, JSON.stringify(q)); if (id !== 'strap') await p.snap(`${C}1-carry-${id}`); }
        await along(p, [a[0] + (b[0] - a[0]) * 0.55, a[1] + (b[1] - a[1]) * 0.55], b, 5, 50); await p.go(300); await p.mouse.up(); await p.go(60, 60); }
      else { await click(p, a); await p.go(150); await click(p, b); await p.go(60, 60); }
      const f = await p.evaluate((q) => window.fair.state.fit[q], place); L.check(`II-1 ${way}: ${id} is on the stand`, f === id, f); if (way === 'drag' && id === 'tub' && !OLD) await p.three(`${C}1-bolted`, 600); await p.go(900); }
    if (way === 'drag') { const a = await at(p, 'plate:cushion'); await p.mouse.move(...a); await p.mouse.down(); await along(p, a, [640, 300], 6); await p.mouse.up(); await p.go(800); const s = await p.evaluate(() => ({ fit: Object.values(window.fair.state.fit).includes('cushion'), hidden: document.querySelector('.ii-drag').hidden, busy: window.fair.state.busy })); L.check('II-1: a part let go elsewhere goes back to its plate', !s.fit && s.hidden && !s.busy); }
    got.push(key(await p.evaluate(() => window.fair.state.fit))); await p.close(); }
  if (!OLD) same('II-1: dragging and clicking give the same stand', got[0], got[1]); results.carry = got[got.length - 1]; }

// ---- II-6: the cord
if (on('cord')) { const url = 'levels/3-frankenstein-builder/index.html?parts=hoist,pod,strap', ready = () => window.fair && window.fair.step === 'fit' && window.fair.targets.cord; const got = [];
  for (const way of OLD ? ['click'] : ['drag', 'click', 'short']) { const p = await L.open(url + light(way), { ready }); await p.go(400); const c = await at(p, 'cord');
    if (way === 'short') { await p.mouse.move(...c); await p.mouse.down(); await along(p, c, [c[0], c[1] + 9], 3); await p.mouse.up(); await p.go(600); L.check('II-6: a short pull springs back and starts nothing', await p.evaluate(() => !window.fair.state.busy && !window.fair.state.tries.length)); await p.close(); continue; }
    if (way === 'drag') { await p.mouse.move(...c); await p.mouse.down(); await along(p, c, [c[0], c[1] + 34], 6); await p.snap(`${C}6-cord-down`); await p.mouse.up(); await p.go(200, 40); await p.three(`${C}6-cord-spring`, 1200); } else await click(p, c);
    await p.until(() => window.fair.state.tries.length > 0 && !window.fair.state.busy, null, { max: 30000 }); await p.go(300); const s = await p.evaluate(() => window.fair.state.tries.length); L.check(`II-6 ${way}: one drawing played`, s === 1, `${s}`); got.push(await rec(p)); if (way === 'drag') L.say('   music', await music(p)); await p.close(); }
  if (!OLD) same('II-6: the same record by hand and by click', got[0], got[1]); results.cord = got[got.length - 1]; }

// ---- II-2: the four controls
const clickNext = async (p) => { for (let i = 0; i < 6; i++) { const b = await p.evaluate(() => { const e = document.querySelector('[data-instruct="hold"], [data-instruct="next"], [data-instruct="last"]'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (!b) { await p.go(200); if (i > 2) return; continue; } await click(p, b); await p.go(300); } };
async function work(p, k, way, shots = false) { const c = await at(p, `ctl:${k}`); const r = 24; if (way === 'click') { await click(p, c); return; }
  const b = await p.evaluate((q) => { const s = document.querySelector(`.ct-${q} svg`).getBoundingClientRect(); return { x: s.left, y: s.top, w: s.width, h: s.height }; }, k), q = (x, y) => [b.x + x / 100 * b.w, b.y + y / 100 * b.h];
  if (k === 'weigh') { const a = q(50, 20), e = q(104, 66); await p.mouse.move(...a); await p.mouse.down(); await along(p, a, q(80, 42), 4); if (shots) await p.snap(`${C}2-lever`); await along(p, q(80, 42), e, 4); await along(p, e, q(120, 90), 3); await p.mouse.up(); }
  else { const o = q(50, 50); await p.mouse.move(o[0], o[1] - r); await p.mouse.down(); await round(p, o, r, k === 'ride' ? 740 : k === 'wriggle' ? 130 : 140, 20, 30, shots ? () => p.snap(`${C}2-${k === 'ride' ? 'key' : k === 'wriggle' ? 'knob' : 'tap'}`) : null); await p.mouse.up(); }
  await p.clock.fastForward(1); }
for (const k of ['weigh', 'ride', 'wriggle', 'rain']) if (on(k)) { const got = [], recs = [];
  for (const way of OLD ? ['click'] : ['hand', 'click']) { const p = await L.open(`levels/4-crash-test/index.html?at=${k === 'weigh' ? 'weigh' : 'tested'}${light(way)}`, { ready: () => window.fair && window.fair.targets['ctl:weigh'] && document.querySelector('.tray') }); await p.go(600); if (k !== 'weigh') await p.until(() => window.fair.state.tested && !window.fair.state.busy, null, { max: 30000 }); await p.go(300); const n = await p.evaluate((q) => window.fair.state.plates[q].runs.length, k);
    await work(p, k, way, way === 'hand'); await p.go(k === 'ride' ? 1100 : 600); if (way === 'hand') await p.snap(`${C}2-${k}-running`);
    const ok = await p.until(([q, m]) => window.fair.state.plates[q].runs.length > m && !window.fair.state.busy, [k, n], { max: 20000 }); await p.go(500); const s = await p.evaluate((q) => ({ n: window.fair.state.plates[q].runs.length, run: window.fair.state.plates[q].runs.slice(-1)[0], dec: window.fair.counts.decisions }), k);
    L.check(`II-2 ${k} ${way}: one test ran`, ok && s.n === n + 1 && s.dec === 1, `${s.n - n} test, ${s.dec} decision`); got.push(key(s.run)); recs.push(await rec(p)); await p.close(); }
  if (!OLD) { same(`II-2 ${k}: the same result by hand and by click`, got[0], got[1]); same(`II-2 ${k}: the same record by hand and by click`, recs[0], recs[1]); } results[k] = `${got[got.length - 1]} ${recs[recs.length - 1]}`; }

// ---- II-3: time slows as the egg flies
if (on('slow')) { const p = await L.open('levels/4-crash-test/index.html?parts=rockets,pod' + light(), { ready: () => window.fair && window.fair.targets['ctl:weigh'] && window.fair.step === 'weigh' }); await p.go(500); await work(p, 'weigh', 'click'); await p.until(() => window.fair.state.plates.weigh.runs.length && !window.fair.state.busy, null, { max: 20000 }); await p.go(500); await clickNext(p); await p.go(400);
  await work(p, 'ride', 'click'); const rows = []; await p.until(() => window.fair.state.running === 'ride', null, { max: 5000, per: 50 }); let was = null, shot = 0;
  for (let i = 0; i < 140; i++) { const f = await p.evaluate(() => [window.fair.state.running, window.fair.state.filmT || 0]); if (f[0] !== 'ride') break; if (was !== null) rows.push([+f[1].toFixed(2), +((f[1] - was) / 0.05).toFixed(2)]); was = f[1]; if (!OLD && f[1] > 1.95 && f[1] < 3.3 && shot < 9 && i % 4 === 0) { shot++; await p.snap(`${C}3-egg-${shot}`); } await p.go(50); }
  const slowed = rows.filter((r) => r[1] < 0.5).length * 0.05; L.say('   film seconds and speed', rows.filter((r, i) => i % 4 === 0).map((r) => r.join('@')).join(' ')); if (!OLD) L.check(CALM ? 'II-3: no slowing where less movement is asked for' : 'II-3: time runs at a third until the egg lands', CALM ? slowed < 0.1 : slowed > 1.5 && slowed < 2.4, `${slowed.toFixed(2)} s`);
  await p.until(() => window.fair.state.plates.ride.runs.length && !window.fair.state.busy, null, { max: 20000 }); await p.go(300); const r = await p.evaluate(() => window.fair.state.plates.ride.runs[0]); L.check('II-3: the egg is broken, as before', r.egg === 'smashed' && !r.pass, r.egg); L.say('   music', await music(p)); results.slow = `${key(r)} ${await rec(p)}`; await p.close(); }

// ---- II-4: the prize
if (on('prize')) { const p = await L.open('levels/5-inventor-showdown/index.html?at=end' + light(), { ready: () => window.fair && window.fair.state && window.fair.targets }); await p.until(() => window.fair.step === 'board', null, { max: 90000, per: 200 }); await p.until(() => document.querySelectorAll('.ss-board .bl').length >= 5, null, { max: 90000, per: 100 });
  if (!OLD) { await p.until(() => window.fair.state.roll, null, { max: 30000, per: 50 }); for (let i = 1; i <= 5; i++) { await p.go(250); await p.snap(`${C}4-light-${i}`); await p.go(150); } await p.until(() => document.querySelector('.ss-rosette.on'), null, { max: 5000, per: 40 }); await p.go(120, 40); await p.three(`${C}4-prize`, 900); L.check('II-4: the rosette can be seen and the brief is out of the way', await p.evaluate(() => getComputedStyle(document.querySelector('.ss-rosette')).visibility === 'visible' && getComputedStyle(document.querySelector('.ss-hung')).visibility === 'hidden')); L.check('II-4: no outline while the streamers fall', await p.evaluate(() => !document.querySelector('.ii-next'))); }
  await p.until(() => window.fair.state.final && !window.fair.state.busy, null, { max: 30000 }); await p.go(3000); const s = await p.evaluate(() => JSON.stringify(window.fair.state.final)); L.say('   final', s); L.say('   music', await music(p)); if (!OLD) { await p.go(1000); await p.snap(`${C}4-after`); L.check('II-4: the next press has its outline again', await p.evaluate(() => !!document.querySelector('.ii-next'))); } results.prize = `${s} ${await rec(p)}`; await p.close(); }

// ---- II-5: the lever and Popper
if (on('lever')) { const ready = () => window.fair && window.fair.phase === 'pull' && window.fair.targets.lever; const got = [];
  for (const way of OLD ? ['click'] : ['drag', 'click']) { const p = await L.open('levels/0-opening/index.html?at=pull' + light(way), { ready }); await p.go(500);
    if (way === 'drag') { const c = await at(p, 'lever'); await p.mouse.move(...c); await p.mouse.down(); await along(p, c, [c[0] + 6, c[1] + 8], 2); await p.mouse.up(); await p.go(500); L.check('II-5: a short pull springs back and starts nothing', await p.evaluate(() => window.fair.state.pulls === 0)); }
    for (let n = 1; n <= 3; n++) { const c = await at(p, 'lever'); if (way === 'drag') { await p.mouse.move(...c); await p.mouse.down(); await along(p, c, [c[0] + 120, c[1] + 90], 6, 30); if (n === 1) await p.snap(`${C}5-lever-down`); await p.mouse.up(); } else await click(p, c);
      await p.go(40, 40); let t = 40; if (way === 'drag' && n === 1) { await p.go(400, 40); await p.snap(`${C}5-rattle`); await p.go(330, 30); await p.snap(`${C}5-still`); await p.go(120, 40); await p.three(`${C}5-puff`, 300); }
      await p.until((m) => window.fair.state.pulls === m && !window.fair.state.pulling, n, { max: 15000, per: 50 }); const d = await p.evaluate(() => window.fair.lastCapsule); if (!OLD) L.check(`II-5 ${way}: pull ${n}, from the lever to the finished idea`, d < (n === 1 ? 2 : 1.15), `${d} s`); await p.go(300); }
    await p.go(3000); const s = await p.evaluate(() => `${window.fair.state.pulls} ${window.fair.phase} ${window.fair.counts.actions} ${window.fair.state.models.map((m) => m.where + m.n)}`); got.push(`${s} ${await rec(p)}`); await p.close(); }
  if (!OLD) same('II-5: the same after three pulls by hand and by click', got[0], got[1]); results.lever = got[got.length - 1]; }

// ---- the music (section 2.19): the stage on the map with none, two, four and all levels finished, and the dip before the postcard
if (on('music') && !OLD) { const R = { n: 0 }; for (const [q, stage] of [['map=0', 1], ['map=1', 1], ['map=2', 2], ['map=4', 3]]) { const p = await L.open(`game/index.html?${q}&plain`, { ready: () => window.game && window.game.mapShown > 0 && !window.game.busy }); await p.go(300); const m = await p.evaluate(() => window.game.music()); L.check(`the yard map at ?${q} is at stage ${stage}`, m.state.stage === stage, JSON.stringify(m.state));
    if (stage === 2) { await p.mouse.click(640, 690); await p.go(400); L.say('   after a press', JSON.stringify(await p.evaluate(() => window.game.music()))); } await p.close(); R.n++; }
  const p = await L.open('game/index.html?step=0&plain', { ready: () => window.game && window.game.playing === 0 }); await p.go(500); L.check('the opening is at stage 0', await p.evaluate(() => window.game.music().state.stage) === 0); await p.close();
  const q = await L.open('game/index.html?step=3&plain', { ready: () => window.game && window.game.playing === 3 }); await q.go(500); L.check('Frankenstein Builder after two finished levels is at stage 2', await q.evaluate(() => window.game.music().state.stage) === 2); await q.close(); }

if (!CALM && !OLD && (SHEET || !args.includes('--only'))) { const dir = path.join(here, 'pictures/engage'), list = fs.readdirSync(dir).filter((f) => /^\d.*\.jpg$|^calm-.*\.jpg$/.test(f)).sort(); const p = await L.page(); await p.setViewportSize({ width: 2010, height: 800 });
  await p.setContent(`<body style="margin:0;padding:10px;background:#222;font:14px sans-serif;color:#fff;display:grid;grid-template-columns:repeat(5,390px);gap:8px">${list.map((n) => `<figure style="margin:0"><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, n)).toString('base64')}" style="width:390px;display:block"><figcaption>${n}</figcaption></figure>`).join('')}</body>`);
  await p.waitForTimeout(800); await p.screenshot({ path: path.join(dir, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); console.log(`sheet.jpg holds ${list.length} pictures`); }
await L.close();
