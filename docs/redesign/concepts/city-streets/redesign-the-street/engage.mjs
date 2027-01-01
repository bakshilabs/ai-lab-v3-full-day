// The proof of CS-1 (the air clears like a curtain) and CS-4 (the strip carried with weight) of docs/redesign/engagement/BUILD-PLAN.md, with real mouse events at 1280 by 720.
//   node engage.mjs [--port 7430] [--only hand,click,dirty] [--calm] [--root <folder with an unchanged copy of docs/redesign>]
// hand: every strip is dragged.  click: every strip is clicked and then its space.  dirty: a street whose air is no cleaner than the street before, where nothing new may happen
import path from 'path'; import { fileURLToPath } from 'url'; import { lab, want, OLD, CALM } from '../game/engage-kit.mjs';
const L = await lab(path.dirname(fileURLToPath(import.meta.url))), MINE = ['walking', 'trees', 'cars', 'cars', 'bus', 'walking'], c = CALM ? '-calm' : '';
const at = (p, i) => p.evaluate((i) => window.part.project(...window.part.spotOf('space', i)), i), phase = (p, n) => p.until((n) => window.part.state.phase === n, n, { per: 200 });
const chip = (p, k) => p.evaluate((k) => { const r = document.querySelector(`[data-kind="${k}"]`).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, k);
async function play(way) { const p = await L.open(`redesign-the-street/index.html?fx=${way === 'hand' ? 'on' : 'off'}`, { ready: () => !!window.part }), pics = way === 'hand';
  await p.press('button', 'Start the street'); await phase(p, 'result', 200); const air0 = await p.evaluate(() => window.part.state.better); await p.press('button', 'Change the street'); await p.go(3000, 100);
  const street = way === 'dirty' ? ['walking', 'cars', 'cars', 'cars', 'cars', 'walking'] : MINE;
  for (const [i, k] of street.entries()) { const a = await chip(p, k), b = await at(p, i);
    if (way === 'hand') { const n = 12, show = i === 4; await p.mouse.move(...a); await p.mouse.down(); for (let s = 1; s <= n; s++) { await p.mouse.move(a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n); await p.go(30, 30); if (show && [4, 7, 10].includes(s)) await p.snap(`CS-4-carry-${'abc'[[4, 7, 10].indexOf(s)]}${c}`); }
      if (show && !OLD) { const lag = await p.evaluate(() => { const g = document.querySelector('.ghost'), r = g.getBoundingClientRect(); return [r.x + r.width / 2, g.style.rotate]; }); console.log('   the label at the end of a quick move: its middle is at', Math.round(lag[0]), 'and the mouse at', Math.round(b[0]), ', leaning', lag[1]); }
      await p.mouse.up(); if (show) { await p.until(() => window.part.state.strips[4] && window.part.state.strips[4].scale.x > 0.99, null, { per: 30 }); if (!OLD) { await p.go(60, 30); await p.three(`CS-4-land${c}`, 900); } } await p.go(900, 100); }
    else { await p.mouse.move(...a); await p.mouse.down(); await p.mouse.up(); await p.go(100); await p.mouse.move(...b); await p.mouse.down(); await p.mouse.up(); await p.go(900, 100); } }
  if (way === 'hand') { // a strip from the band that is let go off the street goes back, and the street is as it was
    const before = await p.evaluate(() => window.part.state.design.join()), a = await chip(p, 'bikes'); await p.mouse.move(...a); await p.mouse.down(); await p.mouse.move(a[0], a[1] - 60, { steps: 4 }); await p.go(200); await p.mouse.move(60, 300, { steps: 4 }); await p.go(100); await p.mouse.up(); await p.go(500); L.check('a strip let go off the street changes nothing, and its label is gone', await p.evaluate((b) => window.part.state.design.join() === b && !document.querySelector('.ghost'), before)); }
  const laid = await p.evaluate(() => window.part.state.design.join()); L.check(`${way}: the strips lie where the mouse put them`, laid === street.join(), laid);
  await p.press('button', 'Start the street');
  if (!OLD) { const cuts = await p.evaluate(() => window.part.state.running.curtain); L.check(`${way}: the curtain is ${way === 'dirty' ? 'not ' : ''}waiting`, cuts === (way !== 'dirty'), `air ${air0}`);
    if (cuts && pics) { await p.until(() => window.part.state.running && window.part.state.airAt > 0.02, null, { per: 80, max: 60000 }); console.log('   the edge is at', await p.evaluate(() => window.part.state.airAt.toFixed(2)), 'of its way'); const t = CALM ? 0.25 : 0.38; await p.snap(`CS-1-start${c}`); await p.until((t) => window.part.state.airAt >= t, t, { per: 20 }); await p.three(`CS-1${c}`, 0); } }
  await phase(p, 'result'); await p.go(700); if (pics) await p.snap(`CS-1-d${c}`);
  const r = await p.evaluate(() => { const q = window.part.state.runs.at(-1); return { key: q.key, street: q.street.join(), people: q.r.people, total: q.r.total, pollution: q.r.pollution, lamps: q.r.lamps, speed: q.r.speed, air: +window.part.state.better.toFixed(3), counts: document.querySelector('.tot b').textContent }; });
  if (way !== 'dirty') { await p.press('button', 'Ask Florence'); await p.go(300); await p.press('button', 'the air stays cleanest'); await p.press('button', 'Ask Florence'); await phase(p, 'laid'); await p.press('button', 'Start the street'); await phase(p, 'result', 200); await p.press('button', 'Keep a street'); await p.go(500); const n = await p.evaluate(() => window.part.state.runs.slice(-4).findIndex((q) => q.key === 'mine')); await p.press(`[data-keep="${n}"]`); await p.go(500); r.kept = await p.evaluate(() => localStorage.getItem('citystreets.v1')); }
  if (!OLD) console.log('   what the music was asked for:', await p.evaluate(() => JSON.stringify(window.__music)));
  console.log(`way: ${way}  record: ${JSON.stringify(r)}`); await p.done(); return JSON.stringify(r); }
const got = {}; for (const way of ['hand', 'click', 'dirty']) if (want(way)) { try { got[way] = await play(way); } catch (e) { L.faults++; console.log('FAILED', way, e.message.split('\n')[0]); } }
if (got.hand && got.click) L.check('the hand and the click give the same record', got.hand === got.click);
await L.close(); process.exit();
