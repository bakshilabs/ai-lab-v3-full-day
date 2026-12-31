// The beach of the Flight Playground (../../game/PART-2-PLAN.md, section 9.2): the shared base at 10:00, the stand with its air plunger, the four places of the landing pad, three
// weather balloons, the people and Booster, and the two views. level.js flies the rocket and draws the band. Nothing here writes a sentence.
import { THREE, newScene, hitBox, QS } from '../../../level-kit/stage.js';
import { buildBase, groundAt } from '../../base/base.js';
import { SEA_Y } from '../../base/layout.js';
import { mat, COL, canvasTex, BANDS } from '../../base/mats.js';
import { craft, trails } from './craft.js';
import { STAND_X } from './flight.js';

export const PZ = 28;                                  // the flight plane
const box = (g, x, y, z, w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
const cyl = (g, x, y, z, r0, r1, h, m, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg), typeof m === 'string' ? mat(m) : m); o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
export const s = newScene(40); s.still = true;
export const B = buildBase(s, { hour: 10, people: [], haze: 0.45, centre: [24, 36], shadowHalf: 34, gulls: [[STAND_X - 0.95, 0.62, PZ - 0.1, 0.5], [STAND_X + 0.95, 0.62, PZ - 0.2, -0.5]] });
B.setRocket('flown'); B.setTrail(false); B.setTime(10);

// ---- the two views. `shift` moves the picture up without tilting the camera: 0.18 shows the plane from 6 units under the grass to 14 above it ----
const y0 = groundAt(STAND_X, PZ), EY = groundAt(26, 57) + 1.6;
export const VIEWS = { play: { eye: [26, EY, 57], at: [26, EY, PZ], fov: 38, shift: 0.18 }, shop: { eye: [15.5, y0 + 1.5, 36.5], at: [STAND_X, y0 + 2.6, PZ], fov: 40, shift: 0 } };
export let viewName = 'shop';

// ---- the stand: a wooden trestle, an upright tube, a hose and a round foot plunger, like the launcher of the opening's foam model, four times as large ----
export const STAND_Y = y0 + 0.62, stand = new THREE.Group(); stand.position.set(STAND_X, y0, PZ); s.g.add(stand);
const wood = mat('#b88a58', { rough: 0.8 }), pale = mat('#d9b98a', { rough: 0.85 }), steel = mat('#9aa2ae', { rough: 0.3, metal: 0.7 }), dark = mat('#3a3f4a', { rough: 0.6 });
box(stand, 0, 0.53, 0, 2.5, 0.16, 1.5, wood); for (const x of [-1.05, 1.05]) for (const z of [-0.55, 0.55]) { const l = box(stand, x, 0.24, z, 0.15, 0.52, 0.15, wood); l.rotation.z = -Math.sign(x) * 0.12; } box(stand, 0, 0.26, 0.55, 2.0, 0.1, 0.08, wood);
cyl(stand, 0, 0.6, 0, 0.17, 0.17, 2.1, steel, 16);
const PLUNGE = [2.5, -1.3], hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.3, 0.45, 0], [0.9, 0.12, 0.5], [1.7, 0.09, 0.2], [2.0, 0.09, -0.9], [PLUNGE[0], 0.12, PLUNGE[1]]].map((q) => new THREE.Vector3(...q))), 40, 0.09, 10), mat('#2a2e36')); hose.castShadow = true; stand.add(hose);
const plunger = new THREE.Group(); plunger.position.set(PLUNGE[0], 0, PLUNGE[1]); stand.add(plunger); cyl(plunger, 0, 0, 0, 0.45, 0.45, 0.26, dark, 32); export const plungerTop = cyl(plunger, 0, 0.24, 0, 0.38, 0.38, 0.22, mat('#d8dce2', { rough: 0.5 }), 32); const PT = plungerTop.position.y;
// the stand's own small windsock, which points the way of the breeze
const sockG = new THREE.Group(); sockG.position.set(-2.4, 0, 1.2); stand.add(sockG); cyl(sockG, 0, 0, 0, 0.05, 0.04, 3.4, steel, 8); const sock = new THREE.Group(); sock.position.y = 3.3; sockG.add(sock); for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.2 - i * 0.03, 0.23 - i * 0.03, 0.3, 14, 1, true), mat(i % 2 ? '#f4f4f2' : COL.orange, { side: 'double' })); c.rotation.z = Math.PI / 2; c.position.x = 0.18 + i * 0.29; c.castShadow = true; sock.add(c); } let sockTo = 1, sockAt = 1, sockK = 0.4;
export const breeze = (d) => { if (d) { sockTo = d; sockK = 1; } else sockK = 0.4; };

// ---- the four places of the landing pad: two on the sand, two on the sea ----
export const SPOTS = [19, 26, 38, 44]; const seaAt = (x) => groundAt(x, PZ) < SEA_Y, RING = 1.6;
const deckY = (i) => (seaAt(SPOTS[i]) ? SEA_Y + 0.5 : groundAt(SPOTS[i] - 1.5, PZ) + 0.34);
const ringT = canvasTex(256, 256, (x) => { x.fillStyle = '#12807c'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#f7f5ee'; x.beginPath(); x.arc(128, 128, 62, 0, 7); x.fill(); x.strokeStyle = '#1fb8b0'; x.lineWidth = 16; x.beginPath(); x.arc(128, 128, 108, 0, 7); x.stroke(); });
export const pad = new THREE.Group(); s.g.add(pad); export let padAt = 1; const frame = new THREE.Group(), raft = new THREE.Group(); pad.add(frame, raft);
const face = new THREE.Mesh(new THREE.CircleGeometry(RING, 48), new THREE.MeshLambertMaterial({ map: ringT })); face.rotation.x = -Math.PI / 2; face.position.y = 0.131; face.receiveShadow = true; pad.add(face); cyl(pad, 0, 0, 0, RING, RING, 0.13, mat('#1f9a96', { rough: 0.9 }), 48);
const glowM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#2fe0d4').multiplyScalar(1.3), transparent: true, opacity: 0, depthWrite: false }), halo = new THREE.Mesh(new THREE.TorusGeometry(RING + 0.04, 0.12, 12, 60), glowM); halo.rotation.x = Math.PI / 2; halo.position.y = 0.16; pad.add(halo);
for (const x of [-1.5, 1.5]) { box(frame, x, -0.55, 0, 0.2, 1.1, 3.0, wood); } for (const z of [-1.4, 0, 1.4]) box(frame, 0, -0.1, z, 3.5, 0.18, 0.2, wood);
for (let i = 0; i < 6; i++) box(raft, -1.9 + i * 0.76, -0.12, 0, 0.7, 0.22, 4.3, i % 2 ? pale : mat('#cfae7e', { rough: 0.85 })); for (const z of [-1.5, 1.5]) box(raft, 0, -0.34, z, 4.6, 0.26, 0.4, wood);
const flagG = new THREE.Group(); flagG.position.set(RING - 0.05, 0, -0.75); pad.add(flagG); cyl(flagG, 0, 0, 0, 0.045, 0.045, 1.7, steel, 8); const cloth = box(flagG, 0.36, 1.45, 0, 0.66, 0.42, 0.04, mat('#1f9a96', { side: 'double' }).clone()); let flagUp = 0; export const padFlag = (hex) => cloth.material.color.set(hex);   // the flag wears the rocket's trim colour
export function setPad(i) { padAt = i; const sea = seaAt(SPOTS[i]); frame.visible = !sea; raft.visible = sea; pad.position.set(SPOTS[i], deckY(i), PZ); B.seal.root.position.set(SPOTS[2] + (i === 2 ? 3.6 : 0), SEA_Y, PZ + (i === 2 ? -3 : 0)); }
// what lies under x in the flight plane
export function floor(x) { if (Math.abs(x - STAND_X) < 0.8) return { y: STAND_Y, kind: 'stand' }; const sea = seaAt(SPOTS[padAt]), dx = Math.abs(x - SPOTS[padAt]); if (dx <= RING) return { y: pad.position.y + 0.13, kind: 'pad' }; if (sea && dx < 2.25) return { y: pad.position.y, kind: 'raft' };
  const y = groundAt(x, PZ); return y < SEA_Y + 0.05 ? { y: SEA_Y, kind: 'sea' } : { y, kind: x < 21 ? 'grass' : 'sand' }; }
let haloT = 0, flagT = 0; export const padGlad = () => { haloT = 2; flagT = 2.6; }; let over = false; export const padOver = (on) => { over = !!on; };   // the ring glows at half strength while the rocket is over the pad
// where the rocket will come down: a dark mark under it, smaller the higher it flies. It is an upright, flattened oval (small faults, item 6), because the eye is
// almost level with the ground and a mark that lies flat is a line a few pixels high there. It is drawn without the depth test,
// because the sand slopes and flowers stand in front of it, and they would hide most of it
const shade = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), new THREE.MeshBasicMaterial({ color: '#1d2438', transparent: true, opacity: 0.62, depthWrite: false, depthTest: false })); shade.visible = false; s.g.add(shade);
export function under(x, show, height) { shade.visible = !!show; if (!show) return; const k = 1 - 0.5 * Math.min(1, Math.max(0, height) / 9); shade.scale.set(k, 0.26 * k, 1); shade.position.set(x, floor(x).y + 0.24 * k, PZ); }
// the yellow discs that show where the pad can go. They lean towards the child's eye, because the eye is almost as low as the sand and a flat disc could not be seen
const discT = canvasTex(256, 256, (x) => { x.fillStyle = '#ffcf4a'; x.fillRect(0, 0, 256, 256); x.beginPath(); x.arc(128, 128, 69.8, 0, 7); x.fillStyle = '#ffffff'; x.fill(); x.strokeStyle = '#1f9a96'; x.lineWidth = 14; x.stroke(); });   // the landing pad seen from above
export let picking = false; const discs = SPOTS.map((x, i) => { const g = new THREE.Group(), y = deckY(i); g.position.set(x, y + 1.15, PZ + 0.4); s.g.add(g); const up = new THREE.Group(); g.add(up); g.userData.up = up; const d = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.16, 40), [mat('#1d2438'), new THREE.MeshBasicMaterial({ map: discT }), mat('#1d2438')]); d.rotation.x = Math.PI / 2 - 0.25; up.add(d); const e = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.07, 10, 48), mat('#1d2438')); e.rotation.x = -0.25; up.add(e); g.visible = false; return g; });
export function pickPads(on, onPick) { picking = on; discs.forEach((d, i) => (d.visible = on && i !== padAt)); picks.onPick = onPick || picks.onPick; }
const picks = { onPick: null }; discs.forEach((d, i) => { hitBox(s, d, 0, -1.3, 0, 2.6, 2.6, 1.2, () => picking && i !== padAt, () => picks.onPick && picks.onPick(i), { lure: false }); });
export const discSpot = (i) => { const d = discs[i].position; return [d.x, d.y, d.z]; };

// ---- three weather balloons on strings, each with a small card under it ----
export const balloons = [[18, 9], [30, 12], [41, 8]].map(([x, h], n) => { const g = new THREE.Group(), y = Math.max(SEA_Y, groundAt(x, PZ - 0.9)), L = h - y; g.position.set(x, y, PZ - 0.9); s.g.add(g); const ball = new THREE.Mesh(new THREE.SphereGeometry(0.6, 28, 20), mat(['#f7f2e6', '#f3e3dc', '#e6eef4'][n], { rough: 0.35 }).clone()); ball.scale.y = 1.12; ball.position.y = L; ball.castShadow = true; g.add(ball);
  cyl(g, 0, 0, 0, 0.022, 0.022, L - 0.6, mat('#f4f4f2'), 6); const card = box(g, 0, L - 1.25, 0, 0.42, 0.3, 0.05, '#fffaf0'); const bar = box(card, 0, 0, 0.03, 0.26, 0.04, 0.01, mat('#5a6478').clone()), pale0 = ball.material.color.getHex(), bar0 = bar.material.color.getHex(); cyl(g, 0, -0.1, 0, 0.22, 0.2, 0.3, steel, 14);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 1.2), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = L - 0.4; g.add(hit);
  return { g, x, h, hit, swell: 9, painted: null, paint(hex) { this.painted = hex; ball.material.color.set(hex); bar.material.color.set(hex); this.swell = 0; }, unpaint() { this.painted = null; ball.material.color.set(pale0); bar.material.color.set(bar0); }, t: 9, dir: 1, ph: n * 2.1, swing(d = 1) { if (this.t < 0.5) return false; this.t = 0; this.dir = d; return true; }, tick(t, dt) { this.t += dt; this.swell += dt; const w = 1 + 0.25 * Math.sin(Math.min(1, this.swell / 0.3) * Math.PI); ball.scale.set(w, 1.12 * w, w); const k = Math.max(0, 1 - this.t / 2); g.rotation.z = Math.sin(t * 0.8 + this.ph) * 0.012 - this.dir * 0.2 * k * Math.sin(Math.min(1, this.t / 0.2) * Math.PI / 2) * Math.cos(Math.max(0, this.t - 0.2) * 5); } }; });

// ---- the rocket and what it leaves in the air, and the thin line that reels it back ----
export const rocket = craft(s.g), trail = trails(s.g); const lineG = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), reelLine = new THREE.Line(lineG, new THREE.LineBasicMaterial({ color: '#f7f3ea' })); reelLine.visible = false; reelLine.frustumCulled = false; s.g.add(reelLine);
export function reel(on) { reelLine.visible = on; if (!on) return; const p = lineG.attributes.position, a = new THREE.Vector3(0, 0.5, 0); rocket.root.localToWorld(a); p.setXYZ(0, STAND_X + 3.3, y0 + 1.2, PZ - 1.1); p.setXYZ(1, a.x, a.y, a.z); p.needsUpdate = true; }

// ---- the people. They are put in their places for the view during the fade ----
export const gus = B.person('gus'), priya = B.person('priya'), wen = B.person('wen'), cat = B.cat; cat.root.visible = true;
const spanner = box(gus.holds, 0, 0, 0.12, 0.09, 0.09, 0.62, steel); box(spanner, 0, 0, 0.34, 0.24, 0.09, 0.14, steel); const clip = box(priya.holds, 0.3, 0.06, 0.1, 0.5, 0.04, 0.62, wood); box(clip, 0, 0.03, 0.02, 0.42, 0.02, 0.5, '#fffaf0'); box(clip, 0, 0.05, -0.27, 0.2, 0.05, 0.07, steel);
// Booster's deck chair. The sand at the right falls away under the picture, so the chair stands on a small deck of planks on posts
const deck = new THREE.Group(), DX = 33.72, DZ = 47, DY = -1.4; deck.position.set(DX, DY, DZ); s.g.add(deck); for (let i = 0; i < 3; i++) box(deck, -0.36 + i * 0.36, -0.06, 0, 0.33, 0.1, 1.7, i % 2 ? pale : wood); for (const x of [-0.45, 0.45]) for (const z of [-0.7, 0.7]) box(deck, x, -1.4, z, 0.1, 2.7, 0.1, wood);
{ const st = canvasTex(64, 64, (x) => { for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#f7f5ee' : '#1f9a96'; x.fillRect(k * 8, 0, 8, 64); } }), m = new THREE.MeshLambertMaterial({ map: st, side: THREE.DoubleSide }), seat = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.82), m), back = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.85), m), g = new THREE.Group(); g.rotation.y = -0.35; deck.add(g); seat.rotation.x = -Math.PI / 2; seat.position.set(0, 0.42, 0.12); back.rotation.x = -0.35; back.position.set(0, 0.81, -0.43); for (const q of [seat, back]) { q.castShadow = q.receiveShadow = true; g.add(q); }
  for (const x of [-0.39, 0.39]) { const a = box(g, x, 0.62, -0.38, 0.06, 1.3, 0.06, wood); a.rotation.x = -0.35; box(g, x, 0.4, 0.1, 0.06, 0.06, 0.9, wood); box(g, x, 0.2, 0.5, 0.06, 0.42, 0.06, wood); } cat.root.parent.remove(cat.root); g.add(cat.root); cat.root.position.set(0, 0.43, 0.08); cat.root.rotation.y = 0.15; }
const shopAt = (r, f) => { const [ux, uz] = [0.884, -0.468], [wx, wz] = [0.468, 0.884]; return [STAND_X + ux * r + wx * f, PZ + uz * r + wz * f]; }, stood = (p, x, z, a) => p.at(x, groundAt(x, z), z).face(a);
export function people(v) { if (v === 'shop') { const a = shopAt(-2.3, 0.5), b = shopAt(2.1, 0.7), face = (x, z) => Math.atan2(VIEWS.shop.eye[0] - x, VIEWS.shop.eye[2] - z); stood(gus, ...a, face(...a) + 0.35).pose('hold').look(null); stood(priya, ...b, face(...b) - 0.3).pose('clip').look(null); }
  else { stood(gus, 20.62, 50.0, 1.2).pose('stand'); stood(priya, 21.42, 50.0, 1.35).pose('pocket'); }
  spanner.visible = clip.visible = v === 'shop'; stood(wen, STAND_X + 3.55, PZ - 1.25, v === 'shop' ? 0.2 : -0.25).pose('pocket'); }
export function setView(v) { viewName = v; rocket.turn.rotation.y = v === 'shop' ? 0.45 : 0; people(v); cam0 = B.camera(VIEWS[v]); } let cam0 = null; s.camera = (c) => cam0 && cam0(c);
export const shotView = (C) => { cam0 = B.camera(C); };
export function watch(pt) { for (const p of [gus, priya, wen]) p.look(pt); }
export const seal = B.seal;

export function tick(t, dt) { B.tick(t, dt); for (const b of balloons) b.tick(t, dt); const sea = raft.visible; pad.position.y = deckY(padAt) + (sea ? Math.sin(t * 1.3) * 0.1 : 0); pad.rotation.z = sea ? Math.sin(t * 0.9 + 1) * 0.012 : 0;
  haloT = Math.max(0, haloT - dt); glowM.opacity = Math.max(haloT > 0 ? Math.min(1, haloT * 2) : 0, over ? 0.5 : 0); if (picking) discs.filter((d) => d.visible).forEach((d, i) => { d.userData.up.position.y = 0.12 * Math.sin((t / 1.3 - i / 3) * Math.PI * 2); }); flagT = Math.max(0, flagT - dt); flagUp += ((flagT > 0 ? 1 : 0) - flagUp) * Math.min(1, dt * 9); flagG.scale.set(1, 0.45 + flagUp * 0.75, 1); cloth.rotation.y = Math.sin(t * 5) * 0.25;
  sockAt += (sockTo - sockAt) * Math.min(1, dt * 4); sock.rotation.y = sockAt > 0 ? (1 - sockAt) * Math.PI / 2 + Math.sin(t) * 0.1 : Math.PI / 2 + (-sockAt) * Math.PI / 2 + Math.sin(t) * 0.1; sock.rotation.z = -(1 - sockK) * 0.9 + Math.sin(t * 5) * 0.06; }
export function stamp(k) { const e = Math.sin(Math.min(1, k) * Math.PI); wen.R.rotation.x = -1.1 * e; plungerTop.position.y = PT - (k > 0.4 && k < 0.95 ? 0.16 : 0); }
export { THREE, SEA_Y, BANDS, groundAt };
