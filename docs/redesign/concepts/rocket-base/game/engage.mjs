// The proof of the engagement round in Rocket Base (docs/redesign/engagement/BUILD-PLAN.md, section 2.12), with a real mouse at 1280 by 720.
//   node <this folder>/engage.mjs                     every part, in normal movement, with pictures in pictures/engage/
//   node <this folder>/engage.mjs --calm              the same with less movement asked for (pictures end in -calm)
//   node <this folder>/engage.mjs --only RB-1,RB-4    only these parts (RB-1, RB-1b, RB-2, RB-3, RB-4, RB-5, RB-6, MU)
//   node <this folder>/engage.mjs --old <folder>      the same actions on an unchanged copy of rocket-base/, for the record from before
//   node <this folder>/engage.mjs --sheet             only the contact sheet, pictures/engage/sheet.jpg, from the pictures that are there
//   --half        RB-2 only with the key let go half-way
//   --port 7530   the port
// The page's clock is stopped and moved on by hand, so the pictures are exactly 0.15 seconds apart however slow the machine is. Each part prints a line that
// begins with "same:"; the line of today's game and the line of the unchanged copy must be equal.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { lab, args, want, OLD, CALM } from './engage-kit.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), L = await lab(here), C = CALM ? '-calm' : '', NEW = !OLD;
const part = async (id, fn) => { if (!want(id) || args.includes('--sheet')) return; console.log(`== ${id}${CALM ? ', less movement' : ''}${OLD ? ', the unchanged copy' : ''}`); try { await fn(); } catch (e) { L.check(`${id} ran to its end`, false, e.message.split('\n')[0]); } };
const READY = () => window.base && document.querySelector('#say p'), T = (p) => p.evaluate(() => window.base.targets()), music = (p) => p.evaluate(() => JSON.stringify(window.__music));
const same = (id, line, ways) => { const all = ways.map((w) => line[w]); L.check(`${id}: ${ways.join(', ')} give the same record`, all.every((x) => x === all[0])); console.log(`same: ${id} ${all[0]}`); };
const down = async (p, x, y, ms, each) => { await p.mouse.move(x, y); await p.mouse.down(); for (let t = 0; t < ms; t += 50) { await p.go(50); if (each) await each(t + 50); } await p.mouse.up(); };
const rec = (p) => p.evaluate(() => JSON.stringify(window.base.record()));

// RB-1: the plunger pressed and held, clicked, let go too early, and left alone, in the ordinary test
await part('RB-1', async () => { const line = {}; for (const way of CALM ? ['hold', 'click'] : ['hold', 'click', 'early', 'nothing']) {
  const p = await L.open('levels/0-opening/index.html?fx=on&at=ordinary', { ready: () => window.base && window.base.phase === 'ordinary' }); await p.until(() => window.base.phase === 'ordinary' && !window.base.busy && !!window.base.targets().plunger); await p.go(500);
  const t = (await T(p)).plunger, n = `RB-1-${way}`; if (way === 'hold') await p.snap(`${n}-0${C}`);
  if (way === 'hold') await down(p, t.x, t.y, 1100, async (ms) => { if (NEW && (ms === 500 || ms === 900)) await p.snap(`${n}-sink-${ms}${C}`); });
  else if (way === 'click') await p.mouse.click(t.x, t.y); else if (way === 'early') await down(p, t.x, t.y, 450); else await p.go(12000, 200);
  if (way === 'early' || way === 'nothing') { if (way === 'early') { await p.go(800); if (NEW) await p.snap(`${n}${C}`); } if (NEW || way === 'nothing') L.check(`RB-1 ${way}: the rocket waits and nothing has started`, await p.evaluate(() => window.base.phase === 'ordinary' && !window.base.busy)); if (way === 'early') await p.mouse.click(t.x, t.y); else { await p.close(); continue; } }
  if (NEW && way !== 'early') { await p.until(() => window.base.busy); await p.three(`${n}-go${C}`, 500); }
  await p.until(() => window.base.step === 'passed'); line[way] = await p.evaluate(() => JSON.stringify([window.base.phase, window.base.step, window.base.counts.decisions, window.base.modelAt().map((v) => Math.round(v * 10) / 10), window.base.flag(), window.base.record()])); if (NEW) L.check(`RB-1 ${way}: the held breath was sent once`, await p.evaluate(() => window.__music.filter((m) => m.dip !== undefined).length <= 1), (await music(p)).slice(0, 160)); await p.close(); }
  same('RB-1', line, CALM ? ['hold', 'click'] : ['hold', 'click', 'early']); });
// the same plunger with something in the way: the fins, the wind or the weight that the child chose
await part('RB-1b', async () => { const line = {}; for (const way of ['hold', 'click']) { const p = await L.open('levels/0-opening/index.html?fx=on&at=unusual', { ready: () => window.base && window.base.phase && !!Object.values(window.base.targets().things || {}).find(Boolean) }); await p.go(800);
  const th = Object.entries((await T(p)).things).find(([, v]) => v); await p.mouse.click(th[1].x, th[1].y); await p.until(() => window.base.phase === 'armed' && !window.base.busy && !!window.base.targets().plunger); await p.go(300); const t = (await T(p)).plunger;
  if (way === 'hold') await down(p, t.x, t.y, 1100); else await p.mouse.click(t.x, t.y); await p.until(() => window.base.busy); await p.until(() => !window.base.busy); await p.go(1500); if (NEW && way === 'hold') await p.snap(`RB-1b-after${C}`);
  line[way] = await p.evaluate((k) => JSON.stringify([k, window.base.phase, window.base.step, window.base.counts.decisions, window.base.modelAt().map((v) => Math.round(v * 10) / 10)]), th[0]); await p.close(); } same('RB-1b', line, ['hold', 'click']); });

// RB-2 and RB-3: the launch key held, clicked, let go half-way and left alone; then the light before the sound
const lift = want('RB-2') ? 'RB-2' : 'RB-3', ONE = lift === 'RB-3';   // RB-3 alone plays one lift-off only, with the key clicked
await part(lift, async () => { const line = {}; for (const way of args.includes('--half') ? ['half'] : ONE ? ['click'] : CALM ? ['hold', 'click', 'nothing'] : ['hold', 'click', 'half', 'nothing']) { const p = await L.open('levels/5-t-minus-60/index.html?fx=on&at=liftoff', { ready: () => window.base && window.base.state }); await p.until(() => window.base.state().clock === '5'); const n = `RB-2-${way}`; await p.go(100);
  if (NEW) { const k = (await T(p))['launch-key']; L.check(`RB-2 ${way}: the key is there at five`, !!k); if (way === 'hold') await p.snap(`${n}-key${C}`);
    if (way === 'hold') { await p.mouse.move(...k); await p.mouse.down(); await p.go(1000); await p.snap(`${n}-down${C}`); } else if (way === 'click') { await p.mouse.click(...k); await p.go(600); await p.snap(`${n}-down${C}`); } else if (way === 'half') await down(p, ...k, 900);
    await p.until(() => window.base.state().clock === '2'); await p.go(300); const s = await p.evaluate(() => ({ hand: !document.querySelector('.tm-hand').hidden, next: document.querySelector('.tm-key').classList.contains('next') })); L.check(`RB-2 ${way}: Wen's hand is ${way === 'hold' || way === 'click' ? 'not ' : ''}on the key at two, and nothing asks any more`, s.hand === (way === 'half' || way === 'nothing') && !s.next, JSON.stringify(s)); if (way === 'nothing' || way === 'half') await p.snap(`${n}-two${C}`); }
  else if (way !== 'hold') { await p.close(); continue; }
  const t0 = await p.evaluate(() => Date.now()); await p.until(() => window.base.state().mode === 'lawn', null, { per: 50 }); if (way === 'hold') await p.mouse.up(); if (NEW) L.check(`RB-2 ${way}: the key is gone at lift-off`, !(await T(p))['launch-key']); void t0;
  if (NEW && way === 'click') { for (const [ms, x] of [[50, 'light-a'], [400, 'light-b'], [450, 'light-c'], [200, 'roar-a'], [150, 'roar-b'], [150, 'roar-c'], [1500, 'roar-d']]) { await p.go(ms); await p.snap(`RB-3-${x}${C}`); } }
  await p.until(() => window.base.state().mode === 'beach'); if (NEW && way === 'click') { await p.go(900); await p.snap(`RB-3-beach${C}`); }
  await p.until(() => window.base.step === 'in-space' || window.base.step === 'result'); line[way] = await p.evaluate(() => { const s = window.base.state(); return JSON.stringify([s.run, s.runs, window.base.record(), window.base.counts.decisions, window.base.counts.nexts, window.base.counts.moveOn]); }); if (way === 'click' && NEW) { const m = await music(p); L.check('RB-3 the pulse plays alone before lift-off and the music comes back at its fullest', /pulse/.test(m) && /"stage":3/.test(m), m.slice(0, 700)); } await p.close(); }
  same('RB-2', line, args.includes('--half') ? ['half'] : ONE ? ['click'] : OLD ? ['hold'] : CALM ? ['hold', 'click', 'nothing'] : ['hold', 'click', 'half', 'nothing']); });

// RB-4: the shake in three steps, without rings, and the washer
await part('RB-4', async () => { const line = {}; for (const way of ['three', 'one']) { const p = await L.open('levels/2-shake-test/index.html?fx=on&at=explore', { ready: READY }); await p.until(() => !!window.base.targets().shake); await p.go(600); let t = await T(p); const pl = Object.keys(t).filter((k) => k.startsWith('place-strength') || k.startsWith('place-')); if (way === 'three') console.log('   places', pl.join(' '));
  const k = `place-strength-${way === 'three' ? 3 : 1}`; if (t[k]) { await p.mouse.click(...t[k]); await p.go(600); } t = await T(p); await p.mouse.click(...t.shake); if (NEW) await p.until(() => window.__music.some((m) => m.mood === 'alone'), null, { per: 50 }); await p.go(100);
  if (NEW && way === 'three') { L.check('RB-4 no ring for looking is shown while the table shakes', !Object.keys(await T(p)).some((x) => x.startsWith('ring-'))); await p.three(`RB-4-step1${C}`, 0); await p.go(1400); await p.three(`RB-4-step2${C}`, 0); await p.go(1500); await p.three(`RB-4-step3${C}`, 0); await p.until(() => !window.base.shaking(), null, { per: 50 }); await p.go(350); await p.snap(`RB-4-washer-a${C}`); await p.go(500); await p.snap(`RB-4-washer-b${C}`); }
  await p.until(() => !!window.base.targets().shake && !document.querySelector('[data-st="shake"]').disabled && window.base.state().own >= 1); await p.go(1500); if (NEW && way === 'three') { await p.snap(`RB-4-after${C}`); L.check('RB-4 the rings are back after the washer', Object.keys(await T(p)).some((x) => x.startsWith('ring-'))); }
  console.log(`same: RB-4 ${way} ${await p.evaluate(() => JSON.stringify([window.base.record(), window.base.state().own, window.base.state().board, window.base.counts.decisions, window.base.counts.nexts, window.base.counts.moveOn]))}`); void line; await p.close(); } });

// RB-5: the lever drawn up by hand and sent up by a plain click
await part('RB-5', async () => { const line = {}; for (const way of ['hand', 'click']) { const p = await L.open('levels/1-engine-fire/index.html?fx=on&at=ready', { ready: READY }); await p.until(() => { const t = window.base.targets(); return window.base.step === 'ready' && t.handle && t['notch-full']; }); await p.go(1500); const at = async (k) => p.evaluate((q) => { const b = document.querySelector(`[data-ef="${q}"]`).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, k), h = await at('handle'), f = await at('notch-full'), n = `RB-5-${way}`;
  if (NEW && way === 'hand') await p.snap(`${n}-0${C}`); if (way === 'hand') { await p.mouse.move(...h); await p.mouse.down(); for (let i = 1; i <= 16; i++) { await p.mouse.move(h[0], h[1] + (f[1] - h[1]) * i / 16); await p.go(50); if (NEW && i === 9) await p.snap(`${n}-notch${C}`); } await p.mouse.up(); } else await p.mouse.click(...f);
  if (NEW) { await p.go(350, 50); await p.three(`${n}-fire${C}`, 900); } await p.until(() => window.base.step === 'warning-a'); line[way] = await p.evaluate(() => JSON.stringify([window.base.step, window.base.lever(), window.base.record(), window.base.counts && window.base.counts.decisions])); if (NEW && way === 'hand') console.log('   music', (await music(p)).slice(0, 300)); await p.close(); }
  same('RB-5', line, ['hand', 'click']); });

// RB-6: the ordinary flight, every ring, and a flight that is frozen before the last ring
await part('RB-6', async () => { const p = await L.open('levels/3-navigation-malfunction/index.html?fx=on&at=ordinary', { ready: READY }); await p.until(() => !!window.base.targets().fly && window.base.step === 'ordinary'); await p.go(600); await p.mouse.click(...(await T(p)).fly); await p.until(() => window.base.prog() >= 2, null, { per: 50 }); if (NEW) { for (const x of ['a', 'b', 'c']) { await p.go(60, 20); await p.snap(`RB-6-ring-${x}${C}`); } await p.go(500); await p.snap(`RB-6-ring-d${C}`); } await p.until(() => window.base.prog() >= 11.99, null, { per: 50 }); if (NEW) await p.three(`RB-6-last${C}`, 600);
  await p.until(() => window.base.step === 'passed' || window.base.step === 'choose'); console.log(`same: RB-6 ${await p.evaluate(() => JSON.stringify([window.base.record(), window.base.counts.decisions]))}`); await p.close(); });

// the music of the whole game: how full it is when a level opens, at the map and at the end, and the silence in T-Minus 60
await part('MU', async () => { if (OLD) return; for (const [i, n] of [[1, 1], [2, 1], [3, 2], [4, 2], [5, 3], [6, 3]]) { const p = await L.open(`game/index.html?fx=on&step=${i}`, { ready: () => window.game && document.querySelector('iframe'), clock: false }); await p.waitForTimeout(2500); const s = await p.evaluate(() => (window.game.music || window.game.sound)()); L.check(`MU level ${i} opens at ${n}`, s.state && s.state.stage === n, JSON.stringify(s.state || s).slice(0, 200)); await p.close(); } });

// the contact sheet
if (NEW) { const all = fs.readdirSync(L.dir).filter((f) => /^(RB|MU)-.*\.jpg$/.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })); if (all.length) { const p = await L.browser.newPage({ viewport: { width: 6 * 330 + 10, height: 400 } });
  await p.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(6,320px);gap:10px;padding:10px}figure{margin:0}img{width:320px;height:180px;display:block}</style><main>${all.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(L.dir, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('')}</main>`);
  await p.waitForTimeout(800); await p.screenshot({ path: path.join(L.dir, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true }); console.log('sheet', all.length, 'pictures', path.join(L.dir, 'sheet.jpg')); await p.close(); } }
await L.close(); process.exit(L.faults || L.errors ? 1 : 0);
