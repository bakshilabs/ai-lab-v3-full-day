// mouse.mjs: plays the first piece with a real mouse, and takes a picture after each step.
//   node mouse.mjs [--out=first] [--stand-in] [--card]
// --stand-in plays on plain shapes, before the shelf is baked. Without --card the browser draws with the processor, so the speed it shows means nothing.
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { serve } from '../../../careers-chapter/shell/serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const given = process.argv.slice(2);
const has = (n) => given.includes(`--${n}`);
const opt = (n, d) => (given.find((a) => a.startsWith(`--${n}=`)) || `=${d}`).split('=')[1];
const out = path.join(here, 'pictures', opt('out', has('stand-in') ? 'stand-in' : 'first'));
fs.mkdirSync(out, { recursive: true });
const server = await serve(7108);
const { chromium } = createRequire(import.meta.url)('playwright');
const drawing = has('card') ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const browser = await chromium.launch({ args: drawing });
let failed = 0;
const check = (what, yes) => {
  failed += yes ? 0 : 1;
  console.log(yes ? 'ok    ' : 'FAILED', what);
};
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.setDefaultTimeout(240000);
  page.on('pageerror', (e) => { failed++; console.log('FAILED page error:', (e.stack || e.message).slice(0, 900)); });
  page.on('console', (m) => { if (m.type() === 'error') { failed++; console.log('FAILED console:', m.text().slice(0, 1600)); } });
  await page.goto(`http://127.0.0.1:7108/concepts/ocean-robotics-lab/levels/7-my-research-station/index.html?new${has('stand-in') ? '&stand-in' : ''}`);
  await page.waitForFunction(() => window.ready);
  const at = (x, y, z) => page.evaluate((p) => window.shelf.at(...p), [x, y, z]);
  const state = () => page.evaluate(() => ({ list: window.shelf.play.read(), flying: window.shelf.play.flying, riding: window.shelf.play.riding, holding: window.shelf.play.holding, band: window.shelf.$('say').innerText }));
  const middle = async (q) => { const b = await page.locator(q).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const shot = async (name) => { await page.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 90 }); };
  // the play moves on by its own clock, which a slow machine draws in few steps, so the script waits for what it needs to see and not for a time
  const until = (f) => page.waitForFunction(f);
  const settled = (n) => page.waitForFunction((k) => window.shelf.play.placed.length === k && !window.shelf.play.holding && window.shelf.play.placed.every((p) => p.picks && Math.abs(p.group.rotation.x) < 0.01), n);
  await shot('1-empty');
  check('there is nothing to undo yet', !await page.locator('#tray button').first().isVisible());

  // the dome: a press picks it up and a second press puts it down
  await page.mouse.move(...await middle('[data-part=dome]'));
  await page.mouse.down();
  await page.mouse.up();
  check('the first press holds the dome', (await state()).holding);
  await page.mouse.move(...await at(0.5, 0.05, -3), { steps: 5 });
  await page.waitForTimeout(900);
  await shot('2-dome-held');
  await page.mouse.down();
  await page.mouse.up();
  await settled(1);
  await shot('3-dome-lands');
  let now = await state();
  check(`the dome stands where the mouse was: ${JSON.stringify(now.list)}`, now.list.length === 1 && Math.hypot(now.list[0].x - 0.5, now.list[0].z + 3) < 0.8);
  check(`Florence says so: ${now.band}`, now.band.includes('room'));

  // the lamp mast: a drag from the shelf
  await page.mouse.move(...await middle('[data-part=mast]'));
  await page.mouse.down();
  await page.mouse.move(...await at(2.9, 0.05, -1.9), { steps: 8 });
  await page.waitForTimeout(600);
  await page.mouse.up();
  await settled(2);
  now = await state();
  check('a drag puts the mast down', now.list.length === 2 && !now.holding);
  const mast = now.list.find((p) => p.kind === 'mast');
  const lamp = () => at(mast.x, 2.05, mast.z);
  await page.mouse.move(...await lamp());
  await page.waitForTimeout(400);
  await page.mouse.down();
  await page.mouse.up();
  await until(() => window.shelf.play.placed.find((p) => p.kind === 'mast').lit > 0.97);
  await shot('4-lamp-on');
  check('a press on the lamp switches it on', (await state()).list.find((p) => p.kind === 'mast').on);
  await page.mouse.down();
  await page.mouse.move(...await at(4.4, 0.2, -0.9), { steps: 6 });
  await page.waitForTimeout(500);
  await page.mouse.up();
  await shot('5-lamp-turned');
  now = (await state()).list.find((p) => p.kind === 'mast');
  check(`a drag turns the lamp and leaves it on: ${now.aim}`, now.on && now.aim[1] > -1.8);

  // Grebe's loop, seen from the sand and then through its own camera
  await page.locator('#tray .btn', { hasText: 'Send Grebe' }).click();
  check('Grebe leaves the dock', (await state()).flying);
  await page.waitForTimeout(6500);
  await shot('6-loop');
  await page.mouse.click(...await middle('.porthole'));
  await page.waitForTimeout(3500);
  check('the child rides along', (await state()).riding === 1);
  await shot('7-ride');
  await page.waitForTimeout(4500);
  await shot('8-ride-later');
  await until(() => !window.shelf.play.flying);
  await page.waitForTimeout(3500);
  await shot('9-home');
  now = await state();
  check(`Grebe is home: ${now.band}`, now.band.includes('loop') && !now.riding);

  // picking up, putting away, and taking back
  await page.mouse.move(...await at(now.list[0].x, 0.9, now.list[0].z));
  await page.waitForTimeout(400);
  await page.mouse.down();
  await page.mouse.up();
  check('a press picks the dome up again', (await state()).holding);
  await page.mouse.move(...await middle('[data-part=dome]'), { steps: 5 });
  await page.mouse.down();
  await page.mouse.up();
  check('a press on the shelf puts it away', (await state()).list.length === 1);
  await page.locator('#tray button').first().click();
  check('one undo brings it back', (await state()).list.length === 2);
  await page.waitForTimeout(1200);
  await shot('10-undone');
} catch (e) {
  failed++;
  console.log('FAILED', e.message.slice(0, 900));
}
await browser.close();
server.close();
console.log(failed ? `${failed} things failed` : 'everything passed', out);
process.exit(failed ? 1 : 0);
