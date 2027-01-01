// water-check.mjs: runs the rain of water.js without a page and says what becomes of it. node <this file>
import { LEVEL } from './layout.js';
import { NX, NZ, REST, Water } from './water.js';

const KINDS = { bare: 0, meadow: 2, wetland: 3 };
function rain(name, ground) {
  const w = new Water(), river = { at: 0 };
  w.plant(ground, KINDS);
  for (let i = 0; i < 60; i++) w.step(1 / 30, {});
  w.begin();
  const began = performance.now();
  for (let i = 0; i < 20 * 30; i++) {
    river.at = Math.min(LEVEL.shower, river.at + 0.065 / 30);
    w.step(1 / 30, { rain: 1, river: river.at });
  }
  const ms = (performance.now() - began) / 600, s = w.story();
  const stands = [...w.depth].filter((d, k) => d > 0.014 && w.kind[k] !== 2).length / (NX * NZ);
  const deepest = Math.max(...w.depth);
  let left = 0;
  while (left < 120 * 30 && [...w.depth].some((d, k) => d > (w.kind[k] === 2 ? REST + 0.01 : 0.014))) {
    w.step(1 / 30, { dry: 0.0016 });
    left++;
  }
  if ([...w.depth].some((d) => !Number.isFinite(d) || d < 0)) throw new Error(`${name}: a depth is not a number`);
  console.log(`${name}: soaked ${s.soaked.toFixed(2)}, held ${s.held.toFixed(2)}, ran off ${s.ran.toFixed(2)}; puddles on ${(stands * 100).toFixed(0)} of 100 cells, deepest ${(deepest * 100).toFixed(1)} cm; gone ${(left / 30).toFixed(0)} s after the rain; ${ms.toFixed(2)} ms a step`);
  return { ...s, stands };
}
const all = (k) => new Array(80).fill(k);
const bare = rain('bare setts', all(0)), meadow = rain('all meadow', all(2)), wet = rain('all wetland', all(3));
const mixed = rain('wetland on the lower rows', all(0).map((_, i) => (i < 32 ? 3 : 0)));
if (!(bare.ran > meadow.ran && meadow.soaked > bare.soaked && wet.held > bare.held && mixed.ran < bare.ran && bare.stands > meadow.stands)) throw new Error('the rain does not do what the ground should make it do');
console.log('PASS');
