// play.mjs: plays the first piece of the Yard with a real mouse, and takes a picture at each step.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this file> [wide=1280] [high=720] [port=7200] [out=<folder>]
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { browser, errorsOf, HERE as SHELL, serve, sheet } from '../../../careers-chapter/shell/serve.mjs';

void SHELL;
const words = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const wide = +(words.wide || 1280), high = +(words.high || 720), out = words.out || path.join(import.meta.dirname, 'pictures', String(wide));
await mkdir(out, { recursive: true });
const site = await serve(+(words.port || 7200)), b = await browser(), p = await b.newPage({ viewport: { width: wide, height: high } }), errors = errorsOf(p), pics = [], notes = [];
const shot = async (name) => {
  const pic = await p.screenshot({ type: 'jpeg', quality: 92 });
  await writeFile(path.join(out, `${name}.jpg`), pic);
  pics.push({ name, pic });
};
const at = async (name) => {
  const t = await p.evaluate(() => window.orbit.targets());
  if (!t[name]) throw new Error(`nothing here is called ${name}: ${Object.keys(t).join(' ')}`);
  return t[name];
};
const say = async (what, ok) => {
  notes.push(`${ok ? 'good' : 'WRONG'}  ${what}`);
  console.log(notes.at(-1));
};
const until = async (f, sec) => {
  for (let i = 0; i < sec * 5; i++) {
    if (await p.evaluate(f)) return true;
    await p.waitForTimeout(200);
  }
  return false;
};
// a drag in small steps; the place that it ends at is asked for again on the way, because everything in this sky moves
async function drag(from, to, { hold = null } = {}) {
  const a = await at(from);
  await p.mouse.move(a.x, a.y);
  await p.mouse.down();
  for (let i = 1; i <= 24; i++) {
    const c = await at(to);
    await p.mouse.move(a.x + (c.x - a.x) * i / 24, a.y + (c.y - a.y) * i / 24);
    await p.waitForTimeout(25);
    if (i === 15 && hold) await shot(hold);
  }
  const c = await at(to);
  await p.mouse.move(c.x, c.y);
  await p.waitForTimeout(180);
  await p.mouse.up();
}
const click = async (name) => {
  const c = await at(name);
  await p.mouse.click(c.x, c.y);
};
const counts = () => p.evaluate(() => ({ ...window.orbit.counts }));

try {
  await p.goto(`${site.url}concepts/orbit-rescue/lookout/sky/index.html?fresh`);
  await p.waitForFunction(() => window.ready, null, { timeout: 90000 });
  await shot('01-start');
  await click('tab-0');
  await p.waitForTimeout(600);
  await shot('02-drawer');
  await drag('piece-storm', 'place-2-2', { hold: '03-held' });
  await p.waitForTimeout(450);
  await shot('04-placed');
  await say('a satellite dragged to a lane is placed', (await counts()).placed === 1);
  // a click, and then a click
  await click('piece-mail');
  await p.waitForTimeout(200);
  const c = await at('place-1-7');
  await p.mouse.move(c.x, c.y, { steps: 12 });
  await p.waitForTimeout(250);
  const c2 = await at('place-1-7');
  await p.mouse.move(c2.x, c2.y);
  await p.mouse.down();
  await p.mouse.up();
  await say('a click and then a click places a satellite', (await counts()).placed === 2);
  await click('tab-1');
  await p.waitForTimeout(500);
  await drag('piece-dock', 'place-2-4');
  await say('a dock is placed', (await counts()).placed === 3);
  await click('tab-2');
  await p.waitForTimeout(500);
  await drag('piece-peek', 'place-2-3');
  await say('a helper is placed', (await counts()).placed === 4);
  await p.waitForTimeout(6000);
  await shot('05-loop');
  await say('the new helper flies its loop and docks', await until(() => window.orbit.counts.docks >= 1, 60));
  await shot('06-docked');
  // the Sun: by day, and then to night
  await drag('sun', 'sun-day');
  await p.waitForTimeout(300);
  await shot('07-day');
  await drag('sun', 'sun-dawn');
  await p.waitForTimeout(300);
  await drag('sun', 'sun-night');
  await p.waitForTimeout(300);
  await shot('08-night');
  await say('the Sun can be dragged to night', await p.evaluate(() => Math.abs(window.orbit.Y.sun) < 0.3));
  await say('wings shine as they come out of the shadow', await until(() => window.orbit.counts.glints >= 1, 25));
  await drag('sun', 'sun-dawn');
  // the rope of light: the helper that waited at the dock fetches the silent satellite
  const names = await p.evaluate(() => Object.keys(window.orbit.targets()));
  const hook = names.find((n) => n === 'hook-0-0') || names.find((n) => n.startsWith('hook'));
  await drag(hook, 'silent-1-5', { hold: '09-rope' });
  await say('the rope gives the helper a job', (await counts()).jobs === 1);
  await say('the helper takes hold of the old satellite', await until(() => window.orbit.helpers().some((h) => h.tow), 30));
  await p.waitForTimeout(2500);
  await shot('10-tow');
  await click((await p.evaluate(() => Object.keys(window.orbit.targets()))).find((n) => n === hook.replace('hook', 'eye')));
  await p.waitForTimeout(3200);
  await shot('11-ride');
  await p.waitForTimeout(3500);
  await shot('12-ride-later');
  await p.locator('#tray .btn').click();
  await p.waitForTimeout(2600);
  await say('"Come back" ends the ride', await p.evaluate(() => !window.orbit.Y.riding && window.orbit.S.riding === 0));
  await say('a new satellite is made from the old one', await until(() => window.orbit.counts.jobs === 1 && !window.orbit.busy(), 60));
  await shot('13-made');
  await click('turn-left');
  await p.waitForTimeout(1600);
  await click('pace-1');
  await p.waitForTimeout(300);
  await shot('14-turned');
  const kept = await p.evaluate(() => window.orbit.record());
  await say('the sky is saved', !!kept && kept.lanes.length === 3 && kept.lanes.flatMap((l) => l.places).filter(Boolean).length >= 8);
  const speed = await p.evaluate(() => new Promise((done) => {
    let n = 0;
    const t0 = performance.now(), f = () => {
      n++;
      if (performance.now() - t0 > 3000) done({ each: Math.round(n / 3), ms: +window.orbit.S.ms.toFixed(2), triangles: window.orbit.S.renderer.info.render.triangles });
      else requestAnimationFrame(f);
    };
    f();
  }));
  console.log('pictures a second', speed.each, ' milliseconds of work for each', speed.ms);
} catch (e) {
  await shot('99-stopped');
  await say(`the play stopped: ${e.message.slice(0, 400)}`, false);
}
await say(`errors on the page: ${errors.length}${errors.length ? ` ${errors.slice(0, 4).join(' | ')}` : ''}`, errors.length === 0);
await sheet(b, pics, path.join(out, 'sheet.jpg'), { cols: 3, wide: 640, ratio: high / wide });
console.log(path.join(out, 'sheet.jpg'));
await b.close();
site.close();
