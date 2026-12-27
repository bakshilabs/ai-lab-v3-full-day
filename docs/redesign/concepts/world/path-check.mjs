// A small check of path.js under Node: node path-check.mjs. It builds a path whose straight pieces take their headings from Math.atan2 while its bends count
// onward from the piece before (the fault of the Power City tram, section 2.1), shows that checkPath() finds the whole-turn jumps, and that near() removes them.
import assert from 'node:assert/strict';
import { near, turnTo, checkPath, compareCamera } from './path.js';
const D = Math.PI / 180;
assert.equal(Math.round(near(-257 * D, 90 * D) / D), 103);            // -257 degrees is 103 degrees, within half a turn of 90
assert.equal(Math.round(near(350 * D, 10 * D) / D), -10);
assert.ok(Math.abs(turnTo(170 * D, -170 * D, 0.5) / D - 180) < 1e-9);   // the short way round, through 180, not through 0
// a path of three straight pieces joined by two left bends of 90 degrees, built the faulty way and the mended way
const pieces = (mend) => { const parts = []; let last = null;
  // the straight pieces' headings as Math.atan2 gives them (170, -100 and -10 degrees); each bend turns 90 degrees left, counted onward from the heading before it
  [170, -100, -10].forEach((raw, i) => { const h = mend && last !== null ? near(raw * D, last) : raw * D; parts.push({ len: 10, h0: h, h1: h }); last = h; if (i < 2) { parts.push({ len: 8, h0: last, h1: last + 90 * D }); last += 90 * D; } });
  const length = parts.reduce((n, p) => n + p.len, 0);
  return { length, at(d) { for (const p of parts) { if (d > p.len) { d -= p.len; continue; } return { h: p.h0 + (p.h1 - p.h0) * (d / p.len) }; } const p = parts[parts.length - 1]; return { h: p.h1 }; } }; };
const bad = checkPath(pieces(false)), good = checkPath(pieces(true));
console.log('faulty path:', bad.length, 'jumps', bad.slice(0, 3)); console.log('mended path:', good.length, 'jumps');
assert.ok(bad.length > 0); assert.equal(good.length, 0);
// the camera that averages two headings a few units apart: wrong on the faulty path, right on the mended one
const cam = (P) => (d) => (P.at(Math.max(0, d - 4)).h + P.at(Math.min(P.length, d + 1.5)).h) / 2;
console.log('camera off by more than 30 degrees: faulty', compareCamera(pieces(false), cam(pieces(false))).length, 'places, mended', compareCamera(pieces(true), cam(pieces(true))).length);
console.log('path.js passes');

// ---- the ribbon's routes along the roads (routes.js), for chapter 1 and for each game of chapter 2 ------------------------------------------------
// world.js cannot be loaded under Node (it builds three.js blocks), so its map is read from its text: TOWNS, ROADS and EDGE are taken as written, and the
// road squares are laid exactly as world.js lays them (the loop below is copied from it). routes.js is the very file arrive.js uses.
import fs from 'node:fs';
import { makeRoutes, ribbonChain } from './routes.js';
import { CHAPTER1, ORDER2 } from './state.js';
const src = fs.readFileSync(new URL('../city-streets/journey/world.js', import.meta.url), 'utf8');
const grab = (name) => { const m = src.match(new RegExp(`export const ${name} = (\\[[\\s\\S]*?\\]\\]?|\\{[^}]*\\});`)); assert.ok(m, `world.js has no ${name}`); return Function(`return (${m[1]});`)(); };
const TOWNS = grab('TOWNS'), ROADS = grab('ROADS'), EDGE = grab('EDGE');
assert.equal(TOWNS.length, 13); assert.deepEqual(TOWNS.slice(0, 7).map((t) => t.id), CHAPTER1, 'the ids of chapter 1 in state.js are those of world.js, in order'); assert.deepEqual(TOWNS.slice(7).map((t) => t.id), ORDER2, 'the ids of chapter 2 in state.js are those of world.js, in order');
const roadSet = new Set();
for (const [x1, z1, x2, z2] of ROADS) { const n = Math.round(Math.abs(x2 - x1) + Math.abs(z2 - z1)); for (let i = 0; i <= n; i++) { const x = Math.floor(x1 + (x2 - x1) * i / n), z = Math.floor(z1 + (z2 - z1) * i / n); roadSet.add(x + ',' + z); } }
const town = (id) => TOWNS.find((t) => t.id === id), R = makeRoutes({ isRoad: (ix, iz) => roadSet.has(ix + ',' + iz), town, EDGE });
// a stretch passes when it is not empty, every step goes to a neighbouring road square, no square comes twice, it never turns straight back
// (checkPath with 90 degrees allowed finds only a turn of 180), and its ends are the road squares nearest the two towns
function checkStretch(a, b) { const sq = R.route(a, b), out = [];
  if (!sq.length) return ['no way along the roads'];
  const seen = new Set(); sq.forEach((p, i) => { const k = p + ''; if (seen.has(k)) out.push(`square ${k} twice`); seen.add(k); if (i && Math.abs(p[0] - sq[i - 1][0]) + Math.abs(p[1] - sq[i - 1][1]) !== 1) out.push(`a jump at ${k}`); });
  if (sq.length > 1) { const hs = []; let last = null; for (let i = 1; i < sq.length; i++) { const h = Math.atan2(sq[i][1] - sq[i - 1][1], sq[i][0] - sq[i - 1][0]), c = last === null ? h : near(h, last); hs.push(c); last = c; }
    const path = { length: hs.length - 1, at: (d) => ({ h: hs[Math.min(hs.length - 1, Math.floor(d))] }) }; for (const j of checkPath(path, 1, 90)) out.push(`turns straight back at step ${j.d}`); }
  const s = R.nearestRoad(town(a)), e = R.nearestRoad(town(b)); if (sq[0] + '' !== s + '' || sq[sq.length - 1] + '' !== e + '') out.push('does not run between the two towns');
  return out.length ? out : sq.length; }
const report = (label, chain) => { let bad = 0; const parts = [];
  for (let i = 1; i < chain.length; i++) { const r = checkStretch(chain[i - 1], chain[i]); if (Array.isArray(r)) { bad++; parts.push(`${chain[i - 1]} to ${chain[i]}: ${r.join(', ')}`); } else parts.push(`${chain[i - 1]} to ${chain[i]} ${r} squares`); }
  console.log(`${label}: ${parts.join('; ')}`); return bad; };
let faults = report('chapter 1, Power City opening', ribbonChain({ chapter: 1, finished: CHAPTER1.slice(0, 6), here: 'power' }));
faults += report('chapter 1, Community Planners opening', ribbonChain({ chapter: 1, finished: ['eco'], here: 'plan' }));
for (const id of ORDER2) faults += report(`chapter 2, ${town(id).name}`, ribbonChain({ chapter: 2, finished: ORDER2.slice(0, ORDER2.indexOf(id)), here: id }));
assert.equal(faults, 0, 'every stretch of ribbon runs along the roads');
console.log('the ribbon routes pass');
