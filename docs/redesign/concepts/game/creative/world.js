// world.js: the picture of the creative play (PART-2-PLAN.md, sections 7.2 to 7.4): the child's own finished town, the places for things, the things, and who comes to them.
//   makeWorld(world, hooks)   world is plain data, { look: [six looks], things: [['C3', 'blossom'], …], light: 0 or 1 }. Gives { s, sync(world, { quiet }), marks(kind), discard() }
//     s is a scene for the kit's setScene(). sync() makes the picture agree with the data; it gives back the kinds of visitor that are there now
//   visitorsOf(world)         who has come, worked out from the data alone, so that undo and a later visit always show the same animals
// Without hooks it is a picture only (../creative/photo.js): nothing in it answers
import { B, blk, group, fig, place, soft, hash, SHIRTS, SKIN, HAIR, M } from '../../level-kit/blocks.js';
import { tree, pine, GL, PAL } from '../../kit-v2.js';
import { THREE, tw, ease, back, hitBox, glowMarks, hot, hover, run } from '../../level-kit/stage.js';
import { beep, chime } from '../../level-kit/sound.js';
import { croak, quack, squeak, splash } from '../../levels/land/sound.js';
import { makeTown } from '../town.js';
import { dresser } from './look.js';
import { SPOT, SPOTS2, suits } from './spots.js';

export const ABOVE = { eye: [0, 19, 41], at: [0, 1.7, -3], fov: 28, drop: 0 }, DOWN = { eye: [1.5, 6.4, 27.5], at: [0, 1.7, -1], fov: 36, drop: 0 };
export const LAMP = '#ffd98a', LIGHTS = ['#ffd257', '#ff8a6a', '#8ad8ff'];

// ---- the eight things. Each is built at the middle of its place, k is a number from 0 to 1 that belongs to the place, and top is where a bird or an owl sits
const THINGS = {
  tree: (g, k) => { const s = 1.3 + k * 0.3; tree(g, 0, 0, 0, s, PAL.leaf[Math.floor(k * 2.99)]); return { top: 1.8 * s }; },
  pine: (g, k) => { const s = 1.4 + k * 0.4; pine(g, 0, 0, 0, s); return { top: 1.9 * s }; },
  blossom: (g, k) => { const s = 1.3 + k * 0.3; tree(g, 0, 0, 0, s, '#ff8fbe'); return { top: 1.8 * s }; },
  flowers: (g, k, small) => { const f = group(g); if (small) f.scale.setScalar(0.85); B(f, 0, 0, 1.6, 1.6, 0, 0.2, '#6b4a2b'); const C = ['#e0503a', '#ffd257', '#ff8fbe', '#fbfbf7', '#e0503a', '#ff8fbe']; for (let i = 0; i < 6; i++) { const x = -0.5 + (i % 3) * 0.5, z = (i < 3 ? -0.36 : 0.36) + (i % 2 ? 0.1 : -0.06), h = 0.22 + hash(i, k * 9) * 0.2; blk(f, x, z, 0.08, 0.08, 0.2, h, '#2e9b5a', { shadow: false }); blk(f, x, z, 0.26, 0.26, 0.2 + h, 0.26, C[i], { mat: GL(C[i]) }); } return { top: 0.9 }; },
  lantern: (g, k, small, lit) => { blk(g, 0, 0, 0.1, 0.1, 0, 2.2, '#4a556e'); blk(g, 0, 0, 0.3, 0.3, 0, 0.14, '#4a556e'); blk(g, 0, 0, 0.34, 0.34, 2.2, 0.34, LAMP, { shadow: false, mat: GL(lit ? hot(LAMP, 2.6) : '#fff3cf') }); return { top: 2.5 }; },
  lights: (g, k, small, lit) => { for (const x of [-0.95, 0.95]) blk(g, x, 0, 0.12, 0.12, 0, 2.6, '#f3ead8'); for (let i = 0; i < 4; i++) { const a = [-0.95, -0.475, 0, 0.475, 0.95], y = [2.56, 2.3, 2.2, 2.3, 2.56], w = group(g, (a[i] + a[i + 1]) / 2, (y[i] + y[i + 1]) / 2, 0); w.rotation.z = Math.atan2(y[i + 1] - y[i], 0.475); blk(w, 0, 0, 0.54, 0.05, -0.02, 0.05, '#4a556e', { shadow: false }); }
    for (let i = 0; i < 5; i++) { const x = -0.76 + i * 0.38, y = 2.02 + Math.abs(i - 2) * 0.09, c = LIGHTS[i % 3]; blk(g, x, 0, 0.26, 0.26, y, 0.26, c, { shadow: false, mat: GL(lit ? hot(c, 2.1) : c) }); } return { top: 2.6 }; },
  bench: (g) => { B(g, 0, 0.1, 1.8, 0.5, 0, 0.5, '#b9844f'); B(g, 0, -0.15, 1.8, 0.12, 0.5, 0.5, '#b9844f'); return { top: 1 }; },
  lily: (g) => { blk(g, 0, 0, 1.1, 1.1, 0, 0.06, '#3fa650', { mat: M('#3fa650') }); blk(g, 0.3, -0.3, 0.3, 0.3, 0.06, 0.24, '#ff8fbe', { mat: GL('#ff8fbe') }); return { top: 0.06 }; },
};
export const KINDS = Object.keys(THINGS), DAYBIRD = ['#e0503a', '#3f78b5', '#8a5fc2', '#f08a3c', '#2aa8ff'];

// ---- who comes. They are drawn larger than life, because the town is seen from far above ------------------------------------------------------------
const eye = (g, x, y, z, s = 0.1, c = '#1f2a44') => blk(g, x, z, s, 0.03, y, s, c, { shadow: false, mat: GL(c) });
const FOLK = {
  bird: (g, k) => { const c = DAYBIRD[k % 5]; B(g, 0, 0, 0.5, 0.62, 0.08, 0.44, c, { raw: true }); B(g, 0, 0.24, 0.42, 0.4, 0.44, 0.38, c, { raw: true }); B(g, 0, 0.3, 0.34, 0.06, 0.1, 0.3, '#fbfbf7', { raw: true, shadow: false }); B(g, 0, 0.5, 0.14, 0.18, 0.54, 0.12, '#f08a3c', { raw: true }); B(g, 0, -0.42, 0.26, 0.34, 0.26, 0.12, c, { raw: true }); for (const x of [-1, 1]) eye(g, x * 0.13, 0.62, 0.45, 0.09); g.wings = [-1, 1].map((x) => B(g, x * 0.29, -0.04, 0.1, 0.46, 0.18, 0.28, c)); },
  owl: (g) => { B(g, 0, 0, 0.78, 0.6, 0, 0.9, '#8a6646'); B(g, 0, 0.3, 0.5, 0.04, 0.06, 0.42, '#d9b98c', { shadow: false }); for (const x of [-1, 1]) { B(g, x * 0.28, 0, 0.18, 0.3, 0.9, 0.2, '#6b4a2b'); blk(g, x * 0.2, 0.32, 0.3, 0.05, 0.52, 0.3, LAMP, { shadow: false, mat: GL(hot('#ffd257', 2.4)) }); eye(g, x * 0.2, 0.61, 0.36, 0.12); B(g, x * 0.43, 0, 0.1, 0.44, 0.12, 0.56, '#6b4a2b'); } B(g, 0, 0.34, 0.12, 0.1, 0.42, 0.14, '#f08a3c', { raw: true }); },
  butterflies: (g, k) => { g.pair = [0, 1].map((n) => { const p = group(g), c = [['#ff8a1f', '#8a5fc2'], ['#2aa8ff', '#ff5fa2'], ['#fbfbf7', '#ff8a1f'], ['#ff5fa2', '#2aa8ff']][k % 4][n]; p.wing = [-1, 1].map((x) => { const w = group(p); blk(w, x * 0.2, 0, 0.36, 0.44, 0, 0.05, c, { shadow: false, mat: GL(c) }); return w; }); return p; }); },
  rabbit: (g) => { const c = '#c9b79a'; B(g, 0, 0, 0.52, 0.7, 0, 0.5, c); B(g, 0, 0.32, 0.44, 0.42, 0.38, 0.42, c); for (const x of [-0.12, 0.12]) { B(g, x, 0.28, 0.13, 0.12, 0.8, 0.46, c); eye(g, x, 0.58, 0.54, 0.09); } B(g, 0, 0.54, 0.1, 0.04, 0.5, 0.07, '#f08ab8', { raw: true, shadow: false }); B(g, 0, -0.42, 0.24, 0.18, 0.16, 0.24, '#fff8ea', { raw: true }); },
  frog: (g) => { B(g, 0, 0, 0.62, 0.6, 0, 0.32, '#3f9a40'); B(g, 0, 0.14, 0.54, 0.38, 0.28, 0.22, '#6cc956'); for (const x of [-0.18, 0.18]) { B(g, x, 0.2, 0.18, 0.16, 0.48, 0.18, '#fff8ea', { raw: true }); eye(g, x, 0.52, 0.29, 0.1); } for (const x of [-0.36, 0.36]) B(g, x, 0.06, 0.16, 0.5, 0, 0.18, '#3f9a40'); },
  ducks: (g) => { g.pair = [0, 1].map((n) => { const d = group(g), c = n ? '#e9d3a6' : '#fff8ea'; B(d, 0, 0, 0.5, 0.86, 0, 0.4, c); B(d, 0, 0.36, 0.36, 0.38, 0.36, 0.4, n ? '#2e9b5a' : c); B(d, 0, 0.64, 0.2, 0.22, 0.46, 0.11, '#f08a3c', { raw: true }); B(d, 0, -0.48, 0.32, 0.18, 0.22, 0.2, c); for (const x of [-1, 1]) blk(d, x * 0.185, 0.42, 0.03, 0.09, 0.58, 0.1, '#1f2a44', { shadow: false, mat: GL('#1f2a44') }); return d; }); },
  fireflies: (g) => { g.trio = [0, 1, 2].map(() => { const f = group(g); blk(f, 0, 0, 0.14, 0.14, -0.07, 0.14, '#f6ff8a', { shadow: false, mat: GL(hot('#f6ff8a', 2.4)) }); return f; }); },
  neighbour: (g, k) => { fig(g, 0, 0.04, 0.02, { k: 1.15, sit: true, shirt: SHIRTS[k % 6], skin: SKIN[k % 4], hair: HAIR[(k * 2 + 1) % 5], long: k % 3 === 1, arms: k % 2 ? ['down', 'up'] : ['down', 'down'], turn: [0.2, -0.2, 0.1, -0.1][k % 4] }); },
};
const NOTE = { bird: () => { beep(1200, 0.06); setTimeout(() => beep(1200, 0.06), 130); }, owl: () => beep(330, 0.2, 'sine'), butterflies: () => beep(990, 0.05), fireflies: () => beep(1400, 0.04, 'sine'), rabbit: squeak, frog: croak, ducks: quack, neighbour: () => beep(620, 0.09) };
export function visitorsOf(w) { const out = [], woods = w.things.filter(([, k]) => k === 'tree' || k === 'blossom'), of = (k) => w.things.filter((t) => t[1] === k), what = new Map(w.things);
  woods.slice(0, 12).forEach(([at]) => out.push(['bird', at])); of('flowers').slice(0, 8).forEach(([at]) => out.push(['butterflies', at])); of('bench').slice(0, 8).forEach(([at]) => out.push(['neighbour', at]));
  const wood = (n) => ['tree', 'pine', 'blossom'].includes(what.get(n)), thick = SPOTS2.find((p) => p.row !== 'G' && p.beside.length === 2 && wood(p.name) && p.beside.every(wood)); if (thick) out.push(['rabbit', thick.name]);
  const lily = of('lily'); if (lily[0]) out.push(['frog', lily[0][0]]); if (lily[1]) out.push(['ducks', lily[1][0]]); if (w.light === 1) lily.slice(0, 3).forEach(([at]) => out.push(['fireflies', at])); if (w.light === 1 && of('pine')[0]) out.push(['owl', of('pine')[0][0]]); return out; }

// a thing that can be clicked exactly where it is drawn, so that a tall building never takes a click that is meant for the grass beside it
class Exact extends THREE.Object3D { constructor(get) { super(); this.get = get; } raycast(ray, hits) { const o = this.get(); if (o) for (const h of ray.intersectObject(o, true)) hits.push(h); } }

export function makeWorld(first, hooks = null) {
  const lit = first.light === 1, s = makeTown({ built: new Set([0, 1, 2, 3, 4, 5]), next: -1, dusk: lit, onPick: () => {} }), H = hooks || { live: () => false, kind: () => null, above: () => true }, dress = dresser(s, lit), G = group(s.g);
  let looks = first.look.map(() => null), now = new Map(), here = new Map(), t0 = 0;                       // what stands in the picture now: things by their place, visitors by 'kind@place'
  s.lureNext(-1); Object.defineProperty(s, 'open', { get: () => !!hooks && H.live() && H.above(), set() {} }); s.toys = false; s.onPoke = () => beep(560, 0.09);
  const jump = (o, y = 0.5, sec = 0.5) => { if (o.busy) return; o.busy = true; const me = run, y0 = o.position.y; tw(sec, (t) => { if (me !== run) return; o.position.y = y0 + Math.sin(t * Math.PI) * y; if (t >= 1) { o.position.y = y0; o.busy = false; } }); };
  const wobble = (o, a = 0.13, sec = 0.6) => { if (o.busy) return; o.busy = true; tw(sec, (t) => { o.rotation.z = Math.sin(t * Math.PI * 4) * a * (1 - t); if (t >= 1) { o.rotation.z = 0; o.busy = false; } }); };
  const pop = (o, sec = 0.4) => tw(sec, (t) => { const k = Math.max(0.01, back(t)); o.scale.set(k, k, k); });
  // the six places: a click gives the next colour from above, and is a toy down in the town. Under the pointer the building stretches a very little
  const nudge = (o, a = 0.03) => { if (o.nudged) return; o.nudged = true; tw(0.35, (t) => { o.scale.y = 1 + Math.sin(t * Math.PI) * a; if (t >= 1) { o.scale.y = 1; o.nudged = false; } }); };
  if (!hooks) for (const q of s.lures ? s.lures.list : []) q.g.visible = false;               // a picture is drawn before the lures have looked whether they may show
  s.picks.slice(0, 6).forEach((p, i) => { p.mesh = new Exact(() => dress.home(i)); p.can = () => !!hooks && H.live(); p.on = () => (H.above() ? H.paint(i) : s.poke(i)); p.nudge = () => nudge(dress.home(i)); });
  // the free places: the kit's yellow mark, and an unseen flat box over the square only
  const marks = new Map(); let wanted = null;
  const markFor = (p) => { if (!marks.has(p.name)) { const m = glowMarks(place(G, p.x, p.z, p.w, p.w, p.y + 0.02)); m.visible = false; marks.set(p.name, m); } return marks.get(p.name); };
  const free = (p) => wanted && wanted !== 'back' && suits(wanted, p) && !now.has(p.name);
  const showMarks = (kind = wanted) => { wanted = kind; for (const p of SPOTS2) if (kind === 'back' ? now.has(p.name) : free(p)) { const m = markFor(p), flat = kind === 'back'; m.visible = true; m.scale.y = flat ? 0.3 : 1; m.position.y = p.y + (flat ? -0.02 : 0.02); /* flatter under a thing, so that it never covers a water lily */ } else if (marks.has(p.name)) marks.get(p.name).visible = false; };
  if (hooks) for (const p of SPOTS2) { hitBox(s, G, p.x, p.y, p.z, p.w, 0.12, p.w, () => H.live() && H.above() && !!free(p), () => H.put(p.name), { lure: false }); s.picks.at(-1).spot = p.name; s.picks.at(-1).nudge = () => { const m = markFor(p); tw(0.3, (t) => { m.position.y = p.y + 0.02 + Math.sin(t * Math.PI) * 0.18; }); }; }
  // the rest of the valley answers a click too: trees and clouds wobble, the family hops, and the river splashes. None of it has a lure or any yellow
  const groups = s.g.children.filter((c) => c.isGroup && !dress.spots.includes(c) && c !== G), fam = groups.at(-1), toy = (mesh, on, extra) => { s.picks.push({ mesh, can: () => H.live(), on, ...extra }); };
  if (hooks) { toy(new Exact(() => fam), () => { jump(fam, 0.55); beep(700, 0.08); setTimeout(() => beep(880, 0.08), 110); }, { family: true, nudge: () => jump(fam, 0.12, 0.3) });
    for (const c of groups.slice(0, -1)) toy(new Exact(() => c), () => { wobble(c, 0.12); beep(420, 0.07); }, { nudge: () => wobble(c, 0.03, 0.4) });
    const water = new THREE.Mesh(new THREE.BoxGeometry(160, 0.1, 9), new THREE.MeshBasicMaterial({ visible: false })); water.position.set(0, 0.02, 17.4); s.g.add(water); const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 32), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); ring.rotation.x = -Math.PI / 2; s.g.add(ring);
    let spot = null; const ripple = (a) => { if (!spot) return; ring.position.set(spot.x, 0.13, spot.z); tw(0.8, (t) => { ring.scale.setScalar(0.3 + t * 1.6 * a); ring.material.opacity = (1 - t) * 0.8 * a; }); };
    toy({ layers: water.layers, raycast(ray, hits) { const n = hits.length; water.raycast(ray, hits); if (hits[n]) spot = hits[n].point.clone(); } }, () => { splash(); ripple(1); }, { nudge: () => ripple(0.5) }); }

  // ---- things and visitors ------------------------------------------------------------------------------------------------------------------------------------
  const where = (name) => SPOT[name], num = (name) => hash(where(name).x, where(name).z + 3);
  const drop = (o) => { G.remove(o.g); for (const p of o.picks) { s.picks.splice(s.picks.indexOf(p), 1); if (p.lure) s.lures.remove(p.lure); } };
  const inBox = (o, w, h, d, on, lure, extra) => { hitBox(s, o.g, 0, 0, 0, w, h, d, () => H.live(), on, lure); const p = s.picks.at(-1); Object.assign(p, extra); o.picks.push(p); };
  function build(name, kind, calm) { const p = where(name), o = { kind, name, g: group(G, p.x, p.y, p.z), picks: [] }; o.body = group(o.g); o.top = THINGS[kind](o.body, num(name), p.w < 2, lit).top;
    if (hooks) inBox(o, kind === 'bench' || kind === 'lights' ? 2 : kind === 'lantern' ? 0.7 : 1.5, kind === 'lily' ? 0.3 : Math.max(0.6, o.top), kind === 'lights' || kind === 'lantern' ? 0.7 : 1.4, () => { if (H.kind() === 'back' && H.above()) H.take(name); else { wobble(o.body); (kind === 'lily' ? splash : () => beep({ lantern: 830, lights: 930, bench: 380, flowers: 760 }[kind] || 460, 0.08))(); } }, { small: true, r: Math.min(1, p.w / 2), lureCan: () => H.live() && H.above() && H.kind() === 'back' }, { thing: name, nudge: () => wobble(o.body, 0.035, 0.4) });
    if (!calm) pop(o.body); return o; }
  function come(kind, name, calm) { const p = where(name), k = Math.floor(num(name) * 60), t = now.get(name), o = { kind, name, g: group(G, p.x, p.y, p.z), picks: [], k }; o.body = group(o.g); FOLK[kind](o.body, k);
    const put = (x, y, z) => { o.g.position.set(p.x + x, p.y + y, p.z + z); }, size = { bird: [1, 1.1, 1.1], owl: [1.1, 1.4, 1], butterflies: [1.8, 0.8, 1.8], fireflies: [1.7, 0.8, 0.8], rabbit: [0.9, 1.4, 1.1], frog: [1, 0.9, 1], ducks: [1, 1, 1], neighbour: [1, 2, 0.9] }[kind];
    if (kind === 'bird' || kind === 'owl') put(0, t.top - 0.02, 0); if (kind === 'butterflies') put(0, 1.05, 0); if (kind === 'fireflies') put(0, 0.6, 0); if (kind === 'rabbit') { put(0.55, 0, p.w < 2 ? 0.5 : 0.75); o.g.rotation.y = -0.25; } if (kind === 'frog') put(-0.12, 0.06, 0.1); if (kind === 'neighbour') put(-0.3, 0, 0.1); if (kind === 'bird') o.g.rotation.y = 0.5 - (k % 3) * 0.45;
    const hop = () => { NOTE[kind](); o.hop = 1; };
    if (hooks) { if (kind === 'ducks') o.body.pair.forEach((d) => { const q = { g: d, picks: o.picks }; inBox(q, ...size, hop, { toy: true }, { visitor: kind, nudge: () => { o.hop = Math.max(o.hop || 0, 0.35); } }); }); else inBox(o, ...size, hop, { toy: true }, { visitor: kind, nudge: () => { o.hop = Math.max(o.hop || 0, 0.35); } }); }
    if (!calm) pop(o.body); return o; }
  function sync(w, { quiet = false } = {}) { const fresh = [];
    w.look.forEach((l, i) => { const k = JSON.stringify(l); if (looks[i] === k) return; const had = looks[i] !== null; looks[i] = k; dress.dress(i, l); if (had && !quiet) { const h = dress.home(i); tw(0.4, (t) => { const q = 1 + Math.sin(t * Math.PI) * 0.09; h.scale.set(q, q, q); }); } });
    const want = new Map(w.things); for (const [n, o] of now) if (want.get(n) !== o.kind) { drop(o); now.delete(n); } for (const [n, k] of want) if (!now.has(n) && SPOT[n] && THINGS[k]) now.set(n, build(n, k, quiet));
    const list = visitorsOf(w).map(([k, n]) => [`${k}@${n}`, k, n]), ids = new Set(list.map((l) => l[0])); for (const [id, o] of here) if (!ids.has(id) || !now.has(o.name) || o.on !== now.get(o.name)) { drop(o); here.delete(id); }
    for (const [id, k, n] of list) if (!here.has(id)) { const o = come(k, n, quiet); o.on = now.get(n); here.set(id, o); fresh.push(k); } showMarks(); return { fresh, there: new Set(list.map((l) => l[1])) }; }
  const town = s.tick; let last = null;
  s.tick = (t, dt = 0.016) => { town(t); t0 = t; if (hover !== last) { last = hover; if (hooks && hover && hover.nudge) hover.nudge(); }
    for (const o of here.values()) { const q = o.k * 1.7; o.hop = Math.max(0, (o.hop || 0) - dt * 1.8); const up = o.hop ? Math.sin(o.hop * Math.PI) * 0.7 : 0;
      if (o.kind === 'bird') { o.body.position.y = up + Math.max(0, Math.sin(t * 1.3 + q) - 0.93) * 2; const f = o.hop ? Math.sin(t * 30) * 0.7 : 0; o.body.wings.forEach((w, n) => { w.rotation.z = (n ? 1 : -1) * Math.abs(f); }); o.body.rotation.y = Math.sin(t * 0.6 + q) * 0.35; }
      else if (o.kind === 'butterflies') o.body.pair.forEach((p, n) => { const a = t * (0.9 + n * 0.25) + q + n * 3; p.position.set(Math.cos(a) * 0.72, Math.sin(t * 2.1 + n) * 0.18 + up + n * 0.25, Math.sin(a) * 0.5); p.rotation.set(0.5, -a, 0); const f = Math.sin(t * 13 + n * 2) * 0.75; p.wing[0].rotation.z = -f; p.wing[1].rotation.z = f; });
      else if (o.kind === 'fireflies') o.body.trio.forEach((p, n) => { const a = (t / 6 + n / 3) * Math.PI * 2 + q, r = 0.8 + (o.hop ? Math.sin(o.hop * Math.PI) * 0.5 : 0); p.position.set(Math.cos(a) * r, 0.4 + Math.sin(t * 1.4 + n * 2.1) * 0.4, Math.sin(a) * r); p.scale.setScalar(0.7 + 0.3 * Math.cos((t / 1.5 + n / 3) * Math.PI * 2)); });
      else if (o.kind === 'ducks') o.body.pair.forEach((p, n) => { const a = t * 0.28 + q + n * 2.4; p.position.set(Math.cos(a) * 1.85, 0.02 + Math.sin(t * 1.7 + n) * 0.03 + up * 0.5, 0.2 + Math.sin(a) * 0.85); p.rotation.y = -a; });
      else if (o.kind === 'rabbit') { o.body.position.y = up + Math.max(0, Math.sin(t * 1.1 + q) - 0.9) * 2.2; }
      else if (o.kind === 'frog') o.body.position.y = up * 1.1; else if (o.kind === 'owl') { o.body.position.y = up * 0.5; o.body.rotation.y = Math.sin(t * 0.5 + q) * 0.4; } else if (o.kind === 'neighbour') o.body.position.y = up * 0.35; } };

  const view = (v) => { Object.assign(s, { eye: [...v.eye], at: [...v.at], fov: v.fov, drop: v.drop || 0 }); };
  const r = sync(first, { quiet: true });
  return { s, G, sync, marks: showMarks, marked: () => [...marks].filter(([, m]) => m.visible).map(([n]) => n), view, there: r.there, thing: (n) => now.get(n), visitor: (k) => [...here.values()].find((o) => o.kind === k), family: fam, discard() { try { s.sun.shadow.map?.dispose(); s.sun.dispose(); } catch (e) { /* nothing to give back */ } } }; }
