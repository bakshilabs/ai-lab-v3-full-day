// Plays the sample path of BRIEF.md with the real mouse, at 1280 by 720, and saves a picture of every step to pictures/play/ with a contact
// sheet at pictures/sheet.jpg. Buttons are found by their words or role and pressed in their middle; the apples to photograph are pressed at
// their pixel positions in the photo view, which stands still.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs
import { open } from './common.mjs';
const R = await open('play'); const p = await R.page(1280, 720); const t0 = Date.now(); const T = () => ((Date.now() - t0) / 1000).toFixed(1);
const log = (...a) => console.log(`[${T()}s]`, ...a);
// where the apples are in the photo view at 1280 by 720
const APPLE = { russet1: [588, 86], russet2: [701, 209], russet3: [893, 193], 'red-shade1': [1066, 202], greening1: [835, 85] };
const say = () => p.evaluate(() => window.farm.say());
const closeCard = () => R.clickAt(p, 700, 470);
try {
  await p.waitForTimeout(1500); await R.shot(p, 'start', 'The row view at 17:30, the season card and Rosa calling'); await p.waitForTimeout(2200); await R.shot(p, 'start-2', 'The card has gone; the button is on the trolley');
  // (backlog plan 10) the opening's first page is a shared instruction page; its "Next" leaves the second sentence and the button
  if (await p.$('[data-instruct=next], [data-instruct=last]')) { await R.press(p, '[data-instruct=next], [data-instruct=last]'); await p.waitForTimeout(900); }
  await R.press(p, 'button:has-text("Start the harvest")'); log('started');
  for (const [ms, n] of [[1500, 'run-a'], [1400, 'run-heap'], [1500, 'run-b'], [2600, 'run-c']]) { await p.waitForTimeout(ms); await R.shot(p, n, 'The first run'); }
  await R.step(p, 'result'); await p.waitForTimeout(1800); await R.shot(p, 'wrong', `The first result: ${await say()}`); log('result 1', JSON.stringify(await p.evaluate(() => window.farm.shown())));
  for (const id of ['r6', 'r4', 'r8']) { await R.press(p, `[data-role="ring:${id}"]`); await p.waitForTimeout(900); await R.shot(p, `card-${id}`, await p.evaluate(() => window.farm.card())); if (id !== 'r8') await closeCard(); }
  log('after cards:', await say()); await closeCard(); await p.waitForTimeout(3000); await R.shot(p, 'ideas', 'Three people hold out their ideas');
  // the summer crate
  await R.press(p, '[data-role="idea:crate"]'); await p.waitForTimeout(700); await R.shot(p, 'crate-pages', 'Six summer pages fly into the book');
  await R.press(p, 'button:has-text("Try the next row")'); await p.waitForTimeout(2500); await R.shot(p, 'crate-run', 'The next row at twice the speed');
  await R.step(p, 'ideas'); await p.waitForTimeout(1200); await R.shot(p, 'crate-result', await say()); log('crate', JSON.stringify(await p.evaluate(() => window.farm.shown())));
  // the rule
  await R.press(p, '[data-role="idea:rule"]'); await p.waitForTimeout(900); await R.shot(p, 'rule-slate', 'The slate hangs on Pip');
  await R.press(p, 'button:has-text("Try the next row")'); await R.step(p, 'ideas'); await p.waitForTimeout(1200); await R.shot(p, 'rule-result', await say()); log('rule', JSON.stringify(await p.evaluate(() => window.farm.shown())));
  // the camera: three russets, each labelled ripe
  await R.press(p, '[data-role="idea:camera"]'); await R.step(p, 'camera'); await R.move(p, 640, 300); await p.waitForTimeout(500); await R.shot(p, 'camera', await say());
  for (const id of ['russet1', 'russet2', 'russet3']) { await R.move(p, ...APPLE[id]); await p.waitForTimeout(250); if (id === 'russet1') await R.shot(p, 'frame', 'The frame over a russet'); await R.clickAt(p, ...APPLE[id]); await p.waitForTimeout(700); if (id === 'russet1') await R.shot(p, 'photo', 'The photograph, the robot\'s eye and Grandad Joe');
    await R.press(p, '[data-role="label:Ripe"]'); await p.waitForTimeout(800); }
  await R.shot(p, 'three-russets', await say());
  await R.press(p, '[data-role="run"]'); await p.waitForTimeout(4000); await R.shot(p, 'dusk-run', 'The run at dusk, the lanterns coming on'); await R.step(p, 'result'); await p.waitForTimeout(1800);
  await R.shot(p, 'result-8', await say()); log('russets', JSON.stringify(await p.evaluate(() => window.farm.shown())));
  { const b = await R.box(p, '.tries .before'); await R.move(p, b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(500); await R.shot(p, 'before', 'Looking at the picture marked Before'); }
  // change the photographs: take out two russets, add a red apple in shadow and a greening
  await R.press(p, '[data-role="change"]'); await R.step(p, 'camera');
  for (let i = 0; i < 2; i++) { await R.press(p, '[data-role="page1"]'); await p.waitForTimeout(300); if (!i) await R.shot(p, 'take-out', 'Take this page out'); await R.press(p, '[data-role="takeout"]'); await p.waitForTimeout(400); }
  for (const id of ['red-shade1', 'greening1']) { await R.clickAt(p, ...APPLE[id]); await p.waitForTimeout(700); if (id === 'red-shade1') await R.shot(p, 'photo-shadow', 'A red apple in shadow, as Pip sees it'); await R.press(p, '[data-role="label:Ripe"]'); await p.waitForTimeout(800); }
  await R.shot(p, 'three-kinds', await say());
  await R.press(p, '[data-role="run"]'); await p.waitForTimeout(2500); await R.shot(p, 'fast-run', 'The second dusk run, twice as fast'); await R.step(p, 'result'); await p.waitForTimeout(1800);
  await R.shot(p, 'result-12', await say()); log('three kinds', JSON.stringify(await p.evaluate(() => window.farm.shown())));
  await R.press(p, '[data-role="send"]'); await p.waitForTimeout(2600); await R.shot(p, 'truck', 'The truck leaves'); await R.step(p, 'end'); await p.waitForTimeout(600); await R.shot(p, 'end', await say());
  log('counts', JSON.stringify(await p.evaluate(() => window.farm.counts)), 'decisions', JSON.stringify(await p.evaluate(() => window.farm.decisions)));
  log('record', await p.evaluate(() => window.farm.record()));
} catch (e) { console.log('FAILED', e.message.split('\n')[0]); await R.shot(p, 'failed', 'where it stopped'); }
console.log('errors:', R.errors.length ? R.errors.join(' | ') : 'none'); console.log('sheet', await R.sheet('sheet.jpg', 4)); console.log(`careful play took ${T()} seconds`); await R.close();
