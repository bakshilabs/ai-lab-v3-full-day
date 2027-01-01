// play-pictures.mjs: plays the free play piece with the mouse, as a child does, takes a picture at each step, and checks what happened.
//
//   NODE_PATH=…/tools/shim/node_modules node <this file> out=<folder> [port=7121] [sharp=1] [query=web=…&bare=1]
//
// It waits for what it can see on the page and not for a number of seconds, so a slow machine gives the same play.
import path from 'node:path';
import { mkdir, readFile } from 'node:fs/promises';
import { browser, errorsOf, serve, sheet } from '../../../careers-chapter/shell/serve.mjs';

const words = Object.fromEntries(process.argv.slice(2).map((w) => [w.slice(0, w.indexOf('=')), w.slice(w.indexOf('=') + 1)]));
await mkdir(words.out, { recursive: true });
const server = await serve(Number(words.port || 7121));
const b = await browser();
const page = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: Number(words.sharp || 1) });
const errors = errorsOf(page);
const pictures = [];
const faults = [];
const until = (f, what) => page.waitForFunction(f, null, { timeout: 60000 }).catch(() => { faults.push(`never happened: ${what}`); });
const state = () => page.evaluate(() => window.lab.play.state);
const points = () => page.evaluate(() => window.lab.play.points());
async function snap(name) {
  const file = path.join(words.out, `${String(pictures.length + 1).padStart(2, '0')}-${name}.jpg`);
  await page.screenshot({ path: file, type: 'jpeg', quality: 92 });
  pictures.push({ name, pic: await readFile(file) });
}
/** Press, drag over the hand, and let go; or, with click: true, a click on the thing and a click on the hand. */
async function bring(name, { click = false } = {}) {
  const p = await points();
  await page.mouse.move(p[name].x, p[name].y, { steps: 6 });
  await page.mouse.down();
  if (click) await page.mouse.up();
  const palm = (await points()).palm;
  await page.mouse.move(palm.x - 60, palm.y + 40, { steps: 14 });
  await page.mouse.move(palm.x + 6, palm.y, { steps: 6 });
  await page.waitForTimeout(260);
  await snap(`${name}-spreading`);
  await page.waitForTimeout(900);
  await page.mouse.move(palm.x + 70, palm.y - 60, { steps: 6 });
  if (click) await page.mouse.down();
  await page.mouse.up();
  await page.waitForTimeout(500);
}

try {
  await page.goto(`${server.url}concepts/healthtech-lab/lab/room/play.html?${words.query || ''}`);
  await page.waitForFunction(() => window.lab && window.lab.ready, null, { timeout: 120000 });
  await page.waitForTimeout(700);
  await snap('before-the-first-click');

  await bring('teal');
  await bring('metal');
  if ((await state()).now.wrap !== 'metal') faults.push('the metal did not come to the hand');
  await snap('teal-metal');
  await bring('berry', { click: true });
  await bring('pearl');
  await snap('berry-pearl');
  await bring('copper');
  await bring('cork', { click: true });
  await snap('copper-cork');
  await bring('sky');
  await bring('woven');
  await snap('sky-woven');
  const { now } = await state();
  if (now.wrap !== 'woven' || now.colour !== '#3f9fe0') faults.push(`the hand wears ${now.colour} ${now.wrap}, not sky blue woven cloth`);

  // it follows the pointer, and waves
  for (const x of [420, 860, 420, 860, 640]) await page.mouse.move(x, 250, { steps: 9 });
  await snap('waving');

  // the cup, by dragging
  let p = await points();
  await page.mouse.move(p.cup.x - 40, p.cup.y - 30, { steps: 8 });
  await page.waitForTimeout(400);
  await snap('near-the-cup');
  await page.mouse.move(p.cup.x, p.cup.y, { steps: 4 });
  await page.mouse.down();
  await until(() => window.lab.play.state.carried, 'the hand takes the cup (drag)');
  await snap('holding-the-cup');
  await page.mouse.move(640, 270, { steps: 20 });
  await page.waitForTimeout(700);
  await snap('cup-lifted');
  const high = (await state()).cup[1];
  if (high < 0.1) faults.push(`the cup was lifted only ${high} m`);
  await page.mouse.up();
  await until(() => !window.lab.play.state.carried, 'the cup is put down (drag)');
  await page.waitForTimeout(700);
  await snap('cup-put-down');

  // the cup again, with a click and a click
  p = await points();
  await page.mouse.click(p.cup.x, p.cup.y);
  await until(() => window.lab.play.state.carried, 'the hand takes the cup (click)');
  await page.mouse.move(720, 300, { steps: 12 });
  await page.waitForTimeout(600);
  await page.mouse.click(720, 300);
  await until(() => !window.lab.play.state.carried, 'the cup is put down (click)');

  await page.getByRole('button', { name: '[nearer]' }).click();
  await page.waitForTimeout(1800);
  await snap('nearer');
  const before = await page.evaluate(() => window.lab.place.light.now);
  await page.getByRole('button', { name: '[light]' }).click();
  await page.waitForFunction((was) => window.lab.place.light.now !== was, before, { timeout: 30000 }).catch(() => faults.push('the light did not change'));
  await page.waitForTimeout(400);
  await snap(`light-after-${before}`);
} catch (e) {
  faults.push(String(e.message).split('\n')[0]);
}
console.log(JSON.stringify(await state().catch(() => null)));
await sheet(b, pictures, path.join(words.out, 'sheet.jpg'), { cols: 4, wide: 560 });
await b.close();
server.close();
for (const line of [...new Set(errors)]) console.log(`ERROR ${line}`);
for (const line of faults) console.log(`FAULT ${line}`);
console.log(`${pictures.length} pictures, ${errors.length} errors, ${faults.length} faults: ${path.join(words.out, 'sheet.jpg')}`);
process.exitCode = errors.length || faults.length ? 1 : 0;
