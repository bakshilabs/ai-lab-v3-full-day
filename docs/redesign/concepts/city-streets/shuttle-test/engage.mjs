// The proof of CS-3 (the stop before the model dog is held on a breath) of docs/redesign/engagement/BUILD-PLAN.md, with real mouse events at 1280 by 720.
//   node engage.mjs [--port 7432] [--only notyet,pass] [--calm] [--root <folder with an unchanged copy of docs/redesign>]
// notyet: the dog before any practice, which the shuttle does not pass.  pass: the shuttle practises with animals first, and then the dog's test is run again. There is no hand action in this item: the child asks for the test and watches
import path from 'path'; import { fileURLToPath } from 'url'; import { lab, want, OLD, CALM } from '../game/engage-kit.mjs';
const L = await lab(path.dirname(fileURLToPath(import.meta.url))), c = CALM ? '-calm' : '';
async function play(way) { const p = await L.open(`shuttle-test/index.html?fx=on&at=board`, { ready: () => !!(window.trial && window.trial.cur) });
  const tok = async (name) => { const q = await p.evaluate((name) => { const r = [...document.querySelectorAll('button.tok')].find((x) => x.querySelector('span').textContent === name).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, name); await p.mouse.move(...q); await p.mouse.down(); await p.mouse.up(); await p.go(50); };
  await p.go(1500, 100);   // the dog has been set down before in this start, so one click runs its test
  if (way === 'notyet') await tok('Dog'); else { await p.press('button', 'Go to the practice room'); await p.go(2500, 100); await tok('Animals'); await p.go(300); await p.press('button', 'Start the practice'); await p.press('button', 'Test again: Dog'); }
  if (!OLD) { await p.until(() => window.trial.cur.near, null, { per: 50 }); await p.three(`CS-3-${way}${c}`, 0); }
  await p.until(() => document.querySelector('.plate.res') && !document.querySelector('.plate.res').hidden && /Stopped/.test(document.querySelector('.plate.res').textContent), null, { per: 50 }); await p.go(500); if (!OLD) await p.snap(`CS-3-${way}-d${c}`);
  await p.until(() => window.trial.S.res.dog.out && window.trial.S.now === null, null, { per: 100 }); await p.go(500);
  const r = await p.evaluate(() => ({ dog: window.trial.S.res.dog, words: document.querySelector('.plate.res').textContent, step: document.getElementById('step').textContent, say: document.getElementById('say').innerText })); if (!OLD) { const lean = await p.evaluate(() => window.trial.cur.leans()); L.check('the shuttle stands level again', Math.abs(lean) < 0.01, `${lean} degrees`); console.log('   what the music was asked for:', await p.evaluate(() => JSON.stringify(window.__music))); }
  console.log(`way: ${way}  record: ${JSON.stringify(r)}`); await p.done(); return r; }
for (const way of ['notyet', 'pass']) if (want(way)) { try { const r = await play(way); L.check(`${way}: the test ${way === 'pass' ? 'is passed' : 'is not passed yet'}`, (r.dog.out === 'pass') === (way === 'pass'), r.dog.out); } catch (e) { L.faults++; console.log('FAILED', way, e.message.split('\n')[0]); } }
await L.close(); process.exit();
