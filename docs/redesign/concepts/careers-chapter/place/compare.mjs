// compare.mjs: sets a browser picture beside the Cycles still from the same camera and measures them, square by square (section 4.4 of the brief).
//   node <this file> still=<picture> page=<picture> [out=<sheet.jpg>] [square=32]
// The limits: the mean difference is under 6, and no square of 32 dots differs by more than 15 parts in 100 of full brightness. Where the mean is
// under 4, up to 12 such squares pass (the main session's decision, 1 January 2027).
import { readFile } from 'node:fs/promises';
import { browser } from '../shell/serve.mjs';
import { words } from './open.mjs';

const kind = (f) => (f.endsWith('.png') ? 'png' : 'jpeg');
const pack = async (f) => `data:image/${kind(f)};base64,${(await readFile(f)).toString('base64')}`;
const b = await browser();
const page = await b.newPage({ viewport: { width: 1290, height: 740 } });
await page.setContent('<body style="margin:0;background:#20242c"></body>');
const told = await page.evaluate(async ({ one, two, square }) => {
  const load = async (src) => {
    const i = new Image();
    i.src = src;
    await i.decode();
    return i;
  };
  const a = await load(one);
  const c = await load(two);
  const w = a.width;
  const h = a.height;
  if (c.width !== w || c.height !== h) {
    return { wrong: `the still is ${w} by ${h} and the page is ${c.width} by ${c.height}` };
  }
  const dots = (i) => {
    const q = new OffscreenCanvas(w, h).getContext('2d');
    q.drawImage(i, 0, 0);
    return q.getImageData(0, 0, w, h).data;
  };
  const p = dots(a);
  const r = dots(c);
  const nx = Math.ceil(w / square);
  const ny = Math.ceil(h / square);
  const sum = [new Float64Array(nx * ny), new Float64Array(nx * ny)];
  const count = new Float64Array(nx * ny);
  const edge = [0, 0];
  let all = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const s = Math.floor(y / square) * nx + Math.floor(x / square);
      const light = [p, r].map((d) => d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114);
      sum[0][s] += light[0];
      sum[1][s] += light[1];
      count[s]++;
      all += Math.abs(light[0] - light[1]);
      // sharpness: how much each dot differs from the one beside it
      if (x + 1 < w) {
        [p, r].forEach((d, k) => { edge[k] += Math.abs(light[k] - (d[i + 4] * 0.299 + d[i + 5] * 0.587 + d[i + 6] * 0.114)); });
      }
    }
  }
  const off = Array.from(count, (n, s) => (sum[1][s] - sum[0][s]) / n / 2.55);
  const bad = off.map((v, s) => ({ v, x: s % nx, y: Math.floor(s / nx) })).filter((s) => Math.abs(s.v) > 15).sort((u, v) => Math.abs(v.v) - Math.abs(u.v));
  // the sheet: the still, the page, and a map of the squares that differ
  const wide = 1280;
  const high = Math.round(wide * h / w);
  const sheet = document.createElement('canvas');
  sheet.width = wide * 2 + 8;
  sheet.height = high * 2 + 8;
  const q = sheet.getContext('2d');
  q.fillStyle = '#20242c';
  q.fillRect(0, 0, sheet.width, sheet.height);
  q.drawImage(a, 0, 0, wide, high);
  q.drawImage(c, wide + 8, 0, wide, high);
  const size = wide / nx;
  off.forEach((v, s) => {
    const k = Math.min(1, Math.abs(v) / 15);
    q.fillStyle = v > 0 ? `rgb(${40 + 215 * k},${44 + 90 * k},50)` : `rgb(40,${60 + 90 * k},${60 + 195 * k})`;
    q.fillRect((s % nx) * size, high + 8 + Math.floor(s / nx) * size, size, size);
  });
  // the middle of both, dot for dot, to judge the sharpness
  q.drawImage(a, w * 0.42, h * 0.42, 636, high, wide + 8, high + 8, 636, high);
  q.drawImage(c, w * 0.42, h * 0.42, 636, high, wide + 8 + 644, high + 8, 636, high);
  sheet.style.display = 'block';
  document.body.append(sheet);
  return { mean: all / (w * h) / 2.55, bad: bad.length, squares: off.length, worst: bad.slice(0, 12), largest: Math.max(...off.map(Math.abs)), sharp: edge[1] / edge[0], w: sheet.width, h: sheet.height };
}, { one: await pack(words.still), two: await pack(words.page), square: Number(words.square || 32) });

if (told.wrong) {
  console.log(`STOPPED: ${told.wrong}`);
  process.exitCode = 1;
} else {
  const most = told.mean < 4 ? 12 : 0;
  const good = told.mean < 6 && told.bad <= most;
  console.log(`mean difference ${told.mean.toFixed(2)} parts in 100 (limit 6)`);
  console.log(`squares over 15 parts in 100: ${told.bad} of ${told.squares} (limit ${most} at this mean); the largest is ${told.largest.toFixed(1)}`);
  console.log(good ? 'good: the page passes' : 'FAULT: the page does not pass');
  console.log(`fine detail of the page against the still: ${told.sharp.toFixed(2)} (1 is the same)`);
  for (const s of told.worst) {
    console.log(`  square at ${s.x * (words.square || 32)}, ${s.y * (words.square || 32)}: ${s.v.toFixed(1)}`);
  }
  if (words.out) {
    await page.setViewportSize({ width: told.w, height: told.h });
    await page.screenshot({ path: words.out, type: 'jpeg', quality: 90 });
    console.log(words.out);
  }
}
await b.close();
