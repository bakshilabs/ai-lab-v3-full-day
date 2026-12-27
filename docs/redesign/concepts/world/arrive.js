// The arrival on the world map (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 2.5): the clouds part, the finished towns appear one after another with a
// rising note each, a ribbon of light runs along the roads from town to town and on to the town of this game, and the destination's sign pops last.
// It works on the result of buildWorld() (../city-streets/journey/world.js) and on the opening's own signs, and changes neither. The page gives it THREE;
// it adds world.css (the pop of a sign) to the page by itself. README.md in this folder is the full guide; in short:
//
//   const a = arrive({ THREE, scene, world, signs, state, note, done, wait, instant, ribbonWidth });
//   a.begin()        the title's "Start" was pressed: the clouds part and the sequence starts (only needed with wait: true)
//   a.tick(t, dt)    every frame (seconds, seconds since the last frame)
//   a.finish()       jump to the end state at once (the child pressed the destination early)
//   a.hold(T) / a.release()   for pictures only: show the sequence as it is T seconds after begin() and stay there
//   a.T, a.over, a.END, a.route(fromId, toId)   for checking
// The look of the map (the sky, the haze, the warm sun from the south-east) is MAP_LOOK, and mapLook(s, { drawSky, renderer }) puts it on a kit scene.
//
// Chapter 2 (games 7 to 12): pass state = worldState('<id of chapter 2>'). arrive() then draws the six towns of chapter 2 as models of their own (towns2.js),
// uncovers the six towns of chapter 1 together as the clouds part, with one chord (CHORD, each note given to note(f, -1)), uncovers the finished towns of
// chapter 2 one after another as before, runs the ribbon from Power City through them to this game's town, and shows the later towns of chapter 2 when the
// clouds have parted. signs(id) is asked for all twelve towns (signs2.js makes them). Chapter 1 is exactly as before.
import { ORDER, CHAPTER1, ORDER2, ALL } from './state.js';
import { wx, wz, isRoad, town, EDGE } from '../city-streets/journey/world.js';
import { makeRoutes, ribbonChain } from './routes.js';
import { chapter2Towns, MOVERS2 } from './towns2.js';

// ---- the look of every world map (section 2.5, item 7) -------------------------------------------------------------------------------------------
export const MAP_LOOK = { sky: ['#7fbff0', '#afd8f3', '#dff1f7'], haze: 0.0003, sunColour: '#fff1d6', sunPower: 2.9, lightPower: 1.35, sun: [52, 70, 46] };   // the sun stands in the south-east (+x east, +z south)
// mapLook(s, o) puts the look on a scene made by the kit's newScene(): o.drawSky is the kit's drawSky (stage.js); o.renderer, when given, turns the shadows hard-edged
// (this changes the renderer of the whole page, so an opening passes it only if its ride may keep hard shadows). It gives back the options for newScene() too
export function mapLook(s, { drawSky, renderer, THREE } = {}) { const L = MAP_LOOK, skies = [L.sky, L.sky, L.sky];
  if (s) { if (drawSky) { const air = drawSky(0, 0, skies); if (s.scene.fog) { s.scene.fog.color.copy(air); s.scene.fog.density = L.haze; } } s.sun.color.set(L.sunColour); s.sun.intensity = L.sunPower; s.hemi.intensity = L.lightPower; }
  if (renderer && THREE) { renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.needsUpdate = true; }
  return { skies, haze: L.haze, sunColour: L.sunColour, sunPower: L.sunPower, lightPower: L.lightPower, sun: L.sun }; }

// the rising scale of notes, one for each finished town in turn (hertz)
export const NOTES = [523, 587, 659, 698, 784];
export const CHORD = [392, 494, 587];   // chapter 2: the six towns of chapter 1 appear together, with these three notes at once
export const TIMES = { part: 1.2, town: 0.7, last: 0.7 };   // the clouds part, each finished town, the last stretch of ribbon to the destination (seconds)
// (21 Dec 2026) the whole arrival takes at most MOST seconds however many towns are finished: with more towns than fit, each finished town's turn is shorter than TIMES.town
export const MOST = 4;

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const easeOut = (t) => 1 - (1 - clamp(t)) ** 3;

// ---- the roads as a grid of squares, and the shortest way along them between two towns (routes.js, which path-check.mjs also runs under Node) ------
// the squares along the roads from the road square nearest town a's middle to the one nearest town b's (a breadth-first search over the four neighbours)
export const { route } = makeRoutes({ isRoad, town, EDGE });

// a stretch of ribbon: straight runs laid just above the road, each a thin box that grows from its start. grow(k) shows the share k of the whole stretch
function ribbon(THREE, parent, squares, mat, width) { const g = new THREE.Group(); parent.add(g); const runs = []; let total = 0;
  const pt = (p) => [wx(p[0] + 0.5), wz(p[1] + 0.5)];
  for (let i = 0; i < squares.length - 1;) { let j = i + 1; const dx = squares[j][0] - squares[i][0], dz = squares[j][1] - squares[i][1];
    while (j + 1 < squares.length && squares[j + 1][0] - squares[j][0] === dx && squares[j + 1][1] - squares[j][1] === dz) j++;
    const [x0, z0] = pt(squares[i]), [x1, z1] = pt(squares[j]), len = Math.hypot(x1 - x0, z1 - z0) + width;   // each run reaches half a width past its corners, so the corners close
    const geo = new THREE.BoxGeometry(1, 0.06, width); geo.translate(0.5, 0, 0); const m = new THREE.Mesh(geo, mat); m.position.set(x0 - (dx * width) / 2, 0.16, z0 - (dz * width) / 2); m.rotation.y = Math.atan2(-(z1 - z0), x1 - x0);
    m.renderOrder = 2; g.add(m); runs.push({ m, len, at: total }); total += len - width; i = j; }
  const grow = (k) => { const L = total * clamp(k); for (const r of runs) { const show = clamp((L - r.at) / Math.max(1e-6, r.len - width), 0, 1); r.m.visible = show > 0; r.m.scale.x = Math.max(1e-3, show * r.len); } };
  grow(0); return { g, grow, length: total }; }

// ---- the movers: one moving thing in each finished town (section 2.5, item 7), a few blocks each, built inside the town's landmark -----------------
function box(THREE, parent, x, y, z, w, h, d, colour) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: colour })); m.position.set(x, y + h / 2, z); m.castShadow = true; parent.add(m); return m; }
const MOVERS = {
  // the red bus of the City Streets landmark drives along the main street, turning at each end
  roads(THREE, q) { const bus = q.userData.bus; if (!bus) return null; return (t) => { const u = (t * 0.05) % 2, k = u < 1 ? u : 2 - u; bus.position.x = -18 + 36 * smooth(k); bus.rotation.y = u < 1 ? 0 : Math.PI; }; },
  // two drones circle the Sky Routes tower
  sky(THREE, q) { const ds = [0, 1].map(() => { const d = new THREE.Group(); q.add(d); box(THREE, d, 0, 0, 0, 2.6, 1.1, 2.6, '#e0503a'); box(THREE, d, 0, 1.1, 0, 6, 0.25, 0.6, '#2b3a55'); box(THREE, d, 0, 1.1, 0, 0.6, 0.25, 6, '#2b3a55'); return d; });
    return (t) => ds.forEach((d, i) => { const a = t * 0.6 + i * Math.PI; d.position.set(-8 + Math.cos(a) * 12, 27 + Math.sin(t * 1.3 + i) * 1.2, 4 + Math.sin(a) * 12); d.rotation.y = -a; }); },
  // a tractor drives along a row of the Robot Farm crops, turning at each end
  robot(THREE, q) { const tr = new THREE.Group(); q.add(tr); box(THREE, tr, 0, 0.9, 0, 4.2, 2, 2.6, '#2e9b5a'); box(THREE, tr, -0.8, 2.9, 0, 2, 1.8, 2.2, '#e9eef5'); for (const [x, s] of [[1.3, 1.6], [-1.3, 2.4]]) for (const z of [-1.5, 1.5]) box(THREE, tr, x, 0, z, s, s, 0.6, '#2b3a55');
    return (t) => { const u = (t * 0.045) % 2, k = u < 1 ? u : 2 - u; tr.position.set(-16 + 36 * smooth(k), 0, 6 + 2 * 4.2 + 2.1); tr.rotation.y = u < 1 ? 0 : Math.PI; }; },
  // a heron flies across Wildlife Detective, slowly beating its wings
  wild(THREE, q) { const h = new THREE.Group(); q.add(h); box(THREE, h, 0, 0, 0, 3.6, 1.1, 1.1, '#cfd8dc'); box(THREE, h, 2.2, 0.5, 0, 1.4, 0.5, 0.5, '#e9eef5'); box(THREE, h, 3.2, 0.55, 0, 1, 0.25, 0.25, '#e9ad1c');
    const w = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(0, 0.8, s * 0.5); h.add(p); box(THREE, p, 0, 0, s * 2.4, 2.2, 0.2, 4.8, '#b0bec5'); return p; });
    return (t) => { const u = (t * 0.035) % 1; h.position.set(-80 + 160 * u, 16 + Math.sin(t * 0.8) * 1.5, -6 + Math.sin(u * 6.28) * 10); w.forEach((p, i) => { p.rotation.x = (i ? -1 : 1) * Math.sin(t * 4.2) * 0.5; }); }; },
};

// ---- the clouds ------------------------------------------------------------------------------------------------------------------------------------
// eight flat white block clouds, each two or three boxes, over the map; and one low bank of cloud over each finished town
function cloud(THREE, parent, x, y, z, k, mat, seed) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); const parts = 2 + (seed % 2);
  for (let i = 0; i < parts; i++) { const w = (70 - i * 14) * k, d = (46 - i * 8) * k, m = new THREE.Mesh(new THREE.BoxGeometry(w, 7 * k + i * 2, d), mat); m.position.set((i - 1) * 24 * k + ((seed * 7) % 5) * 3, i * 4.5 * k, ((seed * 3 + i * 5) % 7 - 3) * 4 * k); m.castShadow = true; m.receiveShadow = false; g.add(m); }
  return g; }

export const css = () => { if (typeof document === 'undefined' || document.querySelector('link[data-world-css]')) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./world.css', import.meta.url).href; l.dataset.worldCss = ''; document.head.append(l); };

export function arrive({ THREE, scene, world, signs = () => null, state, note = () => {}, done = () => {}, wait = false, instant = false, ribbonWidth = 0.5 }) {
  css(); const parent = scene && scene.g ? scene.g : scene, here = state.here || null, ch2 = state.chapter === 2;
  if (ch2) chapter2Towns(world, state);   // the towns of chapter 2 as models of their own, in their places, before anything is uncovered
  const EVERY = ch2 ? ALL : CHAPTER1;   // the towns whose signs this arrival hides and shows
  // finished: the towns uncovered one after another. In chapter 2 these are the finished towns of chapter 2; chapter 1's six are uncovered together (first)
  const finished = (ch2 ? ORDER2 : CHAPTER1).filter((id) => state.done.includes(id)), first = ch2 ? CHAPTER1.slice() : [], chain = ribbonChain({ chapter: ch2 ? 2 : 1, finished, here });
  const root = new THREE.Group(); parent.add(root);
  // the middle of the six numbered towns (all twelve in chapter 2), which the big clouds cover and part from
  const six = (ch2 ? [...ORDER, ...ORDER2] : ORDER).map((id) => town(id)), cx = six.reduce((n, t) => n + wx(t.c[0]), 0) / six.length, cz = six.reduce((n, t) => n + wz(t.c[1]), 0) / six.length;
  const cloudMat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#eef6fb', emissiveIntensity: 0.35 });
  const big = []; for (let i = 0; i < 8; i++) { const row = i < 4 ? -1 : 1, col = i % 4, x = cx - 260 + col * 175 + (row > 0 ? 70 : 0), z = cz + row * 95, g = cloud(THREE, root, x, 62 + (i % 3) * 9, z, 1.9 + (i % 2) * 0.35, cloudMat, i);
    big.push({ g, x0: x, z0: z, ox: (x - cx) * 0.55, oz: row * 300, dr: 2 + (i % 3) * 0.8 }); }   // both rows go out of the picture (a northern row left at the map's far edge showed only as dark shadows on the water)
  // the low banks: each finished town's own, made of see-through white so that it can thin away
  const banks = finished.map((id, i) => { const t = town(id), mat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#eef6fb', emissiveIntensity: 0.35, transparent: true, opacity: 1, depthWrite: false }), g = new THREE.Group(); g.position.set(wx(t.c[0]), 0, wz(t.c[1])); root.add(g);
    const rx = t.r[0] * 6, rz = t.r[1] * 6; for (const [a, b, w, d, y] of [[0, 0, 1.5, 1.4, 14], [-0.45, -0.3, 0.9, 0.9, 20], [0.4, 0.25, 1, 0.9, 19], [0.1, -0.45, 0.8, 0.6, 25]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(rx * w, 9, rz * d), mat); m.position.set(rx * a, y, rz * b); m.castShadow = true; g.add(m); }
    return { id, g, mat, i }; });
  // the ribbon of light: one stretch from each town of the chain to the next
  const ribMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#d6fbf5').multiplyScalar(1.5), toneMapped: false });
  const stretches = []; for (let i = 1; i < chain.length; i++) stretches.push(ribbon(THREE, root, route(chain[i - 1], chain[i]), ribMat, ribbonWidth));
  // the movers of the finished towns (in chapter 2, of chapter 1's six as well)
  const moving = [...first, ...finished], MV = { ...MOVERS, ...(ch2 ? MOVERS2 : {}) };
  const movers = moving.map((id) => (MV[id] && world.marks[id] ? MV[id](THREE, world.marks[id]) : null)).filter(Boolean);

  // ---- the timeline: everything is worked out from T, the seconds since begin(), so that any moment can be shown again exactly ------------------
  const STEP = Math.min(TIMES.town, (MOST - TIMES.part - (here ? TIMES.last : 0)) / Math.max(1, finished.length));   // each finished town's turn (seconds)
  const tTown = (i) => TIMES.part + i * STEP, tLast = tTown(finished.length), END = here ? tLast + TIMES.last : tLast;
  const sign = (id) => { const p = signs(id); return p ? (p.el ? p : { el: p, set hide(v) { p.style.visibility = v ? 'hidden' : ''; } }) : null; };
  const others = (ch2 ? ORDER2 : CHAPTER1).filter((id) => !chain.includes(id));   // chapter 2: the later towns of chapter 2, which are not open yet
  const fired = new Set(); let T = 0, going = !wait, held = false, over = false, told = false;
  const pop = (id) => { const p = sign(id); if (!p) return; p.hide = false; p.el.classList.remove('world-pop'); void p.el.offsetWidth; p.el.classList.add('world-pop'); };
  const show = (id, v) => { const p = sign(id); if (p) p.hide = !v; };
  function apply(quiet = false) {
    const kPart = easeOut(T / TIMES.part);
    big.forEach((c, i) => { const drift = going ? (T - TIMES.part > 0 ? (T - TIMES.part) * c.dr : 0) : 0, x = c.x0 + c.ox * kPart + drift; c.g.position.set(cx - 640 + ((((x - (cx - 640)) % 1280) + 1280) % 1280), c.g.position.y, c.z0 + c.oz * kPart); });   // the big clouds drift east and come round again from the west
    banks.forEach((b) => { const k = smooth((T - tTown(b.i)) / STEP); b.g.position.y = k * 28; b.mat.opacity = 1 - k; b.g.visible = k < 1; });
    // stretch i runs from chain[i] to chain[i + 1] and grows while chain[i + 1] is uncovered (in chapter 2 the chain starts one town earlier, at Power City)
    const lead = ch2 ? 0 : 1; stretches.forEach((s, i) => s.grow(i + lead < finished.length ? (T - tTown(i + lead)) / STEP : (T - tLast) / TIMES.last));
    // the signs: hidden under the title and the clouds; each finished town's pops as its bank lifts, the other towns' as the clouds part, the destination's last
    if (!going) { for (const id of EVERY) show(id, false); return; }
    // chapter 2: chapter 1's six towns appear together as the clouds part, with one chord
    if (first.length) { if (T >= TIMES.part) { if (!fired.has('first')) { fired.add('first'); if (!quiet) { first.forEach(pop); CHORD.forEach((f) => note(f, -1)); } else first.forEach((id) => show(id, true)); } } else first.forEach((id) => show(id, false)); }
    finished.forEach((id, i) => { const at = tTown(i); if (T >= at) { if (!fired.has(id)) { fired.add(id); if (!quiet) { pop(id); note(NOTES[i] || NOTES[NOTES.length - 1], i); } else show(id, true); } } else show(id, false); });
    if (T >= TIMES.part) { if (!fired.has('others')) { fired.add('others'); others.forEach((id) => show(id, true)); } } else others.forEach((id) => show(id, false));   // shown once, so that a page may hide them again afterwards
    if (here) { if (T >= END) { if (!fired.has(here)) { fired.add(here); if (!quiet) pop(here); else show(here, true); } } else show(here, false); }
    if (T >= END) { over = true; if (!told) { told = true; done(); } } }
  // (21 Dec 2026) chapter 2: Florence's sentence is in her band from the start of the arrival. done() puts it there, so it is called as soon as the arrival
  // runs (at begin(), or at the first frame when there is no title); the destination's sign stays hidden until it pops at END, so the one press still
  // appears only when the ticks have finished. Chapter 1 is as before: there done() also shows buttons, so it is called at END
  const early = () => { if (ch2 && going && !told) { told = true; done(); } };
  const api = {
    get T() { return T; }, get over() { return over; }, END, chain, route,
    begin() { if (going) return; going = true; T = 0; apply(); early(); },
    tick(t, dt = 0) { const d = Math.min(0.25, dt || 0); for (const m of movers) m(t); if (!going) { big.forEach((c, i) => { c.g.position.x = c.x0 + Math.sin(t * 0.07 + i) * 6; }); return; } if (!held) { T += d; apply(); } else apply(true); early(); },
    finish() { going = true; held = false; const was = T; T = Math.max(T, END); apply(true); if (here && was < END) pop(here); },
    hold(t) { going = true; held = true; T = t; fired.clear(); told = told && t >= END; apply(true); },
    release() { held = false; },
  };
  if (instant) { going = true; T = END; apply(true); }
  else apply();
  return api; }
