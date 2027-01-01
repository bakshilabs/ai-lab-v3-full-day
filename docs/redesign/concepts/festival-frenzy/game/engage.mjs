// The proof of the engagement round in Festival Frenzy (docs/redesign/engagement/BUILD-PLAN.md, section 2.7), with a real mouse at 1280 by 720.
//   node <this folder>/engage.mjs                     every part, in normal movement, with pictures in pictures/engage/
//   node <this folder>/engage.mjs --calm              the same with less movement asked for (pictures end in -calm)
//   node <this folder>/engage.mjs --only FF-1,FF-4    only these parts
//   node <this folder>/engage.mjs --old <folder>      the same actions on an unchanged copy of festival-frenzy/, for the record from before
//   node <this folder>/engage.mjs --sheet             only the contact sheet, pictures/engage/sheet.jpg, from the pictures that are there
//   --port 7480   the port
// The page's clock is stopped and moved on by hand, so the pictures are exactly 0.15 seconds apart however slow the machine is.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { lab, args, want, OLD, CALM } from './engage-kit.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), L = await lab(here), C = CALM ? '-calm' : '', NEW = !OLD;
const T = (p) => p.evaluate(() => window.fest.targets()), rec = (p) => p.evaluate(() => window.fest.record());
const part = async (id, fn) => { if (!want(id) || args.includes('--sheet')) return; console.log(`== ${id}${CALM ? ', less movement' : ''}${OLD ? ', the unchanged copy' : ''}`); try { await fn(); } catch (e) { L.check(`${id} ran to its end`, false, e.message.split('\n')[0]); } };
const READY = () => window.fest && document.querySelector('#say p');
const two = async (p) => { await p.go(100); };
const musicSaid = (p) => p.evaluate(() => JSON.stringify(window.__music));

// FF-1 and FF-2: an act flung gently, flung hard, sent with a button, and let go too near; the crowd leans and claps
await part('FF-1', async () => {
  const url = 'levels/1-swipe-the-line-up/index.html?fx=on&at=round1'; const line = {};
  const ready = async (p) => { await p.until(() => window.fest.cur() && !document.querySelector('.rail.rnot').hidden && !document.querySelector('.rail.rnot').disabled); await p.go(600); };
  for (const way of ['gentle', 'hard', 'button', 'near', 'nothing']) for (const did of way === 'near' || way === 'nothing' ? ['more'] : ['more', 'not']) { const p = await L.open(url, { ready: READY }); await ready(p); const name = `FF-1-${way}-${did}`, who = await p.evaluate(() => window.fest.cur()), t = await T(p), n0 = await p.evaluate(() => window.fest.counts.decisions), dir = did === 'more' ? 1 : -1;
    if (way === 'button') { await p.mouse.click(t[did].x, t[did].y); await p.go(400); }
    else if (way === 'nothing') { await p.go(12000, 200); L.check('FF-1 nothing: the act waits on the stage and nothing is written', await p.evaluate((n) => window.fest.counts.decisions === n && !!window.fest.cur(), n0)); await p.close(); continue; }
    else { const far = way === 'near' ? 60 : 200, steps = way === 'hard' ? 5 : 20; await p.mouse.move(t.act.x, t.act.y); await p.mouse.down(); await p.go(50); for (let i = 1; i <= steps; i++) { await p.mouse.move(t.act.x + dir * far * i / steps, t.act.y); await p.go(way === 'hard' ? 32 : 48, 16); if (i === steps - 1 && did === 'more') { await p.snap(`FF-2-lean-${way}${C}`); } }
      await p.mouse.up(); if (way === 'near') { await p.go(150); await p.snap(`${name}${C}`); await p.go(900); } else if (NEW) { await p.go(100); await p.three(`${name}${C}`, 350); } }
    if (way !== 'near') await p.until((n) => window.fest.counts.decisions > n, n0); const r = await rec(p), st = await p.evaluate(() => ({ d: window.fest.counts.decisions, jars: window.fest.jars(), fling: window.fest.fling }));
    if (way === 'near') L.check('FF-1 near: the act comes back to the middle and nothing is written', st.d === n0 && await p.evaluate(() => !!window.fest.cur()));
    else { const k = JSON.stringify([who, did, st.jars, r && r.first]); line[did] = line[did] || k; L.check(`FF-1 ${way} ${did}: the same jars and record`, k === line[did], `${k} ${st.fling ? `exit ${st.fling.exit}, ${st.fling.speed} pixels a second` : ''}`); if (NEW && way !== 'button') L.check(`FF-1 ${way} ${did}: leaves by the ${way === 'hard' ? 'arc' : 'slide'}`, st.fling.exit === (way === 'hard' ? 'arc' : 'slide')); await ready(p); L.check(`FF-1 ${way} ${did}: the next act comes`, await p.evaluate((w) => window.fest.cur() !== w, who)); }
    if (NEW && way === 'gentle' && did === 'more') { const h = await p.evaluate(() => window.fest.heads()), b = await p.evaluate(() => { const r = document.querySelector('.rail.rnot').getBoundingClientRect(), s = document.querySelector('.shelf').getBoundingClientRect(); return { bottom: r.bottom, shelf: s.top }; }); L.check('FF-2 no head reaches the buttons, and every row stands above the shelf', h.every((x) => x.top > b.bottom && x.top < b.shelf), JSON.stringify({ heads: h.map((x) => Math.round(x.top)), ...b })); }
    await p.close(); } });

const say = (id, r) => console.log(`record ${id} ${JSON.stringify(r)}`), strip = (r) => JSON.parse(JSON.stringify(r, (k, v) => (['at', 'when', 'time', 'ms'].includes(k) ? undefined : v)));

// FF-3: the finale by three presses, and with nobody pressing. The music's messages are printed at each switch
await part('FF-3', async () => { const url = 'levels/6-finale/index.html?fx=on&seg=show'; let first = null;
  for (const way of OLD ? ['click'] : ['click', 'nothing']) { const p = await L.open(url, { ready: READY, soon: true }); await p.until(() => !!window.fest.targets().launch); await p.go(300);
    const click = async () => { const t = (await T(p)).launch; await p.mouse.click(t.x, t.y); }, n = `FF-3-${way}`, W3 = CALM ? ['a'] : ['a', 'b', 'c'];
    if (way === 'click') await p.snap(`${n}-0-start${C}`); const sw = () => p.evaluate(() => window.fest.switches());
    if (OLD) await click(); else for (let i = 0; i < 3; i++) { if (way === 'click') { await p.until(() => !window.fest.busy); await click(); await p.go(120); } else { const ok = await p.until((k) => window.fest.switches().thrown > k, i, { max: 9000 }); L.check(`FF-3 nothing: Marlo throws switch ${i + 1} himself`, ok && (await sw()).byMarlo === i + 1); }
      if (way === 'click' && i < 2) { await p.go(500); for (const x of W3) { await p.snap(`${n}-${i + 1}-${x}${C}`); await p.go(i ? 350 : 450); } } else if (i < 2) { await p.go(1100); if (!CALM) await p.snap(`${n}-${i + 1}`); }
      if (i === 1) { await p.until(() => !window.fest.busy); const s = await sw(); L.check(`FF-3 ${way}: every lantern is lit after the second switch`, s.lanterns === s.of, `${s.lanterns} of ${s.of}`); } }
    if (!OLD && way === 'click') { await p.until(() => window.fest.switches().phase === 'draw'); await p.go(2600); await p.snap(`${n}-3-drawing${C}`); await p.until(() => window.fest.switches().jumping, null, { per: 50 }); await p.go(200); for (const x of ['a', 'b', 'c', 'd']) { await p.snap(`${n}-4-done-${x}${C}`); await p.go(x === 'c' ? 700 : 200); } }
    L.check(`FF-3 ${way}: the show ends with its button`, await p.until(() => window.fest.step === 'show-done')); await p.go(3200); if (!OLD) await p.snap(`${n}-5-end${C}`); const r = strip(await rec(p)); say('finale', r); first = first || JSON.stringify(r); L.check(`FF-3 ${way}: the same record`, JSON.stringify(r) === first); if (!OLD) console.log('   music', await musicSaid(p)); await p.close(); } });

// FF-4: posting the notice, held and with a plain click
await part('FF-4', async () => { let first = null; for (const way of OLD ? ['click'] : ['hold', 'let go half way', 'click', 'nothing']) { const p = await L.open('levels/5-fake-out/index.html?fx=on&at=notice', { ready: READY }); await p.until(() => !!window.fest.targets().post && !window.fest.busy); await p.go(600); const t = (await T(p)).post, n = `FF-4-${way.split(' ')[0]}`;
    await p.mouse.move(t.x, t.y); if (way === 'nothing') { await p.go(15000, 250); L.check('FF-4 nothing: the notice waits, as before, and nothing is written', !(await rec(p))?.tries?.length); await p.close(); continue; }
    if (way === 'click') { await p.mouse.click(t.x, t.y); if (!OLD) { await p.go(300); await p.snap(`${n}-a${C}`); } }
    else { await p.mouse.down(); await p.go(500); if (way !== 'hold') { await p.mouse.up(); await p.go(900); L.check('FF-4 let go half way: nothing is posted yet', !(await rec(p))?.tries?.length); await p.mouse.down(); await p.go(400); } else { await p.snap(`${n}-a${C}`); await p.go(500); await p.snap(`${n}-b${C}`); }
      await p.until(() => window.fest.busy); await p.mouse.up(); if (way === 'hold') { await p.until(() => document.querySelector('.notice').classList.contains('stamped'), null, { per: 50 }); await p.go(150); await p.snap(`${n}-c${C}`); await p.go(250); for (const x of ['d', 'e']) { await p.snap(`${n}-${x}${C}`); await p.go(150); } } }
    await p.until(() => window.fest.phase === 'result' && !window.fest.busy); await p.go(300); const r = strip(await rec(p)); say('fake', r); first = first || JSON.stringify(r); L.check(`FF-4 ${way}: posted once, the same record`, r.tries.length === 1 && JSON.stringify(r) === first); if (way === 'hold') await p.snap(`${n}-f${C}`); await p.close(); } });

// FF-5: a stop changed by dragging, by two clicks, and a missed drop
await part('FF-5', async () => { let first = null; for (const way of ['drag', 'click', 'miss']) { const p = await L.open('levels/2-for-you-festival/index.html?fx=on&at=change', { ready: READY }); L.check(`FF-5 ${way}: the step is ready`, await p.until(() => JSON.stringify(window.fest.record() || '').includes('iceLollyLab') && !window.fest.busy, null, { max: 60000 })); await p.go(2500); const t = await T(p), b = t.blocks.potteryWheel || Object.values(t.blocks)[0], s = t.slots.ines[3], r0 = JSON.stringify(await p.evaluate(() => window.fest.record()));
    if (way === 'click') { await p.mouse.click(b.x, b.y); await p.go(200); await p.mouse.click(s.x, s.y); }
    else { const e = way === 'drag' ? s : { x: 640, y: 440 }; await p.mouse.move(b.x, b.y); await p.mouse.down(); for (let i = 1; i <= 14; i++) { await p.mouse.move(b.x + (e.x - b.x) * i / 14, b.y + (e.y - b.y) * i / 14); await p.go(32, 16); if (i === 9 && !OLD) await p.snap(`FF-5-${way}-0${C}`); } await p.mouse.up(); if (!OLD) { await p.go(way === 'miss' ? 130 : 260); await p.snap(`FF-5-${way}-a${C}`); if (way === 'drag') { await p.go(300); await p.snap(`FF-5-${way}-b${C}`); await p.go(250); await p.snap(`FF-5-${way}-c${C}`); } } }
    await p.go(2000); const r = strip(await rec(p)); if (way === 'miss') { const now = JSON.stringify(await rec(p)), gone = await p.evaluate(() => [...document.querySelectorAll('.chip')].every((c) => c.hidden || !c.offsetParent)); L.check('FF-5 miss: nothing changes', now === r0, now === r0 ? '' : `${r0.slice(0, 260)} | ${now.slice(0, 260)}`); L.check('FF-5 miss: the picture is gone', gone); if (!OLD) await p.snap('FF-5-miss-b' + C); } else { say('routes', r); first = first || JSON.stringify(r); L.check(`FF-5 ${way}: the same record`, JSON.stringify(r) === first); }
    if (way === 'drag' && !OLD) await p.snap(`FF-5-${way}-d${C}`); await p.close(); } });

// FF-6 and FF-7: the wheel turned by hand, by clicking a notch and by pressing the wheel; then Bo's hour, with the first new thing he loves
await part('FF-6', async () => { let first = null; for (const way of ['hand', 'notch', 'press', 'nothing']) { if (args.includes('--first') && way !== 'hand') continue; const p = await L.open('levels/3-the-bubble/index.html?fx=on&at=window', { ready: READY }); await p.until(() => !!window.fest.targets().test && !!window.fest.targets().wheel && !window.fest.busy); await p.go(600); const t = await T(p), c = t.wheelCentre, at = (k) => t.notchTips[k];
    if (way === 'hand') { await p.mouse.move(at(0).x, at(0).y); await p.mouse.down(); const ang = (q) => Math.atan2(q.y - c.y, q.x - c.x), a0 = ang(at(0)), R = Math.hypot(at(0).x - c.x, at(0).y - c.y), a1 = a0 + Math.PI / 2 - 0.16; for (let i = 1; i <= 16; i++) { const a = a0 + (a1 - a0) * i / 16; await p.mouse.move(c.x + Math.cos(a) * R, c.y + Math.sin(a) * R); await p.go(48, 16); if (!OLD && [4, 9, 15].includes(i)) await p.snap(`FF-6-hand-${'abc'[[4, 9, 15].indexOf(i)]}${C}`); } await p.mouse.up(); await p.go(900); if (!OLD) await p.snap(`FF-6-hand-d${C}`); }
    if (way === 'notch') { await p.mouse.click(t.notches[2].x, t.notches[2].y); await p.go(500); }
    if (way === 'press') for (let i = 0; i < 2; i++) { await p.mouse.click(c.x, c.y); await p.go(700); }
    if (way === 'nothing') { await p.go(12000, 200); if (!OLD) L.check('FF-6 nothing: the wheel stays where it is', /180deg/.test(await p.evaluate(() => window.fest.arrowAt()))); await p.close(); continue; }
    await p.mouse.click(t.test.x, t.test.y); if (!OLD && way === 'hand') { await p.until(() => window.fest.loves() > 0, null, { per: 50 }); await p.go(100); await p.three(`FF-7-hand${C}`, 500); }
    await p.until(() => ['result', 'learns'].includes(window.fest.step) && window.fest.record()?.tries?.length, null, { max: 60000 }); const r = strip((await rec(p)).tries); say('bubble', r); first = first || JSON.stringify(r); L.check(`FF-6 ${way}: the same hour and the same record`, JSON.stringify(r) === first); if (!OLD) L.check(`FF-7 ${way}: he jumps once in the hour`, await p.evaluate(() => window.fest.loves()) === 1); await p.close(); } });

// MU: how full the music is on the meadow after each finished step (the whole play prints the rest: game/play.mjs --music)
await part('MU', async () => { if (OLD) return; let was = null; for (const [i, stage] of [[0, 1], [1, 1], [2, 2], [3, 2], [4, 3], [5, 3]]) { const p = await L.open(`game/index.html?map=${i}`, { ready: () => window.game && window.game.ready, clock: false }); await p.mouse.click(400, 90); for (let k = 0; k < 90 && !(await p.evaluate(() => window.game.tune().playing)); k++) await p.waitForTimeout(1000); await p.waitForTimeout(2500); const t = await p.evaluate(() => window.game.tune()); console.log(`   after step ${i}: ${JSON.stringify(t)}`);
    L.check(`MU-a after step ${i} the music is at stage ${stage}`, t.state.stage === stage && !!t.playing); L.check(`   after step ${i} the meadow has its voices`, t.voices); was = t; await p.close(); } });

// the contact sheet
if (NEW) { const all = fs.readdirSync(L.dir).filter((f) => /^(FF|MU)-.*\.jpg$/.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })); if (all.length) { const p = await L.browser.newPage({ viewport: { width: 6 * 330 + 10, height: 400 } });
  await p.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(6,320px);gap:10px;padding:10px}figure{margin:0}img{width:320px;height:180px;display:block}</style><main>${all.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(L.dir, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('')}</main>`);
  await p.waitForTimeout(800); await p.screenshot({ path: path.join(L.dir, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); console.log('sheet', all.length, 'pictures', path.join(L.dir, 'sheet.jpg')); await p.close(); } }
await L.close(); process.exit(L.faults || L.errors ? 1 : 0);
