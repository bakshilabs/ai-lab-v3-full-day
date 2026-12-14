// The machines and tools of Riverbend Reserve. None of them is yellow, violet or one of the child's four colours.
//   trailCamera(parent, [x, y, z], { turn })     a small box with one glass eye on a short post, and a measuring stick painted in bands beside it; flash()
//   underwaterCamera(parent, [x, y, z], { turn })  a housing on a stake under the water, with a small float above it to show where it is
//   buoy(parent, [x, 0, z], { fouled })          a floating post that measures the water; lift(on) raises it out to show its sensor, which with fouled: true
//                                                 is wrapped in a ball of weed (seen only when lifted); its light blinks
//   tagLight(parent, [x, y, z])                  Ripple's tag, as a small blinking light (the otter already wears one)
//   drone(parent, [x, y, z], { turn })           the survey drone, with spinning rotors when flying: fly(on), goTo(x, y, z, speed)
//   canoe(parent, [x, 0, z], { turn, paddle })   the ranger's open canoe; rock()
//   boat(parent, [x, 0, z], { turn })            the small flat-bottomed electric boat of the journey, with a mast and a lamp
//   barrier(parent, points)                      a floating barrier through a list of [x, z] points; set(points) moves it
//   rake(parent, [x, y, z], { turn })   dipper(parent, [x, y, z], { turn, full })   bottle(parent, [x, y, z], { tint })   lantern(parent, [x, y, z], { on })
//   sunkenBranch(parent, [x, y, z])              a branch on the bed of the pool, for the underwater view at C4
//   sure(n) and sureHTML(n)                      the five lamps of "how sure" (an element, or its HTML): 1 or 2 lit "Not sure", 3 "Quite sure", 4 or 5 "Very sure"
//   GUESS (the violet of machine guesses) and MINE (the child's four colours: coral, turquoise, sky, rose)
// placeMachines(parent, buildings, { oak }) stands every machine at its fixed point and gives { cameras, underwater, buoys, drone, canoe, boat, lanterns, tick, setNight }.
// Every maker gives a group with act() (its answer to a click: a camera flashes, a buoy bobs, a boat rocks, a lantern flickers brighter).
import { THREE, Boxes, vcMat, hash } from './common.js';
import { voice } from './reserve-sound.js';
import { CAMERAS, BUOYS, PLACES, groundAt, waterAt } from './layout.js';
export const GUESS = '#8b5cf6';
export const MINE = { coral: '#ff6f59', turquoise: '#1fb5a8', sky: '#3d9df2', rose: '#e8558e' };
const SURE_WORDS = ['Not sure', 'Not sure', 'Not sure', 'Quite sure', 'Very sure', 'Very sure'];
export function sureHTML(n) { n = Math.max(1, Math.min(5, Math.round(n))); let s = `<span class="sure" style="display:inline-flex;align-items:center;gap:6px;font:600 15px/1 inherit;color:#3b2f5e" role="img" aria-label="${SURE_WORDS[n]}, ${n} of 5 lamps">`;
  for (let i = 1; i <= 5; i++) s += `<span style="width:13px;height:13px;border-radius:50%;box-sizing:border-box;border:2px dotted ${GUESS};background:${i <= n ? GUESS : 'transparent'};box-shadow:${i <= n ? '0 0 6px ' + GUESS + '88' : 'none'}"></span>`;
  return s + `<span style="margin-left:4px;color:${GUESS}">${SURE_WORDS[n]}</span></span>`; }
export function sure(n) { const d = document.createElement('span'); d.innerHTML = sureHTML(n); return d.firstChild; }

const LIVE = new Set(); let NOW = 0; const pending = new Set();
const anim = (sec, fn) => new Promise((res) => { const t0 = NOW; const s = { fn: (t) => { const k = Math.min(1, (t - t0) / sec); fn(k); if (k >= 1) { pending.delete(s); res(); } } }; pending.add(s); });
const grp = (parent, x, y, z, turn = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = turn; parent.add(g); return g; };
const add = (g, b, mat = vcMat('wet'), shadow = true) => { const m = b.mesh(mat, { shadow }); g.add(m); return m; };
const glow = (hex, k = 2.4) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
const gy = (x, z) => waterAt(x, z) > 0 ? 0 : Math.max(0.15, Math.round(groundAt(x, z) / 0.3) * 0.3);
const live = (g, tick) => { g.userData.tick = tick; g.userData.machine = true; LIVE.add(g); return g; };
export function tickMachines(t, dt) { NOW = t; for (const s of [...pending]) s.fn(t); for (const g of LIVE) { if (!g.parent) { LIVE.delete(g); continue; } g.userData.tick(t, dt); } }
const GREY = '#5f666d', DARK = '#2c3136', WOOD = '#8a6a4c', WOOD2 = '#6e533c';

export function trailCamera(parent, pos, o = {}) { const g = grp(parent, ...pos, o.turn || 0), b = new Boxes();
  b.box(0, 0, 0, 0.16, 1.0, 0.16, WOOD2); b.box(0, 1.0, 0, 0.46, 0.56, 0.32, '#4f5a48', { top: '#5a6652' }); b.box(0, 1.5, 0.02, 0.54, 0.06, 0.4, '#3f483a');    // post, case and its little roof (bark-green, like a real trail camera)
  b.box(0, 1.15, 0.165, 0.3, 0.3, 0.02, DARK); b.box(-0.15, 1.42, 0.165, 0.08, 0.06, 0.02, '#1a1e22');
  // the measuring stick beside it: white and slate bands every 0.25, with a thicker band at each metre
  for (let i = 0; i < 8; i++) b.box(0.62, i * 0.25, 0.05, 0.1, 0.25, 0.06, i % 2 ? '#3b4650' : '#f2f2ee'); b.box(0.62, 2.0, 0.05, 0.14, 0.05, 0.1, '#3b4650');
  add(g, b); const lens = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.04), new THREE.MeshPhongMaterial({ color: '#10161c', specular: '#9fb4c8', shininess: 90 })); lens.position.set(0, 1.3, 0.18); g.add(lens);
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), glow('#ff5a3c', 2)); led.position.set(0.15, 1.45, 0.17); g.add(led);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.02), glow('#f2e8ff', 3)); fl.position.set(0, 1.47, 0.17); fl.visible = false; g.add(fl);
  g.userData.kind = 'camera'; g.eye = new THREE.Vector3(0, 1.3, 0.2); g.flash = async () => { voice('pin'); fl.visible = true; await anim(0.18, () => {}); fl.visible = false; }; g.act = g.flash;
  return live(g, (t) => { led.visible = Math.sin(t * 1.7 + pos[0]) > 0.7; }); }

export function underwaterCamera(parent, pos, o = {}) { const g = grp(parent, ...pos, o.turn || 0), b = new Boxes();
  b.box(0, -1.9, 0, 0.12, 1.5, 0.12, GREY); b.box(0, -0.75, 0, 0.4, 0.34, 0.5, '#4b5560'); b.box(0, -0.7, 0.26, 0.24, 0.24, 0.04, '#0e1418');
  b.box(0, -0.4, 0, 0.03, 0.42, 0.03, DARK); b.box(0, 0, 0, 0.34, 0.2, 0.34, '#d6d9d8', { top: '#cdd1d0' }); b.box(0, 0.06, 0, 0.36, 0.06, 0.36, '#3b4650');
  add(g, b); g.userData.kind = 'camera'; g.float = 0; g.act = async () => { voice('plop'); await anim(0.8, (k) => { g.children[0].position.y = -Math.sin(k * Math.PI) * 0.12; }); };
  return live(g, (t) => { g.children[0].position.y = Math.sin(t * 1.3 + pos[0]) * 0.03; }); }

export function buoy(parent, pos, o = {}) { const g = grp(parent, pos[0], 0, pos[2], o.turn || 0), body = grp(g, 0, 0, 0), b = new Boxes();
  b.box(0, -0.35, 0, 0.62, 0.35, 0.62, '#3b4650'); b.box(0, 0, 0, 0.56, 0.9, 0.56, '#d9dad4', { top: '#cfd2cc' }); b.box(0, 0.42, 0, 0.58, 0.2, 0.58, '#b8483a'); b.box(0, 0.9, 0, 0.5, 0.08, 0.5, '#2a3a5a', { top: '#34507a' });
  b.box(0, 0.98, 0, 0.06, 0.4, 0.06, DARK); for (const s of [-1, 1]) b.box(s * 0.12, 0.62, 0.285, 0.1, 0.1, 0.02, DARK);
  b.box(0, -1.4, 0, 0.12, 1.05, 0.12, GREY); b.box(0, -1.75, 0, 0.22, 0.4, 0.22, '#7a8188');                                                   // the sensor on its rod, under the water
  add(body, b); const light = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), glow('#ff9a5c', 1.5)); light.position.y = 1.44; body.add(light);
  let ball = null; if (o.fouled) { const w = new Boxes(); for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.18 + hash(i, 1) * 0.1; w.box(Math.cos(a) * r, -1.95 + hash(i, 2) * 0.6, Math.sin(a) * r, 0.22, 0.2, 0.22, ['#4f7a34', '#5d8a3c', '#43692c'][i % 3], { ry: a }); } w.box(0, -1.85, 0, 0.42, 0.5, 0.42, '#557f37'); ball = grp(body, 0, 0, 0); add(ball, w, vcMat('plain')); ball.visible = false; }
  let lifted = 0; g.userData.kind = 'buoy'; g.fouled = !!o.fouled; g.light = light;
  g.lift = (on = true) => { voice('glug'); const a = lifted; return anim(1.2, (k) => { lifted = a + ((on ? 1 : 0) - a) * k * k * (3 - 2 * k); body.position.y = lifted * 2.1; if (ball) ball.visible = lifted > 0.3; }); };
  g.act = () => { voice('plink'); return anim(0.9, (k) => { body.rotation.z = Math.sin(k * Math.PI * 3) * 0.12 * (1 - k); }); };
  return live(g, (t) => { if (lifted < 0.01) { body.position.y = Math.sin(t * 1.4 + pos[0]) * 0.04; body.rotation.x = Math.sin(t * 1.1 + pos[2]) * 0.04; } light.visible = (t + pos[0] * 0.3) % 2.4 < 0.35; }); }

export function tagLight(parent, pos) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), glow('#eafff4', 3)); m.position.set(...pos); parent.add(m); return live(m, (t) => { m.visible = Math.sin(t * 3.2) > 0.2; }); }

export function drone(parent, pos, o = {}) { const g = grp(parent, ...pos, o.turn || 0), b = new Boxes();
  b.box(0, 0.1, 0, 0.62, 0.2, 0.62, '#e8eaec', { top: '#f6f7f8' }); b.box(0, 0.3, 0, 0.34, 0.08, 0.34, '#c9cdd2'); b.box(0, -0.04, 0.22, 0.2, 0.16, 0.16, DARK); b.box(0, -0.02, 0.305, 0.1, 0.1, 0.02, '#12202c');
  const arms = [[0.55, 0.55], [-0.55, 0.55], [0.55, -0.55], [-0.55, -0.55]]; for (const [x, z] of arms) { b.box(x / 2, 0.18, z / 2, 0.08, 0.06, 0.8, '#c9cdd2', { ry: Math.atan2(x, z) }); b.box(x, 0.16, z, 0.16, 0.14, 0.16, '#5a6168'); }
  for (const s of [-1, 1]) b.box(s * 0.22, -0.18, 0, 0.04, 0.24, 0.5, '#9aa0a6');
  add(g, b); const rotors = arms.map(([x, z], i) => { const r = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.015, 0.07), new THREE.MeshLambertMaterial({ color: '#2c3136', transparent: true, opacity: 0.85 })); r.position.set(x, 0.32, z); g.add(r); return r; });
  const nav = [glow('#ff6a4a', 2.5), glow('#8affc0', 2.5)].map((m, i) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), m); l.position.set(i ? 0.32 : -0.32, 0.12, 0.32); g.add(l); return l; });
  let flying = false; g.userData.kind = 'drone'; g.fly = (on = true) => { flying = on; if (on) voice('drone'); };
  g.goTo = (x, y, z, speed = 4) => { const from = g.position.clone(), to = new THREE.Vector3(x, y, z), d = from.distanceTo(to); flying = true; return anim(Math.max(0.3, d / speed), (k) => { const e = k * k * (3 - 2 * k); g.position.lerpVectors(from, to, e); g.rotation.z = Math.sin(k * Math.PI) * 0.12; }); };
  g.act = async () => { voice('drone'); const was = flying; flying = true; const y0 = g.position.y; await anim(1.2, (k) => { g.position.y = y0 + Math.sin(k * Math.PI) * 0.4; }); flying = was; };
  return live(g, (t, dt) => { rotors.forEach((r, i) => { r.rotation.y += (flying ? 40 : 0) * dt * (i % 2 ? 1 : -1); r.material.opacity = flying ? 0.35 : 0.85; }); if (flying) g.children[0].position.y = Math.sin(t * 3) * 0.02; nav.forEach((l, i) => (l.visible = Math.sin(t * 2 + i * Math.PI) > 0)); }); }

// a hull from boxes: a flat bottom, two sides that close at the ends, and gunwales. len, wid, deep, colour
// The side walls (from 0.55 of the depth below the water to 0.45 above it) and an inner floor whose top is 0.08 above the water go into a second
// set of boxes, which the maker draws with renderOrder 2 (above the water's 1), so that the water never shows inside the hull (backlog plan 3.1).
function hull(b, len, wid, deep, col, rim, o = {}) { const n = 9, inner = new Boxes(); for (let i = 0; i < n; i++) { const z = -len / 2 + (i + 0.5) * len / n, u = (i + 0.5) / n * 2 - 1, w = wid * (o.flat ? Math.min(1, (1 - Math.abs(u) ** 4) * 1.25) : Math.sqrt(Math.max(0.04, 1 - u * u))), lift = (o.flat ? 0.04 : 0.18) * u * u;
    b.box(0, -deep * 0.55 + lift, z, w * 0.86, 0.08, len / n + 0.02, col); inner.box(0, 0.02, z, w - 0.07, 0.06, len / n + 0.02, col);
    for (const s of [-1, 1]) { inner.box(s * w / 2, -deep * 0.55 + lift, z, 0.07, deep + lift * 0.4, len / n + 0.02, col, { side: col }); b.box(s * w / 2, deep * 0.45 + lift * 1.4, z, 0.1, 0.06, len / n + 0.03, rim); } }
  return inner; }
const addInner = (body, inner) => { const m = add(body, inner); m.renderOrder = 2; return m; };
export function canoe(parent, pos, o = {}) { const g = grp(parent, pos[0], pos[1] ?? 0, pos[2], o.turn || 0), body = grp(g, 0, 0, 0), b = new Boxes(), inner = hull(b, 4.4, 0.86, 0.36, '#2f6650', WOOD);
  for (const z of [-1.3, 0, 1.3]) b.box(0, 0.14, z, 0.78, 0.05, 0.2, WOOD); b.box(0, 0.1, 1.42, 0.62, 0.06, 0.36, WOOD2); b.box(0, 0.1, -1.42, 0.62, 0.06, 0.36, WOOD2);
  if (o.paddle !== false) { b.box(0.22, 0.12, 0.2, 0.06, 0.04, 1.7, WOOD2, { ry: 0.1 }); b.box(0.24, 0.1, 1.12, 0.18, 0.03, 0.44, WOOD, { ry: 0.1 }); }
  add(body, b); addInner(body, inner); g.userData.kind = 'canoe'; g.body = body; g.rock = () => { voice('creak'); return anim(1.6, (k) => { body.rotation.z = Math.sin(k * Math.PI * 3) * 0.09 * (1 - k); }); }; g.act = g.rock;
  return live(g, (t) => { if (!g.userData.still) { body.position.y = Math.sin(t * 1.2 + pos[0]) * 0.025; body.rotation.x = Math.sin(t * 0.9 + pos[2]) * 0.012; } }); }
export function boat(parent, pos, o = {}) { const g = grp(parent, pos[0], pos[1] ?? 0, pos[2], o.turn || 0), body = grp(g, 0, 0, 0), b = new Boxes(), inner = hull(b, 5.0, 1.9, 0.5, '#46596a', '#c9b494', { flat: true });
  b.box(0, 0.11, 0, 1.6, 0.08, 4.4, '#9a7a58', { top: '#a8865f' }); for (const z of [-0.6, 0.9]) { b.box(0, 0.19, z, 1.55, 0.055, 0.34, '#8a6a4c', { top: '#9a7a58' }); }   // (backlog first pass) the two thwarts sit just below the top of the sides (0.245 against 0.285)
  b.box(0, 0.1, -2.6, 0.36, 0.5, 0.3, '#3b4650'); b.box(0, -0.4, -2.75, 0.12, 0.6, 0.12, DARK);                                                                    // the little electric motor
  b.box(0, -0.12, 1.8, 0.1, 2.8, 0.1, WOOD2); b.box(0, 2.3, 1.8, 0.1, 0.06, 0.9, WOOD2, { rx: 0 });                                                                   // the mast and its arm
  add(body, b); addInner(body, inner); const lamp = lantern(body, [0, 2.0, 2.2], { on: o.lamp ?? true }); const flag = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.36, 0.6), new THREE.MeshLambertMaterial({ color: '#f0ece4' })); flag.position.set(0, 2.42, 1.48); body.add(flag);
  g.userData.kind = 'boat'; g.body = body; g.lamp = lamp; g.flag = flag; g.rock = () => { voice('creak'); return anim(1.6, (k) => { body.rotation.z = Math.sin(k * Math.PI * 3) * 0.07 * (1 - k); }); }; g.act = g.rock;
  return live(g, (t) => { body.position.y = Math.sin(t * 1.1 + pos[0]) * 0.03; body.rotation.x = Math.sin(t * 0.8) * 0.01; flag.rotation.y = Math.sin(t * 2.3) * 0.25; }); }

export function barrier(parent, pts = []) { const g = grp(parent, 0, 0, 0); g.userData.kind = 'barrier'; let segs = [];
  g.set = (P) => { for (const s of segs) g.remove(s); segs = []; const b = new Boxes(); for (let i = 0; i < P.length - 1; i++) { const [x0, z0] = P[i], [x1, z1] = P[i + 1], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 0.9)), ry = Math.atan2(x1 - x0, z1 - z0);
      for (let k = 0; k < n; k++) { const q = (k + 0.5) / n, x = x0 + (x1 - x0) * q, z = z0 + (z1 - z0) * q; b.box(x, -0.12, z, 0.46, 0.32, L / n - 0.08, k % 2 ? '#f0ede6' : '#c9562e', { ry, top: k % 2 ? '#ffffff' : '#d4643a' }); b.box(x, -0.5, z, 0.04, 0.4, L / n - 0.06, '#56605a', { ry }); } }
    for (const [x, z] of [P[0], P[P.length - 1]]) if (x != null) b.box(x, -0.4, z, 0.18, 1.3, 0.18, WOOD2);
    if (P.length > 1) { const m = add(g, b); segs.push(m); } g.points = P; };
  let kick = 0; g.set(pts); g.act = () => { voice('rope'); return anim(1, (k) => { kick = Math.sin(k * Math.PI * 2) * 0.06; }); }; return live(g, (t) => { for (const m of segs) m.position.y = Math.sin(t * 1.2) * 0.025 + kick; }); }

export function rake(parent, pos, o = {}) { const g = grp(parent, ...pos, o.turn || 0), b = new Boxes(); b.box(0, 0, 0, 0.07, 2.8, 0.07, WOOD); b.box(0, 2.7, 0, 0.9, 0.1, 0.12, GREY); for (let i = 0; i < 9; i++) b.box(-0.4 + i * 0.1, 2.8, 0.06, 0.03, 0.2, 0.03, GREY); add(g, b);
  g.userData.kind = 'tool'; g.act = () => anim(0.6, (k) => { g.rotation.z = Math.sin(k * Math.PI) * 0.1; }); return g; }
export function bottle(parent, pos, o = {}) { const g = grp(parent, ...pos), glass = new THREE.MeshPhongMaterial({ color: '#dfeff0', transparent: true, opacity: 0.45, shininess: 100, specular: '#ffffff', depthWrite: false });
  const s = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.16), glass); s.position.y = 0.17; g.add(s); const nk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), glass); nk.position.y = 0.38; g.add(nk);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.1), new THREE.MeshLambertMaterial({ color: '#3b4650' })); cap.position.y = 0.44; g.add(cap);
  const fill = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.24, 0.13), new THREE.MeshLambertMaterial({ color: o.tint || '#8fb8a8', transparent: true, opacity: 0.8 })); fill.position.y = 0.13; fill.visible = !!o.tint; g.add(fill);
  g.userData.kind = 'bottle'; g.fill = (tint) => { fill.material.color.set(tint); fill.visible = !!tint; }; g.act = () => { voice('chink'); return anim(0.5, (k) => { g.rotation.z = Math.sin(k * Math.PI * 4) * 0.08 * (1 - k); }); }; return g; }
export function dipper(parent, pos, o = {}) { const g = grp(parent, ...pos, o.turn || 0), b = new Boxes(); b.box(0, 0, 0, 0.06, 2.4, 0.06, '#8a9096'); b.box(0, 2.4, 0, 0.24, 0.05, 0.24, GREY); b.box(0, 2.2, 0, 0.04, 0.2, 0.04, GREY); add(g, b);
  const bt = bottle(g, [0, 2.45, 0], { tint: o.full ? '#7fa89a' : null }); g.bottle = bt; g.userData.kind = 'tool'; g.act = () => bt.act(); return g; }
export function lantern(parent, pos, o = {}) { const g = grp(parent, ...pos), b = new Boxes(); b.box(0, 0, 0, 0.26, 0.04, 0.26, DARK); b.box(0, 0.34, 0, 0.28, 0.05, 0.28, DARK); b.box(0, 0.39, 0, 0.12, 0.06, 0.12, DARK); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) b.box(x * 0.12, 0.04, z * 0.12, 0.03, 0.3, 0.03, DARK);
  add(g, b, vcMat('plain'), false); const flame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.18), glow('#ffa860', 3)); flame.position.y = 0.19; g.add(flame);
  g.scale.setScalar(o.size || 1); const light = o.light === false ? null : new THREE.PointLight('#ffa24f', 0, 9 * (o.size || 1), 1.6); if (light) { light.position.y = 0.2; g.add(light); } let on = o.on ?? true, boost = 0, night = 0; g.userData.kind = 'lantern'; g.light = light;
  g.set = (v) => { on = v; }; g.setNight = (k) => { night = k; }; g.act = () => { voice('lamp'); return anim(0.9, (k) => { boost = Math.sin(k * Math.PI) * 0.8; }); };
  return live(g, (t) => { const f = 1 + Math.sin(t * 9.1) * 0.05 + Math.sin(t * 13.7) * 0.04; const lit = on && (!o.nightOnly || night > 0.3); flame.visible = lit; if (light) light.intensity = lit ? (1.2 + 3.8 * night) * f * (1 + boost) * (o.power || 1) : 0; flame.scale.y = f * (1 + boost * 0.3); }); }
export function sunkenBranch(parent, pos) { const g = grp(parent, ...pos), b = new Boxes(); b.box(0, 0, 0, 0.42, 0.42, 4.2, '#9a8a72', { ry: 0.6, rx: 0.08, top: '#b5a68c' }); b.box(0.9, 0.1, 0.6, 0.2, 0.2, 1.8, '#6e5c48', { ry: -0.4 }); b.box(-0.7, 0.1, -0.5, 0.18, 0.18, 1.4, '#6e5c48', { ry: 1.3 }); b.box(1.5, 0.3, 1.1, 0.12, 0.12, 0.9, '#6e5c48', { ry: -0.9, rz: 0.5 });
  for (let i = 0; i < 16; i++) b.box((hash(i, 1) - 0.5) * 3.2, 0.2, (hash(i, 2) - 0.5) * 2.6, 0.06, 0.4 + hash(i, 3) * 0.9, 0.06, ['#2f4a26', '#3a5a2c', '#26401f'][i % 3], { rz: (hash(i, 4) - 0.5) * 0.4, a: 0.9 }); add(g, b, vcMat('plain')); g.userData.kind = 'branch'; return g; }

// ---- every machine at its fixed point ---------------------------------------------------------------------------------------------------
const LOOKAT = { C2: [1, -26], C3: [-13.6, -9.2], C5: [18.6, -9.2], C6: [2, 39.6] };
export function placeMachines(parent, B = {}, o = {}) { const g = grp(parent, 0, 0, 0); g.name = 'machines'; const out = { cameras: {}, underwater: {}, buoys: {}, lanterns: [] };
  for (const [id, c] of Object.entries(CAMERAS)) { if (c.on === 'water') { out.underwater[id] = underwaterCamera(g, [c.x, 0, c.z]); continue; } const [tx, tz] = LOOKAT[id] || [c.x, c.z + 1]; const y = id === 'C6' && B.boardwalk ? B.boardwalk.y : gy(c.x, c.z);
    out.cameras[id] = trailCamera(g, [c.x, y, c.z], { turn: Math.atan2(tx - c.x, tz - c.z) }); }
  for (const [id, b] of Object.entries(BUOYS)) out.buoys[id] = buoy(g, [b.x, 0, b.z], { fouled: id === 'B3' });
  if (o.oak) out.drone = drone(g, [o.oak.perch.x, o.oak.perch.y, o.oak.perch.z], { turn: Math.PI / 2 });
  const holt = PLACES.otterHolt; out.canoe = canoe(g, [holt.x + 5.2, 0, holt.z + 1.2], { turn: 0.25 });
  if (B.landing) out.boat = boat(g, B.landing.boatAt, { turn: Math.PI / 2 + 0.1, lamp: true });
  if (B.landing) out.lanterns.push(lantern(g, B.landing.lampPost, { power: 1, size: o.large ? 2.6 : 1 })); if (B.jetty) out.lanterns.push(lantern(g, [B.jetty.end[0] + 0.9, B.jetty.y + 0.02, B.jetty.z - 0.85], { power: 0.8, size: o.large ? 2.6 : 1 }));
  if (B.hide) out.lanterns.push(out.hideLantern = lantern(g, [B.hide.window.x - 0.45, B.hide.window.y0 - 0.02, B.hide.seat[2] - 0.85], { power: 1.4 }));
  // lamps at the places, which glow at night and in the evening and are drawn larger on the map; they light nothing round them, to keep the picture quick
  const SZ = o.large ? 2.6 : 1, lamp = (p) => out.lanterns.push(lantern(g, p, { light: false, nightOnly: true, size: SZ }));
  if (B.gate) lamp([B.gate.lamp[0], B.gate.lamp[1] - 0.1, B.gate.lamp[2]]); if (B.bridge) { lamp([B.bridge.x0 + 0.6, B.bridge.deckY, B.bridge.z + 1.2]); lamp([B.bridge.x1 - 0.6, B.bridge.deckY, B.bridge.z - 1.2]); }
  if (B.lab) lamp([B.lab.deck[0] - 1.0, B.lab.deckY, B.lab.deck[2] + 4]); if (B.station) lamp([B.station.porch[0] + 2, B.station.porch[1], B.station.porch[2]]); if (B.boardwalk && B.boardwalk.points.length) { const bp = B.boardwalk.points[Math.floor(B.boardwalk.points.length / 2)]; lamp([bp[0], B.boardwalk.y, (bp[2] ?? bp[1]) + 0.9]); }
  out.group = g; out.tick = tickMachines; out.setNight = (k) => { for (const l of out.lanterns) l.setNight(k); if (out.boat) out.boat.lamp.setNight(k); }; return out; }
// every machine and tool in a row on a little plinth, for the close-up sample picture
export function lineUp(parent) { const g = grp(parent, 0, 0, 0), y = 1.2, b = new Boxes(); g.userData.top = y; b.box(0.5, 0, -48, 15, y, 5, '#6a9a52', { top: '#78a85c' }); add(g, b, vcMat('plain'));
  const T = Math.PI; trailCamera(g, [-6.6, y, -48.4], { turn: T - 0.3 }); const bu = buoy(g, [-4.6, 0, -48], { fouled: true }); bu.position.y = y + 0.4; bu.lift(true);
  drone(g, [-2.4, y + 0.9, -48], { turn: T - 0.4 }).fly(true); canoe(g, [0.2, y + 0.38, -48], { turn: T + 1.1 }); rake(g, [2.6, y, -47.4], { turn: T }).rotation.z = 0.25; dipper(g, [3.4, y, -47.6], { turn: T, full: true }).rotation.z = -0.2;
  lantern(g, [4.4, y, -48.6]); bottle(g, [4.9, y, -48.2], { tint: '#9ab8a2' }); bottle(g, [5.2, y, -48.4]); barrier(g, [[5.8, -49.5], [7.6, -48.0]]).position.y = y + 0.35; underwaterCamera(g, [7.6, y + 1.7, -49.2], { turn: T }); return g; }
