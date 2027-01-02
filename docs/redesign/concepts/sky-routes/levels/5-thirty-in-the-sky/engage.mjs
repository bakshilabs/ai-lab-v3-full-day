// Proves the engagement round of Thirty in the Sky (SR-5): from the day board, "Keep this day" is pressed with the real mouse. Pictures in pictures/engage/, one printed line for each check.
//   node engage.mjs [--old <folder>] [--calm] [--port 7442]      see ../../game/engage-kit.mjs
import path from 'path'; import { fileURLToPath } from 'url'; import { lab, OLD, CALM } from '../../game/engage-kit.mjs';
const L = await lab(path.dirname(fileURLToPath(import.meta.url))), pre = CALM ? 'calm-' : '';
const RECORD = { colour: 'orange', pads: [1, 3, 6], rules: { painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 }, way: { path: 'wide', minutes: 6, delayed: 7, byHand: true } };
const p = await L.open('levels/5-thirty-in-the-sky/index.html?fx=on&at=day', { ready: () => window.sky && window.sky.step === 'day', record: { 'skyroutes.v1': RECORD } }); await p.go(4000, 200);
const b = await p.locator('button:text-is("Keep this day")').boundingBox(); await p.mouse.move(b.x + 40, b.y + b.height / 2); await p.mouse.down(); await p.mouse.up(); await p.go(100);
L.say('record:', await p.evaluate(() => localStorage.getItem('skyroutes.v1')));
const next = () => p.evaluate(() => (window.skyNext ? window.skyNext() : null));
const end = () => p.evaluate(() => window.sky.ending());
if (!OLD) { await p.go(2800); await p.snap(`${pre}SR-5-breath`); await p.until(() => window.sky.ending().reach > 50, null, { per: 50 }); L.say('next press during the wave:', JSON.stringify(await next()), JSON.stringify(await end())); await p.snap(`${pre}SR-5-a`); await p.go(500, 50); await p.snap(`${pre}SR-5-b`);
  if (!CALM) await p.until(() => window.sky.ending().sparks > 6, null, { per: 50 }); L.say('sparks:', JSON.stringify(await end())); await p.snap(`${pre}SR-5-c`); await p.go(150, 50); await p.snap(`${pre}SR-5-sparks-a`); await p.go(150, 50); await p.snap(`${pre}SR-5-sparks-b`); L.check('every window and the three pads are lit', (await end()).reach === 1e6 && (await end()).pads === 3, JSON.stringify(await end()));
  await p.go(4500, 100); await p.snap(`${pre}SR-5-d`); const n = await next(); L.check('the turning outline is back on the next press after the wave', !!n.chosen, JSON.stringify(n)); }
else await p.go(8000, 200);
const press = p.locator('button:text-is("Play again")'); L.check('the next button can be pressed', await press.isEnabled()); L.say('music:', JSON.stringify(await p.evaluate(() => window.__music))); L.say('record at the end:', await p.evaluate(() => localStorage.getItem('skyroutes.v1')));
await L.close();
