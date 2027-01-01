// play.mjs: plays the first piece of the Factory Studio with the mouse, and takes a picture of each step.
//   NODE_PATH=…/tools/shim/node_modules node <this file> out=<folder> [stand=1] [port=7168]
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { browser, errorsOf, serve, sheet } from '../../../careers-chapter/shell/serve.mjs';

const words = Object.fromEntries(process.argv.slice(2).map((w) => w.split('=')));
const out = path.resolve(words.out);
await mkdir(out, { recursive: true });
const server = await serve(Number(words.port || 7168));
const b = await browser();
const page = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errors = errorsOf(page);
const shots = [];
const shot = async (name) => {
  const pic = await page.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 90 });
  shots.push({ name, pic });
};
const told = [];
const check = (name, ok) => { told.push(`${ok ? 'yes' : 'NO '}  ${name}`); };
const made = () => page.evaluate(() => window.studio.line.made);

try {
  await page.goto(`${server.url}concepts/future-factory/levels/7-factory-studio/index.html${words.stand ? '?stand=1' : ''}`);
  await page.waitForFunction(() => window.studio && window.studio.ready, null, { timeout: 120000 });
  await page.waitForTimeout(700);
  await shot('1-empty');

  const spot = (kind) => page.evaluate((k) => window.studio.page(...window.studio.rackAt(k)), kind);
  const square = (c, r) => page.evaluate(([x, y]) => window.studio.page(...window.studio.squareMiddle(x, y)), [c, r]);
  // press, drag and let go
  const drag = async (kind, c, r) => {
    const [x0, y0] = await spot(kind);
    const [x1, y1] = await square(c, r);
    await page.mouse.move(x0, y0);
    await page.waitForTimeout(60);
    await page.mouse.down();
    await page.mouse.move((x0 + x1) / 2, (y0 + y1) / 2, { steps: 6 });
    await page.mouse.move(x1, y1, { steps: 6 });
    await page.waitForTimeout(120);
    await page.mouse.up();
    await page.waitForTimeout(140);
  };
  // every square can be reached by the mouse: its middle lies in the picture and under nothing that is laid over it
  const hidden = await page.evaluate(() => {
    const bad = [];
    for (let c = 0; c < 10; c++) {
      for (let r = 0; r < 6; r++) {
        const [x, y] = window.studio.page(...window.studio.squareMiddle(c, r));
        const on = document.elementFromPoint(x, y);
        if (!on || on.tagName !== 'CANVAS') {
          bad.push(`${c},${r}`);
        }
      }
    }
    return bad;
  });
  check(`all sixty squares lie free in the picture${hidden.length ? `: not ${hidden.join(' ')}` : ''}`, !hidden.length);

  await drag('printer', 2, 3);
  // while a piece is in the hand
  const [x0, y0] = await spot('belt');
  const [x1, y1] = await square(3, 3);
  await page.mouse.move(x0, y0);
  await page.mouse.down();
  await page.mouse.move(x1, y1, { steps: 8 });
  await page.waitForTimeout(250);
  await shot('2-carrying');
  await page.mouse.up();
  await page.waitForTimeout(140);
  // click to take and click to set down
  const [x2, y2] = await spot('belt');
  const [x3, y3] = await square(4, 3);
  await page.mouse.click(x2, y2);
  await page.mouse.move(x3, y3, { steps: 6 });
  await page.waitForTimeout(100);
  await page.mouse.click(x3, y3);
  await page.waitForTimeout(140);
  await drag('belt', 5, 3);
  await drag('belt', 5, 2);
  await drag('arm', 6, 2);
  check('six pieces stand on the floor', await page.evaluate(() => window.studio.line.pieces.length) === 6);
  await shot('3-placed');

  await page.click('#tray .btn.sun');
  await page.waitForTimeout(2600);
  await shot('4-printing');
  await page.waitForFunction(() => window.studio.line.made >= 1, null, { timeout: 60000 });
  await page.waitForTimeout(250);
  await shot('5-lit');
  check('a Glowbug was lit', await made() >= 1);

  await page.click('.studio-side .btn');
  await page.waitForTimeout(2300);
  await page.click('.studio-side .btn');
  await page.waitForTimeout(2300);
  await page.waitForFunction(() => window.studio.line.made >= 4, null, { timeout: 90000 });
  await shot('6-night');

  await page.click('#tray .btn:nth-child(2)');
  await page.waitForTimeout(3200);
  await shot('7-ride');
  await page.waitForTimeout(3000);
  await shot('8-ride-further');
  await page.waitForFunction(() => !window.studio.riding, null, { timeout: 60000 });
  // carried back to the rack
  const [x4, y4] = await square(5, 2);
  const [x5, y5] = await spot('belt');
  await page.mouse.move(x4, y4 - 14);
  await page.mouse.down();
  await page.mouse.move(x5, y5, { steps: 8 });
  await page.waitForTimeout(100);
  await page.mouse.up();
  await page.waitForTimeout(200);
  check('a belt was put back', await page.evaluate(() => window.studio.line.pieces.length) === 5);

  // a full floor, for the speed
  const full = await page.evaluate(() => {
    const { line, follow } = window.studio;
    line.pieces.slice().forEach((p) => line.remove(p));
    for (let r = 0; r < 4; r++) {
      ['printer', 'belt', 'belt', 'belt', 'belt', 'belt', 'arm', 'belt'].forEach((kind, c) => line.place(kind, c + 1, r + (r > 1 ? 2 : 0)));
    }
    follow();
    return line.pieces.length;
  });
  check(`a full floor holds ${full} pieces`, full === 32);
  await page.waitForTimeout(16000);
  await shot('9-full-floor-night');
  // how many pictures a second the page draws, and how long one takes on the card
  const rate = await page.evaluate(() => new Promise((done) => {
    let n = 0;
    const from = performance.now();
    const step = () => { n++; if (performance.now() - from > 3000) { done(n / 3); } else { requestAnimationFrame(step); } };
    step();
  }));
  const count = await page.evaluate(() => {
    let triangles = 0;
    let pieces = 0;
    window.studio.place.scene.traverseVisible((o) => {
      if (o.isMesh && o.material.visible !== false) {
        pieces++;
        triangles += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      }
    });
    return { triangles: Math.round(triangles), pieces };
  });
  told.push(`     ${Math.round(rate)} pictures a second with the full floor; ${count.triangles} triangles in ${count.pieces} pieces`);
  // close to a printer that is printing, and to an arm
  const near = (eye, at, name) => page.evaluate(([e, a]) => window.studio.glide(window.studio.stage, { eye: e, at: a, fov: 40 }, 0.2, { sound: false }), [eye, at]).then(() => page.waitForTimeout(500)).then(() => shot(name));
  const [px, , pz] = await page.evaluate(() => window.studio.squareMiddle(1, 5));
  await near([px + 0.5, 1.75, pz + 2.1], [px, 1.25, pz], '10-printer-close');
  const [ax, , az] = await page.evaluate(() => window.studio.squareMiddle(7, 5));
  await near([ax + 0.6, 1.9, az + 2.7], [ax, 0.95, az], '11-arm-close');
} catch (e) {
  errors.push(String(e));
  await shot('stopped-here');
}
await sheet(b, shots, path.join(out, 'sheet.jpg'), { cols: 3, wide: 640 });
console.log(told.join('\n'));
console.log(errors.length ? `ERRORS\n${[...new Set(errors)].join('\n')}` : 'no errors on the page');
process.exitCode = errors.length || told.some((t) => t.startsWith('NO')) ? 1 : 0;
await b.close();
server.close();
