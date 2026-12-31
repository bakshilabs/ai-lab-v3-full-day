// A light in the hand. docs/redesign/engagement/BUILD-PLAN.md, section E10. What the plan left open is in NOTES-B.md.
//   const L = lamp({ THREE, scene, camera, view, ground, radius, colour, strength, lag });   ground(e) gives the point in the scene under the pointer, or null
//   L.on(k)          how strong the lamp is, 0 to 1 (true and false also do); it is off until this is called
//   L.glints(list)   things that glint as the light crosses them, [{ at, fn }]. True clues and false ones are given together and answer in the same way
//   L.tick(dt)       once in each frame.  L.stop() takes the lamp away
// It only adds light. The level may lower its own light, but never so far that anything outside the pool falls below 35 per cent of its usual brightness.
// The light is put into the scene at once, with no strength, because three.js has to build every material again when the number of lights changes; so make the lamp while the level loads.
// When to use it (GATE.md, point 4). Take one picture of the level as dimmed, without the lamp, and read the ground where the child will sweep, as a share of white.
//   darker than 25 per cent: strength 6, the default.  25 to 45 per cent: strength 3 and colour '#fff0dc'.  brighter than 45 per cent: do not use the lamp
// Then take one picture with the lamp on. The middle of the pool must be no brighter than 80 per cent of white, with no colour channel at its limit; if it is, halve the strength until it passes.
import { reduced, clampColour } from './base.js';
import { sfx } from './sound.js';
import { spring } from './carry.js';

const HIGH = 1.2;   // the light stands this far above the point under the pointer
export function lamp({ THREE, scene, camera = null, view, ground, radius = 2.2, colour = '#ffe2b0', strength = 6, lag = 0.08 }) {
  const light = new THREE.PointLight(clampColour(colour), 0, Math.hypot(radius, HIGH) * 1.15, 1); light.castShadow = false; scene.add(light);
  const near = radius * 0.75, sp = spring([0, 0, 0], lag); let k = 0, aim = null, list = [], was = null, last = 0;
  const move = (e) => { const p = ground(e, camera); if (!p) return; const q = [p.x, p.y, p.z]; if (!aim) { sp.set(q); was = null; } aim = q; };
  // how close the lamp came to p on its way from a to b, so that a quick sweep misses nothing
  const gap = (p, a, b) => { const d = b.map((v, i) => v - a[i]), l = d.reduce((s, v) => s + v * v, 0), t = l ? Math.min(1, Math.max(0, d.reduce((s, v, i) => s + v * (p[i] - a[i]), 0) / l)) : 0; return Math.hypot(...a.map((v, i) => v + d[i] * t - p[i])); };
  view.addEventListener('pointermove', move); view.addEventListener('pointerdown', move);
  return { light, on(v = 1) { k = Math.min(1, Math.max(0, +v)); light.intensity = aim ? strength * k : 0; },
    glints(l) { list = l.map((g) => ({ at: Array.isArray(g.at) ? g.at : [g.at.x, g.at.y, g.at.z], fn: g.fn, lit: false })); },
    tick(dt) { if (!aim) return; if (reduced()) sp.set(aim); else sp.tick(aim, dt); const x = [...sp.x]; light.position.set(x[0], x[1] + HIGH, x[2]); light.intensity = strength * k;
      if (k > 0.1) for (const g of list) { const d = gap(g.at, was || x, x); if (!g.lit && d < near) { g.lit = true; g.fn?.(); const t = performance.now(); if (t - last > 60) { last = t; sfx('plink', { gain: 0.7 }); } } if (g.lit && Math.hypot(...x.map((v, i) => v - g.at[i])) > radius * 1.1) g.lit = false; }   // it can glint again once the pool has left it
      was = x; },
    stop() { view.removeEventListener('pointermove', move); view.removeEventListener('pointerdown', move); scene.remove(light); light.dispose(); list = []; } }; }
