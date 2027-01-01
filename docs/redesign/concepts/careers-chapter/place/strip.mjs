// strip.mjs: a strip of pictures of a place while something changes: a person who walks, or the light that goes from one state to another.
//   node <this file> place=<folder> scene=<script> show=<walk | light> out=<sheet.jpg> [pictures=8] [camera=…] [state=…]
//        walk:  who=kwesi way=-0.5,2.2/2.4,2.2        light:  to=night seconds=6
//        box=x,y,w,h cuts every picture to that part of the page (1280 by 720), to see one thing close
// The clock of the page runs by itself, so the pictures are taken at equal steps of the way or of the seconds.
import { writeFile } from 'node:fs/promises';
import { browser, sheet } from '../shell/serve.mjs';
import { open, words } from './open.mjs';

const n = Number(words.pictures || 8);
const { page, errors, close } = await open({ ...words, sharp: 2 });
const clip = words.box ? Object.fromEntries(words.box.split(',').map((v, i) => [['x', 'y', 'width', 'height'][i], Number(v)])) : undefined;
const list = [];
const take = async (name) => list.push({ name, pic: await page.screenshot({ type: 'jpeg', quality: 90, clip }) });

if (words.show === 'walk') {
  const way = words.way.split('/').map((p) => p.split(',').map(Number));
  await page.evaluate(({ who, from }) => {
    const p = window.kit.people[who];
    p.reach('L', null).reach('R', null).lean(0).look(null);
    p.root.position.set(from[0], 0, from[1]);
  }, { who: words.who, from: way[0] });
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1) * (way.length - 1);
    const a = way[Math.floor(k)];
    const b = way[Math.min(way.length - 1, Math.floor(k) + 1)];
    const to = [a[0] + (b[0] - a[0]) * (k % 1), a[1] + (b[1] - a[1]) * (k % 1)];
    if (i) {
      // stopped in the middle of a step, so that the strip shows the feet as they walk
      await page.evaluate(async ({ who, to: q, end }) => {
        const p = window.kit.people[who];
        const on = [q[0] + end[0] * 2, q[1] + end[1] * 2];
        p.walk([on]);
        while (Math.hypot(p.root.position.x - q[0], p.root.position.z - q[1]) > 0.04) {
          await new Promise(requestAnimationFrame);
        }
        p.stop();
      }, { who: words.who, to, end: [b[0] - a[0], b[1] - a[1]].map((v) => v / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1)) });
    }
    await take(`${i + 1}: x ${to[0].toFixed(1)}, z ${to[1].toFixed(1)}`);
  }
} else {
  const seconds = Number(words.seconds || 6);
  // the pictures take time, so the change is held at each step instead of being caught as it passes
  await page.evaluate(async (to) => {
    const { place } = window.kit;
    await place.fetchState(to);
    place.pair(place.states[place.light.now], place.states[to], 0);
  }, words.to);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    await page.evaluate(({ to, k }) => {
      const { place } = window.kit;
      place.turnN = 3;
      place.between(place.states[place.light.now], place.states[to], k * k * (3 - 2 * k));
    }, { to: words.to, k: t });
    await page.waitForTimeout(250);
    await take(`${(t * seconds).toFixed(1)} s`);
  }
}
const b = await browser();
await sheet(b, list, words.out, { cols: Number(words.across || 4), wide: 640, ratio: clip ? clip.height / clip.width : 9 / 16 });
await b.close();
await close();
console.log(words.out);
if (words.each) {
  await Promise.all(list.map((p, i) => writeFile(`${words.each}-${i + 1}.jpg`, p.pic)));
}
if (errors.length) {
  console.log(`ERRORS\n${errors.join('\n')}`);
}
