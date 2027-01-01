// play-check.mjs: plays the free play of the wharf with the real mouse, and takes a picture of each moment.
//   node <this file> out=<folder> [port=7148] [place=stand-in | real]
// place=stand-in (the one it takes by itself) puts check/stand-in.js in the place of the baked wharf. place=real needs ../web/, which export.py makes.
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { browser, errorsOf, serve, sheet } from '../../../../careers-chapter/shell/serve.mjs';

const words = Object.fromEntries(process.argv.slice(2).map((w) => w.split('=')));
const HERE = path.dirname(fileURLToPath(import.meta.url)), out = words.out;
if (!out) throw new Error('say where the pictures go: out=<folder>');
const server = await serve(+words.port || 7148), b = await browser();
const page = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errors = errorsOf(page), pictures = [], wrong = [];
if (words.place !== 'real') {
  const body = await readFile(path.join(HERE, 'stand-in.js'), 'utf8');
  await page.route('**/careers-chapter/place/place.js', (r) => r.fulfill({ contentType: 'text/javascript', body }));
  await page.route('**/wharf/web/still.jpg', async (r) => r.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="800" height="450" fill="#9fc4e2"/></svg>' }));
}
const ok = (yes, what) => { console.log(`${yes ? 'ok   ' : 'WRONG'} ${what}`); if (!yes) wrong.push(what); };
const shot = async (name) => {
  const pic = await page.screenshot({ path: path.join(out, `${String(pictures.length + 1).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 90 });
  pictures.push({ name, pic });
};
const world = () => page.evaluate(() => JSON.parse(JSON.stringify(window.wharf.world)));
const where = (x, y) => page.evaluate(([a, c]) => window.wharf.where(a, c), [x, y]);
const middle = async (name) => { const r = await page.locator(`[data-name="${name}"]`).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
const click = async (name) => { await page.mouse.move(...await middle(name)); await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(350); };
const press = (label) => page.getByRole('button', { name: label, exact: true }).click();
const wait = (s) => page.waitForTimeout(s * 1000);
const painted = (w, kind) => w.ground.filter((g) => g === kind).length;

try {
  const url = `${server.url}concepts/climate-resilience-city/town/wharf/free-play.html`;
  await page.goto(url);
  await page.waitForFunction(() => window.wharf, null, { timeout: 120000 });
  await wait(1.5);
  await shot('the invitation');
  await page.locator('#tray button').first().click();
  await wait(0.8);
  await shot('the empty bank');

  await page.mouse.move(...await middle('wetland'));
  await wait(0.3);
  await shot('the name of a thing');
  await click('wetland');
  await page.mouse.move(...await where(5, 1));
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) { await page.mouse.move(...await where(5 + i * 0.9, 1)); await wait(0.03); }
  await shot('half way through a stroke');
  for (let i = 1; i <= 8; i++) { await page.mouse.move(...await where(15.8 + i * 0.6, 1)); await wait(0.03); }
  await page.mouse.up();
  await wait(1);
  ok(painted(await world(), 3) >= 7, 'a stroke of wetland along the river');
  await shot('the reeds');
  await click('meadow');
  await page.mouse.move(...await where(9, 5));
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) { await page.mouse.move(...await where(9 + i * 0.7, 5)); await wait(0.03); }
  await page.mouse.up();
  await wait(1);
  ok(painted(await world(), 2) >= 3, 'a stroke of flower meadow');

  await click('trees');
  for (const [x, y] of [[9, 7.5], [13, 8.2], [18, 7]]) {
    await page.mouse.move(...await where(x, y));
    await wait(0.15);
    await page.mouse.down();
    await page.mouse.up();
    await wait(0.5);
  }
  ok((await world()).things.length === 3, 'three trees, by clicks');
  await page.mouse.move(...await middle('bench'));
  await page.mouse.down();
  await page.mouse.move(...await where(11, 6.4), { steps: 8 });
  await wait(0.2);
  await shot('a bench is carried');
  await page.mouse.up();
  await wait(0.6);
  ok((await world()).things.filter((t) => t.kind === 'bench').length === 1, 'a bench, dragged from the pontoon');
  await shot('planted and built');

  await click('shower');
  await wait(2);
  await shot('two seconds after Shower');
  await wait(9);
  await shot('the river has come up');
  const w = await page.evaluate(() => ({ river: window.wharf.river, story: window.wharf.bank.water.story(), stands: [...window.wharf.bank.water.depth].filter((d, k) => d > 0.014 && !window.wharf.bank.water.kind[k]).length }));
  console.log('     ', JSON.stringify(w));
  ok(w.river > 0.4 && w.stands > 20, 'the river climbs the bank and water stands on the setts');
  for (let i = 1; i <= 3; i++) { await click('east'); await wait(1.7); await shot(`stop ${i} of the walk`); }
  ok(await page.evaluate(() => window.wharf.stop) === 3, 'three stops along the bank');
  await click('sun');
  await wait(2.2);
  await shot('two seconds after Sun');
  for (let i = 0; i < 3; i++) { await click('west'); await wait(1.7); }

  // lifting, by one click, and putting away
  await page.evaluate(() => window.wharf.walk(1));
  await wait(1.8);
  const was = (await world()).things.length, tree = (await world()).things.find((t) => t.kind.startsWith('tree'));
  const [tx, ty] = await where(tree.x, tree.y);
  await page.mouse.move(tx, ty - 4);
  await page.mouse.down();
  await page.mouse.up();
  await wait(0.3);
  ok((await world()).things.length === was - 1, 'a click lifts a tree');
  await page.mouse.move(...await where(14, 5), { steps: 5 });
  await shot('a tree in the hand');
  await page.mouse.down();
  await page.mouse.up();
  await wait(0.5);
  ok((await world()).things.length === was, 'the next click sets it down');
  const before = JSON.stringify(await world());
  await press('Undo');
  await wait(0.4);
  ok(JSON.stringify(await world()) !== before, 'Undo takes the last change back');
  const kept = JSON.stringify(await world());
  await page.reload();
  await page.waitForFunction(() => window.wharf, null, { timeout: 120000 });
  await wait(1);
  ok(JSON.stringify(await world()) === kept, 'the bank is as it was after the page is loaded again');
  await page.locator('#tray button').first().click();
  await wait(1);
  await press('Start again');
  await wait(0.5);
  await shot('Start again asks');
  await page.getByRole('button', { name: /^Yes/ }).click();
  await wait(1);
  ok(painted(await world(), 0) === 80 && !(await world()).things.length, 'Start again empties the bank');

  // forty things and sixty, in the rain
  for (const n of [40, 60]) {
    await page.evaluate((k) => window.wharf.fill(k), n);
    await click(n === 40 ? 'shower' : 'sun');
    await wait(3);
    const rate = await page.evaluate(() => new Promise((done) => { let k = 0; const from = performance.now(), f = () => { k++; const t = performance.now() - from; if (t > 3000) done(k * 1000 / t); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    console.log(`      ${n} things: ${rate.toFixed(0)} pictures a second`);
    await shot(`${n} things`);
  }
  await press('I’ve finished for now');
  await wait(0.6);
  await shot('the child leaves');
} catch (e) {
  wrong.push(String(e));
  console.log('STOPPED', e);
  await shot('where it stopped').catch(() => {});
}
await sheet(b, pictures, path.join(out, 'sheet.jpg'), { cols: 4, wide: 600 });
console.log(errors.length ? `ERRORS\n${[...new Set(errors)].join('\n')}` : 'no page errors');
console.log(wrong.length || errors.length ? `FAILED: ${wrong.join('; ')}` : 'PASS');
await b.close();
server.close();
process.exitCode = wrong.length || errors.length ? 1 : 0;
