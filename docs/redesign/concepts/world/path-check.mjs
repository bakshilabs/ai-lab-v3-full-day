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
