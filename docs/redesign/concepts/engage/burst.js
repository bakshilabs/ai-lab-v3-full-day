// E4. The small burst set: a few small solid blocks of a material, thrown from a point, that clear themselves away. docs/redesign/engagement/BUILD-PLAN.md, section 1.
//   const b = makeBursts(THREE, scene, { max, unit });  b.burst(kind, at, { size, dir, colour, unit });  b.ring(kind, at, { radius, sec, colour, unit });  b.tick(dt) on every frame;  b.clear()
//   burstDom(el, kind, { size, colour })   the same with small squares, for a scene that is drawn on the page. It needs no tick
// kinds: dust, soil, snow, sparks, drops, puff, leaves, chalk, streamers, confetti. sizes: 's' 'm' 'l'. colour may be one colour or a list of colours. No sound: the caller plays the sound of the event
// unit is for a scene whose blocks are much larger or smaller than one: every size, speed and distance of a burst is multiplied by it (default 1, the numbers of the plan). The unit of one burst() or ring() wins over the scene's own: give it unitFor(camera, at, view) of base.js, so that the burst is the right size on the screen. radius of a ring is always in the scene's own units
// Sparks are drawn in a mesh of their own that takes no light from the scene, so that they shine in the dark. Every other kind takes the scene's light
import { reduced, speed, clampColour } from './base.js';
const COUNT = { s: 8, m: 16, l: 40 }, LIFE = { s: 0.5, m: 0.8, l: 1.4 }, FLUTTER = { s: 1, m: 1.6, l: 2.2 }, SPARK = 0.3;
// way: 'rise' drifts up slowly, 'fall' goes up and comes down again, 'fly' is fast and short, 'flutter' comes down swaying. box is the shape of one block as shares of its size
const PARTY = ['#e2574c', '#fff3d6', '#3f7fd0', '#43a06f'];
const KIND = {
  dust: { way: 'rise', up: 0.35, colours: ['#cdbb9e', '#b9a585', '#ddcfb6'] }, puff: { way: 'rise', up: 0.95, colours: ['#f4f7f8', '#e3eaee'] }, chalk: { way: 'rise', up: 0.2, colours: ['#faf8f2', '#e6e9ec'] },
  soil: { way: 'fall', g: 7, colours: ['#6d4731', '#59382a', '#82573c'] }, drops: { way: 'fall', g: 7, colours: ['#6fbdea', '#9bd6f4', '#4fa3dc'] }, snow: { way: 'fall', g: 3.4, colours: ['#f7fbff', '#dcebf7'] },
  sparks: { way: 'fly', lit: true, colours: ['#fff3d6', '#ffffff'] },
  leaves: { way: 'flutter', box: [1, 0.25, 0.8], colours: ['#5b9c48', '#79b557', '#47843c'] }, streamers: { way: 'flutter', box: [0.4, 0.25, 1.6], colours: PARTY }, confetti: { way: 'flutter', box: [1, 0.2, 1], colours: PARTY },
};
export const KINDS = Object.keys(KIND);
const any = (a, b) => a + Math.random() * (b - a), one = (list) => list[Math.floor(Math.random() * list.length)];
const palette = (kind, colour) => (colour ? [].concat(colour) : KIND[kind].colours).map(clampColour);
const lives = (kind, size) => (KIND[kind].way === 'flutter' ? FLUTTER : LIFE)[size];

export function makeBursts(THREE, scene, { max = 240, unit = 1 } = {}) {
  const box = new THREE.BoxGeometry(1, 1, 1), build = (mat, name) => { const m = new THREE.InstancedMesh(box, mat, max); m.frustumCulled = false; m.visible = false; m.raycast = () => {}; m.name = name; return m; };
  const mesh = build(new THREE.MeshLambertMaterial({ color: '#ffffff' }), 'engage-bursts'), sparks = build(new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), 'engage-sparks'), both = [mesh, sparks];
  const none = new THREE.Matrix4().makeScale(0, 0, 0), c = new THREE.Color(), o = new THREE.Object3D(), live = new Array(max).fill(null); let next = 0;
  for (const m of both) { for (let i = 0; i < max; i++) { m.setMatrixAt(i, none); m.setColorAt(i, c.set('#ffffff')); } scene.add(m); }
  // the places are used in turn, so when all of them are full the oldest block is the one that goes. The two meshes share the places, so the limit is for both together
  const add = (p) => { live[next] = p; for (const m of both) m.setMatrixAt(next, none); const m = p.m = p.K.lit ? sparks : mesh; m.setColorAt(next, c.set(p.colour)); m.instanceColor.needsUpdate = true; m.visible = true; next = (next + 1) % max; };
  function burst(kind, at, { size = 's', dir = null, colour = null, unit: u = unit } = {}) { const K = KIND[kind]; if (!K || !COUNT[size]) return; const calm = reduced(); if (calm) size = 's';
    const n = calm ? 4 : COUNT[size], life = lives(kind, size), cols = palette(kind, colour), push = { s: 1, m: 1.7, l: 2.6 }[size]; let d = dir ? [dir.x ?? dir[0], dir.y ?? dir[1], dir.z ?? dir[2]] : null; if (d) { const h = Math.hypot(...d) || 1; d = d.map((v) => v / h); }
    for (let i = 0; i < n; i++) { const turn = (i + any(0, 0.8)) / n * Math.PI * 2, out = any(0.45, 1) * push, x = Math.cos(turn), z = Math.sin(turn); let v, wait = 0, t = life * any(0.8, 1);
      if (K.way === 'rise') v = [x * out * 0.75, K.up * any(0.6, 1.2) * Math.sqrt(push), z * out * 0.75];
      else if (K.way === 'fall') v = [x * out * 0.7, K.g * life / 2 * any(0.75, 1.05), z * out * 0.7];   // up and back to where it started within its life
      else if (K.way === 'fly') { const up = any(-0.15, 1), flat = Math.sqrt(1 - Math.min(0.95, up * up)); v = [x * flat * 2.6 * push, up * 2.6 * push, z * flat * 2.6 * push]; t = SPARK * any(0.75, 1); wait = Math.random() * Math.max(0, life - SPARK) * (i % 3 ? 1 : 0); }   // each spark dies in 0.3 seconds; a larger burst goes on throwing them for its whole life
      else v = [x * out * 0.8, any(1.2, 2.4) * Math.sqrt(push), z * out * 0.8];
      if (d) { const f = Math.hypot(...v); v = v.map((a, j) => a * 0.35 + d[j] * f * any(0.7, 1.1)); }
      add({ K, at: [at.x, at.y, at.z], v: v.map((a) => a * u), u, age: -wait, life: t, s: any(0.04, 0.09) * u, spin: [any(-7, 7), any(-7, 7), any(-7, 7)], turn: [any(0, 6), any(0, 6), any(0, 6)], sway: any(0, 6.28), colour: one(cols) }); } }
  function ring(kind, at, { radius = 1, sec = 0.5, colour = null, unit: u = unit } = {}) { const K = KIND[kind]; if (!K || reduced()) return; const cols = palette(kind, colour);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + any(-0.08, 0.08); add({ ring: radius, K, at: [at.x, at.y, at.z], v: [Math.cos(a), 0, Math.sin(a)], age: 0, life: sec, s: any(0.06, 0.09) * u, spin: [0, any(-5, 5), 0], turn: [0, any(0, 6), 0], colour: one(cols) }); } }
  function tick(dt) { if (!mesh.visible && !sparks.visible) return; dt *= speed(); const any_ = new Set();
    for (let i = 0; i < max; i++) { const p = live[i]; if (!p) continue; p.age += dt; if (p.age < 0) { any_.add(p.m); continue; } const k = p.age / p.life; if (k >= 1) { live[i] = null; p.m.setMatrixAt(i, none); continue; } any_.add(p.m); const t = p.age, unit = p.u, [x, y, z] = p.at, [a, b, d] = p.v; let px, py, pz;
      if (p.ring) { const e = (1 - (1 - k) ** 2) * p.ring; px = x + a * e; py = y + p.s / 2; pz = z + d * e; }
      else if (p.K.way === 'fall') { px = x + a * t; py = y + b * t - p.K.g * unit * t * t / 2; pz = z + d * t; }
      else if (p.K.way === 'fly') { px = x + a * t; py = y + b * t - 2 * unit * t * t; pz = z + d * t; }
      else if (p.K.way === 'rise') { const e = (1 - Math.exp(-3.5 * t)) / 3.5; px = x + a * e; py = y + b * t; pz = z + d * e; }   // it slows down in the air and goes on rising
      else { const e = (1 - Math.exp(-2.6 * t)) / 2.6, s = Math.sin(p.sway + t * 7) * 0.07 * unit * Math.min(1, t * 3); px = x + a * e + s; py = y + (b + 0.85 * unit) * e - 0.85 * unit * t; pz = z + d * e + s * 0.6; }   // thrown up, then a slow fall from side to side
      const grow = Math.min(1, t / 0.04) * (k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45), box = p.K.box || [1, 1, 1]; o.position.set(px, py, pz); o.rotation.set(p.turn[0] + p.spin[0] * t, p.turn[1] + p.spin[1] * t, p.turn[2] + p.spin[2] * t); o.scale.set(p.s * box[0] * grow, p.s * box[1] * grow, p.s * box[2] * grow); o.updateMatrix(); p.m.setMatrixAt(i, o.matrix); }   // solid all its life: it goes by growing smaller
    for (const m of both) { m.instanceMatrix.needsUpdate = true; if (!any_.has(m)) m.visible = false; } }
  return { burst, ring, tick, mesh, sparks, alive: () => live.filter((p) => p && p.age >= 0).length, clear() { live.fill(null); for (const m of both) { for (let i = 0; i < max; i++) m.setMatrixAt(i, none); m.instanceMatrix.needsUpdate = true; m.visible = false; } } }; }

// ---- on the page ----------------------------------------------------------------------------------------------------------------------
export function burstDom(el, kind, { size = 's', colour = null } = {}) { const K = KIND[kind]; if (!K || !COUNT[size] || !el || !el.getBoundingClientRect) return; const calm = reduced(); if (calm) size = 's';
  const n = calm ? 4 : Math.min(24, COUNT[size]), life = lives(kind, size), cols = palette(kind, colour), far = { s: 44, m: 80, l: 150 }[size], r = el.getBoundingClientRect(), doc = el.ownerDocument;
  const lay = doc.createElement('div'); lay.setAttribute('aria-hidden', 'true'); lay.className = 'engage-burst'; lay.style.cssText = `position:fixed;left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;width:0;height:0;pointer-events:none;z-index:9999`; doc.body.append(lay); let longest = 0;
  for (let i = 0; i < n; i++) { const b = doc.createElement('i'), s = any(6, 12), box = K.box || [1, 1, 1], a = (i + any(0, 0.8)) / n * Math.PI * 2, out = any(0.45, 1) * far, sec = (K.way === 'fly' ? SPARK : life) * any(0.8, 1), late = K.way === 'fly' && i % 3 ? Math.random() * Math.max(0, life - SPARK) : 0, spin = any(-260, 260), sway = any(0, 6.28);
    const w = s * box[0], h = s * (K.box ? box[2] : 1); b.style.cssText = `position:absolute;left:${-w / 2}px;top:${-h / 2}px;width:${w}px;height:${h}px;background:${one(cols)};transform:scale(0)`; lay.append(b);
    const at = (k) => { const slow = 1 - (1 - k) ** 2; let x = Math.cos(a) * out, y = Math.sin(a) * out;
      if (K.way === 'fall') { x *= k; y = -4 * far * 0.7 * k * (1 - k) * (0.7 + 0.3 * Math.abs(Math.sin(a * 3))); } else if (K.way === 'fly') { x *= k; y *= k; } else if (K.way === 'rise') { x *= slow; y = y * slow * 0.4 - far * K.up * k; } else { x = x * slow + Math.sin(sway + k * 14) * 6; y = -Math.abs(y) * 0.9 * slow + far * 1.1 * k * k; }
      return `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(spin * k).toFixed(0)}deg) scale(${(Math.min(1, k * 12) * (k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45)).toFixed(3)})`; };
    longest = Math.max(longest, sec + late); b.animate(Array.from({ length: 13 }, (_, j) => ({ transform: at(j / 12) })), { duration: sec * 1000 / speed(), delay: late * 1000 / speed(), fill: 'both' }); }
  setTimeout(() => lay.remove(), longest * 1000 / speed() + 60); }
